# Hey, I’m Aasim <picture><source media="(prefers-color-scheme: dark)" srcset="https://github.githubassets.com/images/icons/emoji/unicode/1f319.png"><img src="https://github.githubassets.com/images/icons/emoji/unicode/2600.png" width="23" height="23" alt=""></picture>

I’m Mohammed Aasim T.A. I build web apps, take part in hackathons, and lately I’ve been playing around with zero-knowledge proofs. One question I wanted to try in code was “Can you prove you’re 18 or older and keep your birth year private?”

### Try the age check

My prototype uses just the year. Say the verifier picks **2026**. Which of these fictional birth years would pass? Click a year to check your guess.

<details>
<summary><b>2008</b> · Right on the cutoff</summary>

**Pass.** The circuit checks whether `2008 + 18 ≤ 2026`. Equality counts. The verifier can check the proof against the public reference year while the birth year stays private.

</details>

<details>
<summary><b>2009</b> · One year later</summary>

**Too young.** The earliest qualifying reference year is **2027**. With 2026 as the reference, the circuit’s condition fails and there’s no valid proof to send.

</details>

<details>
<summary><b>1995</b> · Can the verifier tell how far over 18 I am?</summary>

**Pass.** The verifier learns the same thing as in the 2008 case: the threshold was met. How far above it I am stays private.

</details>

### A few things I’ve built

- [zk-age-verify](https://github.com/Aasim-T/zk-age-verify) is my experiment with that question. It uses fictional birth years, a Circom circuit, and a Solidity verifier.
- [SheProof](https://github.com/Aasim-T/sheproof) lets you check whether a digital evidence file has changed since it was recorded.
- [CGPA to Package](https://github.com/Aasim-T/cgpa-package-predictor) is a small Streamlit app where you can enter a CGPA and see the placement package a linear regression model predicts.

[LinkedIn](https://linkedin.com/in/mohammed-aasim-t) · [LeetCode](https://leetcode.com/u/M-Aasim/) · [Email](mailto:mohammedaasimb.e@gmail.com)
