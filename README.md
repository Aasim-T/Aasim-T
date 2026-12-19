<a href="https://aasim-t.github.io/Aasim-T/"><img src="./hero.svg" width="100%" alt="Mohammed Aasim T.A. · Full-stack development, explainable AI and privacy · Chennai, India. Open the interactive Three.js portfolio."></a>

<p align="center">
  <a href="https://aasim-t.github.io/Aasim-T/"><img width="24%" src="./img/3d.svg" alt="View in 3D"></a>
  <a href="https://linkedin.com/in/mohammed-aasim-t"><img width="24%" src="./img/linkedin.svg" alt="LinkedIn"></a>
  <a href="mailto:mohammedaasimb.e@gmail.com"><img width="24%" src="./img/email.svg" alt="Email"></a>
  <a href="https://leetcode.com/u/M-Aasim/"><img width="24%" src="./img/leetcode.svg" alt="LeetCode"></a>
</p>

I’m **Aasim**, a Computer Science and Engineering student at **LICET, Chennai**. I build full-stack applications and explore explainable AI and privacy at hackathons. I’m especially interested in how people can check what software tells them.

<a href="https://github.com/Aasim-T?tab=repositories">
  <picture>
    <source media="(max-width: 640px)" srcset="https://raw.githubusercontent.com/Aasim-T/Aasim-T/activity/stats-mobile.svg">
    <img width="100%" src="https://raw.githubusercontent.com/Aasim-T/Aasim-T/activity/stats.svg" alt="GitHub activity over the past 365 days, active days, public repositories and a 30-day chart">
  </picture>
</a>

<a href="https://aasim-t.github.io/Aasim-T/skyline.html"><img width="100%" src="https://raw.githubusercontent.com/Aasim-T/Aasim-T/activity/skyline.svg" alt="3D contribution skyline for the past year. Each block is a day and taller blocks represent more GitHub contributions. Open the interactive 3D view."></a>

<p align="center"><a href="https://aasim-t.github.io/Aasim-T/skyline.html"><strong>Explore my contributions in 3D ↗</strong></a> · Rotate, zoom and select a day</p>

## Tech stack

<picture>
  <source media="(max-width: 640px)" srcset="https://raw.githubusercontent.com/Aasim-T/Aasim-T/main/img/stack-mobile.svg">
  <img src="./img/stack.svg" width="100%" alt="React, Next.js, TypeScript, JavaScript, Tailwind CSS, Three.js, Node.js, Express, FastAPI, Java, PostgreSQL, MongoDB, Python, TensorFlow, scikit-learn, Solidity, Hardhat and Git">
</picture>

## Selected projects

<a href="https://github.com/Aasim-T/MigrantConnect---Niral"><img width="100%" src="./img/project-1.svg" alt="MigrantConnect · Jobs and wages · Next.js and TypeScript · View source"></a>

[MigrantConnect](https://github.com/Aasim-T/MigrantConnect---Niral) helps migrant workers in Tamil Nadu find jobs that match their skills. Workers and employers can both see days worked, wages due and payments made.

<a href="https://github.com/Aasim-T/Technoax"><img width="100%" src="./img/project-2.svg" alt="Technoax · Media authenticity · FastAPI and React · View source"></a>

[Technoax](https://github.com/Aasim-T/Technoax) pairs authenticity scores with explanations so people can inspect why a model flagged a video, audio clip or text.

<a href="https://github.com/Aasim-T/sheproof"><img width="100%" src="./img/project-3.svg" alt="SheProof · File integrity · React and Solidity · View source"></a>

[SheProof](https://github.com/Aasim-T/sheproof) records a file’s hash and timestamp on the blockchain. Anyone with a copy can check whether it matches the original record.

[Browse all repositories →](https://github.com/Aasim-T?tab=repositories)

<details>
<summary>How the profile works</summary>

The [Three.js scene](https://github.com/Aasim-T/Aasim-T/blob/main/src/knot.js) wraps a tube around a trefoil curve. A shader draws strands along the surface. The SVG banner rotates a rendered frame while CSS types the introduction. Drag the knot in the [interactive version](https://aasim-t.github.io/Aasim-T/) or focus it and use the arrow keys.

The [refresh workflow](https://github.com/Aasim-T/Aasim-T/actions/workflows/activity.yml) runs twice a day. It reads GitHub’s contribution calendar and public repository count, then publishes the graphics and [daily counts](https://raw.githubusercontent.com/Aasim-T/Aasim-T/activity/calendar.json) to the [activity branch](https://github.com/Aasim-T/Aasim-T/tree/activity). A failed refresh leaves the last successful images in place.

- The activity panel and skyline use the same 365 calendar dates. The [interactive skyline](https://aasim-t.github.io/Aasim-T/skyline.html) opens on the last 90 days on small screens. Select **1 year** to see the full calendar. The repository count includes public forks.
- Each tower represents one day. Its height scales with the square root of the contribution count so quieter days remain visible.

Drag to orbit, pinch or scroll to zoom, and tap a block to see its date and contribution count. With the graph focused, use the arrow keys to step through dates and **R** to reset the view.

To rebuild the artwork, use PowerShell with Node.js 24 and Chrome installed.

```powershell
git clone https://github.com/Aasim-T/Aasim-T.git
Set-Location Aasim-T
npm ci
npm test
npm run build
npm run poster
npm run artwork
Start-Process .\docs\index.html
```

For a manual data refresh, use **Actions → Refresh profile graphics → Run workflow** on `main`. The workflow uses GitHub’s built-in token. For a local preview, `npm run activity` reads `GH_TOKEN` from the environment and writes to `generated/`. Calendar visibility depends on the account behind the token.

GitHub Pages publishes `docs/` on `main`. The scene bundles [Three.js](https://github.com/Aasim-T/Aasim-T/blob/main/docs/three-LICENSE.txt) and falls back to a still image without WebGL 2. Tech logos come from [Devicon](https://github.com/devicons/devicon) and belong to their respective owners.

</details>
