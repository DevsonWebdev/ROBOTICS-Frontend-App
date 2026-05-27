import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import companyOffices from "../assets/devData/aboutUs.json";
import { runImgSolution } from "../utils/map";
runImgSolution();
function MapUi() {
  const { offices } = companyOffices.aboutUs.company;
  const center = [20, 0];

  return (
    <MapContainer
      center={center}
      zoom={2}
      minZoom={2}
      maxZoom={18}
      keyboard={true}
      boxZoom={true}
      tap={true}
      zoomControl={true}
      dragging={true}
      className="h-[500px] lg:h-[100vh] w-full rounded-lg dark:border dark:border-accent/50 z-20"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {offices.map(({ latitude, longitude, city, country, id }) => (
        <Marker key={id} position={[latitude, longitude]}>
          <Popup>
            {city}
            <br />
            {country}
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
export default MapUi;
