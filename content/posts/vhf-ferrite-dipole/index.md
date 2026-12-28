---
title: "Building a low-profile VHF ferrite dipole"
date: 2026-12-28T10:00:00+01:00
url: /vhf-ferrite-dipole/
draft: false
showAuthor: false
tags: [Antenna Design, VHF, Ferrite, 3D Printing, NanoVNA]
summary: "I built a flat receiving antenna from ferrite, printed parts and copper tape, then took it outside to see what happened when I turned the ground plane towards the transmitter."
series: ["Antenna Design Projects"]
series_order: 2
project: vhf
repo: https://github.com/HugoTronics/Low-Profile-VHF-Ferrite-Dipole
---

## A dipole that lies flat

At 30 MHz a quarter wavelength in air is about 2.5 metres. I had a square metre of metal to work with and wanted the antenna to stay close to that surface. How much height could I trade for footprint?

I found a design in [A Low-Profile Ferrite Dipole VHF Antenna for Integrated Mast Applications](https://doi.org/10.3390/app10051642). The part I wanted to try was the way the authors fed the ferrite. Five pairs of copper strips cross the assembly. Two narrow conductors run along its length, with the coaxial feed in the middle.

![Exploded drawing showing copper above the printed frame, ferrite below it and the ground plane](exploded.png "How the four layers fit together. I shortened the depth of the plate in this drawing to make the assembly easier to see.")

## Printing the frame

The black parts do two jobs. The long sections cover the ferrites and hold them against the plate. The raised frame gives the copper a path to follow. Looking at the finished antenna, it is easy to miss that second part.

![3D-printed black frame resting on graph paper beside a caliper](bridge.jpg "A transverse bridge on the bench. Follow it down to the little mounting foot at the bottom left.")

I split the body into sections. That let me position the parts on the plate and check where the fixing tabs landed before committing to the holes. The trial fit is also where I could check the alignment of the ribs across the joints.

![Black printed sections lined up on the metal sheet on the workbench](workbench.jpg "Trial fit on the one-metre square sheet.")

## Fitting the ferrites

The ferrites went **under the black 3D-printed covers**, between the printed parts and the metal ground plane. The photo below shows the three sections being positioned. By this stage the covers already hide the material inside.

![Three black 3D-printed covers being aligned over the ferrites](housing.jpg "The closed housing before the copper went on. The fixing tabs project from the long edges.")

The published design uses 44 ferrite tiles in two layers. My notes mention MP2106-0M0 as a candidate. I have no photograph of the open housing or a final parts list to confirm the exact grade, tile count or stacking pattern I used.

## Folding the copper

I laid copper tape over the printed ribs and folded it around the corners. The close-up shows the transition from the top surface to the vertical side. Five pairs of strips run across the body and meet the two narrow tracks running down its length.

![Copper tape folded over a black 3D-printed bridge](copper.jpg "The copper follows the printed corner. The foot below it is part of the mechanical mounting.")

## Fixing the assembly to the plate

I drilled the sheet for the fixing points and secured the printed tabs with screws. The close-up shows why the tabs matter. The screw bears on the printed foot beside the copper. An electrical continuity check would still be needed to verify each copper return to the ground plane.

{{< pair a="drilling.jpg" ax="The holes in the metal sheet" ac="Hole positions on the ground plane." b="fixing.jpg" bx="A screw passing through the printed mounting tab" bc="A screw through the printed foot, beside the copper returns." >}}

I brought the coax in at the centre, perpendicular to the long axis. I held it down along the sheet so it would follow the same route when I moved the assembly.

{{< pair a="feedpoint.jpg" ax="Close view of the centre feed" ac="Where the coax meets the two tracks." b="feed.jpg" bx="Cable secured to the metal sheet" bc="The cable route to the edge of the plate." >}}

## Checking a dimension

The drawing on my bench says **487 mm** for L1. A separate sheet suggests a longer version. I had increased one transverse arm from 55 to 67.5 mm. Applying that ratio to the long tracks gives 597.7 mm.

![Full plate and VNA on the bench](assembly.jpg "The sheet measures 1 m × 1 m. Its four edges give a reference for correcting the perspective.")

After correcting for perspective, the outer bridges span about 62% of the plate width here and 63% in a [second photograph](supports.jpg). Projecting them onto the sheet gives 62–63 cm. That can overestimate the true span because the copper sits above the metal.

Using the instrument and the corner supports as additional scale references brings the estimate close to **60 cm**. I would check the ends of the tracks with a ruler before making another frame. The [calculation and original notes](https://github.com/HugoTronics/Low-Profile-VHF-Ferrite-Dipole/blob/main/docs/geometry.md) keep both dimensions on record.

## What the NanoVNA showed

I swept 1–500 MHz in 101 points on a NanoVNA-F V2. The bottom of the yellow trace drops off the grid, but the marker table at the top still gives the value.

![NanoVNA screen showing four S11 markers and a Smith chart](vna.jpg "S11 in yellow. The cyan overlay is the Smith chart. Tap the image to inspect the table.")

| Frequency | S11 | Impedance | Reflected power |
| ---: | ---: | ---: | ---: |
| 100.80 MHz | −0.57 dB | 3.94 + j59.6 Ω | 87.70% |
| 200.60 MHz | −3.10 dB | 9.10 + j8.41 Ω | 48.98% |
| 300.40 MHz | −4.66 dB | 17.2 − j26.6 Ω | 34.20% |
| 375.25 MHz | −20.36 dB | 59.8 + j3.86 Ω | 0.92% |

![Four S11 marker readings against the shaded 30–300 MHz target](s11.png "Four recorded points. The instrument did not have a marker at exactly 215 MHz.")

The best match I recorded was at **375.25 MHz**, above my 30–300 MHz target. At 200.60 MHz the mismatch corresponds to almost half the incident power being reflected at the measurement plane. S11 tells me how much comes back to the port. It cannot tell me how much of the rest is lost in the ferrite, copper and cable.

## Turning the ground plane

I started outside with the plate flat on a wooden stand. I then tried several orientations, including turning the whole assembly so that the metal sheet faced the source and the antenna sat behind it.

![Antenna lying flat on the outdoor support](field.jpg "The starting position. The coax runs over the near edge to the receiver.")

{{< pair a="generator.jpg" ax="SML03 at 215 MHz with its RF output enabled" ac="SML03 generator set to 215 MHz and 0 dBm." b="upright.jpg" bx="The antenna on its raised ground plane" bc="Plate raised during the test. This photo has no synchronized screen reading." >}}

The BB60C receiver displayed 175–225 MHz. Look two divisions from the right for the test signal. Each vertical division represents 10 dB.

{{< spectra >}}

**I remember the weakest trace, C, as the position with the ground plane facing the source.** I did not log an angle with each screen, so I cannot assign a precise orientation to A or B.

The signal in C looks almost buried. Reading the grid, the peak drops about 6 dB from A to C, while the nearby displayed background rises about 10 dB. The reference level also moves from −10 to 0 dBm. The receiver has gain, attenuation and the preamplifier on automatic. The levels are estimates from photos, accurate only to a few decibels.

The geometry gives a plausible explanation for part of the change. The metal sheet is between the dipole and the source. At 215 MHz the wavelength is about 1.39 m, so a one-metre sheet is a finite reflector. Energy can still reach the antenna around the edges and by reflections. This test does not establish a front-to-back ratio.

## What I would measure next

I would start by photographing the exposed ferrites and measuring both copper tracks. For the RF measurements I would calibrate at the feed, save the full complex sweep and add a marker at 215 MHz.

Outside, I would fix the receiver settings and keep the source, distance and polarization constant. For every angle I would save a source-off trace, a source-on trace and a reference antenna reading. That would make the front and back positions directly comparable.

[Browse the construction photos, measurement tables and Python calculations on GitHub](https://github.com/HugoTronics/Low-Profile-VHF-Ferrite-Dipole).
