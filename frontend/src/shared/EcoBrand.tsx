import logo from '../assets/refined-eco/brand/brand-logo.png';

/** The supplied transparent PNG is cropped by its display box, never redrawn. */
export function EcoBrand() {
  return (
    <span className="eco-brand">
      <img src={logo} alt="TagBack" />
    </span>
  );
}
