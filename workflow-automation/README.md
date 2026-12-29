# Building a tank by remote control

How the director tool works: one AI writes the prompts, runs the agents and checks their work, stage by stage, while a person says yes or no. The worked example is a tank from *Gunman Chronicles* (2000), from first measurements to game mesh.

**See it here:** https://dylanisom1-lgtm.github.io/Lessons-Learned/workflow-automation/

The tank isn't finished, so this page is still growing.

## Updating it

The stages, the tank's rounds, the gate's questions, the levels and the tool limits are in [`data.js`](data.js). When the tank reaches a new stage, change that stage's `state` and add its rounds and pictures to `RUNS`. Until then it shows [`img/tank.svg`](img/tank.svg). The rest is in [`index.html`](index.html). There is no build step. Commit a change and the site updates itself.

The page reads its two templates from [`templates`](templates), so change them there.

The rules for the whole site are in [`AGENTS.md`](../AGENTS.md).

The agents' standing rules are shared with the trooper: [`gunman-trooper/prompts/AGENTS.md`](../gunman-trooper/prompts/AGENTS.md).

## Credits

A fan project, not affiliated with the makers of *Gunman Chronicles*. The original tank belongs to its owners. The modeling, the design sheets and the director's scripts were made with AI.
