"use client";

import { submitContact, type ContactState } from "@/app/action";
import { useActionState, useEffect, useRef, useState } from "react";

const initialState: ContactState = { status: "idle" };

export default function ContactForm() {
  const [state, formAction, pending] = useActionState(
    submitContact,
    initialState,
  );
  const formRef = useRef<HTMLFormElement>(null);
  const [isValid, setIsValid] = useState(false);

  // Re-check after each submit: the form refills its values on an error
  // and clears them after a successful send.
  useEffect(() => {
    setIsValid(formRef.current?.checkValidity() ?? false);
  }, [state]);

  return (
    <form
      ref={formRef}
      action={formAction}
      className="contact-form"
      noValidate
      onInput={(event) => setIsValid(event.currentTarget.checkValidity())}
    >
      <div className="contact-form__row">
        <label className="contact-form__field">
          <span>Name</span>
          <input
            type="text"
            name="name"
            placeholder="Your name"
            maxLength={100}
            defaultValue={state.values?.name}
            required
          />
          {state.errors?.name && (
            <small className="contact-form__error">{state.errors.name}</small>
          )}
        </label>

        <label className="contact-form__field">
          <span>Email</span>
          <input
            type="email"
            name="email"
            placeholder="you@company.com"
            maxLength={100}
            defaultValue={state.values?.email}
            required
          />
          {state.errors?.email && (
            <small className="contact-form__error">{state.errors.email}</small>
          )}
        </label>
      </div>

      <label className="contact-form__field">
        <span>Message</span>
        <textarea
          name="message"
          placeholder="What would you like to talk about?"
          maxLength={2000}
          rows={5}
          defaultValue={state.values?.message}
          required
        />
        {state.errors?.message && (
          <small className="contact-form__error">{state.errors.message}</small>
        )}
      </label>

      <div className="contact-form__footer">
        <button
          type="submit"
          className="button button-primary"
          disabled={pending || !isValid}
        >
          {pending ? "Sending…" : "Send message"}
        </button>

        <p className="contact-form__status" aria-live="polite">
          {state.status === "sent" && "Thanks — your message is on its way."}
          {state.status === "error" &&
            !state.errors &&
            "Something went wrong. Please try again."}
          {state.status === "limited" &&
            "You've sent a few messages today. Please try again tomorrow."}
        </p>
      </div>
    </form>
  );
}
