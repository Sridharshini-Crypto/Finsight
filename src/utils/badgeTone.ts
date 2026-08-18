export type BadgeTone = "blue" | "teal" | "green" | "amber" | "red" | "slate" | "violet" | "pink";

export function riskTone(risk: string): BadgeTone {
  if (risk === "Low Risk") return "green";
  if (risk === "Moderate Risk") return "amber";
  return "red";
}

export function priorityTone(priority: number): BadgeTone {
  if (priority === 1) return "red";
  if (priority === 2) return "amber";
  return "slate";
}
