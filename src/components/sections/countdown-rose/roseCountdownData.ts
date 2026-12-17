export interface CountdownSlot {
  key: "days" | "hours" | "minutes" | "seconds";
  label: string;
  left: string;
  width: string;
  delay: number;
}

export interface RoseCountdownConfig {
  assetBase: string;
  targetIso: string;
  doneMessage: string;
  slots: CountdownSlot[];
}

export const ROSE_COUNTDOWN_DATA: RoseCountdownConfig = {
  assetBase: "/images/countdown-rose",
  targetIso: "2027-02-26T00:00:00+05:30",
  doneMessage: "The celebration is here!",
  slots: [
    { key: "days", label: "Days", left: "14.18%", width: "15.6%", delay: 0.25 },
    { key: "hours", label: "Hours", left: "32.94%", width: "15.6%", delay: 0.37 },
    { key: "minutes", label: "Minutes", left: "51.63%", width: "15.76%", delay: 0.49 },
    { key: "seconds", label: "Seconds", left: "70.56%", width: "15.5%", delay: 0.61 },
  ],
};
