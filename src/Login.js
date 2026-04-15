import React, { useState } from "react";
import API from "./api";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    userName: "",
    password: "",
  });

  const login = async () => {
    localStorage.setItem("token", "");
    try {
        alert(JSON.stringify(form));
        const res = await API.post("/Auth/Auth", form);
        alert(JSON.stringify(res));
        localStorage.setItem("token", res.data);
        alert(JSON.stringify(localStorage));
        alert("Login Success");
        navigate("/home");
    } 
    catch (err) {
      console.error("Fetch error:", err);
    }
  };

  return (
    <div>
      <input
        placeholder="userName"
        onChange={(e) =>
          setForm({ ...form, userName: e.target.value })
        }
      />
      <input
        placeholder="password"
        type="password"
        onChange={(e) =>
          setForm({ ...form, password: e.target.value })
        }
      />
      <button onClick={login}>Login</button>
    </div>
  );
}

export default Login;