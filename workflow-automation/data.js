// Everything that changes as the tank moves forward lives here.
const UPDATED = '29 December 2026';

// Every time an agent ran on the tank, in order. "min" is agent time in minutes.
// "aligned" pictures share the 2000 model's camera, so the old tank can be laid over them.
const RUNS = [
  { stage: 'brief', name: 'Brief', img: 'r0', min: 7.2, tokens: 2.2, share: 0.1,
    did: 'A research agent measured this 955-triangle original, including how far the gun lifts, and listed every place where the original and the design sheets disagree. The real tank works out at 6.80 × 4.71 × 3.13 m.',
    next: 'Those disagreements went to a person as short questions, with pictures. Nothing was modeled until they were answered.' },
  { stage: 'blockout', name: 'Blockout, round 1', img: 'r2', min: 18.2, tokens: 5.6, share: 0.2, aligned: true,
    did: 'The whole tank in simple shapes, for size, proportion and movement.',
    next: 'Sent back. The pockets around the hull guns were ragged, and the deck had no clean edge.' },
  { stage: 'blockout', name: 'Blockout, round 2', img: 'r3', min: 13.5, tokens: 9.0, share: 0.4, aligned: true,
    did: 'The two weak areas were rebuilt. The gun and turret were tested in 45 positions without touching anything.',
    next: 'Approved by a person, at 39,624 triangles.' },
  { stage: 'detail', name: 'Detail, round 1', img: 'r4', min: 21.7, tokens: 15.6, share: 0.7, aligned: true,
    did: 'Seams, vents, hatches, drilled gun sleeves and separate track links, all modeled. It came to 1,007,734 triangles.',
    next: 'Good overall, but sent back. The covers behind the hull guns looked like loose fins, and the deck edges, rear panels and gun block needed rebuilding.' },
  { stage: 'detail', name: 'Detail, round 2', img: null, min: 2.6, tokens: 2.5, share: 0.1,
    did: 'Two instructions in the director’s prompt contradicted each other. The agent noticed, changed nothing and asked.',
    next: 'Under three minutes lost. Guessing would have cost a full round, and maybe the approved work.' },
  { stage: 'detail', name: 'Detail, round 3', img: 'r6', min: 23.6, tokens: 18.2, share: 0.8, aligned: true,
    did: 'Proper gun covers, sharper deck edges and new rear panels, at 1,185,692 triangles. All 45 gun positions still clear.',
    next: 'Approved, with two small corrections carried into the next stage instead of spending another round.' },
  { stage: 'gamemesh', name: 'Game mesh, round 1', img: 'r7', min: 22.2, tokens: 16.0, share: 0.7, aligned: true,
    did: 'The same tank tidied into 264 parts and 1,096,763 triangles, with correct pivots and a flat layout for paint.',
    next: 'It looks finished, but it isn’t approved yet. About 40% of the hull and skirt space in the flat layout goes to surfaces nobody will see, so there is a round 2.' },
];

// The seven stages, in the order the director has to follow. "state" is where the tank is: done, now or later.
// Stages the tank hasn't reached borrow a picture of the trooper at the same point.
const STAGES = [
  { id: 'brief', name: 'Brief', state: 'done', title: 'Decide what to build before anyone builds it',
    why: 'An agent measures the original, lists every part and what moves, and finds where the references disagree. Nothing gets modeled yet.',
    who: 'The research agent. It only reads.',
    look: 'Are the sizes worked out from the original? Are the open questions ones that would change the design?',
    skip: 'Every gap gets filled with a guess, and each agent guesses differently.' },
  { id: 'blockout', name: 'Blockout', state: 'done', title: 'Get the big shapes right while they’re cheap to change',
    why: 'The whole thing in plain, simple shapes, at its real size, with the moving parts already in place. No bolts and no color that matters.',
    who: 'The Blender agent.',
    look: 'Does the outline match the original from the front, side and back? Do the moving parts clear everything?',
    skip: 'A wrong proportion turns up later, and every bolt and seam built on top of it has to be made again.' },
  { id: 'detail', name: 'Detail', state: 'done', title: 'Add what you’d notice up close',
    why: 'Seams, bolts, vents and panel gaps, modeled as real shapes instead of painted on. The approved outline doesn’t change.',
    who: 'The Blender agent.',
    look: 'Specks, gaps and floating bits, which are often a broken part. Anything approved that moved by accident.',
    skip: 'Paint has to fake everything, and the model looks flat as soon as the player walks up to it.' },
  { id: 'gamemesh', name: 'Game mesh', state: 'now', title: 'Turn a good model into one a game can use',
    why: 'A mesh is the net of triangles a model is made of. Here it’s split into named parts that turn around the right points, kept within its triangle budget, and unfolded flat like a paper box so there’s somewhere to paint.',
    who: 'The Blender agent.',
    look: 'Wrap it in a checkerboard. Even squares mean paint will land evenly. Then check how much of the flat layout is wasted.',
    skip: 'Paint smears and stretches, and doors, wheels and guns swing around the wrong point.' },
  { id: 'materials', name: 'Materials', state: 'later', title: 'Make steel look like steel',
    why: 'Color, shine and wear, saved as picture files called textures that Unreal can read. Clean first, then the dirt and scratches.',
    who: 'The Blender agent.',
    look: 'Does bare steel still read as metal in warm light? Is the wear where things really rub?',
    skip: 'Paint the dirt first and it hides wrong colors underneath.',
    img: 'ex_materials', alt: 'The trooper’s uniform, brand new on the left and worn on the right',
    from: 'The trooper’s uniform showed why clean comes first. Three mistakes appeared at once, and under dust they would have been blamed on the dust.' },
  { id: 'unreal', name: 'Unreal', state: 'later', title: 'See it where players will see it',
    why: 'The finished files go into the game engine. Materials are put back together there and checked in the game’s own light.',
    who: 'The Unreal agent.',
    look: 'Is it as bright as it was in Blender? Is it lit from all four sides, not only the front?',
    skip: 'It looks right in Blender and wrong in the game, and nobody finds out until the end.',
    img: 'ex_unreal', alt: 'The trooper’s leather pack in Unreal, almost black on the left and corrected on the right',
    from: 'The trooper arrived in Unreal almost black. His gloves were about a tenth as bright as they had been in Blender.' },
  { id: 'final', name: 'Final', state: 'later', title: 'Put it beside the original and be honest',
    why: 'Old and new, side by side, at the same size and from the same camera. Then the director writes down what it learned for the next model.',
    who: 'The director and a person do the judging.',
    look: 'Would someone who played the original recognize it at once? Which flaws are being accepted on purpose?',
    skip: 'Small faults get waved through one at a time, and the next model repeats them.',
    img: 'ex_final', alt: 'The trooper from 2000 on the left and the rebuilt one on the right',
    from: 'The trooper beside his original. He isn’t finished either, but this is the comparison that decides it.' },
];

