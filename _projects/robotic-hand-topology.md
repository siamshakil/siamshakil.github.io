---
title: "Topology-optimized robotic arm"
order: 4
year: 2019
status: "Topology optimization"
tags: ["Topology optimization", "SIMP", "Robotics", "FEA"]
excerpt: "The upper arm of an industrial robot, redesigned with SIMP topology optimization: 40% lighter than the baseline in simulation. The robot was designed to drill soil and collect a sample without changing attachments."
evidence: "Simulation"
summary: "A robot arm redesigned with topology optimization: 40% lighter than the baseline in simulation. Designed to drill soil and collect the sample without changing attachments."
image: /assets/images/projects/robotic-hand-arm.webp
image_small: /assets/images/projects/robotic-hand-arm-900.webp
image_alt: "Render of an orange industrial robot arm with an organic, cut-out upper arm"
image_w: 1257
image_h: 944
---

{% include figure.html name="robotic-hand-arm" w="1257" h="944" eager=true alt="Render of an orange industrial robot arm with an organic, cut-out upper arm" %}

The goal was to take weight out of the arm of an industrial robot while keeping it stiff. The robot was designed
for two jobs, **drilling soil and extracting a sample**, without changing attachments.

The optimized arm came out **40% lighter** than the baseline design in simulation.

{% include figure.html name="robotic-hand-topology" w="1400" h="1045" alt="Three renders: the complete robot, the solid baseline arm and the optimized arm with large openings" points="590,520,500,330,Baseline arm: solid;1010,560,930,330,Optimized arm: material kept along the load paths;185,395,320,200,Optimized arm fitted to the robot" caption="Before and after, with the complete robot behind." %}

## How the shape was found

I used **SIMP** (Solid Isotropic Material with Penalization), a method that gives each finite element a density
between empty and solid and removes material where it adds little stiffness. It looks for the stiffest shape within
a set amount of material.

## What the result does and does not show

The 40% is a mass saving at the design stage. SIMP optimizes stiffness, so it does not prove strength on its own.
Peak stress and fatigue need separate checks before an arm like this is made.
