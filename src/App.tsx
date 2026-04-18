import { APIProvider } from "@vis.gl/react-google-maps";
import MapView from "./components/MapView";

export default function App() {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

  if (!apiKey) {
    return (
      <div className="flex h-full items-center justify-center p-8 text-center">
        <div>
          <h1 className="mb-2 text-2xl font-semibold">Missing API key</h1>
          <p className="text-neutral-600">
            Set <code className="rounded bg-neutral-100 px-1">VITE_GOOGLE_MAPS_API_KEY</code> in
            a <code className="rounded bg-neutral-100 px-1">.env</code> file and restart the dev
            server.
          </p>
        </div>
      </div>
    );
  }

  return (
    <APIProvider apiKey={apiKey}>
      <MapView />
    </APIProvider>
  );
}
