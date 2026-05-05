import { InspectionSystem } from "../components/InspectionSystem";
import { PlayerRig } from "../components/PlayerRig";
import { PrototypeScene } from "../scenes/PrototypeScene";
import type { InspectionEntry } from "../types/inspection";

type GameRootProps = {
  onInspectionChange: (entry: InspectionEntry | null) => void;
};

export function GameRoot({ onInspectionChange }: GameRootProps) {
  return (
    <>
      <PlayerRig />
      <PrototypeScene />
      <InspectionSystem onInspectionChange={onInspectionChange} />
    </>
  );
}
