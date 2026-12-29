// Everything that changes as the tank moves forward lives here.
const UPDATED = '29 December 2026';

// One entry per step, in order. "min" is agent time in minutes. "aligned" pictures share the 2000 model's camera.
const RUNS = [
  { name: 'Original', short: '2000', img: 'r0', title: 'The 2000 tank',
    did: 'A model from Gunman Chronicles made of 955 triangles. The bolts, vents and track links are painted on.',
    next: 'It decides the shape, size and how the gun moves. Everything after this is measured against it.',
    facts: [['Triangles', '955']] },
  { name: 'Concept', short: 'Concept', img: 'concept', title: 'The look to aim for', photo: true,
    did: 'Concept art of a desert town, with this tank on the right. Design sheets of the tank alone went with it, and both were ready before the first run.',
    next: 'Good for mood, rust and light. Not to be trusted for measurements.',
    facts: [['Ready', 'before any agent ran']] },
  { name: 'Brief', short: 'Brief', img: 'travel', min: 7.2, tokens: 2.2, share: 0.1, title: 'Measure first', wide: true,
    did: 'A research agent measured the original, including how far the gun lifts, and listed every place where the original and the design sheets disagree.',
    next: 'Those disagreements went to a person as short questions, with pictures. Nothing was modeled until they were answered.',
    facts: [['Real size', '6.80 × 4.71 × 3.13 m'], ['Gun travel', '90° up, 17° down']] },
  { name: 'Blockout, round 1', short: 'Blockout 1', img: 'r2', min: 18.2, tokens: 5.6, share: 0.2, aligned: true, title: 'The whole tank, no detail',
    did: 'Simple shapes for size, proportion and movement.',
    next: 'Sent back. The pockets around the hull guns were ragged, and the deck had no clean edge.' },
  { name: 'Blockout, round 2', short: 'Blockout 2', img: 'r3', min: 13.5, tokens: 9.0, share: 0.4, aligned: true, title: 'Clean pockets, crisp deck',
    did: 'Same tank with the two weak areas rebuilt. The gun and turret were tested in 45 positions without touching anything.',
    next: 'Approved by a person.', facts: [['Triangles', '39,624']] },
  { name: 'Detail, round 1', short: 'Detail 1', img: 'r4', min: 21.7, tokens: 15.6, share: 0.7, aligned: true, title: 'Real bolts, real holes',
    did: 'Seams, vents, hatches, drilled gun sleeves and separate track links, all modeled.',
    next: 'Good overall, but sent back. The covers behind the hull guns looked like loose fins, and the deck edges, rear panels and gun block needed rebuilding.',
    facts: [['Triangles', '1,007,734']] },
  { name: 'Detail, round 2', short: 'Stopped', img: null, min: 2.6, tokens: 2.5, share: 0.1, title: 'The agent refused, correctly',
    did: 'Two instructions in the director’s prompt contradicted each other. The agent noticed, changed nothing and asked.',
    next: 'Under three minutes lost. Guessing would have cost a full round, and maybe the approved work.' },
  { name: 'Detail, round 3', short: 'Detail 3', img: 'r6', min: 23.6, tokens: 18.2, share: 0.8, aligned: true, title: 'The weak spots, rebuilt',
    did: 'Proper gun covers, sharper deck edges and new rear panels. All 45 gun positions still clear.',
    next: 'Approved, with two small corrections carried into the next stage instead of spending another round.',
    facts: [['Triangles', '1,185,692']] },
  { name: 'Game mesh, round 1', short: 'Game mesh', img: 'r7', min: 22.2, tokens: 16.0, share: 0.7, aligned: true, title: 'Ready for a game, almost',
    did: 'The same tank tidied into 264 parts, with correct pivots and a flat layout for paint.',
    next: 'It looks finished, but it isn’t approved yet. The flat layout shows about 40% of the hull and skirt space going to surfaces nobody will see, so there is a round 2.',
    facts: [['Triangles', '1,096,763'], ['Parts', '264']] },
];

// What the gate script refuses to do, and where each rule came from.
const RULES = [
  ['One agent per program', 'Two agents in the same Blender file would undo each other’s work. The trooper was built on this rule too.'],
  ['Stages go in order, and a person closes each one', 'The director can recommend. It can’t approve on its own until it’s trusted with more.'],
  ['Three tries, then ask', 'The trooper’s face took four. More of the same correction is rarely the answer.'],
  ['12 runs a day', 'Agents left alone can use up a week’s allowance quietly. More runs need a person’s say-so.'],
  ['No new run below 15 GB of free disk', 'The home PC got down to 2 GB free while the trooper was being built.'],
  ['The director can’t edit the rules', 'A limit it could raise for itself isn’t a limit.'],
];

const LIMITS = [
  ['Unreal’s Nanite draws only the detail the screen can show', 'So bolts, seams and vents are modeled for real, not faked in a texture. The ceiling is 2 million triangles.'],
  ['Nanite can’t draw see-through surfaces', 'So glass and lamps are kept as separate pieces from the start.'],
  ['A tank is stiff, and a soldier bends', 'The trooper stays near 178,000 triangles. His whole surface has to be recalculated as he moves, and several of him share the screen.'],
  ['Blender’s materials don’t survive the trip to Unreal', 'So materials are planned as picture files that both programs can read.'],
  ['An AI’s memory of a conversation fills up', 'Partway through the tank the director was at 75%. Decisions now go into a one-page handoff file, because a summary can drop details.'],
  ['The agents can run code on the whole PC', 'So anything that can’t be lost is backed up where they can’t reach it.'],
];
