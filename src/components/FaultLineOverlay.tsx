import { useEffect, useRef } from "react";
import { useMap, useMapsLibrary } from "@vis.gl/react-google-maps";
import { createUSGSOverlay } from "../lib/usgsOverlay";

const FAULT_LINE_IMAGE = "https://i.hizliresim.com/mFfsE6.png";
const SOUTH_WEST = { lat: 34.1, lng: 25.5 };
const NORTH_EAST = { lat: 42.098339, lng: 45.6 };

type Props = {
  visible: boolean;
  attached: boolean;
};

type Overlay = ReturnType<typeof createUSGSOverlay>;

export default function FaultLineOverlay({ visible, attached }: Props) {
  const map = useMap();
  const mapsLib = useMapsLibrary("maps");
  const overlayRef = useRef<Overlay | null>(null);

  useEffect(() => {
    if (!map || !mapsLib) return;

    const bounds = new google.maps.LatLngBounds(
      new google.maps.LatLng(SOUTH_WEST.lat, SOUTH_WEST.lng),
      new google.maps.LatLng(NORTH_EAST.lat, NORTH_EAST.lng),
    );
    const overlay = createUSGSOverlay(bounds, FAULT_LINE_IMAGE);
    overlayRef.current = overlay;
    overlay.setMap(map);

    return () => {
      overlay.setMap(null);
      overlayRef.current = null;
    };
  }, [map, mapsLib]);

  useEffect(() => {
    const overlay = overlayRef.current;
    if (!overlay) return;
    if (visible) overlay.show();
    else overlay.hide();
  }, [visible]);

  useEffect(() => {
    const overlay = overlayRef.current;
    if (!overlay || !map) return;
    overlay.setMap(attached ? map : null);
  }, [attached, map]);

  return null;
}
