import { InspectableObject } from "../components/InspectableObject";

export function EngineeringBay() {
  return (
    <group position={[1.8, 0, -3.2]}>
      <mesh position={[0, 1.5, -1.7]} scale={[3.8, 3, 0.1]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#7c2d12" />
      </mesh>
      <mesh position={[0, 0.02, 0]} scale={[3.8, 0.04, 3.2]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#431407" />
      </mesh>
      <InspectableObject id="engineeringCore" position={[0, 0.85, -0.7]} scale={[1.4, 1.1, 1]} color="#f97316">
        <mesh userData={{ inspectableId: "engineeringCore" }}>
          <cylinderGeometry args={[0.45, 0.7, 1.2, 18]} />
          <meshStandardMaterial color="#ea580c" emissive="#7c2d12" emissiveIntensity={0.28} />
        </mesh>
        <mesh position={[0, 0.72, 0]} userData={{ inspectableId: "engineeringCore" }}>
          <torusGeometry args={[0.56, 0.08, 8, 20]} />
          <meshStandardMaterial color="#fdba74" emissive="#f97316" emissiveIntensity={0.35} />
        </mesh>
      </InspectableObject>
    </group>
  );
}
