import { useState, useMemo, useEffect, useRef } from "react";
import "../App.css";
import "./Filters.css";

export default function Filters({
  sortKey,
  setSortKey,
  minPrice,
  setMinPrice,
  maxPrice,
  setMaxPrice,
  minSize,
  setMinSize,
  maxSize,
  setMaxSize,
  minPricePerSqm,
  setMinPricePerSqm,
  maxPricePerSqm,
  setMaxPricePerSqm,
  selectedRooms,
  setSelectedRooms,
  selectedConditions,
  setSelectedConditions,
  selectedLocations,
  setSelectedLocations,
  onSearch,
  onClear,
}) {
  // Condition values that are supprted by Oikotie
  const CONDITION_OPTIONS = [
    { label: "Uusi", value: 32 },
    { label: "Hyvä", value: 2 },
    { label: "Tyydyttävä", value: 4 },
    { label: "Välttävä", value: 8 },
  ];

  // Location options for location dropdown
  const LOCATION_OPTIONS = useMemo(
    () =>
      [
        { key: "alppiharju", label: "Alppiharju" },
        { key: "alppila", label: "Alppila" },
        { key: "arabianranta", label: "Arabianranta" },
        { key: "aurinkolahti", label: "Aurinkolahti" },
        { key: "etela_haaga", label: "Etelä-Haaga" },
        { key: "hermanni", label: "Hermanni" },
        { key: "etu_toolo", label: "Etu-Töölö" },
        { key: "haaga", label: "Haaga" },
        { key: "konala", label: "Konala" },
        { key: "hakaniemi", label: "Hakaniemi" },
        { key: "herttoniemi", label: "Herttoniemi" },
        { key: "herttoniemenranta", label: "Herttoniemenranta" },
        { key: "honkasuo", label: "Honkasuo" },
        { key: "ita_pasila", label: "Itä-Pasila" },
        { key: "jollas", label: "Jollas" },
        { key: "kaarela", label: "Kaarela" },
        { key: "kaartinkaupunki", label: "Kaartinkaupunki" },
        { key: "kaivopuisto", label: "Kaivopuisto" },
        { key: "kalasatama", label: "Kalasatama" },
        { key: "kamppi", label: "Kamppi" },
        { key: "kannelmaki", label: "Kannelmäki" },
        { key: "kapyla", label: "Käpylä" },
        { key: "karhusaari", label: "Karhusaari" },
        { key: "katajanokka", label: "Katajanokka" },
        { key: "kallio", label: "Kallio" },
        { key: "keskusta", label: "Keskusta" },
        { key: "kivikko", label: "Kivikko" },
        { key: "koskela", label: "Koskela" },
        { key: "kruunuvuorenranta", label: "Kruunuvuorenranta" },
        { key: "kruununhaka", label: "Kruununhaka" },
        { key: "kulosaari", label: "Kulosaari" },
        { key: "kumpula", label: "Kumpula" },
        { key: "kylasaari", label: "Kyläsaari" },
        { key: "laajasalo", label: "Laajasalo" },
        { key: "lansi_pasila", label: "Länsi-Pasila" },
        { key: "latokartano", label: "Latokartano" },
        { key: "lauttasaari", label: "Lauttasaari" },
        { key: "lehtisaari", label: "Lehtisaari" },
        { key: "malmi", label: "Malmi" },
        { key: "malminkartano", label: "Malminkartano" },
        { key: "meilahti", label: "Meilahti" },
        { key: "mellunmaki", label: "Mellunmäki" },
        { key: "munkkiniemi", label: "Munkkiniemi" },
        { key: "munkkivuori", label: "Munkkivuori" },
        { key: "mustikkamaa_korkeasaari", label: "Mustikkamaa-Korkeasaari" },
        { key: "niemenmaki", label: "Niemenmäki" },
        { key: "oulunkyla", label: "Oulunkylä" },
        { key: "pajamaki", label: "Pajamäki" },
        { key: "pakila", label: "Pakila" },
        { key: "paloheina", label: "Paloheinä" },
        { key: "pikku_huopalahti", label: "Pikku Huopalahti" },
        { key: "pohjois_haaga", label: "Pohjois Haaga" },
        { key: "pohjois_pasila", label: "Pohjois-Pasila" },
        { key: "puistola", label: "Puistola" },
        { key: "puotinharju", label: "Puotinharju" },
        { key: "puotila", label: "Puotila" },
        { key: "rastila", label: "Rastila" },
        { key: "meri_rastila", label: "Meri-Rastila" },
        { key: "roihuvuori", label: "Roihuvuori" },
        { key: "ruoholahti", label: "Ruoholahti" },
        { key: "roihupelto", label: "Roihupelto" },
        { key: "siltamaki", label: "Siltamäki" },
        { key: "suurmetsa", label: "Suurmetsä" },
        { key: "suutarila", label: "Suutarila" },
        { key: "taka_toolo", label: "Taka-Töölö" },
        { key: "tali", label: "Tali" },
        { key: "tapaninkyla", label: "Tapaninkylä" },
        { key: "tapanila", label: "Tapanila" },
        { key: "tapaninvainio", label: "Tapaninvainio" },
        { key: "toolo", label: "Töölö" },
        { key: "tuomarinkyla", label: "Tuomarinkylä" },
        { key: "vallila", label: "Vallila" },
        { key: "vartioharju", label: "Vartioharju" },
        { key: "verajalaakso", label: "Veräjälaakso" },
        { key: "viikki", label: "Viikki" },
        { key: "vuosaari", label: "Vuosaari" },
        { key: "yla_malmi", label: "Ylä-Malmi" },
      ].sort((a, b) => a.label.localeCompare(b.label, "fi")),
    [],
  );

  const [locationsOpen, setLocationsOpen] = useState(false);
  const locationRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (locationRef.current && !locationRef.current.contains(event.target)) {
        setLocationsOpen(false);
      }
    }

    if (locationsOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [locationsOpen]);

  const toggleLocation = (key) => {
    setSelectedLocations((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key],
    );
  };

  const removeLocation = (key) => {
    setSelectedLocations((prev) => prev.filter((k) => k !== key));
  };

  return (
    <div className="filter-container">
      <div className="filter-container-header">
        <svg
          className="filter-container-header__icon"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <line x1="4" y1="6" x2="20" y2="6" />
          <line x1="4" y1="12" x2="14" y2="12" />
          <line x1="4" y1="18" x2="18" y2="18" />
          <circle cx="17" cy="6" r="2" />
          <circle cx="8" cy="12" r="2" />
          <circle cx="14" cy="18" r="2" />
        </svg>
        Suodata &amp; järjestä
      </div>

      <div className="filters-grid">
        {/* Sort */}
        <div className="filter-group">
          <label className="filter-label">Järjestys</label>
          <select
            value={sortKey}
            onChange={(e) => setSortKey(e.target.value)}
            className="modern-select"
          >
            <option value="published_sort_desc">Uusin ilmoitus ensin</option>
            <option value="published_sort_asc">Vanhin ilmoitus ensin</option>
            <option value="price_asc">Halvin ilmoitus ensin</option>
            <option value="price_desc">Kallein ilmoitus ensin</option>
            <option value="size_asc">Pienin ilmoitus ensin</option>
            <option value="size_desc">Suurin ilmoitus ensin</option>
            <option value="popularity_week_desc">
              Suosituin ilmoitus ensin
            </option>
          </select>
        </div>

        {/* Price Range */}
        <div className="filter-group">
          <label className="filter-label">Hinta (€)</label>
          <div className="input-group">
            <input
              type="text"
              inputMode="numeric"
              placeholder="Min"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value.replace(/\D/g, ""))}
              className="group-input"
            />
            <span className="group-separator">-</span>
            <input
              type="text"
              inputMode="numeric"
              placeholder="Max"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value.replace(/\D/g, ""))}
              className="group-input"
            />
          </div>
        </div>

        {/* Size Range */}
        <div className="filter-group">
          <label className="filter-label">Koko (m²)</label>
          <div className="input-group">
            <input
              type="text"
              inputMode="numeric"
              placeholder="Min"
              value={minSize}
              onChange={(e) => setMinSize(e.target.value.replace(/\D/g, ""))}
              className="group-input"
            />
            <span className="group-separator">-</span>
            <input
              type="text"
              inputMode="numeric"
              placeholder="Max"
              value={maxSize}
              onChange={(e) => setMaxSize(e.target.value.replace(/\D/g, ""))}
              className="group-input"
            />
          </div>
        </div>

        {/* Price/m2 Range */}
        <div className="filter-group">
          <label className="filter-label">Neliöhinta (€/m²)</label>
          <div className="input-group">
            <input
              type="text"
              inputMode="numeric"
              placeholder="Min"
              value={minPricePerSqm}
              onChange={(e) =>
                setMinPricePerSqm(e.target.value.replace(/\D/g, ""))
              }
              className="group-input"
            />
            <span className="group-separator">-</span>
            <input
              type="text"
              inputMode="numeric"
              placeholder="Max"
              value={maxPricePerSqm}
              onChange={(e) =>
                setMaxPricePerSqm(e.target.value.replace(/\D/g, ""))
              }
              className="group-input"
            />
          </div>
        </div>

        {/* Rooms (Chips) */}
        <div className="filter-group full-width">
          <label className="filter-label">Huoneita</label>
          <div className="chip-group">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <button
                key={n}
                type="button"
                className={`filter-chip ${selectedRooms.includes(n) ? "selected" : ""}`}
                onClick={() =>
                  setSelectedRooms((prev) =>
                    prev.includes(n)
                      ? prev.filter((r) => r !== n)
                      : [...prev, n],
                  )
                }
              >
                {n}
              </button>
            ))}
          </div>
        </div>

        {/* Condition (Chips) */}
        <div className="filter-group full-width">
          <label className="filter-label">Kunto</label>
          <div className="chip-group">
            {CONDITION_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                className={`filter-chip ${selectedConditions.includes(opt.value) ? "selected" : ""}`}
                onClick={() =>
                  setSelectedConditions((prev) =>
                    prev.includes(opt.value)
                      ? prev.filter((v) => v !== opt.value)
                      : [...prev, opt.value],
                  )
                }
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Location */}
        <div className="filter-group full-width">
          <label className="filter-label">Alueet</label>
          <div className="location-filter" ref={locationRef}>
            <div
              className={
                "location-dropdown-toggle" +
                (locationsOpen ? " location-dropdown-toggle--open" : "")
              }
              onClick={() => setLocationsOpen((open) => !open)}
            >
              <span>
                {selectedLocations.length === 0
                  ? "Valitse alueet (oletus: Helsinki)"
                  : `${selectedLocations.length} aluetta valittu`}
              </span>
              <svg
                className="location-dropdown-toggle__chevron"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </div>

            {locationsOpen && (
              <div className="location-dropdown-menu">
                {(() => {
                  let lastLetter = null;
                  return LOCATION_OPTIONS.map((opt) => {
                    const firstLetter = opt.label.charAt(0).toUpperCase();
                    const showLetter = firstLetter !== lastLetter;
                    lastLetter = firstLetter;
                    return (
                      <div key={opt.key}>
                        {showLetter && (
                          <div className="location-letter-divider">
                            {firstLetter}
                          </div>
                        )}
                        <div
                          className={
                            "location-option" +
                            (selectedLocations.includes(opt.key)
                              ? " location-option-selected"
                              : "")
                          }
                          onClick={() => toggleLocation(opt.key)}
                        >
                          {opt.label}
                        </div>
                      </div>
                    );
                  });
                })()}
              </div>
            )}
          </div>

          {selectedLocations.length > 0 && (
            <div className="selected-locations">
              {selectedLocations.map((key) => {
                const opt = LOCATION_OPTIONS.find((o) => o.key === key);
                const label = opt ? opt.label : key;
                return (
                  <span key={key} className="selected-location-chip">
                    {label}
                    <button
                      type="button"
                      className="chip-remove-btn"
                      onClick={() => removeLocation(key)}
                    >
                      ×
                    </button>
                  </span>
                );
              })}
              <button
                type="button"
                className="clear-locations-btn"
                onClick={() => setSelectedLocations([])}
              >
                Tyhjennä alueet
              </button>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="filter-actions full-width">
          <div className="refresh-reset-container">
            <button onClick={onSearch} className="search-btn">
              Haku
            </button>
            <button onClick={onClear} className="reset-btn">
              Nollaa
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
