"use client";
import { GoogleMap, LoadScript, Marker } from "@react-google-maps/api";
import { Button } from "primereact/button";

const containerStyle = {
  width: "100%",
  height: "400px", // Chiều cao của bản đồ
};

const center = {
  lat: 10.7769, // Vĩ độ (Latitude)
  lng: 106.7009, // Kinh độ (Longitude) (Ví dụ: Hồ Chí Minh)
};

export default function MapComponent() {
  const spaLocation = {
    lat: 10.7800, // Toạ độ spa của chị
    lng: 106.7050,
  };

  const handleNavigate = () => {
    window.open(
      `https://www.google.com/maps/dir/?api=1&destination=${spaLocation.lat},${spaLocation.lng}`,
      "_blank"
    );
  };

  return (
    <LoadScript googleMapsApiKey="CHỖ_NÀY_THAY_BẰNG_API_KEY_CỦA_CHỊ">
      <GoogleMap mapContainerStyle={containerStyle} center={center} zoom={15}>
        {/* Marker hiển thị vị trí ban đầu */}
        <Marker position={spaLocation} />
      </GoogleMap>
      <Button
        label="Đi đến Spa của chị"
        icon="pi pi-map-marker"
        className="p-button-success mt-3"
        onClick={handleNavigate}
      />
    </LoadScript>
  );
}
