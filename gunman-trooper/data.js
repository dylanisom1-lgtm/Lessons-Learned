// Everything the page says lives here, so it can be updated without touching the layout.
const UPDATED = '29 December 2026';

// The scrubber. One entry per stage, in the order they happened.
const STAGES = [
  { name: 'Original', short: '2000', img: 's0', title: 'The 2000 model',
    did: 'The soldier is 550 triangles, wearing a texture 256 pixels wide. Most of what you see is painted on, not modeled.',
    why: 'We used it for shape, layout and color only. Smoothing or upscaling it would have kept every old limit.' },
  { name: 'Design sheet', short: 'Design', img: 's1', title: 'Decide it on paper',
    did: 'The agent drew a new front, left and back view, with callouts for the gadgets, knee guards and cap.',
    why: 'A blurry texture leaves gaps, and an agent will fill them differently every time. Settling the design first gave every later stage one thing to be judged against.' },
  { name: 'Block-out', short: 'Block-out', img: 's2', title: 'Gray shapes, no detail',
    did: 'Simple shapes set his height, outline and pose. We tested a crouch, a sprint and a two-handed aim, then moved everything onto a MetaHuman body.',
    why: 'Clothes and gear are fitted to a body. Changing the body later means refitting all of them.' },
  { name: 'Hard gear', short: 'Gear', img: 's3', title: 'Metal before cloth',
    did: 'Cap, cuffs, buckles, waist computer, knee guards and knife. Each is a separate part that follows one bone.',
    why: 'Cloth bunches above metal and hangs from buckles, so the metal has to be there first.' },
  { name: 'Body shape', short: 'Shape', img: 's4', title: 'Fix the boxy chest',
    did: 'The director thought he looked boxy. Measured against the design sheet, the jacket was 18% too wide below the armpits.',
    why: 'We asked for 15% narrower. The agent stopped to say the body underneath would not allow it, and we settled on 10%. Finding that out after sewing the sleeves would have meant redoing them.' },
  { name: 'Cloth and leather', short: 'Cloth', img: 's5', title: 'One sleeve, then the rest',
    did: 'A single gray sleeve came first. Once its folds looked like heavy wool, the jacket, trousers, boots, gloves and pack followed.',
    why: 'Cloth is where scripted modeling is weakest. If the sleeve had looked like rubber, we would have lost a sleeve and not a uniform.' },
  { name: 'Game mesh', short: 'Mesh', img: 's6', title: 'Rebuild it for a game',
    did: 'The detailed sculpt was rebuilt as clean four-sided faces, with extra lines around every joint so it can bend.',
    why: 'This is the last cheap moment to change his shape. After this, every change also breaks textures.' },
  { name: 'Texture layout', short: 'Layout', img: 's7', title: 'Wrap him in a checkerboard',
    did: 'Even squares mean paint will land evenly. The check found 396 parts, including the whole cap, with no layout at all.',
    why: 'Nothing had been painted yet, so fixing them cost very little.' },
  { name: 'Clean materials', short: 'Clean', img: 's8', title: 'Brand new, on purpose',
    did: 'Wool, twill, leather and steel with no dirt. The leather came out too orange, the jacket too purple and the metal too shiny.',
    why: 'Dirt hides wrong colors. Showing him clean first made all three mistakes obvious.' },
  { name: 'Wear', short: 'Wear', img: 's9', title: 'Then make him live in it',
    did: 'Dust, scuffs, faded wool and rust, painted where things rub, bend or collect dirt.',
    why: 'Wear depends on the materials being right. Doing it last means it can be redone without touching anything else.' },
  { name: 'In Unreal', short: 'Unreal', img: 's10', scene: true, title: 'Into the engine',
    did: '178,210 triangles standing in a gray copy of the town from the concept art, under matching light.',
    why: 'A new renderer shows new problems. He arrived far too dark, which Blender had been hiding.' },
  { name: 'Head and hair', short: 'Head', img: 's11', studio: true, title: 'One man, not two halves',
    did: 'The face and the uniform had been built apart, so the collar, cap and neck had to meet cleanly. His beard also got simpler versions for when he is far away.',
    why: 'Hair that looks right up close can turn into a black smudge at eight meters. It was checked at five distances, not one.' },
  { name: 'Walk', short: 'Walk', img: 'walk', video: true, title: 'He walks like he did in 2000',
    did: 'The original’s own walk, moved onto the new body: the same lean, the same head turns, the same weight on each step. The backpack flap and straps move a little too.',
    why: 'Stills hide what movement shows. The walk took six versions, and two of the worst faults only appeared from the side.' },
];

