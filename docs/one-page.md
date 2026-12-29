# Scan Label Control: One-Page Note

## When to use it

At the bench, with a labelled tube in one gloved hand, to check where a sample has got to without searching through the BioLab.run app. One tap on the Control Center button opens the label scanner, and the result screen shows the sample state word (`Done`, `Running`, `Failed`, or `Queued`) and step number so it can be read in two seconds at arm's length.

## What it never shows

- Patient names or any patient detail.
- Sample names, run names, project names, or file names.
- Six-digit share codes.
- Failure messages or result values on the first view.
- A full sample ID without a deliberate hold on the reveal button. Releasing the button or switching tabs hides the ID again.

The Control Center button itself carries no run or sample data.

## Main platform limit

An iOS control (`ControlWidgetButton` with an `OpenIntent`) only launches an action. It cannot host a camera view directly, and a locked-screen capture extension (`LockedCameraCapture`) has no network or App Group access to look up a sample state, so the user must unlock the phone before scanning. Controls also require iOS 18 or later, whereas the BioLab.run iPhone app supports iOS 17.4+.

## What the trial does not prove

This project is a clickable web simulation in plain HTML, CSS, and JavaScript using made-up sample data (`DEMO-*`). It does not test a real camera, wet or gloved hands, Face ID timing, or real-world speed on an iPhone.

## Next step before building

Time five lab staff using this button flow versus scanning the same label with the built-in iPhone Camera and BioLab.run App Clip. Build the native SwiftUI widget extension only if the Control Center path is clearly faster.
