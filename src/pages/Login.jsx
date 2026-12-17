import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useApp } from "../context/AppContext.jsx";

export default function Login() {
  const { login } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const err = login(form.email, form.password);
    if (err) setError(err);
    else navigate(location.state?.from || "/lottery");
  };

  return (
    <form className="form-card panel" onSubmit={submit}>
      <h2>Login</h2>
      <label className="field">Email
        <input name="email" type="email" value={form.email} onChange={change} required />
      </label>
      <label className="field">Password
        <input name="password" type="password" value={form.password} onChange={change} required />
      </label>
      {error && <p className="error" role="alert">{error}</p>}
      <button className="btn btn-primary" type="submit">Login</button>
      <p className="form-note">New here? <Link to="/register">Create an account</Link></p>
    </form>
  );
}
