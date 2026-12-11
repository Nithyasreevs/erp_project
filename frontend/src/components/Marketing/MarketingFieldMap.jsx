export default function MarketingFieldMap({ location }) {
  return (
    <div className="role-field-map" aria-label="Marketing team branch location map">
      <svg viewBox="0 0 640 360" role="img" aria-label={location ? 'Schematic branch map with a live GPS reading' : 'Schematic branch map; live GPS is unavailable'}>
        <rect width="640" height="360" rx="14" fill="var(--tint)" />
        {[1, 2, 3, 4, 5, 6, 7].map((x) => <line key={`v${x}`} x1={x * 80} y1="0" x2={x * 80} y2="360" stroke="var(--line)" />)}
        {[1, 2, 3, 4].map((y) => <line key={`h${y}`} x1="0" y1={y * 72} x2="640" y2={y * 72} stroke="var(--line)" />)}
        <path d="M190 250 C250 220 270 145 340 150 S430 190 500 90" fill="none" stroke="var(--teal)" strokeWidth="5" strokeDasharray="10 9" />
        <rect x="182" y="242" width="16" height="16" rx="4" fill="var(--coral)" /><text x="205" y="255">Vellore branch</text>
        <circle cx="340" cy="150" r="9" fill={location ? 'var(--brand)' : 'var(--muted)'} stroke="white" strokeWidth="3" /><text x="355" y="155">Meena Selvam</text>
      </svg>
      <p className="role-map-caption"><span><i className={location ? 'live' : 'recent'} /> {location ? 'GPS position received' : 'GPS position unavailable'}</span><span>{location ? `${location.latitude.toFixed(5)}, ${location.longitude.toFixed(5)}` : 'Branch location and staff marker are schematic'}</span></p>
    </div>
  );
}
