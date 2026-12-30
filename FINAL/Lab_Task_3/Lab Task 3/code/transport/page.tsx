"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import FormField, { getStyle } from "./components/FormField";
import StrengthMeter from "./components/StrengthMeter";
import PassCard, { Pass } from "./components/PassCard";
import { validate, emptyForm, routes, slots, Values, Errors } from "./validate";

// this is for the touched fields
type Touched = {
  [key: string]: boolean;
};


const allTouched: Touched = {
  name: true,
  studentId: true,
  email: true,
  mobile: true,
  route: true,
  slot: true,
  months: true,
  password: true,
  confirm: true,
  terms: true,
};

export default function TransportPage() {
  const [form, setForm] = useState<Values>(emptyForm); // form data
  const [errors, setErrors] = useState<Errors>(validate(emptyForm)); // current errors
  const [touched, setTouched] = useState<Touched>({}); // start empty = nothing touched
  const [pass, setPass] = useState<Pass | null>(null); // null = show the form

  const errorCount = Object.keys(errors).length;
  const anyTouched = Object.keys(touched).length > 0;

  
    const saved = localStorage.getItem("transportPass");
    if (saved) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setPass(JSON.parse(saved));
    }
  }, []);

  
  function handleChange(ev: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const newForm = { ...form, [ev.target.name]: ev.target.value };
    setForm(newForm);
    setErrors(validate(newForm)); // error updates live while typing
  }


  function handleCheck(ev: React.ChangeEvent<HTMLInputElement>) {
    const newForm = { ...form, terms: ev.target.checked };
    setForm(newForm);
    setErrors(validate(newForm));
  }


  function handleBlur(ev: React.FocusEvent<HTMLInputElement | HTMLSelectElement>) {
    setTouched({ ...touched, [ev.target.name]: true });
  }


  function handleSubmit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault(); // prevent page reload

    setTouched(allTouched); // mark all fields as touched
    const found = validate(form); // validate again
    setErrors(found);

    if (Object.keys(found).length > 0) {
      return; // stop here if there are errors
    }

    const newPass: Pass = {
      name: form.name.trim(),
      studentId: form.studentId.trim(),
      route: form.route,
      slot: form.slot,
      months: Number(form.months),
      fee: 1500 * Number(form.months),
    };
    setPass(newPass);
    localStorage.setItem("transportPass", JSON.stringify(newPass)); // bonus
  }

  // "Apply again" resets everything
  function handleReset() {
    setForm(emptyForm);
    setErrors(validate(emptyForm));
    setTouched({});
    setPass(null);
    localStorage.removeItem("transportPass");
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 px-4 py-10">
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-6">
        <h1 className="text-3xl font-bold text-blue-900">AIUB Transport Pass</h1>

        {pass ? (
          <PassCard pass={pass} onApplyAgain={handleReset} />
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="w-full rounded-2xl bg-white p-6 shadow-lg md:p-8"
          >
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <FormField
                label="Full Name"
                name="name"
                type="text"
                placeholder="Rahim Uddin"
                value={form.name}
                error={errors.name}
                touched={!!touched.name}
                onChange={handleChange}
                onBlur={handleBlur}
              />

              <FormField
                label="Student ID"
                name="studentId"
                type="text"
                placeholder="23-51234-1"
                value={form.studentId}
                error={errors.studentId}
                touched={!!touched.studentId}
                onChange={handleChange}
                onBlur={handleBlur}
              />

              <FormField
                label="AIUB Email"
                name="email"
                type="email"
                placeholder="you@student.aiub.edu"
                value={form.email}
                error={errors.email}
                touched={!!touched.email}
                onChange={handleChange}
                onBlur={handleBlur}
              />

              <FormField
                label="Mobile"
                name="mobile"
                type="tel"
                placeholder="01712345678"
                value={form.mobile}
                error={errors.mobile}
                touched={!!touched.mobile}
                onChange={handleChange}
                onBlur={handleBlur}
              />

              {/* Route (select) */}
              <div className="flex flex-col gap-1">
                <label htmlFor="route" className="text-sm font-semibold text-gray-700">
                  Route
                </label>
                <select
                  id="route"
                  name="route"
                  value={form.route}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={getStyle(!!touched.route, errors.route)}
                >
                  <option value="">-- Select a route --</option>
                  {routes.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
                {touched.route && errors.route && (
                  <p className="text-sm text-red-600">{errors.route}</p>
                )}
              </div>

              <FormField
                label="Months"
                name="months"
                type="number"
                placeholder="1 to 6"
                value={form.months}
                error={errors.months}
                touched={!!touched.months}
                onChange={handleChange}
                onBlur={handleBlur}
              />

              {/* Pickup Slot (radio) */}
              <div className="flex flex-col gap-1 md:col-span-2">
                <p className="text-sm font-semibold text-gray-700">Pickup Slot</p>
                <div className="flex flex-wrap gap-4">
                  {slots.map((s) => (
                    <label key={s} className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="slot"
                        value={s}
                        checked={form.slot === s}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className="h-4 w-4"
                      />
                      {s}
                    </label>
                  ))}
                </div>
                {touched.slot && errors.slot && (
                  <p className="text-sm text-red-600">{errors.slot}</p>
                )}
              </div>

              {/* Password + strength meter */}
              <div className="flex flex-col gap-2">
                <FormField
                  label="Password"
                  name="password"
                  type="password"
                  value={form.password}
                  error={errors.password}
                  touched={!!touched.password}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
                <StrengthMeter password={form.password} />
              </div>

              <FormField
                label="Confirm Password"
                name="confirm"
                type="password"
                value={form.confirm}
                error={errors.confirm}
                touched={!!touched.confirm}
                onChange={handleChange}
                onBlur={handleBlur}
              />

              {/* Terms (checkbox) */}
              <div className="flex flex-col gap-1 md:col-span-2">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    name="terms"
                    checked={form.terms}
                    onChange={handleCheck}
                    onBlur={handleBlur}
                    className="h-4 w-4"
                  />
                  I accept the transport rules
                </label>
                {touched.terms && errors.terms && (
                  <p className="text-sm text-red-600">{errors.terms}</p>
                )}
              </div>
            </div>

            {/* error count, hidden when there are no errors */}
            {anyTouched && errorCount > 0 && (
              <p className="mt-6 text-sm font-medium text-amber-700">
                {errorCount} fields need attention
              </p>
            )}

            <button
              type="submit"
              disabled={errorCount > 0}
              className={
                errorCount > 0
                  ? "mt-4 w-full cursor-not-allowed rounded-lg bg-gray-300 py-3 font-semibold text-gray-500"
                  : "mt-4 w-full rounded-lg bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700"
              }
            >
              Apply
            </button>
          </form>
        )}

        <Link href="/" className="text-sm text-blue-700">
          Back to Home
        </Link>
      </div>
    </main>
  );
}
