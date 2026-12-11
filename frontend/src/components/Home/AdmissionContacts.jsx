import { useEffect, useRef, useState } from 'react';
import 'leaflet/dist/leaflet.css';
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';
import { Compass, ExternalLink, MapPin, Navigation, Phone, RotateCcw } from 'lucide-react';
import { ACTIVE_BRAND } from '../../config/brand';
import { IMAGES } from '../../data/images';
import './AdmissionContacts.css';

const ADMISSION_PLACES = [
  { name: 'Kovilpatti', role: 'Head Office & Main Campus', phone: '+91 98422 27185', lat: 9.1831148, lng: 77.8491247 },
  { name: 'Tirunelveli', role: 'South TN Admissions Desk', phone: '+91 98422 27185', lat: 8.7139, lng: 77.7567 },
  { name: 'Thoothukudi', role: 'Coastal Regional Desk', phone: '+91 98422 27185', lat: 8.7642, lng: 78.1348 },
  { name: 'Sivakasi', role: 'Virudhunagar Outreach Hub', phone: '+91 98422 27185', lat: 9.4533, lng: 77.8024 },
  { name: 'Rajapalayam', role: 'Western Ghats Desk', phone: '+91 98422 27185', lat: 9.4515, lng: 77.5543 },
  { name: 'Aruppukottai', role: 'Regional Counselling Desk', phone: '+91 98422 27185', lat: 9.5084, lng: 78.096 },
  { name: 'Vilanthikulam', role: 'Community Outreach Desk', phone: '+91 98422 27185', lat: 9.1243, lng: 78.1656 },
  { name: 'Vellore', role: 'Northern Campus Hub', phone: '+91 98422 27185', lat: 12.9165, lng: 79.1325 },
  { name: 'Viluppuram', role: 'Central Outreach Desk', phone: '+91 98422 27185', lat: 11.9401, lng: 79.4861 },
  { name: 'Tirupattur', role: 'Admissions Counselling', phone: '+91 98422 27185', lat: 12.495, lng: 78.5678 },
];

function MapBoundsController({ useMapHook, bounds, mapRef }) {
  const map = useMapHook();
  useEffect(() => {
    mapRef.current = map;
    if (bounds) map.fitBounds(bounds, { padding: [42, 42] });
  }, [bounds, map, mapRef]);
  return null;
}

