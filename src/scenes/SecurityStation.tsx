import { InspectableObject } from "../components/InspectableObject";

export function SecurityStation() {
  return (
    <group position={[-2.5, 0, 2.9]}>
      <mesh position={[0, 1.5, -1.45]} scale={[3, 3, 0.1]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#7f1d1d" />
      </mesh>
      <mesh position={[0, 0.02, 0]} scale={[3, 0.04, 2.8]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#450a0a" />
      </mesh>
      <InspectableObject id="securityDesk" position={[-0.45, 0.58, -0.85]} scale={[1.1, 0.35, 0.75]} color="#991b1b" />
      <InspectableObject id="securityCamera" position={[0.9, 1.55, -1.35]} scale={[0.7, 0.45, 0.08]} color="#38bdf8" />
    </group>
  );
}
