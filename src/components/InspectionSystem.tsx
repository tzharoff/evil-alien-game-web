import { useFrame, useThree } from "@react-three/fiber";
import { useRef } from "react";
import { Raycaster, Vector2 } from "three";
import { inspectionText } from "../data/inspectionText";
import type { InspectionEntry, InspectionId } from "../types/inspection";

type InspectionSystemProps = {
  onInspectionChange: (entry: InspectionEntry | null) => void;
};

const centerScreen = new Vector2(0, 0);

export function InspectionSystem({ onInspectionChange }: InspectionSystemProps) {
  const { camera, scene } = useThree();
  const raycaster = useRef(new Raycaster());
  const activeId = useRef<InspectionId | null>(null);
  const lastHitTime = useRef(0);

  useFrame(({ clock }) => {
    raycaster.current.setFromCamera(centerScreen, camera);
    const intersections = raycaster.current.intersectObjects(scene.children, true);
    const hit = intersections.find((intersection) => {
      return Boolean(intersection.object.userData.inspectableId);
    });
    const hitId = hit?.object.userData.inspectableId as InspectionId | undefined;

    if (hitId && inspectionText[hitId]) {
      lastHitTime.current = clock.elapsedTime;

      if (activeId.current !== hitId) {
        activeId.current = hitId;
        onInspectionChange(inspectionText[hitId]);
      }

      return;
    }

    if (activeId.current && clock.elapsedTime - lastHitTime.current > 0.35) {
      activeId.current = null;
      onInspectionChange(null);
    }
  });

  return null;
}
