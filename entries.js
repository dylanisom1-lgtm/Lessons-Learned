// One block per entry, in any order. The front page sorts them by the date in "posted".
//   posted   when it first went up. Never change this one.
//   updated  when it last changed
//   short    a few words for the timeline
//   cutout   a picture for the timeline with a see-through background, about 300 px tall
//   then/now two pictures from the entry's img folder, and "alt" describes them
//   back     the background color of those pictures
//   lessons  most useful first: the first four always show, the rest open on a click
const ENTRIES = [
  {
    folder: 'workflow-automation',
    title: 'Building a tank by remote control',
    short: 'A tank by remote control',
    posted: '2026-12-29T11:55:00-05:00',
    updated: '2026-12-29',
    about: 'One AI running the others: how the workflow is put together, what to have ready first and what it costs. The example is a tank from the same game.',
    status: 'In progress',
    cutout: 'cutout', then: 'r0', now: 'r7', back: '#828282', wide: true,
    alt: ['The tank from the original game, 955 triangles', 'The rebuilt tank so far, about 1.1 million triangles'],
    lessons: [
      'Decide which reference wins before anyone builds.',
      'Learn your tools’ limits first, then spend right up to them.',
      'Put the rules in a script, not a prompt.',
      'Two instructions that disagree cost a whole round.',
      'Save decisions in files, because conversations get shortened.',
      'Do it by hand first, then automate the part you understand.',
    ],
  },
  {
    folder: 'gunman-trooper',
    title: 'Rebuilding a 550‑triangle soldier',
    short: 'A 550‑triangle soldier',
    posted: '2026-12-28T11:11:00-05:00',
    updated: '2026-12-29',
    about: 'Directing AI agents to remake a trooper from Gunman Chronicles (2000) for Unreal Engine 5, with no 3D modeling experience.',
    status: 'In progress',
    cutout: 'cutout', then: 's0', now: 's11', back: '#dadadb',
    alt: ['The trooper from the original game, 550 triangles', 'The rebuilt trooper, 178,210 triangles'],
    lessons: [
      'Know when to stop correcting and start again a different way.',
      'Look at it in the final engine early, and from every side.',
      'Judge detail at the distance people will see it from.',
      'A hunch from someone new is worth checking.',
      'If you missed it once by eye, make it a measurement.',
      'Passing every measurement still doesn’t mean it looks right.',
      'Fix one thing at a time, and be sure it’s the thing that matters.',
      'Write down when to stop, then thank the agent that does.',
    ],
  },
];
