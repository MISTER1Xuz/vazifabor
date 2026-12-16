import { useState } from "react";

export default function AuthPage({ onLogin }) {
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim() || (isRegister && !name.trim())) {
      setError("Barcha maydonlarni to'ldiring!");
      return;
    }

    const isAdmin =
      email.trim().toLowerCase() === "admin@gmail.com" ||
      email.trim().toLowerCase().includes("admin@");

    if (isAdmin && password !== "admin123") {
      setError("Admin paroli noto'g'ri! (Sinov uchun: admin123)");
      return;
    }

    const userData = {
      name: name.trim() || (isAdmin ? "Super Admin" : email.split("@")[0]),
      email: email.trim(),
      role: isAdmin ? "admin" : "client",
    };

    onLogin(userData);
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-badge">🚗 AvtoIjara Pro</div>
        <h2>{isRegister ? "Ro'yxatdan o'tish" : "Tizimga kirish"}</h2>
        <p className="auth-hint">
          Admin kirish: <b>admin@gmail.com</b> | Parol: <b>admin123</b>
          <br />
          Klient kirish: istalgan boshqa email va parol
        </p>

        {error && <div className="error-box">{error}</div>}

        <form onSubmit={handleSubmit} className="auth-form">
          {isRegister && (
            <input
              type="text"
              placeholder="Ismingiz (masalan: Sarvar)"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          )}
          <input
            type="email"
            placeholder="Email manzilingiz"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder="Parol"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button type="submit" className="btn-primary">
            {isRegister ? "Ro'yxatdan o'tish" : "Kirish"}
          </button>
        </form>

        <p className="auth-switch" onClick={() => { setIsRegister(!isRegister); setError(""); }}>
          {isRegister
            ? "Akkauntingiz bormi? Kirish"
            : "Akkauntingiz yo'qmi? Ro'yxatdan o'tish"}
        </p>
      </div>
    </div>
  );
}
