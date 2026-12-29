"use strict";
function previewQueue(slots, clock, paused = false) {
  const valid = (time) => typeof time === "string" && /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(time);
  if (!Array.isArray(slots) || !valid(clock) || slots.some((slot) => !valid(slot?.time)))
    throw new Error("Set a valid time for every draft and the preview clock.");
  const counts = new Map();
  for (const { time } of slots) counts.set(time, (counts.get(time) || 0) + 1);
  return slots
    .map((slot) => {
      let status = "Upcoming";
      if (paused) status = "Paused";
      else if (counts.get(slot.time) > 1) status = "Time conflict";
      else if (slot.reviewed !== true) status = "Needs review";
      else if (slot.time < clock) status = "Past slot";
      else if (slot.time === clock) status = "At preview time";
      return { ...slot, status };
    })
    .sort((a, b) => a.time.localeCompare(b.time));
}
if (typeof module !== "undefined") module.exports = { previewQueue };