// What the gate script checks before it starts an agent, in order, and why the check exists.
const CHECKS = [
  ['Has anyone said stop?', 'One word from a phone ends the work. Nothing starts again until a person approves it.'],
  ['Is there 15 GB free on the drive?', 'The home PC got down to 2 GB while the trooper was being built.'],
  ['Is the stage before this one closed?', 'Stages go in order. For now, a person closes every one of them.'],
  ['Are there tries left?', 'Three rounds a stage, then it has to ask. The trooper’s face took four. More of the same correction is rarely the answer.'],
  ['Are there runs left today?', 'Twelve a day. Agents left alone can use up a week’s allowance quietly. More runs need a person’s say-so.'],
  ['Do the prompt and pictures exist?', 'A missing reference gets replaced by a guess.'],
  ['Is anyone else using that program?', 'Two agents in the same Blender file would undo each other’s work.'],
];

const SAY = [
  ['Status', 'It lists every stage, who is working and how many runs are left today.'],
  ['New asset: a supply crate. Start with the brief.', 'It writes the first prompt and sends the research agent.'],
  ['Yes, approve the blockout.', 'Your phone asks you to confirm. That tap is the approval. Saying nothing never counts as yes.'],
  ['The deck edge looks soft. Send it back.', 'It finds the cause, writes a correction and uses one more round.'],
  ['Allow 6 more runs today.', 'The limit goes up after you confirm, and goes back to normal tomorrow.'],
  ['Stop.', 'It ends the running agents first and asks questions afterwards.'],
];

// How much the director may close by itself. One letter per stage, y when a person closes it.
const LEVELS = [
  ['Learn', 'yyyyyyy', 'You close all seven, with a short lesson each time. The tank is here.'],
  ['Guided', 'yynnyny', 'It closes the technical stages. You keep the ones about looks.'],
  ['Batch', 'ynnnnny', 'You agree the plan and judge the result. For simple things of a kind you’ve done before.'],
];

const FILES = [
  ['CLAUDE.md', 'The director’s job description: how to run a round, what to look for and when to ask.'],
  ['agent.mjs', 'The gate. The only way to start an agent.'],
  ['config.json', 'The limits and the level. You can change it. The director can’t.'],
  ['worker-rules.md', 'Standing rules added to the end of every prompt. One of them says that stopping is a good result.'],
  ['lessons.md', 'What went wrong before. The director reads it before writing a prompt, and adds to it.'],
  ['look.py', 'Picture tools: zoom in, lay two pictures side by side, measure a color.'],
  ['runs', 'A folder with every prompt, report and picture, plus a one-page handoff for each model.'],
];

const LIMITS = [
  ['Unreal’s Nanite draws only the detail the screen can show', 'So bolts, seams and vents are modeled for real, not faked in a texture. The ceiling is 2 million triangles.'],
  ['Nanite can’t draw see-through surfaces', 'So glass and lamps are kept as separate pieces from the start.'],
  ['A tank is stiff, and a soldier bends', 'The trooper stays near 178,000 triangles. His whole surface has to be recalculated as he moves, and several of him share the screen.'],
  ['Blender’s materials don’t survive the trip to Unreal', 'So materials are planned as picture files that both programs can read.'],
  ['An AI’s memory of a conversation fills up', 'Partway through the tank the director was at 75%. Decisions now go into a one-page handoff file, because a summary can drop details.'],
  ['The agents can run code on the whole PC', 'So anything that can’t be lost is backed up where they can’t reach it.'],
];
