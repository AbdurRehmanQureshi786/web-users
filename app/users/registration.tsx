"use client";
import { useEffect, useState } from "react";
import '../../app/globals.css';

type Form = {
  full_name: string;
  email: string;
  age: string;
  password: string;
  confirmPassword: string;
};

type User = {
  id: number;
  full_name: string;
  email: string;
  age: number;
  created_at: string;
};

export default function Home() {
  const [form, setForm] = useState<Form>({
    full_name: "",
    email: "",
    age: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState<string[]>([]);
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    const res = await fetch("/api/routedb");
    const data = await res.json();
    setUsers(data);
  };

  const validate = () => {
    let err: string[] = [];
    if (!form.full_name) err.push("Please enter your full name.");
    if (!/\S+@\S+\.\S+/.test(form.email))
      err.push("Please enter a valid email address.");
    if (!/^\d+$/.test(form.age))
      err.push("Age must be a number.");
    if (form.password.length < 6)
      err.push("Password must be at least 6 characters.");
    if (form.password !== form.confirmPassword)
      err.push("Passwords do not match!");
    return err;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      return;
    }
    await fetch("/api/routedb", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        full_name: form.full_name,
        email: form.email,
        age: form.age,
      }),
    });
    setForm({
      full_name: "",
      email: "",
      age: "",
      password: "",
      confirmPassword: "",
    });
    setErrors([]);
    fetchUsers();
  };

  return (
    <div className="container">
      <h2>User Registration Form</h2>
      <form onSubmit={handleSubmit}>
        {(["full_name", "email", "age", "password", "confirmPassword"] as const).map(
          (field) => (
            <div className="form-group" key={field}>
              <label>
                {field === "confirmPassword"
                  ? "Confirm Password"
                  : field.charAt(0).toUpperCase() + field.slice(1)}
              </label>
              <input
                type={
                  field.includes("password")
                    ? "password"
                    : field === "age"
                    ? "text"
                    : "text"
                }
                value={form[field]}
                onChange={(e) =>
                  setForm({ ...form, [field]: e.target.value })
                }
              />
            </div>
          )
        )}
        <button type="submit">Register</button>
      </form>
      {errors.length > 0 && (
        <ul className="errors">
          {errors.map((e, i) => (
            <li key={i}>{e}</li>
          ))}
        </ul>
      )}
      <h3>Submitted User Data</h3>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Full Name</th>
            <th>Email</th>
            <th>Age</th>
            <th>Registered At</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.full_name}</td>
              <td>{u.email}</td>
              <td>{u.age}</td>
              <td>{new Date(u.created_at).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}