import { InspectableObject } from "../components/InspectableObject";

export function StorageRoom() {
  return (
    <group position={[5.3, 0, 2.9]}>
      <mesh position={[0, 1.5, -1.35]} scale={[2.7, 3, 0.1]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#4c1d95" />
      </mesh>
      <mesh position={[0, 0.02, 0]} scale={[2.7, 0.04, 2.6]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#2e1065" />
      </mesh>
      <InspectableObject id="storageCrate" position={[-0.55, 0.35, -0.75]} scale={[0.75, 0.65, 0.75]} color="#6b7280" />
      <InspectableObject id="storageCrate" position={[0.45, 0.45, -0.65]} scale={[0.65, 0.85, 0.65]} color="#78716c" />
    </group>
  );
}
