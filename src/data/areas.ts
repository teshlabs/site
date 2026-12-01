/*
  The lab's four research areas, in the owner's own wording. Used by the Home
  page index and as the section list on the Research page, so the two stay in
  step. The slug is the anchor on /research/. The body is the section text on
  the Research page.
*/
export const areas = [
  {
    slug: 'spatial-audio',
    title: 'Spatial audio',
    body: "Spatial music shouldn't depend on which phone you own. I'm working on rendering that lives inside the app, keeps the mix intact and works on any song. That work is SoundStage.",
  },
  {
    slug: 'ar-vr-sound',
    title: 'AR/VR sound',
    body: "Nothing built here yet. This is where spatial audio goes next: sound that stays fixed in the room while your head moves. I'll get here once the rendering side of SoundStage is solid.",
  },
  {
    slug: 'hearing-health',
    title: 'Hearing health',
    body: "Everyone who works with sound depends on their ears, and most of us don't protect them. Beyond the Decibel is my starting point.",
  },
  {
    slug: 'audio-dsp',
    title: 'Audio DSP',
    body: "The maths under everything else: filters, compression, analysis. I study it on my own alongside my degree, working through Kinsler's Fundamentals of Acoustics and Li and Cox's Digital Signal Processing in Audio and Acoustical Engineering.",
  },
] as const;
