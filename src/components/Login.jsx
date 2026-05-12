import { useEffect, useState } from "react";
import { API_URL } from "../const";
import "./Login.css";
import GoogleIcon from "@mui/icons-material/Google";
import FacebookIcon from "@mui/icons-material/Facebook";
import { jwtDecode } from "jwt-decode";

export default function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [role, setRole] = useState(localStorage.getItem("role"));

  // useEffect(() => {
  //   localStorage.removeItem("accessToken");
  //   localStorage.removeItem("refreshToken");
  // }, []);

  const handleLogin = async () => {
    setError("");

    // ✅ VALIDATION ADDED HERE
    if (!username.trim() && !password.trim()) {
      setError("Username and Password are required");
      return;
    }

    if (!username.trim()) {
      setError("Username is required");
      return;
    }

    if (!password.trim()) {
      setError("Password is required");
      return;
    }

    try {
      const response = await fetch(`${API_URL}/api/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password }),
      });

      if (!response.ok) {
        setError("Invalid username or password");
        return;
      }

      const data = await response.json();
      console.log("accessToken::" + data.accessToken);
      console.log("refreshToken::" + data.refreshToken);

      // ✅ Decode JWT
      const decoded = jwtDecode(data.accessToken);

      console.log("decoded::", decoded);

      // ✅ Extract Role
      const userRole = decoded.role;

      console.log("userrole::", userRole);
      localStorage.setItem("role", userRole);

      setRole(userRole);
      // ✅ Store both tokens
      localStorage.setItem("accessToken", data.accessToken);
      localStorage.setItem("refreshToken", data.refreshToken);

      onLogin(data.accessToken);
    } catch (err) {
      setError("Server error. Try again later.");
    }
  };

  // ✅ OAuth2 Login
  const handleGoogleLogin = () => {
    console.log("API_URL Google::", API_URL);
    // window.location.href = `${API_URL}/oauth2/authorization/google`;
    window.location.href = `http://localhost:8081/oauth2/authorization/google`;
  };

  return (
    <div className="login-wrapper">
      <div className="login-box">
        <h2>Login</h2>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        {/* ✅ ERROR MESSAGE */}
        {error && <p className="error">{error}</p>}
        <button onClick={handleLogin}>Login</button>
        {/* OAuth2 Login Button */}
        {/* <button className="google-btn" onClick={handleGoogleLogin}> 
          Login with Google
        </button> */}
        <GoogleIcon
          style={{ cursor: "pointer", color: "#007bff" }}
          onClick={handleGoogleLogin}
        />
        {/* <FacebookIcon
          style={{ cursor: "pointer", color: "#007bff" }}
          onClick={handleGoogleLogin}
        /> */}
      </div>
    </div>
  );
}
