import {
  achievements,
  education,
  experiences,
  profile,
  skillGroups,
} from "@/lib/site-data";

export const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      name: `${profile.name} | ${profile.role}`,
      description: profile.summary,
      mainEntity: {
        "@id": "#person",
      },
    },
    {
      "@type": "Person",
      "@id": "#person",
      name: profile.name,
      jobTitle: profile.role,
      description: profile.summary,
      email: profile.email,
      telephone: profile.phone,
      sameAs: [profile.linkedin],
      alumniOf: education.map((entry) => ({
        "@type": "CollegeOrUniversity",
        name: entry.school,
      })),
      homeLocation: {
        "@type": "Place",
        name: profile.location,
      },
      worksFor: {
        "@type": "Organization",
        name: experiences[0].company,
      },
      knowsAbout: [
        ...skillGroups.flatMap((group) => [...group.items]),
        "Full-Stack Development",
        "Frontend Architecture",
        "Backend Development",
        "Web Performance",
        "Accessibility",
      ],
      award: [...achievements],
    },
  ],
};
