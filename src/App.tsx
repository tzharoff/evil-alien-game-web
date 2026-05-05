import { Canvas } from "@react-three/fiber";
import { XR } from "@react-three/xr";
import { useState } from "react";
import { GameRoot } from "./game/GameRoot";
import { xrStore } from "./game/xrStore";
import { InspectionHud } from "./components/InspectionHud";
import type { InspectionEntry } from "./types/inspection";
import "./styles.css";

export default function App() {
  const [inspection, setInspection] = useState<InspectionEntry | null>(null);

  return (
    <>
      <button className="enter-vr-button" onClick={() => xrStore.enterVR()}>
        Enter VR
      </button>

      <InspectionHud entry={inspection} />

      <Canvas camera={{ position: [-7.4, 1.6, 1.7], fov: 70 }}>
        <XR store={xrStore}>
          <GameRoot onInspectionChange={setInspection} />
        </XR>
      </Canvas>
    </>
  );
}
