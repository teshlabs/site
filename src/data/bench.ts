/*
  Products on the bench and studies on the research plan. Both pages list them
  with the same BenchRow component, so they share one shape. The order here is
  the order they are being worked on.
*/
export interface BenchItem {
  /** Anchor on the page, so other pages can link straight to it. */
  slug: string;
  title: string;
  /** Short state word shown in the mono label column: Next, Running, Planned. */
  status: string;
  /** The one question the item answers, set larger than the body. */
  lead: string;
  body: string[];
  /** Key/value facts under the text, e.g. what it builds on. */
  meta: { key: string; value: string; href?: string }[];
}

export const products: BenchItem[] = [
  {
    slug: 'headphone-room',
    title: 'Headphone room',
    status: 'Next',
    lead: 'Hear your mix in a real room, on the headphones you already have.',
    body: [
      'Most people I know mix on headphones, because a treated room costs more than everything else in their setup put together. The trouble is that headphones lie about space. Everything sits inside your head, the low end is hard to judge, and a mix that felt wide falls apart the first time it plays on speakers.',
      'This plugin puts your headphones inside a room that sounds real, using the same rendering I built for SoundStage: measured human-ear filters and a modelled space around you. You keep working where you always work. You just stop guessing.',
    ],
    meta: [
      { key: 'Builds on', value: 'SoundStage', href: '/projects/soundstage/' },
      { key: 'Formats', value: 'VST3, AU, browser demo' },
    ],
  },
  {
    slug: 'clarity',
    title: 'Clarity',
    status: 'Planned',
    lead: 'See where your sounds are hiding each other, and fix the clash instead of turning everything up.',
    body: [
      'When two sounds fight over the same frequencies, the louder one hides the quieter one. Your ear does it automatically, and it is the reason a busy mix can feel muddy even when every part sounds fine on its own.',
      'Clarity listens to your tracks together and shows you exactly where they mask each other, moment by moment. It comes straight out of the masking work behind Masked.',
    ],
    meta: [
      { key: 'Builds on', value: 'Masked', href: '/projects/masked/' },
      { key: 'Formats', value: 'VST3, AU, browser demo' },
    ],
  },
  {
    slug: 'ear-dose',
    title: 'Ear dose meter',
    status: 'Planned',
    lead: 'A meter for your ears, not just your track.',
    body: [
      'Every meter in a session tells you about the music. None of them tell you about you. This one sits on your master and keeps count of how much sound your ears have taken in, the way a step counter keeps count of walking.',
      'When you are close to your limit for the day, it tells you, before your ears make the decision for you.',
    ],
    meta: [
      { key: 'Builds on', value: 'Beyond the Decibel', href: '/projects/beyond-the-decibel/' },
      { key: 'Formats', value: 'VST3, AU' },
    ],
  },
];

export const studies: BenchItem[] = [
  {
    slug: 'soundstage-listening',
    title: 'SoundStage listening tests',
    status: 'Running',
    lead: 'Does SoundStage sound more open than plain stereo, without changing the mix?',
    body: [
      'Version 3 of SoundStage is with listeners now. They hear the same songs in stereo and through the renderer, without being told which is which, and say what they hear.',
      'Every result goes up here, including the ones that fail.',
    ],
    meta: [{ key: 'Project', value: 'SoundStage', href: '/projects/soundstage/' }],
  },
  {
    slug: 'long-sessions',
    title: 'Ears in long sessions',
    status: 'Planned',
    lead: 'How much sound does a producer really take in over a long session, and when does it start to matter?',
    body: [
      'Beyond the Decibel explains the problem from the published research. This study measures it: real sessions, real levels and real hours, from producers here in Lagos.',
      'What it finds will shape the ear dose meter.',
    ],
    meta: [{ key: 'Area', value: 'Hearing health', href: '/research/#hearing-health' }],
  },
  {
    slug: 'speaking-to-the-room',
    title: 'Speaking to the room',
    status: 'Planned',
    lead: 'Can a call app tell when you are actually speaking to the meeting, and unmute you only then?',
    body: [
      'Muting is easy. Knowing when someone is talking to the meeting, and not to the person beside them, a driver or the noise outside, is not. It means understanding turn-taking, side talk and the way people really speak, Nigerian English included.',
      'I want to find out how far listening alone can take that, and what it would take to make it work on a cheap phone.',
    ],
    meta: [{ key: 'Area', value: 'Machine listening' }],
  },
  {
    slug: 'listening-like-a-person',
    title: 'Listening like a person',
    status: 'Planned',
    lead: 'Can a machine hear a sigh, a strained note or the feeling in a voice the way we do?',
    body: [
      'Most audio AI either recognises a song or turns speech into words. People hear far more than that. We hear a singer holding back, a sigh that means "I am tired", a breath before something important.',
      'This study asks how a machine could learn to hear those things, starting with singing.',
    ],
    meta: [{ key: 'Area', value: 'Machine listening' }],
  },
];
