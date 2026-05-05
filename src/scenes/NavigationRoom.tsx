import { InspectableObject } from "../components/InspectableObject";
import { InteractableButton } from "../components/InteractableButton";

export function NavigationRoom() {
  return (
    <group position={[7.7, 0, -0.6]}>
      <mesh position={[0, 1.5, -1.45]} scale={[2.3, 3, 0.1]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#0c4a6e" />
      </mesh>
      <mesh position={[0, 0.02, 0]} scale={[2.3, 0.04, 2.6]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#075985" />
      </mesh>
      <InspectableObject id="navigationConsole" position={[0, 0.75, -0.9]} scale={[1.2, 0.75, 0.45]} color="#38bdf8">
        <mesh userData={{ inspectableId: "navigationConsole" }}>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color="#082f49" />
        </mesh>
        <mesh position={[0, 0.25, 0.52]} scale={[0.75, 0.36, 0.04]} userData={{ inspectableId: "navigationConsole" }}>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color="#38bdf8" emissive="#0284c7" emissiveIntensity={0.45} />
        </mesh>
        <InteractableButton position={[0.38, -0.22, 0.54]} color="#22c55e" />
      </InspectableObject>
    </group>
  );
}
