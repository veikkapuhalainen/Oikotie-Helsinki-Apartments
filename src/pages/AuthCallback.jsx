import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import "./PagePlaceholder.css";

export default function AuthCallback() {
  const { loading, user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (loading) return;
    const redirect = sessionStorage.getItem("post_login_redirect") || "/";
    sessionStorage.removeItem("post_login_redirect");
    navigate(user ? redirect : "/", { replace: true });
  }, [loading, user, navigate]);

  return (
    <div className="page-placeholder">
      <h2>Kirjaudutaan sisään…</h2>
      <p>Sinut ohjataan hetken kuluttua etusivulle.</p>
    </div>
  );
}
