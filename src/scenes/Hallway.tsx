import { InspectableObject } from "../components/InspectableObject";

export function Hallway() {
  return (
    <group position={[0, 0, 0]}>
      <mesh position={[0, 1.5, -2.05]} scale={[3, 3, 0.1]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#283548" />
      </mesh>

      <mesh position={[0, 0.025, 0]} scale={[3, 0.05, 4]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#334155" />
      </mesh>

      <mesh position={[2.9, 0.025, 0]} scale={[3.8, 0.05, 1.4]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#273449" />
      </mesh>

      <mesh position={[-4.8, 0.025, 0]} scale={[5.2, 0.05, 1.2]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#273449" />
      </mesh>

      <mesh position={[0, 0.04, 0.35]} scale={[1.8, 0.03, 2.4]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#0f172a" transparent opacity={0.35} />
      </mesh>

      <mesh position={[2.9, 0.05, 0]} scale={[3.4, 0.03, 0.6]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#0f172a" transparent opacity={0.35} />
      </mesh>

      <mesh position={[-4.8, 0.05, 0]} scale={[4.8, 0.03, 0.5]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#0f172a" transparent opacity={0.35} />
      </mesh>

      <InspectableObject id="hallwayWarning" position={[-0.85, 1.5, -1.95]} scale={[0.85, 0.55, 0.05]} color="#facc15" />

      <InspectableObject id="scooterCharger" position={[1, 0.35, -1.55]} scale={[0.9, 0.5, 0.65]} color="#06b6d4">
        <mesh userData={{ inspectableId: "scooterCharger" }}>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color="#155e75" />
        </mesh>
        <mesh position={[0, 0.58, 0]} userData={{ inspectableId: "scooterCharger" }}>
          <torusGeometry args={[0.28, 0.035, 8, 18]} />
          <meshStandardMaterial color="#22d3ee" emissive="#0891b2" emissiveIntensity={0.35} />
        </mesh>
      </InspectableObject>

      <mesh position={[0, 0.06, 1.25]} scale={[0.2, 0.02, 0.2]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#ef4444" />
      </mesh>
      <mesh position={[0, 0.06, -0.7]} scale={[0.2, 0.02, 0.2]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#ef4444" />
      </mesh>
    </group>
  );
}
