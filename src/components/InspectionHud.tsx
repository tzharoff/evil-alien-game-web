import type { InspectionEntry } from "../types/inspection";

type InspectionHudProps = {
  entry: InspectionEntry | null;
};

export function InspectionHud({ entry }: InspectionHudProps) {
  return (
    <aside className={`inspection-hud ${entry ? "is-visible" : ""}`}>
      {entry && (
        <>
          <h2>{entry.title}</h2>
          <p className="inspection-flavor">"{entry.flavor}"</p>
          {entry.hint && <p className="inspection-hint">{entry.hint}</p>}
        </>
      )}
    </aside>
  );
}
