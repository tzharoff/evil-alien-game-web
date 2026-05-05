import { OrbitControls } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import { Vector3 } from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";

const walkSpeed = 2.2;
const sprintSpeed = 4;
const roomBounds = {
  minX: -8.8,
  maxX: 8.8,
  minZ: -4.6,
  maxZ: 4.1,
};

const movementKeys = new Set([
  "KeyW",
  "KeyA",
  "KeyS",
  "KeyD",
  "ArrowUp",
  "ArrowLeft",
  "ArrowDown",
  "ArrowRight",
  "ShiftLeft",
  "ShiftRight",
]);

export function PlayerRig() {
  const { camera } = useThree();
  const controls = useRef<OrbitControlsImpl>(null);
  const pressedKeys = useRef(new Set<string>());
  const forward = useRef(new Vector3());
  const right = useRef(new Vector3());
  const movement = useRef(new Vector3());

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (!movementKeys.has(event.code)) {
        return;
      }

      event.preventDefault();
      pressedKeys.current.add(event.code);
    };

    const handleKeyUp = (event: KeyboardEvent) => {
      pressedKeys.current.delete(event.code);
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, []);

  useFrame((_, delta) => {
    const keys = pressedKeys.current;
    const x =
      Number(keys.has("KeyD") || keys.has("ArrowRight")) -
      Number(keys.has("KeyA") || keys.has("ArrowLeft"));
    const z =
      Number(keys.has("KeyW") || keys.has("ArrowUp")) -
      Number(keys.has("KeyS") || keys.has("ArrowDown"));

    if (x === 0 && z === 0) {
      return;
    }

    camera.getWorldDirection(forward.current);
    forward.current.y = 0;
    forward.current.normalize();

    right.current.crossVectors(forward.current, camera.up).normalize();

    movement.current
      .copy(forward.current)
      .multiplyScalar(z)
      .addScaledVector(right.current, x);

    if (movement.current.lengthSq() === 0) {
      return;
    }

    const speed = keys.has("ShiftLeft") || keys.has("ShiftRight") ? sprintSpeed : walkSpeed;
    movement.current.normalize().multiplyScalar(speed * delta);

    const nextX = camera.position.x + movement.current.x;
    const nextZ = camera.position.z + movement.current.z;

    if (nextX < roomBounds.minX || nextX > roomBounds.maxX) {
      movement.current.x = 0;
    }

    if (nextZ < roomBounds.minZ || nextZ > roomBounds.maxZ) {
      movement.current.z = 0;
    }

    camera.position.add(movement.current);
    controls.current?.target.add(movement.current);
    controls.current?.update();
  });

  return (
    <>
      <OrbitControls
        ref={controls}
        enablePan={false}
        enableDamping
        dampingFactor={0.08}
        minDistance={1.5}
        maxDistance={8}
        target={[-5.6, 1.4, 0]}
      />
    </>
  );
}
