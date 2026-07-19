import { europeMapData } from '../../data/mockDashboardData';

const riskColors = {
  high: 'rgba(239, 68, 68, 0.25)',
  medium: 'rgba(234, 179, 8, 0.2)',
  low: 'rgba(34, 197, 94, 0.15)',
};

function EuropeRegulatoryMap() {
  return (
    <div className="glass-card">
      <div className="card-header">
        <span className="card-title">European Regulatory Activity</span>
      </div>
      <div className="card-body">
        <div className="europe-map">
          {europeMapData.map((country) => (
            <div
              key={country.id}
              className="map-country"
              style={{ background: riskColors[country.risk] }}
              title={`${country.name}: ${country.updates} updates, ${country.consultations} consultations`}
            >
              <div className="map-country-code">{country.id}</div>
              <div className="map-country-name">{country.name}</div>
              <div className="map-country-stats">
                {country.updates} updates · {country.consultations} consultations
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default EuropeRegulatoryMap;
