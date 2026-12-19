<a href="https://aasim-t.github.io/Aasim-T/"><img src="./hero.svg" width="100%" alt="Mohammed Aasim T.A. · Full-stack development, AI and privacy · Chennai, India. Open the interactive Three.js portfolio."></a>

<p align="center">
  <strong><a href="https://aasim-t.github.io/Aasim-T/">Explore in 3D ↗</a></strong> &nbsp; · &nbsp;
  <a href="https://linkedin.com/in/mohammed-aasim-t">LinkedIn</a> &nbsp; · &nbsp;
  <a href="mailto:mohammedaasimb.e@gmail.com">Email</a> &nbsp; · &nbsp;
  <a href="https://leetcode.com/u/M-Aasim/">LeetCode</a>
</p>

I’m **Aasim**, a Computer Science and Engineering student at LICET in Chennai. I like building applications end to end, from the database and API to the screen people use. Hackathons are where I try out new ideas.

## Selected projects

<a href="https://github.com/Aasim-T/SympoApp"><img width="100%" src="./img/project-1.svg" alt="XPLORE’26 · Next.js and Azure · View source"></a>

How do you run four college events from one app? [SympoApp](https://github.com/Aasim-T/SympoApp) reads the subdomain and routes participants to the right event, from a treasure hunt to a coding contest.

<a href="https://github.com/Aasim-T/Technoax"><img width="100%" src="./img/project-2.svg" alt="Technoax · FastAPI and React · View source"></a>

What made a model flag a piece of media? [Technoax](https://github.com/Aasim-T/Technoax) pairs authenticity scores with explanations so people can inspect the signals behind a prediction.

<a href="https://github.com/Aasim-T/zk-age-verify"><img width="100%" src="./img/project-3.svg" alt="zk-age-verify · Circom and Solidity · View source"></a>

Can someone show they’re 18 or older while keeping their birth year private? [This zero-knowledge prototype](https://github.com/Aasim-T/zk-age-verify) demonstrates the idea with fictional data and a Solidity verifier.

[Browse all repositories →](https://github.com/Aasim-T?tab=repositories)

## Tools I use

| Area | Tools |
| --- | --- |
| Interfaces | React, Next.js, TypeScript, Tailwind CSS, Three.js |
| APIs and data | Node.js, Express, FastAPI, PostgreSQL, MongoDB |
| Machine learning | Python, TensorFlow, scikit-learn, SHAP |
| Blockchain | Solidity, Hardhat, Circom, IPFS |

<details>
<summary>How I made the animated banner</summary>

The [Three.js scene](https://github.com/Aasim-T/Aasim-T/blob/main/src/knot.js) wraps a tube around a trefoil curve. A shader draws fine strands along the surface. The banner rotates a rendered frame inside an SVG. In the [live scene](https://aasim-t.github.io/Aasim-T/), drag the knot or focus it and use the arrow keys.

To rebuild it, run these commands in PowerShell with Node.js 24 and Chrome installed.

```powershell
git clone https://github.com/Aasim-T/Aasim-T.git
Set-Location Aasim-T
npm ci
npm run build
npm run poster
Start-Process .\docs\index.html
```

GitHub Pages publishes the files in `docs/` on `main`. The scene uses locally bundled [Three.js](https://github.com/Aasim-T/Aasim-T/blob/main/docs/three-LICENSE.txt) and falls back to a still image without WebGL 2.

</details>
