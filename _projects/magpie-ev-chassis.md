---
title: "Project Magpie, a folded-steel EV"
order: 1
year: 2026
status: "AI-assisted design"
tags: ["Human-AI co-design", "Package layout", "Sheet metal", "Design for manufacture"]
excerpt: "A four-seat electric car for Dhaka, designed with Claude: 209 laser-cut and folded steel parts built around the battery and drive unit of a donor car."
evidence: "Full CAD and early simulation, not built"
summary: "A four-seat electric car for Dhaka, designed with Claude. 209 laser-cut, folded steel parts carry the battery, motor and suspension of a donor car."
image: /assets/images/projects/magpie-exploded.webp
image_small: /assets/images/projects/magpie-exploded-900.webp
image_alt: "Exploded view of a folded-steel EV: blue floor and front, green rear, tan pillars, purple roof, seats, battery and drive unit"
image_w: 1994
image_h: 1080
---

{% include figure.html name="magpie-exploded" w="1994" h="1080" wide=true eager=true alt="Exploded view of the Magpie body and running gear with the outer shell hidden" points="1250,800,1330,950,Side sill: folded steel box section beside the battery;1330,548,1560,730,Orange adapter plates: the only parts that carry donor bolt holes;1480,520,1700,400,Rear drive unit from the donor car;700,350,560,250,Pillars and roof rails: folded sections;1130,265,960,130,Roof panel with cross bows;400,930,190,1000,Radiator and front bumper beam" %}

Modern car bodies are pressed in large, costly tools. Magpie asks what an electric car looks like if every body part must come from flat sheet, a laser cutter and a press brake, and
the hardest parts come from a car already on sale in Bangladesh.

<dl class="facts">
<div><dt>different sheet parts</dt><dd>209</dd></div>
<div><dt>sheet parts on the car</dt><dd>520</dd></div>
<div><dt>press-brake bends</dt><dd>696</dd></div>
<div><dt>of cut steel</dt><dd>493 kg</dd></div>
</dl>

## The brief

Design an electric car that Bangladesh's light manufacturing industry could build. That led to two rules:
reuse off-the-shelf parts wherever possible, and keep the structure simple enough to laser-cut, fold and weld.

- **For:** an owner-builder in Dhaka driving a family of four, and a workshop or student team that could
  build it again from the files.
- **Must do:** four doors, four adults, and a 120 mm speed breaker fully loaded.
- **Range:** at least 420 km on a WLTP-equivalent basis. The model gives 493 km.
- **Reuse:** the 82.56 kWh battery (kept whole), drive unit, suspension and brakes come from one mass-produced donor car. Wheels, tyres,
  front seats, lamps and windscreen are off-the-shelf.
- **Upkeep:** donor parts are production parts, so replacements can be sourced from Chinese OEMs.
- **Make:** body, doors, adapter plates, glass and trim. By mass, about 61% of the car is bought and 39% is custom-made,
  on current estimates.

Dhaka traffic changed the range question. At about 6 km/h the air conditioning, not the motor, drains the
battery, so 420 km is out of reach in a jam. The city target became five commuting days between charges. That is a target, not a result yet.

## The decision that shaped the car

A whole battery cannot be cut away for the rear passengers' feet. The choice was to cramp them or stretch
the car.

<div class="sheet-table" role="region" aria-label="Layout options" tabindex="0">
<table>
<thead><tr><th scope="col">Layout</th><th scope="col">A: donor</th><th scope="col" class="pick">B: stretched</th><th scope="col">C: ultra-low</th></tr></thead>
<tbody>
<tr><th scope="row">Wheelbase</th><td>2,920 mm</td><td class="pick">3,040 mm</td><td>2,920 mm</td></tr>
<tr><th scope="row">Height</th><td>1,395 mm</td><td class="pick">1,400 mm</td><td>1,345 mm</td></tr>
<tr><th scope="row">Rear knee angle, target 85°</th><td>64°, fail</td><td class="pick">85.5°, pass</td><td>62°, fail</td></tr>
<tr><th scope="row">Turning circle</th><td>11.4 m</td><td class="pick">11.9 m</td><td>11.4 m</td></tr>
</tbody>
</table>
</div>

