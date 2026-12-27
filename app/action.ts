"use server";

export type ContactState = {
    status: "idle" | "sent" | "error";
    errors?: Record<string, string>;
}

export async function submitContact(
    prevState: ContactState,
    formData: FormData
): Promise<ContactState> {

    // get data from formData
    const name = formData.get("name");
    const email = formData.get("email");
    const message = formData.get("message");

    // calling BE
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/contact`, {
        method: "POST",
        body: JSON.stringify({ name, email, message }),
        headers: {
            "Content-Type": "application/json",
        },
    });

    if (response.ok) {
        return { status: "sent" };
    } else if (response.status === 400) {
        const errors: Record<string, string> = await response.json();
        return { status: "error", errors };
    } else {
        return { status: "error" };
    }
}