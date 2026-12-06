/**
 * Flip these to true when the file exists in public/assets. Buttons that depend
 * on a missing file stay hidden, so no broken download links reach visitors.
 */
export const AVAILABILITY = {
  resumeAi: true,
  resumeGeneral: true,
  researchPdfs: false,
} as const;
