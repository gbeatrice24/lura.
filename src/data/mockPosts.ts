export interface MockPost {
  id: string;
  title: string;
  content: string;
  primaryEmotion: string;
  clusterId?: number;
  echoCount?: number;
  createdAt: string;
}

export const MOCK_POSTS: MockPost[] = [
  {
    id: "mock-1",
    title: "3am thoughts",
    content:
      "I still keep the voicemail you left two years ago just so I don't forget what your laugh sounds like.",
    primaryEmotion: "sadness",
    clusterId: 0,
    echoCount: 2,
    createdAt: new Date().toISOString(),
  },
  {
    id: "mock-2",
    title: "Small win",
    content:
      "I finally set a boundary with my family today and didn't apologize for it. My hands were shaking the whole time, but I feel ten pounds lighter.",
    primaryEmotion: "joy",
    clusterId: 1,
    echoCount: 7,
    createdAt: new Date().toISOString(),
  },
  {
    id: "mock-3",
    title: "Imposter",
    content:
      "Everyone thinks I have my life together because I'm quiet, but I'm mostly just terrified of making the wrong move.",
    primaryEmotion: "fear",
    clusterId: 2,
    echoCount: 3,
    createdAt: new Date().toISOString(),
  },
  {
    id: "mock-4",
    title: "Starting over",
    content:
      "Booked a one-way ticket to a city where I know zero people. First time in years I actually can't wait for Monday.",
    primaryEmotion: "excitement",
    clusterId: 1,
    echoCount: 7,
    createdAt: new Date().toISOString(),
  },
  {
    id: "mock-5",
    title: "Unspoken",
    content:
      "I forgave you so I could move on, not because what you did was okay.",
    primaryEmotion: "anger",
    clusterId: 0,
    echoCount: 2,
    createdAt: new Date().toISOString(),
  },
  {
    id: "mock-6",
    title: "Deleted draft",
    content:
      "I typed out a whole birthday message for you, read it back three times, and locked my phone instead.",
    primaryEmotion: "sadness",
    clusterId: 0,
    echoCount: 2,
    createdAt: new Date().toISOString(),
  },
  {
    id: "mock-7",
    title: "Fake smile",
    content:
      "Sat through a whole meeting nodding politely while someone took credit for the project I stayed up two nights finishing.",
    primaryEmotion: "anger",
    clusterId: 2,
    echoCount: 3,
    createdAt: new Date().toISOString(),
  },
  {
    id: "mock-8",
    title: "Quiet morning",
    content:
      "Made coffee, sat by the open window, and didn't check my phone for an entire hour. Forgot how peaceful that feels.",
    primaryEmotion: "joy",
    clusterId: 1,
    echoCount: 7,
    createdAt: new Date().toISOString(),
  },
  {
    id: "mock-9",
    title: "Playing it safe",
    content:
      "I keep putting off applying for the role I actually want because failing feels scarier than staying stuck.",
    primaryEmotion: "fear",
    clusterId: 2,
    echoCount: 3,
    createdAt: new Date().toISOString(),
  },
  {
    id: "mock-10",
    title: "Plot twist",
    content:
      "Sent an application way out of my league on a whim. Just got the interview invite and my heart hasn't slowed down since.",
    primaryEmotion: "excitement",
    clusterId: 1,
    echoCount: 7,
    createdAt: new Date().toISOString(),
  },
];
