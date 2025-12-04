import { useState, useMemo } from 'react';
import '../App.css';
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
    { label: 'Uusi', value: 32 },
    { label: 'Hyvä', value: 2 },
    { label: 'Tyydyttävä', value: 4 },
    { label: 'Välttävä', value: 8 },
  ];

  // Location options for location dropdown
  const LOCATION_OPTIONS = useMemo(
    () => [
      { key: 'alppiharju', label: 'Alppiharju' },
      { key: 'alppila', label: 'Alppila' },
      { key: 'arabianranta', label: 'Arabianranta' },
      { key: 'aurinkolahti', label: 'Aurinkolahti' },
      { key: 'etela_haaga', label: 'Etelä-Haaga' },
      { key: 'hermanni', label: 'Hermanni' },
      { key: 'etu_toolo', label: 'Etu-Töölö' },
      { key: 'haaga', label: 'Haaga' },
      { key: 'konala', label: 'Konala' },
      { key: 'hakaniemi', label: 'Hakaniemi' },
      { key: 'herttoniemi', label: 'Herttoniemi' },
      { key: 'herttoniemenranta', label: 'Herttoniemenranta' },
      { key: 'honkasuo', label: 'Honkasuo' },
      { key: 'ita_pasila', label: 'Itä-Pasila' },
      { key: 'jollas', label: 'Jollas' },
      { key: 'kaarela', label: 'Kaarela' },
      { key: 'kaartinkaupunki', label: 'Kaartinkaupunki' },
      { key: 'kaivopuisto', label: 'Kaivopuisto' },
      { key: 'kalasatama', label: 'Kalasatama' },
      { key: 'kamppi', label: 'Kamppi' },
      { key: 'kannelmaki', label: 'Kannelmäki' },
      { key: 'kapyla', label: 'Käpylä' },
      { key: 'karhusaari', label: 'Karhusaari' },
      { key: 'katajanokka', label: 'Katajanokka' },
      { key: 'kallio', label: 'Kallio' },
      { key: 'keskusta', label: 'Keskusta' },
      { key: 'kivikko', label: 'Kivikko' },
      { key: 'koskela', label: 'Koskela' },
      { key: 'kruunuvuorenranta', label: 'Kruunuvuorenranta' },
      { key: 'kruununhaka', label: 'Kruununhaka' },
      { key: 'kulosaari', label: 'Kulosaari' },
      { key: 'kumpula', label: 'Kumpula' },
      { key: 'kylasaari', label: 'Kyläsaari' },
      { key: 'laajasalo', label: 'Laajasalo' },
      { key: 'lansi_pasila', label: 'Länsi-Pasila' },
      { key: 'latokartano', label: 'Latokartano' },
      { key: 'lauttasaari', label: 'Lauttasaari' },
      { key: 'lehtisaari', label: 'Lehtisaari' },
      { key: 'malmi', label: 'Malmi' },
      { key: 'malminkartano', label: 'Malminkartano' },
      { key: 'meilahti', label: 'Meilahti' },
      { key: 'mellunmaki', label: 'Mellunmäki' },
      { key: 'munkkiniemi', label: 'Munkkiniemi' },
      { key: 'munkkivuori', label: 'Munkkivuori' },
      { key: 'mustikkamaa_korkeasaari', label: 'Mustikkamaa-Korkeasaari' },
      { key: 'niemenmaki', label: 'Niemenmäki' },
      { key: 'oulunkyla', label: 'Oulunkylä' },
      { key: 'pajamaki', label: 'Pajamäki' },
      { key: 'pakila', label: 'Pakila' },
      { key: 'paloheina', label: 'Paloheinä' },
      { key: 'pikku_huopalahti', label: 'Pikku Huopalahti' },
      { key: 'pohjois_haaga', label: 'Pohjois Haaga' },
      { key: 'pohjois_pasila', label: 'Pohjois-Pasila' },
      { key: 'puistola', label: 'Puistola' },
      { key: 'puotinharju', label: 'Puotinharju' },
      { key: 'puotila', label: 'Puotila' },
      { key: 'rastila', label: 'Rastila' },
      { key: 'meri_rastila', label: 'Meri-Rastila' },
      { key: 'roihuvuori', label: 'Roihuvuori' },
      { key: 'ruoholahti', label: 'Ruoholahti' },
      { key: 'roihupelto', label: 'Roihupelto' },
      { key: 'siltamaki', label: 'Siltamäki' },
      { key: 'suurmetsa', label: 'Suurmetsä' },
      { key: 'suutarila', label: 'Suutarila' },
      { key: 'taka_toolo', label: 'Taka-Töölö' },
      { key: 'tali', label: 'Tali' },
      { key: 'tapaninkyla', label: 'Tapaninkylä' },
      { key: 'tapanila', label: 'Tapanila' },
      { key: 'tapaninvainio', label: 'Tapaninvainio' },
      { key: 'toolo', label: 'Töölö' },
      { key: 'tuomarinkyla', label: 'Tuomarinkylä' },
      { key: 'vallila', label: 'Vallila' },
      { key: 'vartioharju', label: 'Vartioharju' },
      { key: 'verajalaakso', label: 'Veräjälaakso' },
      { key: 'viikki', label: 'Viikki' },
      { key: 'vuosaari', label: 'Vuosaari' },
      { key: 'yla_malmi', label: 'Ylä-Malmi' },
    ].sort((a, b) => a.label.localeCompare(b.label, 'fi')),
    []
  );

  const [locationsOpen, setLocationsOpen] = useState(false);

  const toggleLocation = (key) => {
    setSelectedLocations(prev =>
      prev.includes(key) ? prev : [...prev, key]
    );
  };

  const removeLocation = (key) => {
    setSelectedLocations(prev => prev.filter(k => k !== key));
  };

  return (
    <div className="filter-container">
      <div className="filter-container-header">⚙️ Suodata & Järjestä</div>

      <div className="filters">
        {/* ROW 1: sort + numeric inputs */}
        <div className="filters-row filters-row-main">
          <select
            value={sortKey}
            onChange={e => setSortKey(e.target.value)}
            className="sort-selector"
          >
            <option value="published_sort_desc">Uusin ilmoitus ensin</option>
            <option value="published_sort_asc">Vanhin ilmoitus ensin</option>
            <option value="price_asc">Halvin ilmoitus ensin</option>
            <option value="price_desc">Kallein ilmoitus ensin</option>
            <option value="size_asc">Pienin ilmoitus ensin</option>
            <option value="size_desc">Suurin ilmoitus ensin</option>
            <option value="popularity_week_desc">Suosituin ilmoitus ensin</option>
          </select>

          <input
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            placeholder="Min Hinta (€)"
            value={minPrice}
            onChange={(e) => {
              const cleaned = e.target.value.replace(/\D/g, "");
              setMinPrice(cleaned);
            }}
            className="price-selector"
          />
          <input
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            placeholder="Max Hinta (€)"
            value={maxPrice}
            onChange={(e) => {
              const cleaned = e.target.value.replace(/\D/g, "");
              setMaxPrice(cleaned);
            }}
            className="price-selector"
          />

          <input
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            placeholder="Min Koko (m²)"
            value={minSize}
            onChange={(e) => {
              const cleaned = e.target.value.replace(/\D/g, "");
              setMinSize(cleaned);
            }}
            className="size-selector"
          />
          <input
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            placeholder="Max Koko (m²)"
            value={maxSize}
            onChange={(e) => {
              const cleaned = e.target.value.replace(/\D/g, "");
              setMaxSize(cleaned);
            }}
            className="size-selector"
          />

          <input
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            placeholder="Min Neliöhinta (€/m²)"
            value={minPricePerSqm}
            onChange={(e) => {
              const cleaned = e.target.value.replace(/\D/g, "");
              setMinPricePerSqm(cleaned);
            }}
            className="size-selector"
          />
          <input
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            placeholder="Max Neliöhinta (€/m²)"
            value={maxPricePerSqm}
            onChange={(e) => {
              const cleaned = e.target.value.replace(/\D/g, "");
              setMaxPricePerSqm(cleaned);
            }}
            className="size-selector"
          />
        </div>

        {/* ROW 2: rooms + condition */}
        <div className="filters-row filters-row-secondary">
          <div className="room-selector">
            <p className='bolded-p'>Huoneita</p>
            {[1, 2, 3, 4, 5, 6].map(n => (
              <label key={n} className="room-nro">
                <input
                  type="checkbox"
                  checked={selectedRooms.includes(n)}
                  onChange={() =>
                    setSelectedRooms(prev =>
                      prev.includes(n) ? prev.filter(r => r !== n) : [...prev, n]
                    )
                  }
                /> {n}
              </label>
            ))}
          </div>

          <div className="condition-selector">
            <p className='bolded-p'>Kunto</p>
            {CONDITION_OPTIONS.map(opt => (
              <label key={opt.value} className="condition-item">
                <input
                  type="checkbox"
                  checked={selectedConditions.includes(opt.value)}
                  onChange={() =>
                    setSelectedConditions(prev =>
                      prev.includes(opt.value)
                        ? prev.filter(v => v !== opt.value)
                        : [...prev, opt.value]
                    )
                  }
                />{" "}
                {opt.label}
              </label>
            ))}
          </div>
        </div>

        {/* ROW 3: location dropdown + chips */}
        <div className="filters-row filters-row-location">
          <div className="location-filter">
            <p className='bolded-p'>Alueet</p>
            <div
              className="location-dropdown-toggle"
              onClick={() => setLocationsOpen(open => !open)}
            >
              {selectedLocations.length === 0
                ? "Valitse alueet (oletus: Helsinki)⬇️"
                : `${selectedLocations.length} aluetta valittu`}
            </div>

            {locationsOpen && (
              <div className="location-dropdown-menu">
                {(() => {
                  let lastLetter = null;
                  return LOCATION_OPTIONS.map(opt => {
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
              {selectedLocations.map(key => {
                const opt = LOCATION_OPTIONS.find(o => o.key === key);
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
            </div>
          )}
        </div>

        {/* ROW 4: buttons */}
        <div className="filters-row filters-row-actions">
          <div className="refresh-reset-container">
            <button onClick={onSearch} className="search-btn">
              🔎 Haku
            </button>
            <button onClick={onClear} className="reset-btn">
              🗑️ Nollaa suodattimet
            </button>
          </div>
        </div>
      </div>
    </div>
  );

}
