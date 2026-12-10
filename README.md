# EXS TECHNO TRACKER — website

Static GitHub Pages site. In Settings → Pages select Deploy from a branch, main, / (root). No build dependencies.

## Release gate

The public site intentionally ships with an unapproved release.json. Do not copy private source code or GitHub Actions credentials here. The installer remains locked until the owner approves a hardware-tested public release.

1. Select the exact tested immutable firmware commit. Obtain the final .ptf from its successful build and verify against SHA256SUMS for the **individual PTF**, not the ZIP.
2. Confirm the Original MK66 target, boot, audio, SD behavior, and official recovery on real hardware. Check upstream and third-party distribution license and include required notices with the binary.
3. Publish the exact PTF in firmware/ (use a binary-aware Git client; no raw BIN). Filename must start with PolyendTracker_, end with .ptf, and be no longer than 31 characters. Do not upload recovery firmware belonging to Polyend; link to the official download.
4. Update release.json only after the above checks, in the same commit as the firmware where possible. Schema:
   - approved: true
   - hardware: "tracker-original-mk66"
   - version: release label
   - filename: exact PTF basename
   - path: "firmware/" + filename
   - sha256: lowercase 64-character digest of PTF
   - bytes: exact PTF size
   - commit: 40-character source commit
   - validation: "hardware-tested"
5. Test HTTPS deployment, blocked checklist, hash mismatch, manual download, directory-picker cancellation, existing-file refusal, readback and stock recovery before announcing. Set approved to false to disable distribution controls; remove faulty public asset separately if necessary.

The browser verifies the manifest and PTF, and optionally copies to an existing Firmware directory selected by the user. It never writes the device flash or bootloader. Hardware compatibility and backup remain user confirmations, not automatic detection. SHA-256 checks integrity against the site's manifest; this is not a cryptographic signature. File System Access API availability varies; use download fallback.

Upstream: https://github.com/polyend/tracker-ce
Official updates: https://polyend.com/downloads/tracker-downloads/
Emergency recovery: https://polyend.ladesk.com/929798-How-do-I-perform-the-emergency-flashing-procedure

The landing page animation is an illustrative silent demo, not actual firmware telemetry.
