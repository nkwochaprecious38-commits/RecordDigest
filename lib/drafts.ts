export const DRAFTS = {
  demand: "Demand letter",
  representation: "Letter of representation",
  complaint: "Complaint",
  discovery: "Written discovery requests",
  interrogatory: "Interrogatory responses",
  deposition: "Deposition outline",
  mediation: "Mediation brief",
  expert: "Expert disclosure",
  records_request: "Medical records request",
  client_update: "Client status update",
  insurer_letter: "Insurance claim letter",
} as const;
export type DraftKind = keyof typeof DRAFTS;
export const DRAFT_KINDS = Object.keys(DRAFTS) as [DraftKind, ...DraftKind[]];
