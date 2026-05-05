import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type { Group } from "three";
import { CrashedLandingBay } from "./CrashedLandingBay";
import { EngineeringBay } from "./EngineeringBay";
import { EscapePodBay } from "./EscapePodBay";
import { Hallway } from "./Hallway";
import { MaintenanceRoom } from "./MaintenanceRoom";
import { NavigationRoom } from "./NavigationRoom";
import { OxygenGarden } from "./OxygenGarden";
import { SecurityStation } from "./SecurityStation";
import { StorageRoom } from "./StorageRoom";
import { VisitorComplianceRoom } from "./VisitorComplianceRoom";

function AlienSecurityOfficer() {
  const officer = useRef<Group>(null);

  useFrame(({ clock }) => {
    if (!officer.current) {
      return;
    }

    const patrol = Math.sin(clock.elapsedTime * 0.38);
    officer.current.position.x = patrol * 3.7;
    officer.current.position.z = 0.65 + Math.cos(clock.elapsedTime * 0.38) * 0.55;
    officer.current.rotation.y = patrol * 0.45;
  });

  return (
    <group ref={officer} position={[0, 0.18, 0.7]}>
      {/* TODO: Add hover scooter hum. */}
      {/* TODO: Add radio static when nearby. */}
      {/* TODO: Add whistle chirp when player is spotted. */}
      <mesh position={[0, 0.2, 0]} scale={[0.75, 0.18, 0.5]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#0e7490" />
      </mesh>
      <mesh position={[-0.28, 0.1, 0.18]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.13, 0.035, 8, 16]} />
        <meshStandardMaterial color="#111827" />
      </mesh>
      <mesh position={[0.28, 0.1, 0.18]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.13, 0.035, 8, 16]} />
        <meshStandardMaterial color="#111827" />
      </mesh>
      <mesh position={[0, 0.85, 0]} scale={[0.42, 0.7, 0.32]}>
        <capsuleGeometry args={[0.45, 0.65, 6, 12]} />
        <meshStandardMaterial color="#84cc16" />
      </mesh>
      <mesh position={[0, 1.45, 0]} scale={[0.52, 0.42, 0.52]}>
        <sphereGeometry args={[0.5, 18, 12]} />
        <meshStandardMaterial color="#a3e635" />
      </mesh>
      <mesh position={[-0.16, 1.5, 0.43]} scale={[0.08, 0.08, 0.04]}>
        <sphereGeometry args={[1, 12, 8]} />
        <meshStandardMaterial color="#111827" />
      </mesh>
      <mesh position={[0.16, 1.5, 0.43]} scale={[0.08, 0.08, 0.04]}>
        <sphereGeometry args={[1, 12, 8]} />
        <meshStandardMaterial color="#111827" />
      </mesh>
    </group>
  );
}

export function PrototypeScene() {
  return (
    <group>
      <color attach="background" args={["#0b1120"]} />
      <ambientLight intensity={0.45} />
      <directionalLight position={[3, 5, 4]} intensity={1.25} />
      <pointLight position={[0, 2.4, 1]} intensity={1.2} color="#67e8f9" />

      <mesh position={[0.4, -0.04, 0]} scale={[17.5, 0.04, 8.2]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#1e293b" />
      </mesh>

      <CrashedLandingBay />
      <MaintenanceRoom />
      <Hallway />
      <EngineeringBay />
      <OxygenGarden />
      <NavigationRoom />
      <SecurityStation />
      <VisitorComplianceRoom />
      <StorageRoom />
      <EscapePodBay />
      <AlienSecurityOfficer />

      <mesh position={[-2.9, 0.08, -1.35]} scale={[0.08, 0.04, 3.4]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#22d3ee" emissive="#0891b2" emissiveIntensity={0.4} />
      </mesh>
      <mesh position={[-0.35, 0.08, 1.75]} scale={[3.9, 0.04, 0.08]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#22d3ee" emissive="#0891b2" emissiveIntensity={0.4} />
      </mesh>
      <mesh position={[3.75, 0.08, 2.9]} scale={[2.7, 0.04, 0.08]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#22d3ee" emissive="#0891b2" emissiveIntensity={0.4} />
      </mesh>
    </group>
  );
}
