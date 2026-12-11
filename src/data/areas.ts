/*
  The lab's research areas, in the owner's own wording. Used by the Home
  page index and as the section list on the Research page, so the two stay in
  step. The slug is the anchor on /research/. The body is the section text on
  the Research page.
*/
export const areas = [
  {
    slug: 'spatial-audio',
    title: 'Spatial audio',
    body: "Spatial music shouldn't depend on which phone you own. SoundStage renders it inside the app, on any song, without touching the mix.",
  },
  {
    slug: 'hearing-health',
    title: 'Hearing health',
    body: "Everyone who works with sound depends on their ears, and most of us don't protect them. Loud sessions, long hours and no breaks add up long before anyone notices.",
  },
  {
    slug: 'audio-dsp',
    title: 'Audio DSP',
    body: "The maths under everything else. Tesh Labs writes the signal processing behind every tool it makes: filtering, dynamics, convolution and spectral analysis, tuned by ear as much as by the numbers.",
  },
] as const;
