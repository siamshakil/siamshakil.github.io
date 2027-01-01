---
title: "Project Magpie, a folded-steel EV"
order: 1
year: 2026
status: "AI-assisted design"
tags: ["Human-AI co-design", "Package layout", "Sheet metal", "Design for manufacture"]
excerpt: "A four-seat electric car for Dhaka, designed with Claude: 209 laser-cut and folded steel parts built around the battery and drive unit of a donor car."
evidence: "Full CAD and early simulation, not built"
summary: "A four-seat electric car for Dhaka, designed with Claude. 209 laser-cut, folded steel parts carry the battery, motor and suspension of a donor car."
image: /assets/images/projects/magpie-hero.webp
image_small: /assets/images/projects/magpie-hero-900.webp
image_alt: "Folded-steel EV body on its wheels: blue floor and front, green rear, gray pillars and roof, battery in the floor"
image_w: 2000
image_h: 1333
---

{% include figure.html name="magpie-hero" w="2000" h="1333" wide=true eager=true alt="Magpie with its outer panels hidden: a folded-steel body on four wheels with the battery in the floor" points="740,650,430,800,Battery: flat in the floor;650,800,560,1000,Side sill: folded box section beside the battery;1355,432,1500,290,Pillars and roof rails: folded sections;375,255,170,150,Rear structure around the drive unit;1480,740,1650,560,Front towers above the springs;1545,1105,1760,1240,Front bumper beam and radiator" caption="Outer panels, doors, seats and glass hidden. Blue: floor and front. Green: rear. Gray: pillars and roof. Orange: adapter plates." %}

Modern car bodies are pressed in large, costly tools. Magpie asks what an electric car looks like if every body part must come from flat sheet, a laser cutter and a press brake, and
the hardest parts come from a car already on sale in Bangladesh. The name and the lifted tail of its outer shape
come from the oriental magpie-robin.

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

Dhaka traffic changed the range question. At 6.4 km/h the air conditioning, not the motor, drains the
battery. With cooling and other electrics drawing 1.8 kW, the model gives about 188 km, so 420 km is out of reach in a
jam. The city target became five 40 km commuting days between charges. That needs an average draw of 1.6 kW or less,
which has not been shown yet.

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

Claude found the problem and compared the three layouts. I approved B. It costs half a meter of turning circle and longer cables and pipes, but it is the only layout
that gives an adult usable foot room in the back.

{% include figure.html name="magpie-section" w="2000" h="700" wide=true alt="Section cut along the middle of the car, showing seats above a flat battery, the rear drive unit and the front bay" points="985,540,985,636,Battery: kept whole under a flat floor;850,567,850,636,Guard: 12 mm sandwich panel with a 12 mm gap;414,493,620,636,Rear drive unit: 230 kW;1500,505,1450,636,High-voltage cable to the front;820,490,820,370,Folded floor structure;1982,445,1920,300,Bolt-on front bumper beam" %}

## Made to be folded

Each of the 209 parts has a flat cutting file, and every bend is made on a press brake. There are no pressed
panels in the structure.

{% include figure.html name="magpie-fold" w="2000" h="790" wide=true alt="The same green steel part shown three times: flat with four bend lines, folded into a box shape, and fitted to its neighbors" points="430,566,430,330,Cut flat by laser;1010,420,1010,160,Folded along four bend lines;1547,290,1547,610,In place with its neighbors" caption="One part from flat sheet to assembly." %}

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

{% include figure.html name="magpie-sill" w="2000" h="1263" wide=true alt="Cut through the side of the car, showing the folded floor and sill beside the battery, with the guard below" points="610,370,520,160,Folded floor above the battery;1395,230,1300,80,Sill box: folded sections that overlap;1720,620,1900,1090,Zigzag insert folded to fit the outer sill;510,830,330,730,Battery;1010,765,930,570,Adapter plate at a battery mount;925,1060,925,1190,Guard: 12 mm sandwich panel with a 12 mm gap" caption="Cut through one side of the car. Every blue and gold part starts as flat sheet." %}

## Donor parts bolt on

There was no donor car to measure, so the donor shapes and hole positions are estimates.

{% include figure.html name="magpie-exploded" w="2000" h="1333" wide=true alt="Exploded view: the steel body lifted off the battery, guard, rear drive unit and front suspension, with orange adapter plates between them" points="1000,365,1400,200,Folded-steel body;1230,768,1430,710,Adapter plates between the body and donor parts;880,840,1240,930,Battery: kept whole;740,985,600,1110,Battery guard: sandwich panel;575,640,450,830,Rear drive unit and suspension;1385,1130,1500,1255,Front subframe with steering and suspension" %}

That risk is kept out of the body: 41 bolt-on adapter plates, in orange, carry every donor bolt hole. If a hole is wrong, the
fix should be a new plate, not a new body.

