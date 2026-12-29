# Lessons learned

A record of learning new things by making them: what got built, what went wrong, and what to do differently next time.

**See it here:** https://dylanisom1-lgtm.github.io/Lessons-Learned/

## How it's organized

- Each entry has its own folder, such as [`gunman-trooper`](gunman-trooper) and [`workflow-automation`](workflow-automation).
- [`entries.txt`](entries.txt) names them all, and each folder's `entry.json` holds what the front page and its timeline show.
- [`shared`](shared) holds the fonts and house style, and [`template`](template) is the starting point for new entries.
- [`AGENTS.md`](AGENTS.md) has the rules for people and AI agents working on the site.

## Working on it

There is no build step. The helper needs [Node](https://nodejs.org) 20 or newer.

```
node tools/site.mjs new <folder> "<Title>"   start an entry, as a hidden draft
node tools/site.mjs check                    check everything, and say what to fix
node tools/site.mjs look [folder]            open the pages at two sizes and take screenshots
node tools/site.mjs publish <folder> [date]  show a draft on the front page, dated today or on the day given
node tools/site.mjs updated <folder>         mark an entry as updated today
```

To browse it on your own computer, run `python3 -m http.server` in this folder and open http://localhost:8000.
