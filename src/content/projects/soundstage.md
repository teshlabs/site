---
title: SoundStage
order: 1
status: in-progress
summary: "A spatial audio renderer that works on any song and any phone, without Dolby hardware."
links:
  - label: "Try it"
    url: "https://soundstage-phi.vercel.app"
  - label: "Code"
    url: "https://github.com/danielomoteshohacks/stage-spatial-audio"
---

Spatial music today mostly needs a dedicated Dolby Atmos mix, and on Android it also needs a phone that supports Dolby. Without that, the same track plays in plain stereo. Two people can pay for the same subscription and not get the same sound.

SoundStage asks a different question: what if the music app owned the renderer? It splits a song into its parts, keeps every sound where the mix put it, and builds a scene around the listener using measured human-ear filters in a real-sounding room. The vocal, the bass and the kick stay where they are, and everything below 120 Hz passes through untouched. A fidelity check compares every render with the original.

My first versions sounded static and stuck inside the head. Version 3 is now in listening tests. Results will go up here, including the ones that fail.
