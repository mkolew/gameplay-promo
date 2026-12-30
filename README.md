<p align="center">
  <img src="assets/hero.svg" alt="A film strip with an opener, a gameplay frame and a closing card, cut on the beats of a music waveform" width="400">
</p>

<h1 align="center">gameplay-promo</h1>

<p align="center"><i>Real gameplay, cut on the beat.</i></p>

<p align="center">
  A Claude Code skill that films a game you already have and cuts it into a promo video —
  a cinematic opener, real gameplay, and a closing card, scored to music with the cuts on the beat.
</p>

## What it produced

🔊 Turn the sound on: the cuts follow the music.

https://github.com/user-attachments/assets/d7da3e7b-9969-4262-a088-3f4ee579d7b4

**[The Last Space Voyager 3D](https://spacevoyager3d.kolev.work)**. Every frame came out of the running
game: the opener is a scene added to the project for the film, the gameplay is five short runs flown by
an autopilot, each with a different ship and further into the game, and the track was already in the repo.

## Install

```text
/plugin install gameplay-promo --marketplace mkolew/gameplay-promo
```

Or from the [mkolew marketplace](https://github.com/mkolew/ai): `/plugin install gameplay-promo --marketplace mkolew/ai`.

Then `/gameplay-promo`, or just ask for a trailer or a gameplay video.

## What it makes

1. **A staged opener**, up to 10 seconds — the main character alone, drawn far larger than it ever
   is in play, doing one thing that ends in motion. Rendered by the game itself, so it cannot look
   like a different product.
2. **Gameplay**, sampled out of **one long played take**. You play for two or three minutes; it cuts
   four six-second windows spread across the session, so the film shows the game getting harder
   rather than one slice of one difficulty.
3. **A closing card** — the title screen or logo, which usually needs no new code at all.
4. **One music track**, chosen by you from what is already in the project, playing from its first
   second to the last frame.

Segments join with a dip through black — the standard way to say "later, same game" without a
caption. Cuts land on the beat when the track has one.

Nothing is recreated in HTML, and there is no stock footage. A promo that shows something the player
will not see is worse than no promo, because the first review says so.

## What it needs

`ffmpeg` and `ffprobe` on PATH, and Node 24. Nothing else: no Python, no beat-detection library, no
video framework. Tempo is found with ffmpeg's own audio filters.

## What it may change in your game

Most projects cannot yet film themselves. The skill checks, proposes, and **waits for you**:

| Capability           | Why                                                                          |
| -------------------- | ---------------------------------------------------------------------------- |
| A way to write video | without it there is no promo                                                 |
| A film mode          | hides control chrome — key legends, touch pads, pause and fullscreen buttons |
| An opener scene      | optional; there is a fallback that uses your title screen instead            |

Those are changes to your game, and the skill will not make them uninvited. Everything it adds
defaults to off — a flag that is false unless passed, a scene nothing loads — so a player's build
behaves identically, and the lot reverts in one commit.

[`references/engine-recipes.md`](skills/gameplay-promo/references/engine-recipes.md) has the
concrete how, per engine. **Godot 4 is the only one verified**; Unity, Unreal and web/canvas are
written from documented features and say so.

## Scripts

| Script                   | What it does                                                                                                                |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------------- |
| `scripts/find-music.mjs` | lists the audio already in a project, longest first, with tempo. Collapses the copies game repos keep in each engine's tree |
| `scripts/film.mjs`       | runs each shot command and verifies what came back — resolution, duration, and whether the middle frame is black            |
| `scripts/beats.mjs`      | tempo and beat grid, using ffmpeg alone                                                                                     |
| `scripts/edit.mjs`       | samples the windows, joins them, lays the music under, encodes                                                              |

The beat detector is tested against synthetic click tracks at known tempos.

Development: `pnpm validate` (format and verify) and `pnpm test` (needs ffmpeg). Also listed in the
[mkolew/ai](https://github.com/mkolew/ai) marketplace; this repo is where it lives.

## License

MIT
