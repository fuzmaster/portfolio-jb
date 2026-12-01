---
title: "Arcane Broadcast"
kind: case
order: 1
featured: true
fact: "664K+ lifetime views · 2.8K+ subscribers (Nov 25, 2026)"
summary: "My YouTube channel about Commander, the Magic: The Gathering format. I pick the topics, write and narrate the scripts, edit every video, make the thumbnails, and wrote the code that builds the recurring graphics."
role: "Host, writer, editor, motion, code"
images:
  - { src: /images/web/arcane-thumb-board-wipe.jpg, alt: "Arcane Broadcast thumbnail: Wipe or Wait? with Wrath of God", w: 1280, h: 720 }
paths: [media, teams]
links:
  - { label: Watch the channel, href: "https://www.youtube.com/channel/UCT7a6QNsYYE7w4PLRP0HHLQ" }
---

<figure class="wide">
  <img src="/images/web/arcane-thumbnails.jpg" alt="Six Arcane Broadcast thumbnails: Play a Land, 10 Ramp Slots, Wipe or Wait, 6 Random Cards, 12 Cards Still Fail, and Commander in 5 Minutes" width="1800" height="678" loading="eager" />
  <figcaption>Six thumbnails from September 2026.</figcaption>
</figure>

<dl class="stats">
  <div><dt>135,861</dt><dd>views, August 10 to September 6, 2026</dd></div>
  <div><dt>1,594.8</dt><dd>watch hours in the same 28 days</dd></div>
  <div><dt>+866</dt><dd>net subscribers in the same 28 days</dd></div>
</dl>

## The goal

Make Commander videos that get the rules right and sound natural, on a schedule I can keep up with by myself.

<figure>
  <img src="/images/web/arcane-solitaire-five-checks.jpg" alt="Frame from The Solitaire Test showing five deckbuilding checks: hand, turns, commander, wipe, and finish" width="1280" height="720" loading="lazy" />
  <figcaption><strong>The lesson becomes a test.</strong> Each card names one question a player can answer during five solo turns. The same five-part tracker stays on screen while the video walks through it.</figcaption>
</figure>

**Teach something usable.** The channel covers practical Commander decisions: building decks that work, sequencing early turns, understanding interaction, and resolving unusual card rules.

**Show the evidence.** Each video shows the real card images, the exact prerequisites, the stack, the response windows, and the rule it's based on, so a player can check it at the table.

**Run every video through the same checks.** Research, scripting, narration, motion templates, thumbnails, QA, publishing, and the analytics review all run from one local project.

**Let each format do its own job.** The channel data showed practical lessons brought in the most subscribers and watch time. Combo reels were still useful for discovery, saves, and comments. So I stopped judging every video by views and planned each format around what it was good at.

## The voice

I start each script with the point I'd say to another player, then show what happens on the board. If an exception changes the answer, I keep it in. I usually end with a dry verdict. AI helps with research and production; I make the editorial calls and record the narration myself.

## The Solitaire Test

The channel's most-viewed video. It gives a Commander deck five turns on its own, with no opponents, to see what the deck can do before you buy more cards for it. This is the first 30 seconds.

<figure>
  <video controls playsinline preload="none" poster="/images/web/arcane-solitaire-poster.jpg" width="1280" height="720">
    <source src="/video/arcane-solitaire-test.mp4" type="video/mp4" />
  </video>
  <figcaption>"The Solitaire Test: Five Turns Every Commander Deck Must Survive," opening.</figcaption>
</figure>

## Code for the animation

I edit in Premiere Pro, but the animations that come back in every video are built by programs I wrote. One script builds the whole After Effects template project with the channel's timing baked in as keyframes. Another exports each piece as a Premiere Essential Graphics template, so I drop it on the timeline and change the text. The motion matches my Remotion renders frame for frame, so I never animate the same move twice.

<figure>
  <img src="/images/web/arcane-frame-trample.jpg" alt="Video frame: an 8/8 trampler attacking a 2/2 with protection, with damage assignment and a 40 life total" width="1400" height="788" loading="lazy" />
  <figcaption><strong>Keep the game state visible.</strong> Attacker, blocker, damage assignment, and life total stay in one frame while the narration explains protection versus trample.</figcaption>
</figure>

<figure>
  <img src="/images/web/arcane-frame-summoning.jpg" alt="Video frame: summoning sickness diagram showing which abilities a new creature can and cannot use" width="1400" height="788" loading="lazy" />
  <figcaption><strong>Put the exception next to the rule.</strong> A new creature can't attack or use its own tap ability, but crew and convoke can still tap it. The examples and rule references stay on screen together.</figcaption>
</figure>

## My role

Strategy, hosting, writing, thumbnails, editing, and the code. I edit in Premiere Pro with After Effects and Premiere templates, finish the audio, and track performance in YouTube Analytics. The code side is React, TypeScript, Remotion, and Node.