{% include figure.html name="magpie-joint" w="2000" h="1290" wide=true alt="Cut through a bolted joint: folded body steel, an orange adapter plate, a yellow shim and a gray donor part" points="1020,300,780,70,Folded body section with ribs;1725,470,1890,400,Weld nut: fixes the plate to the body;1050,651,860,840,Adapter plate: holds the donor bolt hole;1376,644,1640,770,Shim: sets the height;1311,652,980,980,Donor bolt: passes through an opening in the body;1300,980,1620,1030,Donor part" caption="Cut through one adapter plate joint." %}

The same plates in the full model, front and rear:

<div class="figure-pair">
{% include figure.html name="magpie-front-corner" w="1020" h="765" size="310px" alt="Front corner with a blue coil spring, wishbones, radiator and an orange adapter plate" caption="Front corner: wishbones and spring on an orange plate." %}
{% include figure.html name="magpie-rear-drive" w="1200" h="750" size="310px" alt="Rear view from below of the drive unit in its subframe, with orange plates at each mount" caption="Rear drive unit and subframe, seen from below." %}
</div>

{% include figure.html name="magpie-underbody" w="1900" h="840" wide=true alt="View of the car from below, showing the flat battery guard between the front and rear subframes" caption="From below, with the front and rear undertrays hidden: front subframe, battery guard, rear drive unit." %}

## Who did what

- **Me:** the brief and its limits, and the decisions on donor car, body type and wheelbase.
- **Claude:** the options behind those decisions, then the CAD model, parts list, flat patterns and screening
  calculations, over 26 revisions.

Claude came back with numbers and questions, and I answered them. Three of my calls changed the work:

- **Daily distance:** Claude suggested 30 km a day for the Dhaka target. I raised it to 40 km.
- **Buildable first:** I put the frame and sheet metal ahead of styling. Claude then rebuilt the body so that every
  piece is a single sheet a workshop can cut.
- **Open underbody:** I noticed that only the battery was covered from below. Revision 26 added front
  and rear undertrays, for about 8 kg.

The model is written as text, so each revision can be read and compared like an edit to a document.

## What the reviews caught

Claude reviewed its own work for safety at several stages, and each round found real faults.

- **Battery support:** in the first layout, nothing held up the 580 kg battery. It gained a bolted frame, side
  ledges, and front and rear mounts.
- **Battery position:** I had approved a layout based on the battery case alone. A rescue sheet for the donor car
  showed mounting brackets that would overlap the rear motor by about 56 mm. The battery moved 84 mm forward.
- **Front rails:** the upper rails stopped 6 mm short of the spring towers, so they carried nothing. This was the main
  cause of the low twist stiffness in the first row below.
- **Front seats:** the seat bolts ended below the seat runners and had no nuts. The holes were moved and proper bolts
  and nuts added.

<div class="sheet-table" role="region" aria-label="How the body changed" tabindex="0">
<table>
<thead><tr><th scope="col">Stage</th><th scope="col">Different sheet parts</th><th scope="col">Body and adapter plates</th><th scope="col">Twist stiffness, bare body</th></tr></thead>
<tbody>
<tr><th scope="row">First single-sheet body</th><td>162</td><td>422 kg</td><td>6 kNm per degree</td></tr>
<tr><th scope="row">After strength fixes</th><td>187</td><td>453 kg</td><td>about 13</td></tr>
<tr><th scope="row">Now, revision 26</th><td>209</td><td>493 kg</td><td>17.4, last run on revision 22</td></tr>
</tbody>
</table>
</div>

Part of the added steel is crash structure and fixings for the seats, belts and steering column.

## What the checks say

- **Cutting files:** all 209 were read back and match the model.
- **Fit:** the body and adapter plates passed an exact overlap check.
- **Strength:** the last screening, on revision 22, put four joints below the target safety factor of 1.3, the lowest
  at 0.84. They have since been reinforced by rule of thumb, but not analyzed again.
- **Twist stiffness:** about 17.4 kNm per degree for the bare body, against a target of 20.
- **Weld life:** the lowest estimate was about 70,000 km, against an aim of 300,000 km.
- **Mass:** about 2,195 kg, 95 kg over target. With four adults aboard, only about 6 kg is left for luggage under the
  donor car's loaded limit.
- **Crash:** hand estimates only. The front structure absorbs about 116 kJ, and a 50 km/h crash carries 212 to 245 kJ.

## What comes next

The project is still at the exploration stage. The commercial parts list, the bill of materials (BOM) and
the manufacturing bill of materials (MBOM) are all under review. The next step is to analyze and optimize
the chassis and mounting frames in depth, starting with the front wheelhouse and the spring tower welds.

Nothing has been built or physically tested, and the car is not road-legal.
