# Animal purchase check

Two phone apps for buying dairy animals at the seller's: **Crossbred cow** (`cow/`) and **Buffalo** (`buffalo/`).
Each walks through the checks step by step, projects what the animal can earn, and gives an opening offer,
a target price and a walk-away price. English and Urdu.

## Install on iPhone
1. Open the site in Safari and tap **Crossbred cow** or **Buffalo**.
2. Tap **⋯** (More), then **Share**.
3. Tap **Add to Home Screen** (if it's missing, scroll down and tap **Edit Actions** to add it).
4. Keep **Open as Web App** on, then tap **Add**.

Each app opens full screen and works without signal. Everything you enter stays on the phone.

## Updating
The pages are built from `source/`. Run `python3 source/build.py source /tmp/out` and copy the contents of
`/tmp/out/app/` to the top of this repository. Each build changes `sw.js`, so installed apps pick up the new
version the next time they open with signal.
