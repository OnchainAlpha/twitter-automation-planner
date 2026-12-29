# Twitter automation planner for X by Wirebrain

**[Try the live demo →](https://onchainalpha.github.io/twitter-automation-planner/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

A studio has four drafts ready for a launch. At 10:00, the 11:30 poll still needs review. **The next reviewed slot is 14:00.**

[Explore campaign playbooks ↗](https://wirebrain.onchainbureau.com/campaigns.html) · [Read the code](model.js) · [See the tests](model.test.cjs)

![Four X drafts in a one-day preview with review flags and an ordered timeline.](preview.png)

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20twitter-automation-planner) to request access. Mention `twitter-automation-planner` and what you’re building.

## Try it locally

[Download the demo](https://github.com/OnchainAlpha/twitter-automation-planner/archive/refs/heads/main.zip), unzip it and open `index.html`. The demo runs offline without an account, API key or installation.

Mark the 11:30 poll as reviewed. It becomes the next slot. Change its time to 14:00 and both afternoon drafts show a conflict. Pause the queue to see all four drafts held.

## How it works

A local preview clock separates past, current and upcoming slots. Only a reviewed draft with a unique time can be the next reviewed slot. Revising a time clears that draft’s review. No account connects, nothing enters a scheduler and nothing publishes.

```js
const { previewQueue } = require("./model.js");
const rows = previewQueue([{ time: "14:00", reviewed: true }], "10:00");
console.log(rows[0].status); // Upcoming
```

Run `node --test model.test.cjs` from this folder with Node.js 22. The fictional examples run locally. Edits stay in the page and disappear on reload.

## Go further

[Browse all Onchain Bureau and Wirebrain demos](https://github.com/OnchainAlpha/onchain-bureau-demos)

Explore [Wirebrain](https://wirebrain.onchainbureau.com/) for team campaign planning and review, or visit [Onchain Bureau](https://onchainbureau.com/).
