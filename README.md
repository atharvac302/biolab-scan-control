# BioLab.run Scan Label Control (Trial Mock-up)

A clickable web simulation of an iOS 18 Control Center **Scan label** button for the BioLab.run mobile app. It runs in plain HTML, CSS, and JavaScript with made-up sample data to test the two-second bench-side flow and privacy masking rules.

## Live demo and running locally

- **Live demo:** Publish this repository with GitHub Pages (root directory) once pushed to GitHub.
- **Run locally:** Serve the folder over HTTP because ES module scripts do not load via `file://`:

```bash
npx serve .
```

Then open the local URL printed by `serve` in your browser (for example `http://localhost:3000`).

## Design choices

- **Web mock-up:** Built with plain HTML, CSS, and ES modules so it requires no Mac, no paid Apple Developer account, and no build step.
- **IDs hidden by default:** Sample IDs are masked as `••••42` until the user holds **Hold to reveal ID**. Releasing the button, losing window focus, or switching browser tabs hides the ID immediately.
- **Unlock before scanning:** When the simulated phone is locked, tapping **Scan label** asks for a passcode before opening the scanner, matching iOS Lock Screen privacy and extension limits.

## Limits

- No real camera (scanning is simulated with demo label buttons and an unknown label button).
- Not a real iOS control or SwiftUI widget extension (`ControlWidgetButton` + `OpenIntent`).
- Not yet tested by lab staff with real tubes, gloves, or Face ID.
- Requires iOS 18 as a real feature, while the BioLab.run iPhone app supports iOS 17.4+.

## Next step for BioLab

Time five lab people using this Control Center flow against the iPhone Camera and BioLab.run App Clip on real sample labels. Build the native SwiftUI control only if it proves clearly faster.

## One-page summary

See [docs/one-page.md](./docs/one-page.md).

## Sources and AI use

- [BioLab.run mobile app](https://biolab.run/apps/mobile)
- [Apple: Creating controls](https://developer.apple.com/documentation/WidgetKit/Controls)
- [Apple: Creating a camera experience for the Lock Screen](https://developer.apple.com/documentation/LockedCameraCapture/Creating-a-camera-experience-for-the-Lock-Screen)

**AI use:** Implemented from the *Scan Label Control: Development Plan* specification using Antigravity to write the HTML, CSS, JavaScript modules, and documentation.
