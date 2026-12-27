import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

const projectRoot = process.cwd();
const nextRoot = path.join(projectRoot, ".next");
const reportPath = path.join(projectRoot, "reports", "lighthouse-summary.json");
const resumePath = path.join(projectRoot, "public", "Somil_Sharma_Resume.pdf");
const outputPath = path.join(projectRoot, "lib", "generated-site-metrics.ts");

const formatKilobytes = (bytes) => `${(bytes / 1024).toFixed(1)} kB`;
const readJson = (filePath) => JSON.parse(fs.readFileSync(filePath, "utf8"));

const gzipSize = (filePath) => zlib.gzipSync(fs.readFileSync(filePath)).length;
const uniq = (items) => [...new Set(items)];

// Next 14/15 wrote .next/app-build-manifest.json; Next 16 dropped it, so read the
// build manifest and the page's client reference manifest instead.
const readRouteAssets = () => {
  const legacyPath = path.join(nextRoot, "app-build-manifest.json");
  if (fs.existsSync(legacyPath)) {
    const { pages } = readJson(legacyPath);
    return {
      sharedFiles: pages["/layout"].filter((file) => file.endsWith(".js")),
      homeFiles: pages["/page"].filter((file) => file.endsWith(".js")),
      cssFiles: pages["/layout"].filter((file) => file.endsWith(".css")),
    };
  }

  const buildManifest = readJson(path.join(nextRoot, "build-manifest.json"));
  globalThis.self = globalThis;
  const clientManifestPath = path.join(
    nextRoot,
    "server",
    "app",
    "page_client-reference-manifest.js",
  );
  new Function(fs.readFileSync(clientManifestPath, "utf8"))();
  const { entryJSFiles, entryCSSFiles } = globalThis.__RSC_MANIFEST["/page"];
  const entryKey = (suffix) =>
    Object.keys(entryJSFiles).find((key) => key.endsWith(suffix));
  const layoutKey = entryKey("/app/layout");
  const pageKey = entryKey("/app/page");

  return {
    sharedFiles: [...buildManifest.rootMainFiles, ...entryJSFiles[layoutKey]],
    homeFiles: entryJSFiles[pageKey],
    cssFiles: (entryCSSFiles[layoutKey] ?? []).map((entry) => entry.path),
  };
};

const { sharedFiles, homeFiles, cssFiles } = readRouteAssets();

const sharedJsBytes = uniq(sharedFiles).reduce(
  (total, file) => total + gzipSize(path.join(nextRoot, file)),
  0,
);
const homeRouteBytes = uniq(
  homeFiles.filter((file) => !sharedFiles.includes(file)),
).reduce((total, file) => total + gzipSize(path.join(nextRoot, file)), 0);
const cssBytes = uniq(cssFiles).reduce(
  (total, file) => total + gzipSize(path.join(nextRoot, file)),
  0,
);
const resumeBytes = fs.statSync(resumePath).size;

const lighthouse = fs.existsSync(reportPath)
  ? readJson(reportPath)
  : {
      generatedAt: null,
      environment:
        "No Lighthouse summary found yet. Run pnpm perf:audit after building the site.",
      categories: [],
      vitals: [],
    };

const siteMetrics = {
  bundleSummary:
    "These numbers are pulled from the production build and shown as gzip-compressed asset sizes.",
  auditSummary: lighthouse.generatedAt
    ? `Last Lighthouse run: ${lighthouse.generatedAt}. Measured on a local production build in headless Chrome.`
    : lighthouse.environment,
  bundleStats: [
    {
      label: "First-load JS",
      value: formatKilobytes(sharedJsBytes + homeRouteBytes),
    },
    { label: "Home route JS", value: formatKilobytes(homeRouteBytes) },
    { label: "Shared JS", value: formatKilobytes(sharedJsBytes) },
    { label: "Route CSS", value: formatKilobytes(cssBytes) },
    { label: "Resume asset", value: formatKilobytes(resumeBytes) },
    { label: "Rendering", value: "Static" },
  ],
  lighthouseCategories: lighthouse.categories,
  lighthouseVitals: lighthouse.vitals,
};

fs.writeFileSync(
  outputPath,
  `export const siteMetrics = ${JSON.stringify(siteMetrics, null, 2)} as const;\n`,
);

console.log(`Generated ${path.relative(projectRoot, outputPath)}`);
