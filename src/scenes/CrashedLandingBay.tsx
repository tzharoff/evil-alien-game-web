import { InspectableObject } from "../components/InspectableObject";

export function CrashedLandingBay() {
  return (
    <group position={[-7.5, 0, 0]}>
      <mesh position={[0, 1.5, -1.95]} scale={[3.4, 3, 0.1]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#1f3a24" />
      </mesh>
      <mesh position={[0, 0.02, 0]} scale={[3.4, 0.04, 3.2]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#365314" />
      </mesh>
      <InspectableObject id="landingRamp" position={[-0.7, 0.26, -0.7]} rotation={[0, 0.35, -0.18]} scale={[1.5, 0.12, 1.1]} color="#84cc16" />
      <mesh position={[0.9, 0.28, -1.25]} scale={[0.8, 0.42, 0.45]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#3f6212" />
      </mesh>
    </group>
  );
}
