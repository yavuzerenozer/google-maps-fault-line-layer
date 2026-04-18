import { useState } from "react";
import { Map } from "@vis.gl/react-google-maps";
import FaultLineOverlay from "./FaultLineOverlay";
import MapControls from "./MapControls";

const MAP_CENTER = { lat: 36.015137, lng: 34.97953 };
const MAP_ZOOM = 9;

export default function MapView() {
  const [overlayVisible, setOverlayVisible] = useState(true);
  const [overlayAttached, setOverlayAttached] = useState(true);

  return (
    <Map
      defaultCenter={MAP_CENTER}
      defaultZoom={MAP_ZOOM}
      mapTypeId="satellite"
      gestureHandling="greedy"
      disableDefaultUI={false}
      className="h-full w-full"
    >
      <FaultLineOverlay visible={overlayVisible} attached={overlayAttached} />
      <MapControls
        onToggleVisible={() => setOverlayVisible((v) => !v)}
        onToggleAttached={() => setOverlayAttached((a) => !a)}
      />
    </Map>
  );
}
