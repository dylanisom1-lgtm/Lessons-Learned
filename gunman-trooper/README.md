# Rebuilding a 550-triangle soldier

An interactive walkthrough of how the trooper from *Gunman Chronicles* (2000) was rebuilt for Unreal Engine 5 by directing AI agents: the stages, the mistakes, the fixes and the prompts.

**See it here:** https://dylanisom1-lgtm.github.io/Lessons-Learned/gunman-trooper/

The trooper isn't finished, so this page is still growing.

## Updating it

Nearly all of the content is in [`data.js`](data.js): the build stages, who worked on what, the small tests, the prompt breakdown and the ideas for next time. The "What went wrong" stories are in [`index.html`](index.html). There is no build step. Commit a change and the site updates itself.

Browsers can keep an old copy of a file for a while. After changing `style.css`, `data.js` or `app.js`, raise the `?v=` number after their names in `index.html` so nobody gets a mix of old and new.

To preview it on your own computer, run `python3 -m http.server` in the top folder and open http://localhost:8000/gunman-trooper/.

## The prompts

- [`prompts/trooper_prompts.md`](prompts/trooper_prompts.md): every stage prompt, in order
- [`prompts/AGENTS.md`](prompts/AGENTS.md): the agents' standing rules

## Suggest an improvement

Ideas for a better workflow are welcome. Please [open an issue](https://github.com/dylanisom1-lgtm/Lessons-Learned/issues/new).

## Credits

A fan project, not affiliated with the makers of *Gunman Chronicles*. The original character belongs to its owners. The modeling, textures and design sheet were made by AI agents (GPT-6.3 Astra through Codex), with Claude reviewing the results and writing the prompts. The head is built on Epic's MetaHuman. The fonts are Zilla Slab and Barlow, both under the SIL Open Font License.
