---
title: "Project Magpie, an EV chassis"
order: 1
year: 2026
status: "AI-assisted design"
tags: ["Human-AI co-design", "EV Chassis", "Sheet Metal", "Packaging"]
excerpt: "A concept EV chassis designed with Claude: a laser-cut, folded and welded steel body around the battery, drive unit and suspension of a donor car."
evidence: "CAD model, not built or tested"
summary: "A folded-steel EV chassis designed with Claude. It reuses the battery, rear drive unit and suspension of a donor car, joined by bolt-on adapter plates."
image: /assets/images/projects/magpie-chassis.webp
image_alt: "Cutaway render of a four-seat EV chassis: blue folded-steel floor and front frame, green rear structure, four seats and orange adapter plates"
image_w: 1420
image_h: 947
---

![Project Magpie chassis with the outer shell and roof hidden](/assets/images/projects/magpie-chassis.webp){: width="1420" height="947"}

Magpie is a concept for a four-seat electric car. The costly parts come from a donor car, and the steel
that joins them is flat sheet that can be laser-cut, folded and welded.

The outer shell is only a placeholder for now, so these views hide it. The work is in what sits underneath.

## What comes from the donor

![Battery pack, rear drive unit, subframes, radiator and wheels without the body](/assets/images/projects/magpie-running-gear.webp){: width="1377" height="861"}

The layout is drawn around BYD Seal parts:

- **Battery:** 82.56 kWh LFP Blade pack, about 552 kg, under the floor.
- **Drive:** 230 kW rear unit with its motor and power electronics in one block.
- **Suspension, steering and brakes:** complete front and rear corners on their own subframes.

## What is new

- **Body:** folded and welded sheet steel, mostly laser-cut. The inner sills are S355MC.
- **Adapter plates (orange):** S500MC plates that carry the donor bolt holes. If a donor part changes,
  the plate should change, not the body.
- **Sills:** crash inserts run inside them, alongside the battery.
- **Battery guard:** a honeycomb-core panel under the pack.
- **Wheelbase:** 3,040 mm, with four seats.

## How AI was used

The model was built with Claude as text-based CAD. Parts, materials and processes are written as
readable code, so each change can be reviewed like an edit to a document.

## What is still open

- Nothing has been built or physically tested.
- Some donor dimensions are estimates scaled from published images. They need measuring on a real car.
- Body twist, sill bending and crash behavior need proper analysis before anyone builds it.
