<a href="https://aasim-t.github.io/Aasim-T/">
  <picture>
    <source media="(max-width: 640px)" srcset="https://raw.githubusercontent.com/Aasim-T/Aasim-T/main/img/blueprint-mobile.svg">
    <img width="100%" src="./img/blueprint.svg" alt="Mohammed Aasim T.A. at LICET in Chennai, India. Open the interactive trefoil knot.">
  </picture>
</a>

I’m Aasim. I study Computer Science and Engineering. I build web apps, and I’m especially interested in what happens between a model making a prediction and someone acting on it.

[Email](mailto:mohammedaasimb.e@gmail.com) · [LinkedIn](https://linkedin.com/in/mohammed-aasim-t) · [LeetCode](https://leetcode.com/u/M-Aasim/) · [3D portfolio](https://aasim-t.github.io/Aasim-T/)

## Projects

### [Aran](https://github.com/Aasim-T/Aran)

In this drone delivery simulator, a clear drop zone at takeoff doesn’t guarantee a clear drop zone at delivery. Aran checks again before releasing the parcel.

The [Solidity policy](https://github.com/Aasim-T/Aran/blob/main/src/blackbox/ReleasePolicy.sol) ignores expired camera reports. The [demo](https://github.com/Aasim-T/Aran/blob/main/DEMO.md) shows two runs, one with a clear drop zone and one with a person in it.

### [Technoax](https://github.com/Aasim-T/Technoax)

Technoax looks for signs of manipulation in video, audio and text. For video, the [FastAPI endpoint](https://github.com/Aasim-T/Technoax/blob/main/backend-video/api/analyze_video.py) returns the risk score alongside the frame count, blur, brightness and face detections.

### [Zero-knowledge age check](https://github.com/Aasim-T/zk-age-verify)

A small experiment in keeping a birth year private. The [Circom circuit](https://github.com/Aasim-T/zk-age-verify/blob/main/circuits/ageProof.circom) checks `birthYear + 18 ≤ currentYear`. It uses fictional data and only compares years, so it can’t tell whether someone has had their birthday yet.

## Contribution skyline

[![A year of GitHub contributions drawn as a skyline. Each tower represents one day.](https://raw.githubusercontent.com/Aasim-T/Aasim-T/activity/skyline.svg)](https://aasim-t.github.io/Aasim-T/skyline.html)

Each tower is one day. I scaled the heights by the square root of the contribution count so quieter days still show up. [Pick a day in the skyline](https://aasim-t.github.io/Aasim-T/skyline.html) or [see how I built it with Three.js](https://github.com/Aasim-T/Aasim-T/blob/main/src/viewer.js).

<details>
<summary>Build the skyline and portfolio locally</summary>

The [portfolio](https://aasim-t.github.io/Aasim-T/) uses a [trefoil knot](https://github.com/Aasim-T/Aasim-T/blob/main/src/knot.js) with a custom shader. The [refresh workflow](https://github.com/Aasim-T/Aasim-T/actions/workflows/activity.yml) publishes the skyline and its daily counts to the [activity branch](https://github.com/Aasim-T/Aasim-T/tree/activity) twice a day.

To rebuild the artwork, use PowerShell with Node.js 24 and Chrome installed.

```powershell
git clone https://github.com/Aasim-T/Aasim-T.git
Set-Location Aasim-T
npm ci
npm test
npm run build
npm run poster
node src/blueprint.mjs
Start-Process .\docs\index.html
Start-Process .\docs\skyline.html
```

For a manual data refresh, use **Actions → Refresh profile graphics → Run workflow** on `main`. The workflow uses GitHub’s built-in token. For a local preview, `npm run activity` reads `GH_TOKEN` from the environment and writes to `generated/`. Calendar visibility depends on the account behind the token.

GitHub Pages publishes `docs/` on `main`. The scene bundles [Three.js](https://github.com/Aasim-T/Aasim-T/blob/main/docs/three-LICENSE.txt) and falls back to a still image without WebGL 2.

</details>
