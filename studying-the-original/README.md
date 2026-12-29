# Studying a 2000 game before rebuilding it

A post about taking *Gunman Chronicles* (2000) apart before remaking it, and about the references that came out of it. It has two small 3D viewers: the original trooper, and one yard from the level Outpost One.

**See it here:** https://dylanisom1-lgtm.github.io/Lessons-Learned/studying-the-original/

## Updating it

The words are all in [`index.html`](index.html). There is no build step.

- [`app.js`](app.js) draws both viewers with plain WebGL and no libraries. The saved camera positions are near the bottom, under `PLACES`.
- [`data.js`](data.js) holds the shapes, movements and trapdoor timing. It was made by a script from the files published with the [project's field manual](https://github.com/dylanisom1-lgtm/Gunman_Chronicles), so don't edit it by hand.
- `img/gunman_paint.webp`, `img/map_paint.webp` and `img/map_light.webp` are the surfaces the viewers use. The other pictures are ordinary pictures.
- The level is cut to one yard, and the tops of the canyon walls are left out so you can see in.
- `Stand` in `app.js` draws the base, the drafting lines and the arrows behind each model. It uses the same camera, so they turn together.
- Without WebGL, each viewer shows a still picture instead.

The entry is dated 25 December 2026 because the director asked for that date. To show it on the front page, run `node tools/site.mjs publish studying-the-original 2026-12-25`.

The rules for the whole site are in [`AGENTS.md`](../AGENTS.md).

## Credits

A fan project, not affiliated with the makers of *Gunman Chronicles*. The trooper, robots, levels and screenshots belong to the game's owners and are shown here for study. The screenshots came from [the Valve Archive](https://valvearchive.com/Games%20%28Third-Party%29/Gunman%20Chronicles/Screenshots/), and two of them carry a "LEVEL" logo. The concept art was made with Midjourney, an AI image generator. Claude did the measuring and made the plain rebuild and this page.
