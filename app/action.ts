"use server";

export type ContactValues = {
  name: string;
  email: string;
  message: string;
};

export type ContactState = {
  status: "idle" | "sent" | "error" | "limited";
  errors?: Record<string, string>;
  values?: ContactValues;
};

export async function submitContact(
  prevState: ContactState,
  formData: FormData,
): Promise<ContactState> {
  // get data from formData
  const values: ContactValues = {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    message: String(formData.get("message") ?? ""),
  };

  // calling BE (if the backend is down or not configured, show the generic error)
  let response: Response;
  try {
    response = await fetch(`${process.env.API_URL}/contact`, {
      method: "POST",
      body: JSON.stringify(values),
      headers: {
        "Content-Type": "application/json",
      },
    });
  } catch {
    return { status: "error", values };
  }

  if (response.ok) {
    return { status: "sent" };
  } else if (response.status === 400) {
    const errors: Record<string, string> = await response.json();
    // send the typed values back so the form can refill itself
    return { status: "error", errors, values };
  } else if (response.status === 429) {
    return { status: "limited", values };
  } else {
    return { status: "error", values };
  }
}
