/*
  The lab's four research areas, in the owner's own wording. Used by the Home
  page index and as the section list on the Research page, so the two stay in
  step. The slug is the anchor on /research/.
*/
export const areas = [
  { slug: 'spatial-audio', title: 'Spatial audio' },
  { slug: 'ar-vr-sound', title: 'AR/VR sound' },
  { slug: 'hearing-health', title: 'Hearing health' },
  { slug: 'audio-dsp', title: 'Audio DSP' },
] as const;
