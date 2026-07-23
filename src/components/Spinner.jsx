import './Spinner.css';

export default function Spinner() {
  return (
    <div className="spinner-text" role="status">
      <div className="spinner" />
      <span>Ladataan asuntoja…</span>
    </div>
  )
}
