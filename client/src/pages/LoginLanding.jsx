// LoginLanding.jsx
import { useState } from "react";
import API from "../services/api";

const LoginLanding = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = async () => {
  const res = await API.post("/auth/login", {
    email,
    password
  });

  localStorage.setItem("token", res.data.token);
  window.location.href = "/dashboard";
};

  return (
    <div className="flex h-screen items-center justify-center">
      <div className="space-y-3">
        <input placeholder="Email" onChange={e => setEmail(e.target.value)} />
        <input placeholder="Password" type="password" onChange={e => setPassword(e.target.value)} />
        <button onClick={login} className="btn-primary">Login</button>
      </div>
    </div>
  );
};

export default LoginLanding;