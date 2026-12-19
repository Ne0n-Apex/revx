<p align="center">
  <img src="icon.png" width="128" alt="Revx app icon">
</p>

# Revx

**Your ride. Your display.**  
A configurable iPhone dashboard for compatible motorcycle displays, by **Neon Apex**.

[Website](https://ne0n-apex.github.io/revx/) · [Installation & source](https://ne0n-apex.github.io/revx/source.html) · [AltStore source](https://ne0n-apex.github.io/revx/source.json) · [Data & permissions](https://ne0n-apex.github.io/revx/data.html) · [Download checksums](https://ne0n-apex.github.io/revx/checksums.txt)

## What Revx does

- **Four dashboard layouts:** Driving, Custom, Sport, and Track.
- **Revx Track:** a cyan instrument layout with a large GPS speed dial, calibrated phone lean, map, turn guidance, weather, and ride information.
- **Navigation:** destination search, alternative route previews, turn guidance, distance, and estimated arrival.
- **Automatic rerouting:** recalculates from your current GPS position after a confirmed departure from the planned route.
- **Customizable information:** GPS speed, compass, phone lean estimate, weather, wind speed, wind direction, clock, and supported music information.
- **Personal layouts:** arrange dashboard elements and save up to three custom Sport presets.
- **Screen Mirror:** send available iPhone screen content to a compatible display over its Wi-Fi connection.
- **Ride history:** review recorded routes, distance, duration, and average speed, organized by day and retained for 30 days.
- **Display preferences:** mph or km/h, day and night layouts, resolution, and refresh-rate options.

Feature availability depends on permissions, service access, your phone, and display compatibility. A phone lean estimate depends on mounting and calibration.

## Requirements

- An iPhone running **iOS 17 or later**.
- A compatible Wi-Fi display and its pairing information. Support is not guaranteed for every display or firmware version.
- **AltStore Classic** or another compatible signing tool to install the IPA.
- Location permission for navigation and GPS information.
- Internet access for destination searches, route calculation, rerouting, and optional online services.

Background dashboard updates depend on the active location session, your settings, and iOS permissions.

## Install

1. Set up [AltStore Classic](https://faq.altstore.io/altstore-classic/how-to-install-altstore-macos) if it is not already installed.
2. Open the [Revx website](https://ne0n-apex.github.io/revx/) on your iPhone and tap **Add to AltStore**.
3. Install Revx with its **Screen Mirror app extension included**.
4. While parked, open the display’s pairing screen, scan its QR code in Revx, and join the display’s Wi-Fi network.
5. Choose your dashboard and tap **Display on bike**.

For manual source entry, use:

```text
https://ne0n-apex.github.io/revx/source.json
```

The IPA requires signing; downloading or tapping the file alone does not install it. With a free Apple account, apps normally need to be refreshed every seven days. See [AltStore’s getting-started guide](https://faq.altstore.io/altstore-classic/your-altstore).

## Screen mirroring

1. Open **Screen Mirror** in Revx and prepare the connection.
2. Select **Revx Screen Mirror** in the system sharing prompt.
3. Leave **Microphone off** and select **Start Sharing** or **Start Broadcast**.
4. Confirm the picture appears on the display before switching apps.

Choosing **Photos** starts a normal screen recording; it does not send video to the display. If Revx is absent from the service list, check that the signing tool retained the broadcast extension.

Revx sends video only through this connection. Protected content and lock-screen behavior are controlled by iOS and the app being displayed.

## Updates

New releases are published through the same AltStore source. Open **My Apps** in AltStore, check for updates, and select **Update** when a new Revx release appears.

**Refresh All** renews app signing; it does not by itself mean a new Revx version has been installed. Check the version shown in Revx after updating. See [how source updates work](https://faq.altstore.io/developers/updating-apps).

<!-- latest-release:start -->
### Latest release — 0.8.18 (55) · December 18, 2026

- End Ride now clears the GPS track and lap display. With GPS active, a saved circuit appears within 40 meters and disappears beyond 100 meters. Your history stays saved.
- Review session results and see total completed laps for each start/finish line.
- Preview and share reports as PNG or PDF. The track name, date and outline are off by default.
- Automatic day and night mode follows local sunrise and sunset. Customize Sport colors for each mode and undo layout edits.
- Check GPS, ride recording and lap status in Track Settings.
- Removed Add from Photos from Track images & maps. Saved images and map snapshots remain available.

Physical-device testing is still needed.
<!-- latest-release:end -->

## Troubleshooting & feedback

| Problem | What to check |
| --- | --- |
| No update appears | Confirm the source address above is added, then check again in AltStore. |
| Screen recording starts instead of mirroring | Select **Revx Screen Mirror**, not **Photos**, and keep the broadcast extension when signing. |
| A new route cannot be calculated | Check GPS and internet access. Revx retries after a failed request. |
| The display is not connecting | Check pairing details, display Wi-Fi, and Local Network permission. |
| Music information is missing | Check the selected player and any required music permission or authorization. |

Report problems through [GitHub Issues](https://github.com/Ne0n-Apex/revx/issues). Include the Revx version, iOS version, what happened, and the steps that caused it. Review exported logs before sharing and remove passwords, pairing QR codes, precise locations, and other personal information.

## About this repository

This repository contains the Revx download website, AltStore source feed, and packaged testing releases. It does not contain the iPhone app’s Swift source code.

Revx is an independent testing project. Configure the dashboard while parked and follow local road rules.
