# Building a tank by remote control

How a workflow with one AI directing others is put together: the references it needs, the limits of the tools, the rules it runs under and what it costs. The worked example is a tank from *Gunman Chronicles* (2000), from concept to game mesh.

**See it here:** https://dylanisom1-lgtm.github.io/Lessons-Learned/workflow-automation/

The tank isn't finished, so this page is still growing.

## Updating it

The build steps, rules and tool limits are in [`data.js`](data.js). The rest is in [`index.html`](index.html). There is no build step. Commit a change and the site updates itself.

Browsers can keep an old copy of a file for a while. After changing `style.css`, `data.js` or `app.js`, raise the `?v=` number after their names in `index.html` so nobody gets a mix of old and new.

The agents' standing rules are shared with the trooper: [`gunman-trooper/prompts/AGENTS.md`](../gunman-trooper/prompts/AGENTS.md).

## Credits

A fan project, not affiliated with the makers of *Gunman Chronicles*. The original tank belongs to its owners. The modeling and design sheets were made with AI.
