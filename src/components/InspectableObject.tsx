import type { ReactNode } from "react";
import type { Euler, Vector3 } from "@react-three/fiber";
import type { InspectionId } from "../types/inspection";

type InspectableObjectProps = {
  id: InspectionId;
  position?: Vector3;
  rotation?: Euler;
  scale?: Vector3;
  color?: string;
  children?: ReactNode;
};

export function InspectableObject({
  id,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = [1, 1, 1],
  color = "#6ee7b7",
  children,
}: InspectableObjectProps) {
  return (
    <group position={position} rotation={rotation} scale={scale}>
      {children ?? (
        <mesh userData={{ inspectableId: id }}>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color={color} />
        </mesh>
      )}
    </group>
  );
}
