import type { Vector3 } from "@react-three/fiber";
import type { InspectionId } from "../types/inspection";

type SimpleDoorProps = {
  id?: InspectionId;
  position?: Vector3;
  scale?: Vector3;
  color?: string;
};

export function SimpleDoor({
  id,
  position = [0, 1, 0],
  scale = [1, 2, 0.12],
  color = "#475569",
}: SimpleDoorProps) {
  return (
    <mesh position={position} scale={scale} userData={id ? { inspectableId: id } : undefined}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color={color} />
    </mesh>
  );
}
