# HarmonyOS PC speech translation benchmarks

Static, self-contained performance report. Open `index.html` directly or host this directory using GitHub Pages from the `main` branch root. No backend or dependencies are required.

Chinese is the default. Use `?lang=en` for English, `#benchmark` for the data explorer, or `?lang=en#scheduling` for the English scheduling results. `report.js` contains bilingual narrative and labels; `app.js` renders the measurements from `data.js`. The waveform is a 192-bin RMS envelope of the public reference clip.

The report contains curated benchmark metrics and read-speech examples, not inference source code, model weights, raw recordings, device IDs or local paths. Download the sanitized data using the JSON button. The original reports and export script are maintained in the local demo workspace.

Results are a December 22, 2026 snapshot. All hardware NPU utilization readings are unavailable; NNRt calls and sync time are distinct from utilization. See the report for the workload, sample count and methodology.
