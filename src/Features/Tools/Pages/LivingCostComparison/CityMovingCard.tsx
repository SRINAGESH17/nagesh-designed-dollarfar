import { Link } from "react-router-dom";

const PAGES = [["quality-life", "Quality of life"], ["crime", "Crime"], ["health-care", "Health care"], ["pollution", "Pollution"], ["property-prices", "Property prices"], ["traffic", "Traffic"]];

export default function CityMovingCard({ selectedCity }: { selectedCity: string }) {
  return (
    <div className="c-city">
      <h3>More about {selectedCity.split(",")[0]}</h3>
      <ul>{PAGES.map(([path, name]) => <li key={path}><Link className="s-link" to={`/cost-of-living-comparison/${path}/${selectedCity}`}>{name}</Link></li>)}</ul>
    </div>
  );
}
