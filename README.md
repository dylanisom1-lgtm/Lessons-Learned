# Lessons learned

A record of learning new things by making them: what got built, what went wrong, and what to do differently next time.

**See it here:** https://dylanisom1-lgtm.github.io/Lessons-Learned/

| Entry | What it is | Status |
|---|---|---|
| [Building a tank by remote control](https://dylanisom1-lgtm.github.io/Lessons-Learned/workflow-automation/) ([files](workflow-automation)) | Workflow automation: one AI directing others, with a person approving each stage | In progress |
| [Rebuilding a 550-triangle soldier](https://dylanisom1-lgtm.github.io/Lessons-Learned/gunman-trooper/) ([files](gunman-trooper)) | Directing AI agents to remake a trooper from *Gunman Chronicles* (2000) for Unreal Engine 5 | In progress |

## Adding an entry

1. Make a folder for it with its own `index.html` and an `img` folder.
2. Add a block for it in [`entries.js`](entries.js). The notes at the top of that file explain each line. The front page and its history bar sort everything by the `posted` date, which should never change. When you update an entry, change its `updated` date instead.
3. In `index.html`, raise the `?v=` number after `entries.js` so nobody's browser keeps the old list.

There is no build step. Commit a change and the site updates itself.