I chose B. It costs half a meter of turning circle and longer cables and pipes, but it is the only layout
that gives an adult usable foot room in the back.

{% include figure.html name="magpie-section" w="2000" h="700" wide=true alt="Section cut along the middle of the car, showing seats above a flat battery, the rear drive unit and the front bay" points="1150,540,1150,636,Battery: kept whole under a flat floor;850,567,850,636,Guard: 12 mm sandwich panel with a 12 mm gap;460,500,640,636,Rear drive unit: 230 kW;1500,505,1450,636,High-voltage cable to the front;820,490,820,370,Folded floor structure;1982,445,1920,300,Bolt-on front bumper beam" %}

## Made to be folded

Each of the 209 parts has a flat cutting file, and every bend is made on a press brake. There are no pressed
panels in the structure.

<div class="sheet-table" role="region" aria-label="Steel grades" tabindex="0">
<table>
<thead><tr><th scope="col">Steel</th><th scope="col">Thickness</th><th scope="col">Different parts</th><th scope="col">On the car</th></tr></thead>
<tbody>
<tr><th scope="row">HC340LA</th><td>0.8, 1 mm</td><td>18</td><td>29</td></tr>
<tr><th scope="row">S355MC</th><td>1.5 mm</td><td>29</td><td>71</td></tr>
<tr><th scope="row">S500MC</th><td>2, 3, 4, 6 mm</td><td>155</td><td>407</td></tr>
<tr><th scope="row">S700MC</th><td>8, 12 mm</td><td>7</td><td>13</td></tr>
</tbody>
</table>
</div>

The joints are specified too: 3,647 spot welds, 1,008 plug welds and about 164 m of seam weld.

## Donor parts bolt on

There was no donor car to measure, so the donor shapes and hole positions are estimates. That risk is kept
out of the body: 41 bolt-on adapter plates, in orange, carry every donor bolt hole. If a hole is wrong, the
fix should be a new plate, not a new body.

<div class="figure-pair">
{% include figure.html name="magpie-front-corner" w="1020" h="765" size="310px" alt="Front corner with a blue coil spring, wishbones, radiator and an orange adapter plate" caption="Front corner: wishbones and spring on an orange plate." %}
{% include figure.html name="magpie-rear-drive" w="1200" h="750" size="310px" alt="Rear view from below of the drive unit in its subframe, with orange plates at each mount" caption="Rear drive unit and subframe, seen from below." %}
</div>

{% include figure.html name="magpie-underbody" w="1900" h="840" wide=true alt="View of the car from below, showing the flat battery guard between the front and rear subframes" caption="From below, with the front and rear undertrays hidden: front subframe, battery guard, rear drive unit." %}

## Who did what

- **Me:** the brief and its limits, the donor strategy, the choice of layout and the call to use a
  folded-steel body.
- **Claude:** the CAD model, parts list, flat patterns and screening calculations, over 26 revisions.

The model is written as text, so each revision can be read and compared like an edit to a document.

## What the checks say

- **Cutting files:** all 209 were read back and match the model.
- **Fit:** the body and adapter plates passed an exact overlap check.
- **Strength:** an early screening put four joints below the 1.3 target, the lowest at 0.84. They have since
  been reinforced, but not analyzed again.
- **Twist stiffness:** about 17.4 kNm per degree for the bare body, against a target of 20.
- **Weld life:** the lowest estimate was about 70,000 km, against an aim of 300,000 km.
- **Mass:** about 2,195 kg, 95 kg over target.

## What comes next

The project is still at the exploration stage. The commercial parts list, the bill of materials (BOM) and
the manufacturing bill of materials (MBOM) are all under review. The next step is to analyze and optimize
the chassis and mounting frames in depth.

Nothing has been built or physically tested, crash has only hand estimates, and the car is not road-legal.
