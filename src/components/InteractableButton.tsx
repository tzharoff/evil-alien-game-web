import type { Vector3 } from "@react-three/fiber";

type InteractableButtonProps = {
  position?: Vector3;
  color?: string;
};

export function InteractableButton({
  position = [0, 0, 0],
  color = "#ef4444",
}: InteractableButtonProps) {
  return (
    <mesh position={position}>
      <boxGeometry args={[0.22, 0.12, 0.06]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.25} />
    </mesh>
  );
}
