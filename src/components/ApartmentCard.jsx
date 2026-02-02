import "./ApartmentCard.css";

// Simple SVG Icons
const IconBed = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M2 20v-8m0 0V7a2 2 0 0 1 2-2h6l1 2h8a2 2 0 0 1 2 2v3m-19 0h20m-2 0v8" />
  </svg>
);

const IconRuler = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M15 3h6v18h-6M10 21V3M3 21h18M5 21V7M19 21V3" />
  </svg>
);

const IconCalendar = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
    <line x1="16" y1="2" x2="16" y2="6"></line>
    <line x1="8" y1="2" x2="8" y2="6"></line>
    <line x1="3" y1="10" x2="21" y2="10"></line>
  </svg>
);

function ApartmentCard({ apartment }) {
  const {
    url,
    image,
    address,
    district,
    city,
    roomConfiguration,
    size,
    rooms,
    year,
    price,
    pricePerSqm,
    visits,
    visitsWeekly,
    description,
  } = apartment;

  return (
    <a href={url} target="_blank" rel="noreferrer" className="apartment-card">
      <div className="image-wrapper">
        <img
          src={image || "/placeholder.jpg"}
          alt="Apartment"
          className="apartment-image"
        />
      </div>
      <div className="apartment-content">
        <div className="card-header">
          <h2 className="apartment-title">{address}</h2>
          <div className="apartment-price-highlight">{price}</div>
        </div>
        <p className="apartment-location">
          {district}, {city}
        </p>

        <div className="apartment-specs">
          <div className="spec-item" title="Huoneita">
            <IconBed /> <span className="details">{rooms}h</span>
          </div>
          <div className="spec-item" title="Koko">
            <IconRuler /> <span className="details">{size}</span>
          </div>
          <div className="spec-item" title="Rakennusvuosi">
            <IconCalendar /> <span className="details">{year}</span>
          </div>
        </div>

        <p className="apartment-description">{description}</p>

        <div className="card-footer">
          <span className="visits-info">{visits} katselua</span>
          {pricePerSqm && <div className="footer-divider"></div>}
          {pricePerSqm && <span className="sqm-price">{pricePerSqm} €/m²</span>}

        </div>
      </div>
    </a>
  );
}

export default ApartmentCard;