// Who held which tool, by round. col = first round, span = how many rounds.
const TEAM = {
  blender: { name: 'Blender agent', note: 'Uniform, gear, hair' },
  head: { name: 'Head agent', note: 'Face, skin, face rig' },
  level: { name: 'Level agent', note: 'Test scenes and light' },
};
const ROUNDS = 20;
const LANES = [
  { tool: 'Blender', jobs: [
    { who: 'blender', col: 1, span: 1, t: 'Block-out', d: 'Scale, outline and three test poses, in plain gray.' },
    { who: 'blender', col: 2, span: 1, t: 'Shotgun', d: 'Finished completely, textures included, as a test of the quality we could expect from everything else.' },
    { who: 'blender', col: 3, span: 1, t: 'Hard gear', d: 'Every rigid part, plus small libraries of buckles and studs to reuse.' },
    { who: 'blender', col: 4, span: 2, t: 'Cloth, leather, game mesh', d: 'Sleeve test, then jacket and trousers, then leather, then the rebuild for the game. Four stops for review.' },
    { who: 'blender', col: 6, span: 1, t: 'Shape fixes', d: 'Shape corrections, while the head agent worked on the face in Unreal.' },
    { who: 'blender', col: 7, span: 1, t: 'Fit cap and collar', d: 'Refitted to the new head from an export. This agent never edits the face.' },
    { who: 'blender', col: 8, span: 1, t: 'Beard and brows', d: 'MetaHuman’s own beards left a gap below the lip, so the Blender agent grew custom hair and handed it to the head agent as files.' },
    { who: 'blender', col: 9, span: 1, t: 'Texture layout', d: '396 parts without layouts, then two rounds of fixes to the cap and sleeves.' },
    { who: 'blender', col: 10, span: 1, t: 'Clean materials', d: 'Color, weave and grain only.' },
    { who: 'blender', col: 11, span: 2, t: 'Wear and export', d: 'Two rounds of wear, then packing the uniform into three meshes for Unreal.' },
  ]},
  { tool: 'Unreal', jobs: [
    { who: 'head', col: 6, span: 2, t: 'Face: four tries', d: 'Two rounds of pushing points, then a fresh start blending MetaHuman’s preset faces.' },
    { who: 'head', col: 8, span: 2, t: 'Skin and hair', d: 'Attached the custom beard: 34,075 strands, tested with 20 first.' },
    { who: 'head', col: 10, span: 1, t: 'Face rig, brows', d: 'Expressions tested, then thicker eyebrows.' },
    { who: 'head', col: 11, span: 1, t: 'Handoff note', d: 'Wrote down every asset, setting and known limit, then its session was closed for good.' },
    { who: 'level', col: 12, span: 1, t: 'Test levels', d: 'A neutral studio, and a gray town matched to the concept art’s camera and sun.' },
    { who: 'blender', col: 13, span: 1, t: 'Uniform import', d: 'The Blender agent moved into Unreal, and only once nobody else was using it.' },
    { who: 'blender', col: 14, span: 1, t: 'Head goes on', d: 'Done from the head agent’s handoff note. The gloves and steel were fixed in the same stretch.' },
    { who: 'blender', col: 15, span: 1, t: 'Hair at range', d: 'Simpler beard and hair for distance, and a second head to prove heads can be swapped.' },
    { who: 'blender', col: 16, span: 1, t: 'Rig', d: 'One skeleton for the whole uniform. The first try broke the shoulders when he raised his arms, so they were rebuilt.' },
    { who: 'blender', col: 17, span: 3, t: 'Walk: six versions', d: 'Hips, then timing, then arms, then a step backwards, then shoulders. The scowl went on along the way.' },
    { who: 'blender', col: 20, span: 1, now: true, t: 'Loose gear', d: 'The flap and straps are done. Putting the shotgun down and picking it up again is in progress.' },
  ]},
];

// Small tests that came before big jobs.
const TESTS = [
  { img: 't_gun', small: 'One shotgun', big: 'the whole character', r: 'It set the quality bar. If a hard-edged gun had not worked, cloth and faces never would have.' },
  { img: 't_sleeve', small: 'One gray sleeve', big: 'the whole uniform', r: 'Proved the agent could make heavy wool folds before it made a jacket and trousers full of them.' },
  { img: 't_hair', small: '20 hairs', big: '34,075 hairs', r: 'Position, scale and thickness often break between programs. Twenty strands were enough to prove they had not.' },
  { img: 't_check', small: 'A checkerboard', big: 'four sets of painted textures', r: 'Showed missing, stretched and badly cut areas before anyone painted on them.' },
  { img: 't_clean', small: 'Clean cloth', big: 'dirt and damage', r: 'Three mistakes showed up at once. Under dust, they would have been blamed on the dust.' },
  { img: 't_level', small: 'A gray mannequin', big: 'judging him in the scene', r: 'The light was matched to the concept art using a dummy, so nobody tuned the sun to flatter him.' },
];

