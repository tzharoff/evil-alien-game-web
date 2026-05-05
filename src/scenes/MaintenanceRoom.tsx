import { InspectableObject } from "../components/InspectableObject";
import { InteractableButton } from "../components/InteractableButton";
import { SimpleDoor } from "../components/SimpleDoor";

export function MaintenanceRoom() {
  return (
    <group position={[-2.9, 0, -3.2]}>
      <mesh position={[0, 1.5, -2.05]} scale={[4, 3, 0.1]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#334155" />
      </mesh>

      <InspectableObject id="brokenConsole" position={[-1.1, 0.7, -1.55]} scale={[1.3, 0.9, 0.45]} color="#1f2937">
        <mesh userData={{ inspectableId: "brokenConsole" }}>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color="#1f2937" />
        </mesh>
        <InteractableButton position={[0.25, 0.2, 0.53]} />
        <InteractableButton position={[-0.2, 0.1, 0.53]} color="#facc15" />
      </InspectableObject>

      <InspectableObject id="maintenanceLever" position={[0.7, 1, -1.6]} scale={[0.25, 1.1, 0.25]} color="#22c55e">
        <mesh position={[0, -0.25, 0]} userData={{ inspectableId: "maintenanceLever" }}>
          <boxGeometry args={[0.65, 0.25, 0.65]} />
          <meshStandardMaterial color="#334155" />
        </mesh>
        <mesh position={[0, 0.2, 0]} rotation={[0, 0, -0.45]} userData={{ inspectableId: "maintenanceLever" }}>
          <boxGeometry args={[0.16, 1.1, 0.16]} />
          <meshStandardMaterial color="#22c55e" />
        </mesh>
      </InspectableObject>

      <InspectableObject id="fuseSlot" position={[1.5, 1.05, -1.62]} scale={[0.5, 0.8, 0.08]} color="#0f172a" />
      <InspectableObject id="noisyWrench" position={[-1.7, 0.18, -0.25]} rotation={[0, 0.4, 0.7]} scale={[0.18, 0.85, 0.12]} color="#cbd5e1" />
      <InspectableObject id="securityCamera" position={[1.55, 2.35, -1.85]} scale={[0.45, 0.3, 0.35]} color="#94a3b8" />
      <SimpleDoor position={[2.05, 1, 0.9]} color="#64748b" />

      <mesh position={[0, 0.02, 0]} scale={[4, 0.04, 4]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#475569" />
      </mesh>
    </group>
  );
}
