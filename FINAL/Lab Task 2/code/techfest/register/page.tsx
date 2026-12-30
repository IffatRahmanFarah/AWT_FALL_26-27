"use client";

import { useState } from "react";
import { events } from "../data";

const normalInput =
  "w-full rounded-lg border border-gray-300 bg-white p-2 focus:outline-none focus:ring-2 focus:ring-blue-500";
const errorInput =
  "w-full rounded-lg border border-red-500 bg-white p-2 focus:outline-none focus:ring-2 focus:ring-blue-500";

export default function RegisterPage() {
  const [form, setForm] = useState({ name: "", email: "", event: "" });
  const [errors, setErrors] = useState({ name: "", email: "", event: "" });
  const [success, setSuccess] = useState("");

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
    setSuccess("");
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const newErrors = {
      name: form.name.trim() ? "" : "Name is required",
      email: !form.email.trim()
        ? "Email is required"
        : /^\S+@\S+\.\S+$/.test(form.email)
          ? ""
          : "Enter a valid email",
      event: form.event ? "" : "Please select an event",
    };
    setErrors(newErrors);

    if (newErrors.name || newErrors.email || newErrors.event) {
      setSuccess("");
      return;
    }

    setSuccess(`${form.name.trim()}, you are registered for ${form.event}.`);
    setForm({ name: "", email: "", event: "" });
  }

  return (
    <div className="mx-auto max-w-lg rounded-2xl bg-white p-6 shadow-lg">
      <h1 className="mb-4 text-center text-2xl font-bold">Register for an event</h1>

      {success && (
        <div className="mb-4 rounded-lg border border-green-300 bg-green-50 p-4 text-green-800">
          {success}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div>
          <label htmlFor="name" className="mb-1 block text-sm font-medium">Name</label>
          <input id="name" name="name" value={form.name} onChange={handleChange}
            className={errors.name ? errorInput : normalInput} />
          {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="email" className="mb-1 block text-sm font-medium">Email</label>
          <input id="email" name="email" type="email" value={form.email} onChange={handleChange}
            className={errors.email ? errorInput : normalInput} />
          {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="event" className="mb-1 block text-sm font-medium">Event</label>
          <select id="event" name="event" value={form.event} onChange={handleChange}
            className={errors.event ? errorInput : normalInput}>
            <option value="">Select an event</option>
            {events.filter((ev) => ev.booked < ev.seats).map((ev) => (
              <option key={ev.id} value={ev.title}>{ev.title}</option>
            ))}
          </select>
          {errors.event && <p className="mt-1 text-sm text-red-600">{errors.event}</p>}
        </div>

        <button type="submit"
          className="w-full rounded-lg bg-blue-600 py-2 font-medium text-white hover:bg-blue-700">
          Register
        </button>
      </form>
    </div>
  );
}
