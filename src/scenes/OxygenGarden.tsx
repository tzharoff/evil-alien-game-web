import { InspectableObject } from "../components/InspectableObject";

export function OxygenGarden() {
  return (
    <group position={[5.1, 0, -3.2]}>
      <mesh position={[0, 1.5, -1.55]} scale={[2.4, 3, 0.1]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#581c87" />
      </mesh>
      <mesh position={[0, 0.02, 0]} scale={[2.4, 0.04, 2.8]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#3b0764" />
      </mesh>
      <InspectableObject id="oxygenPlant" position={[-0.35, 0.55, -0.75]} scale={[0.6, 0.9, 0.6]} color="#22c55e" />
      <InspectableObject id="oxygenPlant" position={[0.45, 0.55, -0.6]} scale={[0.5, 0.8, 0.5]} color="#84cc16" />
      <mesh position={[0, 1.25, -1.35]} scale={[1.6, 1.6, 0.08]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#a855f7" transparent opacity={0.35} />
      </mesh>
    </group>
  );
}
