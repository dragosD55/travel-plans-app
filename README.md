# Travel Plans for Android

The family trip planner that re-plans the day for you—an on-device, offline-first Android app with no accounts, no cloud servers, and no ads.

👉 **[Download & Full Guide (RO / EN)](https://solocrew-app.github.io/travel-plans-app/)**  
📦 **[All APK Releases & Checksums](../../releases)**

---

## What It Does
* **Automatic Day Planning:** Pick the places you want to visit; the app works out visit order, transit legs, lunch windows, and opening hours—and recalculates automatically if you leave late or tick stops off.
* **AI-Assisted Destination Guides:** Answer a few trip prompts, copy the generated prompt into any AI assistant, and paste the answer back with a full preview before saving. The app never connects to an AI API and never includes names, hotels, flights, or personal notes in the prompt.
* **Smart Pre-Trip Checklists:** Time-bucketed packing and prep tasks (a week before, the day before, on the way) with optional evening-before reminders.
* **Live "Now" View:** Shows what is next and when to leave—with weather, live departures where available, and offline flight landing estimates.
* **Easy Sharing & Keepsakes:** Share trips directly via exportable trip files (`Import file`), and wrap up with family ratings, shareable image cards, and a PDF keepsake.
* **On-Device & Built-In Update Alerts:** Trips and ticks stay locally on your phone. The app checks once a day for a newer release and displays an in-app card when an update is ready.

---
## What's Next
* **Planned:** Built-in maps and optional Google Drive sync across devices.
* **Exploring:** Trip photos, home screen widgets, and email booking imports.
## About This Repository
This repository hosts distribution files only (the app's source code is private):
* **GitHub Pages (`RO`/`EN`):** Download page, Play Protect install steps, update guide, and full user walkthrough.
* **[Releases](../../releases):** Signed `.apk` builds paired with individual file SHA-256 checksums.
* **`latest.json`:** Lightweight version metadata read once daily by the app to trigger the in-app update card.
## License
* **Travel Plans APK:** Copyright © 2026 the Travel plans authors. All rights reserved. Free to download and install for personal use; redistribution or modification of the APK is not permitted.
* **Download Page (`index.html`, `page.js`):** Available for reuse under the terms in [`LICENSE`](LICENSE).

## Signing Certificate (SHA-256)
Official releases are signed with the same certificate so Android can verify authenticity and update in place without losing saved trips:

```text
F6:C1:62:D2:D2:BB:D9:9B:F2:0D:E7:F1:28:6F:39:C8:A4:76:53:B2:F0:C1:9E:7E:FD:45:9B:E3:77:0C:AC:41
```