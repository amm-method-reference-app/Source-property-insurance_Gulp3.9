# Bring-up guide (Gulp 3.9 edition)

The real Gulp was never run. **Send the first real error back** so fixes use real output.

## 1. Start the backend (verified)
```powershell
$env:PINS_DEMO_PASSWORD = '<choose a 10+ character password with letters and digits>'
./scripts/setup.ps1
./scripts/run.ps1
```
Loopback only (127.0.0.1:8085). The backend serves `web/`.

## 2. Build with the real tool (not done here)
```
npm install -g gulp          # 3.x CLI, Node of the 2015 era (UNVERIFIED which)
npm install
gulp build                   # writes web/
```

## 3. Likely failure points
gulp 3 does not run on current Node (a known incompatibility, UNVERIFIED here); `del` callback form; plugin APIs.