export default function AdmissionContacts() {
  const [selectedPlace, setSelectedPlace] = useState(ADMISSION_PLACES[0]);
  const [leafletEnv, setLeafletEnv] = useState(null);
  const mapRef = useRef(null);
  const markerRefs = useRef({});

  useEffect(() => {
    let active = true;
    Promise.all([import('leaflet'), import('react-leaflet')]).then(([leafletMod, rlMod]) => {
      if (!active) return;
      const L = leafletMod.default;
      delete L.Icon.Default.prototype._getIconUrl;
      L.Icon.Default.mergeOptions({ iconRetinaUrl: markerIcon2x, iconUrl: markerIcon, shadowUrl: markerShadow });

      const royalPinIcon = L.divIcon({
        className: 'admission-royal-pin',
        html: `
          <svg width="34" height="44" viewBox="0 0 30 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path d="M15 0C6.716 0 0 6.716 0 15C0 25.5 15 40 15 40C15 40 30 25.5 30 15C30 6.716 23.284 0 15 0Z" fill="#132248"/>
            <circle cx="15" cy="14" r="6" fill="#e5be6b"/>
          </svg>
        `,
        iconSize: [34, 44],
        iconAnchor: [17, 44],
        popupAnchor: [0, -38],
      });

      const bounds = L.latLngBounds(ADMISSION_PLACES.map((p) => [p.lat, p.lng]));
      setLeafletEnv({
        MapContainer: rlMod.MapContainer,
        TileLayer: rlMod.TileLayer,
        Marker: rlMod.Marker,
        Popup: rlMod.Popup,
        useMap: rlMod.useMap,
        royalPinIcon,
        bounds,
      });
    });
    return () => { active = false; };
  }, []);

  const handleSelectPlace = (place) => {
    setSelectedPlace(place);
    const map = mapRef.current;
    if (map) {
      map.flyTo([place.lat, place.lng], 11, { duration: 0.7 });
      setTimeout(() => markerRefs.current[place.name]?.openPopup(), 300);
    }
  };

  const handleShowAll = () => {
    const map = mapRef.current;
    if (map && leafletEnv?.bounds) {
      map.closePopup();
      map.fitBounds(leafletEnv.bounds, { padding: [42, 42] });
    }
  };

  return (
    <section id="admission-contacts" className="royal-locator-section" aria-labelledby="admission-contacts-heading">
      <div className="site-container">
        <div className="royal-sec-head">
          <span className="royal-sec-eyebrow">Campus &amp; Regional Network</span>
          <h2 id="admission-contacts-heading" className="royal-sec-title">
            Locate Our Campuses &amp; Admission Centres
          </h2>
          <p className="royal-sec-sub">
            Visit our Kovilpatti Main Campus or connect with any of our 10 Tamil Nadu counselling hubs.
          </p>
        </div>

        <div className="royal-locator-split">
          {/* Left: Interactive Map Stage with Overlaid Selected Hub Badge */}
          <div className="royal-map-stage">
            <div className="royal-map-topbar">
              <div className="royal-map-active-label">
                <Compass size={16} aria-hidden="true" />
                <span>
                  Viewing: <b>{selectedPlace.name}</b> · {selectedPlace.role}
                </span>
              </div>
              <button type="button" onClick={handleShowAll} className="royal-map-reset-btn">
                <RotateCcw size={13} aria-hidden="true" />
                <span>Reset View</span>
              </button>
            </div>

            <div className="royal-map-canvas">
              {leafletEnv ? (
                (() => {
                  const { MapContainer, TileLayer, Marker, Popup, useMap, royalPinIcon, bounds } = leafletEnv;
                  return (
                    <MapContainer center={[10.2, 78.2]} zoom={7} scrollWheelZoom={false} className="admission-leaflet-map">
                      <MapBoundsController useMapHook={useMap} bounds={bounds} mapRef={mapRef} />
                      <TileLayer
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                      />
                      {ADMISSION_PLACES.map((place) => (
                        <Marker
                          key={place.name}
                          position={[place.lat, place.lng]}
                          icon={royalPinIcon}
                          ref={(instance) => {
                            if (instance) markerRefs.current[place.name] = instance;
                          }}
                        >
                          <Popup>
                            <div className="admission-map-popup">
                              <strong>{place.name}</strong>
                              <span>{place.role}</span>
                            </div>
                          </Popup>
                        </Marker>
                      ))}
                    </MapContainer>
                  );
                })()
              ) : (
                <div className="admission-map-loading">Loading Tamil Nadu Regional Network Map...</div>
              )}
            </div>
          </div>

          {/* Right: Kovilpatti HQ Spotlight + Clickable Centres Directory */}
          <div className="royal-locator-directory">
            <div className="royal-hq-card">
              <img src={IMAGES.campusBuilding.src} alt={IMAGES.campusBuilding.alt} className="royal-hq-thumb" />
              <div className="royal-hq-copy">
                <span className="royal-hq-badge">Headquarters</span>
                <h3>Oscar Institute · Kovilpatti</h3>
                <p>{ACTIVE_BRAND.shortAddress}</p>
                <div className="royal-hq-actions">
                  <a href={ACTIVE_BRAND.maps.directionsUrl} target="_blank" rel="noopener noreferrer" className="royal-hq-btn">
                    <Navigation size={13} aria-hidden="true" />
                    <span>Directions</span>
                  </a>
                  <a href={`tel:${ACTIVE_BRAND.phone.replace(/\s+/g, '')}`} className="royal-hq-phone">
                    <Phone size={13} aria-hidden="true" />
                    <span>{ACTIVE_BRAND.phone}</span>
                  </a>
                  <a href={ACTIVE_BRAND.maps.shareUrl} target="_blank" rel="noopener noreferrer" className="royal-hq-ext" aria-label="Open on Google Maps">
                    <ExternalLink size={14} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            <div className="royal-centres-grid">
              {ADMISSION_PLACES.map((place) => {
                const active = selectedPlace.name === place.name;
                return (
                  <button
                    key={place.name}
                    type="button"
                    onClick={() => handleSelectPlace(place)}
                    aria-pressed={active}
                    className={`royal-centre-item ${active ? 'is-active' : ''}`}
                  >
                    <MapPin size={15} className="royal-centre-pin" aria-hidden="true" />
                    <div>
                      <strong>{place.name}</strong>
                      <span>{place.role}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
