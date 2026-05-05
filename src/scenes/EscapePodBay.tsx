import { InspectableObject } from "../components/InspectableObject";

export function EscapePodBay() {
  return (
    <group position={[7.8, 0, 2.7]}>
      <mesh position={[0, 1.5, -1.25]} scale={[2.4, 3, 0.1]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#0f766e" />
      </mesh>
      <mesh position={[0, 0.02, 0]} scale={[2.4, 0.04, 2.4]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#134e4a" />
      </mesh>
      <InspectableObject id="escapePod" position={[-0.35, 0.62, -0.65]} rotation={[0, 0.25, -0.15]} scale={[0.65, 1.2, 0.55]} color="#ccfbf1">
        <mesh userData={{ inspectableId: "escapePod" }}>
          <capsuleGeometry args={[0.45, 0.9, 8, 14]} />
          <meshStandardMaterial color="#ccfbf1" />
        </mesh>
        <mesh position={[0, 0.2, 0.45]} scale={[0.42, 0.3, 0.04]} userData={{ inspectableId: "escapePod" }}>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color="#38bdf8" emissive="#0891b2" emissiveIntensity={0.35} />
        </mesh>
      </InspectableObject>
    </group>
  );
}
