
export const CURRENT_COMPETITION = {
  start: "2026-11-21T00:00:00-08:00",
  end: "2026-12-24T00:00:00-08:00",
  prizePool: 15000,
  prizes: [6000, 4000, 2000, 1000, 650, 450, 350, 250, 175, 125],
};

export function getCompetitionStart(now = new Date()) {
  return "11-21-2026";
}
