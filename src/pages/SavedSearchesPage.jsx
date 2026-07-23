import { useAuth } from "../context/AuthContext.jsx";
import "./PagePlaceholder.css";

export default function SavedSearchesPage() {
  const { user } = useAuth();

  if (!user) {
    return (
      <div className="page-placeholder">
        <h2>Tallennetut haut</h2>
        <p>
          Kirjaudu sisään tallentaaksesi hakuja ja saadaksesi sähköposti-
          ilmoituksia uusista ilmoituksista.
        </p>
      </div>
    );
  }

  return (
    <div className="page-placeholder">
      <h2>Tallennetut haut</h2>
      <p>
        Voit pian tallentaa etusivun hakusi nimellä ja saada niistä päivittäin
        sähköpostiilmoituksen uusista osumista.
      </p>
    </div>
  );
}
