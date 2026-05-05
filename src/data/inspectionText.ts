import type { InspectionEntry, InspectionId } from "../types/inspection";

export const inspectionText: Record<InspectionId, InspectionEntry> = {
  suspiciousPoster: {
    title: "Suspicious Poster",
    flavor: "This poster is doing a terrible job of not hiding a hole.",
    hint: "Maybe check behind it.",
  },
  securityCamera: {
    title: "Security Camera",
    flavor: "It appears to be watching you. It also appears to be unplugged.",
  },
  badgePrinter: {
    title: "Broken Badge Printer",
    flavor: "It needs ink, power, and probably emotional support.",
    hint: "This may be useful later.",
  },
  maintenanceLever: {
    title: "Maintenance Lever",
    flavor: "Pulling this may help. Or create a new training video.",
  },
  complianceDoor: {
    title: "Visitor Compliance Door",
    flavor: "Locked from the outside. Embarrassing from the inside.",
  },
  brokenConsole: {
    title: "Broken Console",
    flavor: "Every warning light is on. Technically, that means the lights still work.",
    hint: "Find the part that looks least exploded.",
  },
  fuseSlot: {
    title: "Empty Fuse Slot",
    flavor: "A fuse-shaped absence. Very advanced engineering.",
    hint: "Something important probably goes here.",
  },
  noisyWrench: {
    title: "Noisy Wrench",
    flavor: "It rattles when nobody touches it, which feels legally actionable.",
  },
  hallwayWarning: {
    title: "Warning Sign",
    flavor: "Unauthorized humans will be thanked for their compliance.",
  },
  scooterCharger: {
    title: "Scooter Charging Station",
    flavor: "A tiny dock for a tiny tyrant's tiny vehicle.",
  },
  escapeVent: {
    title: "Escape Vent",
    flavor: "Fresh air, or at least air with fewer workplace policies.",
    hint: "This is the kind of exit that appreciates crawling.",
  },
  landingRamp: {
    title: "Crashed Landing Ramp",
    flavor: "The ship is badly parked. The ramp is taking it personally.",
    hint: "This is where you woke up.",
  },
  engineeringCore: {
    title: "Engineering Core",
    flavor: "Big, loud, and important. Probably fine. Definitely expensive.",
    hint: "Later, this should become the main repair objective.",
  },
  oxygenPlant: {
    title: "Oxygen Garden",
    flavor: "The ship grows something. Nobody knows what. Everyone is breathing it.",
  },
  navigationConsole: {
    title: "Navigation Console",
    flavor: "Charts a course. Currently charts complaints.",
    hint: "Escape is easier when the ship knows where outside is.",
  },
  securityDesk: {
    title: "Security Desk",
    flavor: "Where the Security Officer takes breaks and writes citations in crayon.",
  },
  storageCrate: {
    title: "Storage Crate",
    flavor: "Random junk. Some of it might be useful. Some of it is probably sticky.",
  },
  escapePod: {
    title: "Escape Pod",
    flavor: "Your ticket home, assuming it works better than the ship did.",
    hint: "This is the shareware finish line later.",
  },
};
