export type InspectionId =
  | "suspiciousPoster"
  | "securityCamera"
  | "badgePrinter"
  | "maintenanceLever"
  | "complianceDoor"
  | "brokenConsole"
  | "fuseSlot"
  | "noisyWrench"
  | "hallwayWarning"
  | "scooterCharger"
  | "escapeVent"
  | "landingRamp"
  | "engineeringCore"
  | "oxygenPlant"
  | "navigationConsole"
  | "securityDesk"
  | "storageCrate"
  | "escapePod";

export type InspectionEntry = {
  title: string;
  flavor: string;
  hint?: string;
};
