import { useAuth } from "../context/AuthContext.jsx";
import "./PagePlaceholder.css";

export default function FavoritesPage() {
  const { user } = useAuth();

  if (!user) {
    return (
      <div className="page-placeholder">
        <h2>Suosikit</h2>
        <p>Kirjaudu sisään nähdäksesi tallennetut suosikkiasunnot.</p>
      </div>
    );
  }

  return (
    <div className="page-placeholder">
      <h2>Suosikit</h2>
      <p>
        Suosikkilistasi rakennetaan seuraavassa vaiheessa. Klikkaamalla
        sydäntä ilmoituskortissa tallennat ilmoituksen tähän listaan.
      </p>
    </div>
  );
}
