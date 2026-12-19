<a href="https://aasim-t.github.io/Aasim-T/">
  <picture>
    <source media="(max-width: 640px)" srcset="https://raw.githubusercontent.com/Aasim-T/Aasim-T/main/img/blueprint-mobile.svg">
    <img width="100%" src="./img/blueprint.svg" alt="Mohammed Aasim T.A. at LICET in Chennai, India. Open the interactive trefoil knot.">
  </picture>
</a>

I’m Aasim. I study Computer Science and Engineering. I build web apps, and I’m especially interested in what happens between a model making a prediction and someone acting on it.

[Email](mailto:mohammedaasimb.e@gmail.com) · [LinkedIn](https://linkedin.com/in/mohammed-aasim-t) · [LeetCode](https://leetcode.com/u/M-Aasim/) · [3D portfolio](https://aasim-t.github.io/Aasim-T/)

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
