import { InspectableObject } from "../components/InspectableObject";
import { SimpleDoor } from "../components/SimpleDoor";

export function VisitorComplianceRoom() {
  return (
    <group position={[2.1, 0, 2.9]}>
      <mesh position={[0, 1.5, -2.05]} scale={[4, 3, 0.1]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#3f3f46" />
      </mesh>

      <mesh position={[0, 0.02, 0]} scale={[4, 0.04, 4]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#52525b" />
      </mesh>

      <mesh position={[-1, 0.55, -1.2]} scale={[1.1, 0.12, 0.65]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#854d0e" />
      </mesh>
      <mesh position={[-1.42, 0.28, -1.42]} scale={[0.12, 0.55, 0.12]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#713f12" />
      </mesh>
      <mesh position={[-0.58, 0.28, -1.42]} scale={[0.12, 0.55, 0.12]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#713f12" />
      </mesh>

      <InspectableObject id="badgePrinter" position={[-1, 0.78, -1.18]} scale={[0.55, 0.28, 0.4]} color="#a3e635" />
      <SimpleDoor id="complianceDoor" position={[1.55, 1, -1.98]} color="#18181b" />

      <InspectableObject id="escapeVent" position={[0.15, 1.38, -2]} scale={[1, 0.55, 0.04]} color="#94a3b8">
        <mesh userData={{ inspectableId: "escapeVent" }}>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color="#94a3b8" />
        </mesh>
        <mesh position={[0, 0, 0.03]} scale={[0.85, 0.1, 0.4]} userData={{ inspectableId: "escapeVent" }}>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color="#334155" />
        </mesh>
      </InspectableObject>

      <InspectableObject id="suspiciousPoster" position={[0.15, 1.42, -1.92]} scale={[1.15, 1.45, 0.05]} color="#f97316" />
    </group>
  );
}
