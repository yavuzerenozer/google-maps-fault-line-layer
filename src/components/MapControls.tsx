import { useEffect } from "react";
import { useMap, useMapsLibrary } from "@vis.gl/react-google-maps";

type Props = {
  onToggleVisible: () => void;
  onToggleAttached: () => void;
};

const BUTTON_CLASS =
  "h-10 mx-2.5 px-4 bg-white rounded-sm shadow-sm font-['Roboto',Arial,sans-serif] text-sm text-[#666] cursor-pointer border-0 hover:bg-neutral-100";

export default function MapControls({ onToggleVisible, onToggleAttached }: Props) {
  const map = useMap();
  const mapsLib = useMapsLibrary("maps");

  useEffect(() => {
    if (!map || !mapsLib) return;

    const toggleButton = document.createElement("button");
    toggleButton.type = "button";
    toggleButton.textContent = "Toggle";
    toggleButton.className = BUTTON_CLASS;
    toggleButton.addEventListener("click", onToggleVisible);

    const toggleDomButton = document.createElement("button");
    toggleDomButton.type = "button";
    toggleDomButton.textContent = "Toggle DOM Attachment";
    toggleDomButton.className = BUTTON_CLASS;
    toggleDomButton.addEventListener("click", onToggleAttached);

    const stack = map.controls[google.maps.ControlPosition.TOP_RIGHT];
    stack.push(toggleDomButton);
    stack.push(toggleButton);

    return () => {
      toggleButton.removeEventListener("click", onToggleVisible);
      toggleDomButton.removeEventListener("click", onToggleAttached);
      const items = stack.getArray();
      for (let i = items.length - 1; i >= 0; i--) {
        const el = items[i];
        if (el === toggleButton || el === toggleDomButton) {
          stack.removeAt(i);
        }
      }
    };
  }, [map, mapsLib, onToggleVisible, onToggleAttached]);

  return null;
}
