"use client";

import styles from "@/styles/pages/ContactPage.module.css";
import { useEmail } from "@/hooks/useEmail";
import { useState } from "react";

const initialState = {
  name: "",
  email: "",
  phone: "",
  message: "",
};

export default function ContactForm() {
  const [form, setForm] = useState(initialState);
  const [errors, setErrors] = useState({});
  const { sendEmail, isSending } = useEmail();

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));

    // Clear error when user starts typing
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  // Validation logic
  const validate = () => {
    const newErrors = {};

    // Name
    if (!form.name.trim()) {
      newErrors.name = "Full name is required";
    }

    // Email
    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Enter a valid email address";
    }

    // Phone (supports international numbers)
    if (!form.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^[+]?[0-9\s\-()]{7,20}$/.test(form.phone)) {
      newErrors.phone = "Enter a valid phone number";
    }

    // Message
    if (!form.message.trim()) {
      newErrors.message = "Message is required";
    } else if (form.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Submit handler
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    const sent = await sendEmail({
      formType: "Contact Form",
      data: {
        from_name: form.name,
        from_email: form.email,
        phone: form.phone,
        message: form.message,
      },
      replyTo: form.email,
    });

    if (sent) {
      setForm(initialState);
      setErrors({});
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

        {/* NAME */}
        <div className={styles.field}>
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
          />
          {errors.name && <span className={styles.error}>{errors.name}</span>}
        </div>

        {/* EMAIL */}
        <div className={styles.field}>
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={form.email}
            onChange={handleChange}
          />
          {errors.email && <span className={styles.error}>{errors.email}</span>}
        </div>

        {/* PHONE */}
        <div className={styles.field}>
          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={form.phone}
            onChange={handleChange}
          />
          {errors.phone && <span className={styles.error}>{errors.phone}</span>}
        </div>

        {/* MESSAGE */}
        <div className={styles.field}>
          <textarea
            name="message"
            placeholder="Message"
            rows={5}
            value={form.message}
            onChange={handleChange}
          />
          {errors.message && <span className={styles.error}>{errors.message}</span>}
        </div>

        <button type="submit" disabled={isSending}>
          {isSending ? "SENDING..." : "SEND"}
        </button>
      </form>
    </div>
  );
}
