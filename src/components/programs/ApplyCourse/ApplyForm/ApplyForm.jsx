"use client";

import { useState } from "react";
import styles from "./ApplyForm.module.css";
import { useEmail } from "@/hooks/useEmail";

const initialState = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  country: "",
  course: "",
  university: "",
  destination: "",
  message: "",
};

export default function ApplyForm() {
  const [form, setForm] = useState(initialState);
  const [errors, setErrors] = useState({});
  const { sendEmail, isSending } = useEmail();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));

    // Clear error when user starts typing
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validate = () => {
    const newErrors = {};

    if (!form.firstName.trim()) newErrors.firstName = "First name is required";
    if (!form.lastName.trim()) newErrors.lastName = "Last name is required";
    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      newErrors.email = "Invalid email address";
    }

    if (!form.phone.trim()) newErrors.phone = "Phone number is required";
    if (!form.country) newErrors.country = "Country is required";
    if (!form.course.trim()) newErrors.course = "Course is required";
    if (!form.destination.trim())
      newErrors.destination = "Destination is required";

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    const data = {
      first_name: form.firstName,
      last_name: form.lastName,
      email: form.email,
      phone: form.phone,
      country: form.country,
      course: form.course,
      university: form.university,
      destination: form.destination,
      message: form.message,
    };

    const sent = await sendEmail({
      formType: "Application Form",
      data,
      replyTo: form.email,
    });

    if (sent) {
      setForm(initialState);
      setErrors({});
    }
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form} noValidate>
      {/* Row 1 */}
      <div className={`${styles.field} ${errors.firstName ? styles.error : ""}`}>
        <span className={styles.label}>First Name *</span>
        <input
          name="firstName"
          value={form.firstName}
          onChange={handleChange}
        />
      </div>

      <div className={`${styles.field} ${errors.lastName ? styles.error : ""}`}>
        <span className={styles.label}>Last Name *</span>
        <input
          name="lastName"
          value={form.lastName}
          onChange={handleChange}
        />
      </div>

      {/* Row 2 */}
      <div className={`${styles.field} ${errors.email ? styles.error : ""}`}>
        <span className={styles.label}>Email Address *</span>
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
        />
      </div>

      <div className={`${styles.field} ${errors.phone ? styles.error : ""}`}>
        <span className={`${styles.label} ${styles.phoneLabel}`}>
          Phone Number *
        </span>
        <div className={styles.phoneInput}>
          <span className={styles.flag}>🇳🇬</span>
          <span className={styles.code}>+234</span>
          <input
            name="phone"
            value={form.phone}
            onChange={handleChange}
          />
        </div>
      </div>

      {/* Row 3 */}
      <div className={`${styles.field} ${errors.country ? styles.error : ""}`}>
        <select
          name="country"
          value={form.country}
          onChange={handleChange}
        >
          <option value="">Country of Residence *</option>
          <option>Nigeria</option>
          <option>Ghana</option>
          <option>Kenya</option>
        </select>
      </div>

      <div className={`${styles.field} ${errors.course ? styles.error : ""}`}>
        <span className={styles.label}>Course *</span>
        <input
          name="course"
          value={form.course}
          onChange={handleChange}
        />
      </div>

      {/* Row 4 */}
      <div className={styles.field}>
        <select
          name="university"
          value={form.university}
          onChange={handleChange}
        >
          <option value="">Select university</option>
        </select>
      </div>

      <div
        className={`${styles.field} ${
          errors.destination ? styles.error : ""
        }`}
      >
        <span className={styles.label}>Study Destination *</span>
        <input
          name="destination"
          value={form.destination}
          onChange={handleChange}
        />
      </div>

      {/* Row 5 */}
      <div className={`${styles.field} ${styles.full}`}>
        <span className={styles.label}>Message</span>
        <textarea
          name="message"
          rows={4}
          value={form.message}
          onChange={handleChange}
        />
      </div>

      {/* Submit */}
      <div className={styles.button}>
        <button type="submit" disabled={isSending}>
          {isSending ? "SUBMITTING..." : "SUBMIT"}
        </button>
      </div>
    </form>
  );
}
