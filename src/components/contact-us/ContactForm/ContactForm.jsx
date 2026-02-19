"use client";

import styles from "@/styles/pages/ContactPage.module.css";
import { useEmail } from "@/hooks/useEmail";
import { useState } from "react";

const initialState = {
  name: "",
  email: "",
  message: "",
};

export default function ContactForm() {
  const [form, setForm] = useState(initialState);
  const { sendEmail, isSending } = useEmail();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Map to the canonical shape that emailService/normalise() understands
    const sent = await sendEmail({
      formType: "Contact Form",
      data: {
        from_name:  form.name,
        from_email: form.email,
        message:    form.message,
      },
      replyTo: form.email,
    });

    if (sent) {
      setForm(initialState);
    }
  };

  return (
    <div className={styles.formWrap}>
      <div className={styles.formHeader}>
        <h2>
          GET IN <br />
          TOUCH
        </h2>
        <div className={styles.dots}></div>
      </div>

      <form onSubmit={handleSubmit} className={styles.form} noValidate>
        <input
          name="name"
          placeholder="Full Name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={form.email}
          onChange={handleChange}
          required
        />

        <textarea
          name="message"
          placeholder="Message"
          rows={5}
          value={form.message}
          onChange={handleChange}
          required
        />

        <button type="submit" disabled={isSending}>
          {isSending ? "SENDING..." : "SEND"}
        </button>
      </form>
    </div>
  );
}