const REAL_PROMPT = [
  { k: 'Say what’s settled', n: 'Opens with what is approved, so the agent does not reopen finished work.',
    t: 'The import is approved. Before the head goes on, fix one thing: he is too dark, mostly in the black leather and from behind. Work from 08.01 and save as 08.02. Keep every 07.07 and 08.01 file.' },
  { k: 'Describe it with numbers', n: '“Too dark” is an opinion. “A tenth as bright” can be checked.',
    t: 'In your comparison pictures the wool, pouch, steel and boots are roughly half as bright as in Blender. The gloves and shoulder straps are far darker than that, down to about a tenth, and so is the pack.' },
  { k: 'Offer a guess, ask for proof', n: 'The reviewer only sees pictures. The agent can open the files, so it has to test the theory before acting on it.',
    t: 'My guess is two causes: the level has little light from behind, and Blender’s bright white background was hiding leather that is painted too black. Check that guess first.' },
  { k: 'Fix the cause first', n: 'Lighting before paint. The other way round would have baked a lighting mistake into his clothes.',
    t: 'Add soft, neutral side and back light until the card reads within 15% of the front in all four directions. […] With the light fixed, lighten only what is still too dark.' },
  { k: 'Give a target', n: 'A number the agent can hit and report back.',
    t: 'Average base color to aim for, in sRGB: straps about 45, gloves about 50 to 55, pack about 60 to 65 and a warm brown.' },
  { k: 'Fence off the rest', n: 'Without this, a fix in one place tends to drift into others.',
    t: 'The pouch, boots, belt edges and steel stay as they are. […] Don’t change the shape, UVs, skeleton or head.' },
  { k: 'Ask for evidence', n: 'Before-and-after pictures from the same camera, so nobody has to take anyone’s word for it.',
    t: 'Neutral: front, left and back, each as design sheet / 08.01 / 08.02. Close-ups before and after: a glove, a shoulder strap, the pack from behind, the cap.' },
  { k: 'Stop', n: 'The most useful word in the file. Every stage ends here, and a person looks.',
    t: 'Save everything. STOP and show me.' },
];

const FACES = [
  { img: 'f0', t: 'The 2000 face', d: 'Mostly a painted texture.' },
  { img: 'f1', t: 'The target', d: 'A reference sheet to match.' },
  { img: 'f2', t: 'First try', d: 'The prompt listed strong features and never said “keep him human.” He became a caricature.' },
  { img: 'f3', t: 'Second try', d: 'Believable, but asking for “hooded” eyes made him sleepy, and the skin came out too dark and red.' },
  { img: 'f4', t: 'Third try', d: 'A fresh start, blending MetaHuman’s preset faces and adding a custom beard. Thin, arched brows still let him down.' },
  { img: 'f5', t: 'Now', d: 'Brow positions measured from the target and handed over as a picture.' },
];

const IDEAS = [
  { t: 'Set the triangle budget by role', d: 'He is as heavy as a lead character, but he is meant to appear in groups. Deciding “hero or crowd?” on day one would have capped him earlier.', s: 'Tried on the tank: its ceiling was agreed before the detail went on.' },
  { t: 'Put a rough version in the engine early', d: 'A gray block-out in Unreal in the first few rounds would have exposed the old rendering settings and the lighting difference long before the paint was finished.' },
  { t: 'Test movement before painting', d: 'Poses were checked, but only frozen ones. A rough walk cycle on the unpainted mesh would show shoulder and knee problems while they are still cheap.', s: 'Tried on the tank: its gun was tested in 45 positions as plain gray shapes.' },
  { t: 'Send pictures and numbers, not adjectives', d: '“Hooked,” “hooded” and “tanned” each cost a round. Marked-up pictures and measurements got there faster.', s: 'Tried on the tank: the first job was measuring the original.' },
  { t: 'Put the design sheet in every prompt', d: 'One texturing prompt forgot to mention it. The agent only compares against what it is told to compare against.' },
  { t: 'Let a script catch the routine mistakes', d: 'Missing layouts, parts drifting off their bone, broken heights and near-black textures can all be measured. A person’s eye is better spent on whether he looks right.', s: 'Tried on the tank: outlines are checked against the original at each stage.' },
];
