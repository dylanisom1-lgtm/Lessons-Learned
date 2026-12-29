// Add a new entry to the top of this list. Each one needs its own folder.
const ENTRIES = [
  {
    folder: 'workflow-automation',
    title: 'Building a tank by remote control',
    about: 'Letting an AI run the other AIs: how the workflow is put together, what has to be ready before it starts, and what it costs. The example is a tank from the same game.',
    status: 'In progress. Started December 2026.',
    then: 'r0', now: 'r7',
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
    about: 'Directing AI agents to remake a trooper from Gunman Chronicles (2000) for Unreal Engine 5, with no 3D modeling experience.',
    status: 'In progress. Started December 2026.',
    pictures: ['s0', 's1', 's3', 's6', 's9'],
    alt: 'The trooper at five stages, from the original game model to the finished uniform',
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
