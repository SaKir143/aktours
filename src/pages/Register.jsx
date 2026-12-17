import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext.jsx";

export default function Register() {
  const { register } = useApp();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    if (form.password.length < 6) return setError("Password must be at least 6 characters.");
    const err = register(form);
    if (err) setError(err);
    else navigate("/lottery");
  };

  return (
    <form className="form-card panel" onSubmit={submit}>
      <h2>Create account</h2>
      <label className="field">Name
        <input name="name" value={form.name} onChange={change} required />
      </label>
      <label className="field">Email
        <input name="email" type="email" value={form.email} onChange={change} required />
      </label>
      <label className="field">Password
        <input name="password" type="password" value={form.password} onChange={change} required />
      </label>
      {error && <p className="error" role="alert">{error}</p>}
      <button className="btn btn-primary" type="submit">Register</button>
      <p className="form-note">Already have an account? <Link to="/login">Login</Link></p>
    </form>
  );
}
