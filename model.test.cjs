const test = require("node:test");
const assert = require("node:assert/strict");
const { previewQueue } = require("./model.js");
const slots = [
  { time: "14:00", reviewed: true },
  { time: "09:30", reviewed: true },
  { time: "11:00" },
];
test("sorts by time and holds unreviewed content", () => {
  assert.deepEqual(
    previewQueue(slots, "10:00").map((r) => r.status),
    ["Past slot", "Needs review", "Upcoming"],
  );
  assert.equal(slots[0].time, "14:00");
});
test("conflicts affect both drafts and pause takes priority", () => {
  const pair = [slots[0], slots[0]];
  assert.ok(previewQueue(pair, "10:00").every((r) => r.status === "Time conflict"));
  assert.ok(previewQueue(pair, "10:00", true).every((r) => r.status === "Paused"));
});
test("exact times and invalid slots", () => {
  assert.equal(previewQueue(slots, "14:00")[2].status, "At preview time");
  assert.throws(() => previewQueue(slots, "24:00"));
  assert.throws(() => previewQueue([{ time: "" }], "12:00"));
});
