---
title: "EV Technology & Business: A Field Guide"
updated: 2026-12-06
tags: [EV, "Tech BizDev", Reference]
excerpt: "Charging, batteries, motors, and markets - the technical and commercial fundamentals of electric mobility, with a Bangladesh lens. Updated December 2026 with 2025-26 battery prices, charging standards, and Bangladesh's new EV budget and e-rickshaw rules."
---

A working reference for the technology and the business of electric mobility - charging, batteries,
motors, and markets - read through a Bangladesh lens. Figures carry a year and a source; where a number
is an estimate or the sources disagree, it says so. Use the tabs to move between domains.

**Bangladesh in five lines (December 2026)**

- **The EV market is three-wheelers.** Over a million battery rickshaws run today; formal four-wheel EVs number in the hundreds (BRTA: 669 registered EVs, May 2026).
- **Policy turned in 2026.** Total tax on imported EV cars up to $25k fell from 93% to 64% for FY27, according to the revenue board's (NBR) tables. The budget also proposed cutting the tax on chargers from 39.75% to zero; October's e-rickshaw rules make registration mandatory in city corporations.
- **Charging is the bottleneck.** Somewhere between 14 and 112 public stations exist, depending on the count, against a 1,200-station target for 2030.
- **LFP is the default chemistry** - cheapest pack ($81/kWh average in 2025), tolerant of heat, no cobalt. Sodium-ion is next to watch.
- **The case is strongest in commercial fleets**, where running costs dominate - but financing and battery quality decide who wins.

<div class="evk">
<div class="evk-head">
  <span class="evk-eyebrow">// Interactive Reference · updated Dec 2026</span>
  <h2 class="evk-title">EV Tech &amp; Business</h2>
  <p class="evk-sub">Charging · Batteries · Motors · Markets · Bangladesh focus</p>
</div>

<div class="evk-tabs" role="tablist" aria-label="Field guide sections">
  <button class="evk-tab active" role="tab" id="evk-tab-charging" aria-controls="evk-charging" aria-selected="true" data-tab="charging">Charging</button>
  <button class="evk-tab" role="tab" id="evk-tab-battery" aria-controls="evk-battery" aria-selected="false" tabindex="-1" data-tab="battery">Battery</button>
  <button class="evk-tab" role="tab" id="evk-tab-motors" aria-controls="evk-motors" aria-selected="false" tabindex="-1" data-tab="motors">Motors</button>
  <button class="evk-tab" role="tab" id="evk-tab-markets" aria-controls="evk-markets" aria-selected="false" tabindex="-1" data-tab="markets">Markets (BD)</button>
  <button class="evk-tab" role="tab" id="evk-tab-numbers" aria-controls="evk-numbers" aria-selected="false" tabindex="-1" data-tab="numbers">Quick Numbers</button>
</div>

<!-- CHARGING -->
<section class="evk-panel active" id="evk-charging" role="tabpanel" aria-labelledby="evk-tab-charging">
  <h3 class="evk-h3">Charging modes (IEC, 230/400 V)</h3>
  <div class="evk-cards">
    <div class="evk-card a"><span class="evk-lbl">Mode 2 · AC socket</span><span class="evk-val">2.3-3.7 kW</span><span class="evk-cs">230 V household socket, in-cable protection · 10-20 hr · US "Level 1"</span></div>
    <div class="evk-card b"><span class="evk-lbl">Mode 3 · AC wallbox</span><span class="evk-val">7.4-22 kW</span><span class="evk-cs">7.4 kW single-phase, 11-22 kW three-phase 400 V · 3-8 hr · US "Level 2"</span></div>
    <div class="evk-card c"><span class="evk-lbl">Mode 4 · DC fast</span><span class="evk-val">50-350 kW</span><span class="evk-cs">CCS2 / GB/T · 20-80% in 20-40 min</span></div>
    <div class="evk-card d"><span class="evk-lbl">Megawatt · DC</span><span class="evk-val">up to 1.5 MW</span><span class="evk-cs">BYD Flash Charging, 1,500 kW per connector (2026) · 5-10 min top-up</span></div>
  </div>

  <h3 class="evk-h3">Connector standards</h3>
  <div class="evk-scroll"><table class="evk-table">
    <tr><th>Standard</th><th>Type</th><th>Typical max</th><th>Regions</th><th>Status</th></tr>
    <tr><td><b>CCS2</b></td><td>AC+DC combo</td><td>350 kW</td><td>Europe, India, BD</td><td><span class="evk-bdg g">Global standard</span></td></tr>
    <tr><td><b>NACS (SAE J3400)</b></td><td>AC+DC</td><td>350 kW+</td><td>North America</td><td><span class="evk-bdg g">New NA standard</span></td></tr>
    <tr><td><b>CCS1</b></td><td>AC+DC combo</td><td>350 kW</td><td>North America</td><td><span class="evk-bdg r">Being replaced by NACS</span></td></tr>
    <tr><td><b>CHAdeMO</b></td><td>DC only</td><td>400 kW (spec)</td><td>Japan</td><td><span class="evk-bdg r">Declining</span></td></tr>
    <tr><td><b>GB/T</b></td><td>AC+DC</td><td>250 kW (2015 spec)</td><td>China</td><td><span class="evk-bdg p">China dominant</span></td></tr>
    <tr><td><b>Type 2 (Mennekes)</b></td><td>AC (DC in CCS2)</td><td>43 kW AC</td><td>Europe, BD</td><td><span class="evk-bdg g">EU AC standard</span></td></tr>
  </table></div>
  <div class="evk-callout"><b>Bangladesh:</b> CCS2 + Type 2 is the direction, following the EU and India. Most imported cars (Hyundai, BYD) use CCS2; Chinese three-wheelers use GB/T or proprietary connectors.</div>

  <h3 class="evk-h3">AC vs DC charging</h3>
  <div class="evk-scroll"><table class="evk-table">
    <tr><th>Parameter</th><th>AC (Mode 2/3)</th><th>DC fast (50-150 kW)</th><th>DC ultra-fast (&gt;150 kW)</th></tr>
    <tr><td>Converter location</td><td>In vehicle (on-board charger)</td><td>In charger (off-board)</td><td>In charger (off-board)</td></tr>
    <tr><td>Installed cost (indicative)*</td><td>$500-3,000</td><td>$25,000-60,000</td><td>$80,000-250,000+</td></tr>
    <tr><td>Battery stress</td><td>Low</td><td>Medium-High</td><td>High (thermal-critical)</td></tr>
    <tr><td>Use case</td><td>Overnight home / fleet depot</td><td>Destination, depot</td><td>Highway, transit hub</td></tr>
  </table></div>
  <p class="evk-note">* Western installed-cost ranges; Chinese hardware is markedly cheaper. Treat as orders of magnitude, not quotes.</p>
  <div class="evk-callout amber"><b>Payback depends on use and margin.</b> Simple payback = installed cost ÷ (energy sold per day × margin per kWh × 365). Illustration, not market data: a $40,000 charger earning $0.05 per kWh pays back in about 22 years at 100 kWh a day and about 4.4 years at 500 kWh a day, before maintenance and financing.</div>

  <h3 class="evk-h3">Charging business models</h3>
  <div class="evk-bm"><span class="evk-bm-t">CPO - own &amp; operate</span><span class="evk-bm-b">Own the chargers and sell energy at a margin over the grid rate. Most capital-intensive: needs grid connection, permits, land. In Bangladesh the charging tariff is set by BERC and the operator cannot change it, which caps the margin. <i>Tesla Supercharger, Ionity, BYD Flash.</i></span></div>
  <div class="evk-bm"><span class="evk-bm-t">EVSE manufacturer / distributor</span><span class="evk-bm-b">Sell hardware to CPOs, fleets, property owners; margin grows with service add-ons (warranty, OCPP back-end, maintenance). Bangladesh's FY27 budget proposed zero tax on chargers. <i>ABB, Webasto, Star Charge.</i></span></div>
  <div class="evk-bm"><span class="evk-bm-t">Charging-as-a-Service (CaaS)</span><span class="evk-bm-b">Provider funds and owns the hardware; the host gets installation plus a revenue share. Removes the host's capital barrier - a fit for malls, hotels and fuel stations.</span></div>
  <div class="evk-bm"><span class="evk-bm-t">Fleet energy management (software)</span><span class="evk-bm-b">Charging-management and fleet software: load balancing, scheduling, billing. Recurring revenue. <i>ChargePoint, Monta, Virta.</i></span></div>
  <div class="evk-bm"><span class="evk-bm-t">Battery swap / battery-as-a-service</span><span class="evk-bm-b">Rider pays per swap or by subscription; the operator owns the battery, taking it out of the vehicle price. Hard part: standardizing packs across vehicle makers. BERC is considering a separate tariff for swap stations. <i>Tiger New Energy (BD, three-wheelers), Gogoro, NIO.</i></span></div>
  <div class="evk-bm"><span class="evk-bm-t">Bidirectional charging (V2G / V2H)</span><span class="evk-bm-b">Parked EVs sell power back to the grid or run a building. OCPP 2.1 (2025) and ISO 15118-20 standardize it; commercial value needs a tariff that pays for grid services - not yet in Bangladesh.</span></div>

  <div class="evk-callout amber"><b>Bangladesh grid challenge:</b> load shedding and voltage swings call for chargers with wide input tolerance and some buffering. Rooftop solar plus a stationary battery (often second-life EV packs) at depots is a practical hedge.</div>
</section>

<!-- BATTERY -->
<section class="evk-panel" id="evk-battery" role="tabpanel" aria-labelledby="evk-tab-battery">
  <h3 class="evk-h3">Battery chemistry comparison</h3>
  <div class="evk-scroll"><table class="evk-table">
    <tr><th>Chemistry</th><th>Cell energy density</th><th>Cycle life</th><th>Pack $/kWh (2025)</th><th>Safety</th><th>Best use</th></tr>
    <tr><td><b>LFP</b> (LiFePO₄)</td><td>120-180 Wh/kg</td><td>3,000-6,000+</td><td>~$81 avg (BNEF)</td><td><span class="evk-bdg g">Excellent</span></td><td>Fleet, buses, affordable cars, BD</td></tr>
    <tr><td><b>NMC</b></td><td>200-280 Wh/kg</td><td>1,500-2,000</td><td>~$128 avg (BNEF)</td><td><span class="evk-bdg a">Moderate</span></td><td>Long-range passenger cars</td></tr>
    <tr><td><b>NCA</b></td><td>220-300 Wh/kg</td><td>1,000-1,500</td><td>similar to NMC</td><td><span class="evk-bdg r">Lower</span></td><td>Premium long-range</td></tr>
    <tr><td><b>LMFP</b></td><td>160-200 Wh/kg</td><td>3,000-5,000</td><td>near LFP</td><td><span class="evk-bdg g">Good</span></td><td>Next-gen affordable</td></tr>
    <tr><td><b>Sodium-ion</b></td><td>~175 Wh/kg (CATL Naxtra)</td><td>not yet field-proven</td><td>target below LFP at scale</td><td><span class="evk-bdg g">Good</span></td><td>Low-cost cars, cold climates, storage; first cars late 2026</td></tr>
    <tr><td><b>Solid-state</b></td><td>300-500 Wh/kg*</td><td>5,000+*</td><td>$200-400+*</td><td><span class="evk-bdg g">Excellent*</span></td><td>2027-2030 commercial</td></tr>
    <tr><td><b>Lead-acid</b></td><td>30-50 Wh/kg</td><td>300-500</td><td>$50-80</td><td><span class="evk-bdg a">Moderate</span></td><td>BD battery rickshaws (today)</td></tr>
  </table></div>
  <p class="evk-note">BNEF 2025 survey: average pack across all uses $108/kWh (−8% on 2024), EV packs $99/kWh, China $84/kWh; BNEF expects about −3% in 2026. The lowest LFP cell it observed was $36/kWh (stationary storage). * Solid-state figures are targets, not production data.</p>
  <div class="evk-callout green"><b>Why LFP fits Bangladesh:</b> no cobalt, tolerant of hot, humid summers, long calendar life, and the cheapest pack. Moving battery rickshaws from lead-acid to LFP is the single biggest technical upgrade available - and battery-as-a-service is how that upfront cost gets financed.</div>

  <h3 class="evk-h3">Cell formats &amp; pack terms</h3>
  <div class="evk-pills">
    <span class="evk-pill">Cylindrical (Tesla 2170/4680)</span>
    <span class="evk-pill">Prismatic (CATL, BYD)</span>
    <span class="evk-pill">Pouch (LG, SK On)</span>
    <span class="evk-pill">Blade / LFP (BYD)</span>
    <span class="evk-pill">Sodium-ion (CATL Naxtra)</span>
    <span class="evk-pill">CTP - Cell-to-Pack</span>
    <span class="evk-pill">CTC - Cell-to-Chassis</span>
    <span class="evk-pill">SOC / SOH / DOD</span>
    <span class="evk-pill">BMS</span>
    <span class="evk-pill">C-rate</span>
  </div>

  <h3 class="evk-h3">Major cell makers</h3>
  <div class="evk-scroll"><table class="evk-table">
    <tr><th>Maker</th><th>Country</th><th>Chemistry</th><th>Bangladesh relevance</th></tr>
    <tr><td><b>CATL</b></td><td>China</td><td>LFP, NMC, LMFP, sodium-ion</td><td>Inside most Chinese EVs imported</td></tr>
    <tr><td><b>BYD</b></td><td>China</td><td>LFP Blade</td><td>BYD cars sold through a local distributor</td></tr>
    <tr><td><b>LG Energy Solution</b></td><td>Korea</td><td>NMC, NCA</td><td>Inside some imported cars</td></tr>
    <tr><td><b>Samsung SDI</b></td><td>Korea</td><td>NMC prismatic</td><td>Indirect</td></tr>
    <tr><td><b>Panasonic</b></td><td>Japan</td><td>NCA, NMC</td><td>Indirect</td></tr>
    <tr><td><b>Exide / Amara Raja</b></td><td>India</td><td>Lead-acid, LFP</td><td>Low-speed vehicle batteries</td></tr>
  </table></div>
  <p class="evk-note">Makers don't publish per-customer prices; use the BNEF averages above for costing.</p>

  <h3 class="evk-h3">Second life &amp; recycling</h3>
  <div class="evk-two">
    <div class="evk-box"><h4>Second life</h4><p>An EV pack is usually retired at about 80% state of health - still useful for stationary storage: solar buffers, depot chargers, telecom towers. LFP packs suit this best because of their cycle life.</p></div>
    <div class="evk-box"><h4>Recycling in Bangladesh</h4><p>Lead-acid recycling is largely informal and a known lead-pollution problem. Formal lithium-ion recycling is minimal. As rickshaws shift to lithium, end-of-life collection becomes a regulatory gap - and a business opportunity.</p></div>
  </div>

  <h3 class="evk-h3">Limitations</h3>
  <div class="evk-two">
    <div class="evk-box"><h4>Technical</h4><p>Thermal runaway in NMC/NCA needs active cooling, which matters in Bangladesh's heat. Fast charging above 1C accelerates degradation. Cheap lead-acid packs in rickshaws last only 1-1.5 years of daily use.</p></div>
    <div class="evk-box"><h4>Business &amp; political</h4><p>Cobalt is mostly sourced from the DRC (ESG risk). Lithium carbonate is volatile: about $80k/t in late 2022, near $10k/t in 2024-25, about ¥200k/t (~$28k) in May 2026, then back near ¥90k/t (~$12.5k) by November. CATL and BYD make over half the world's cells; tariffs in the US and EU keep rising.</p></div>
  </div>
</section>

<!-- MOTORS -->
<section class="evk-panel" id="evk-motors" role="tabpanel" aria-labelledby="evk-tab-motors">
  <h3 class="evk-h3">Motor type comparison</h3>
  <div class="evk-scroll"><table class="evk-table">
    <tr><th>Type</th><th>Efficiency</th><th>Power density</th><th>Cost</th><th>Best for</th></tr>
    <tr><td><b>PMSM</b> (permanent-magnet synchronous)</td><td>93-97%</td><td>Very high</td><td>Medium-High</td><td>Most passenger cars</td></tr>
    <tr><td><b>BLDC</b> (brushless DC)</td><td>85-95%</td><td>High</td><td>Medium</td><td>2/3-wheelers, BD battery rickshaws</td></tr>
    <tr><td><b>Induction (AC IM)</b></td><td>88-95%</td><td>Medium</td><td>Low</td><td>Secondary axles, commercial vehicles</td></tr>
    <tr><td><b>SRM</b> (switched reluctance)</td><td>88-95%</td><td>Medium</td><td>Low</td><td>Magnet-free, still niche</td></tr>
    <tr><td><b>Axial flux</b></td><td>95-98%</td><td>Extremely high</td><td>Very high</td><td>High-performance, aircraft</td></tr>
  </table></div>

  <h3 class="evk-h3">Key parameters</h3>
  <div class="evk-cards">
    <div class="evk-card a"><span class="evk-lbl">Peak power</span><span class="evk-val">1-500+ kW</span><span class="evk-cs">2-wheeler 1-10 · 3-wheeler 1-15 · car 100-500</span></div>
    <div class="evk-card c"><span class="evk-lbl">Peak torque (cars)</span><span class="evk-val">200-1,000+ Nm</span><span class="evk-cs">Full torque from standstill - the EV's core driving advantage</span></div>
    <div class="evk-card b"><span class="evk-lbl">System voltage</span><span class="evk-val">48-1,000 V</span><span class="evk-cs">BD rickshaws 48-72 V · cars 400/800 V · megawatt charging ~1,000 V</span></div>
    <div class="evk-card d"><span class="evk-lbl">Peak efficiency</span><span class="evk-val">93-97%</span><span class="evk-cs">vs combustion engine 25-35%</span></div>
  </div>

  <h3 class="evk-h3">PMSM vs BLDC vs Induction</h3>
  <div class="evk-scroll"><table class="evk-table">
    <tr><th>Parameter</th><th>PMSM</th><th>BLDC</th><th>AC Induction</th></tr>
    <tr><td>Rotor</td><td>Buried magnets (NdFeB)</td><td>Surface magnets</td><td>Squirrel cage</td></tr>
    <tr><td>Rare-earth dependency</td><td><span class="evk-bdg r">High (Nd, Dy)</span></td><td><span class="evk-bdg a">Moderate</span></td><td><span class="evk-bdg g">None</span></td></tr>
    <tr><td>Part-load efficiency</td><td>Excellent</td><td>Good</td><td>Drops off</td></tr>
    <tr><td>Cost premium</td><td>+30-50% vs induction</td><td>Moderate</td><td>Baseline</td></tr>
    <tr><td>BD three-wheeler use</td><td>Less common (cost)</td><td><span class="evk-bdg g">Dominant</span></td><td>Some imported buses</td></tr>
  </table></div>
  <div class="evk-callout amber"><b>Rare-earth risk:</b> PMSM magnets need neodymium and dysprosium, and China dominates their processing. Since April 2025 China has required case-by-case export licences for seven medium and heavy rare earths, including dysprosium; a wider October 2025 expansion was suspended until November 2026. Magnet-free designs (induction, wound-rotor, SRM) are a real sourcing hedge.</div>
</section>

<!-- MARKETS -->
<section class="evk-panel" id="evk-markets" role="tabpanel" aria-labelledby="evk-tab-markets">
  <h3 class="evk-h3">Bangladesh snapshot (2026)</h3>
  <div class="evk-cards">
    <div class="evk-card c"><span class="evk-lbl">Battery rickshaws</span><span class="evk-val">1M+ (est.)</span><span class="evk-cs">Estimates vary widely; registration mandatory in city corporations from Oct 2026</span></div>
    <div class="evk-card a"><span class="evk-lbl">Registered EVs</span><span class="evk-val">669</span><span class="evk-cs">BRTA, May 2026 - battery rickshaws not counted</span></div>
    <div class="evk-card b"><span class="evk-lbl">Tax on EV cars ≤$25k</span><span class="evk-val">93% → 64%</span><span class="evk-cs">Total tax incidence, NBR table for FY27</span></div>
    <div class="evk-card d"><span class="evk-lbl">Public charging</span><span class="evk-val">14-112</span><span class="evk-cs">Stations, depending on the count · target 1,200 by 2030</span></div>
  </div>

  <h3 class="evk-h3">Policy timeline</h3>
  <div class="evk-scroll"><table class="evk-table">
    <tr><th>When</th><th>What</th><th>Why it matters</th></tr>
    <tr><td>2021</td><td>Automobile Industry Development Policy</td><td>Aims to make most vehicles electric by 2030, as reported at the time</td></tr>
    <tr><td>2023-24</td><td>EV charging guideline (Power Division)</td><td>Charging tariff set by BERC (reported Tk 7.6-10/kWh), not by the operator</td></tr>
    <tr><td>Jun 2026</td><td>FY27 budget</td><td>EV car tax cut; zero tax on chargers proposed; e-bus/e-truck incentives to June 2030; higher taxes on fuel vehicles</td></tr>
    <tr><td>Oct 2026</td><td>E-rickshaw rules</td><td>Mandatory registration (5-year, QR plate, Tk 8-10k), BUET-standard fitness check, 12-year life, banned from highways and major bus routes</td></tr>
  </table></div>

  <h3 class="evk-h3">What's working vs failing</h3>
  <div class="evk-scroll"><table class="evk-table">
    <tr><th>Segment</th><th>Status</th><th>Why</th></tr>
    <tr><td>Battery rickshaws</td><td><span class="evk-bdg g">Working</span></td><td>Low cost, immediate fuel savings, informal financing, simple tech - now being formalised</td></tr>
    <tr><td>Battery swap (Tiger New Energy)</td><td><span class="evk-bdg g">Growing</span></td><td>Lithium packs for three-wheelers by subscription; ~$3.5M raised incl. ADB Ventures</td></tr>
    <tr><td>Passenger EVs</td><td><span class="evk-bdg a">Early</span></td><td>FY27 tax cut helps, but mostly higher-income buyers; charging is thin</td></tr>
    <tr><td>E-buses</td><td><span class="evk-bdg a">Pilot</span></td><td>Depot charging and grid stability unsolved at fleet scale; import incentives extended to 2030</td></tr>
    <tr><td>Public charging network</td><td><span class="evk-bdg r">Nascent</span></td><td>Few stations, low utilization, fixed tariff, unreliable power</td></tr>
    <tr><td>Last-mile delivery fleets</td><td><span class="evk-bdg b">Opportunity</span></td><td>High daily mileage makes the running-cost case; charging and financing are the gaps</td></tr>
  </table></div>

  <h3 class="evk-h3">Comparable markets - lessons</h3>
  <div class="evk-box"><h4>India - closest comparable</h4><p>FAME II ended in 2024; PM E-DRIVE now funds demand and public charging, targeting 72,300 public chargers by March 2028 (about 39,500 public chargers were reported by December 2025), but many sanctioned sites are not yet built. <b>Lesson:</b> start with commercial and 2/3-wheeler fleets; swapping works for small vehicles; funding announcements run well ahead of installation.</p></div>
  <div class="evk-box"><h4>Vietnam - fast mover</h4><p>VinFast built a domestic champion with state backing. Hanoi's plan to ban petrol motorbikes from the inner city in July 2026 was pushed back to January 2028 over charging and parking-land shortages. <b>Lesson:</b> a domestic champion can catalyse a market; bans slip if charging isn't ready first.</p></div>
  <div class="evk-box"><h4>Pakistan - very similar to BD</h4><p>The NEV Policy 2025-30 targets 30% of new vehicle sales as NEVs by 2030, with incentives aimed at two- and three-wheelers and a levy on petrol vehicles. FX shortages have repeatedly choked imports. <b>Lesson:</b> FX management is critical; local assembly reduces import exposure.</p></div>

  <h3 class="evk-h3">Financing</h3>
  <div class="evk-two">
    <div class="evk-box"><h4>Battery-as-a-service</h4><p>Separating the battery from the vehicle cuts the upfront price by roughly the pack's share of cost and moves battery risk to an operator who can manage it.</p></div>
    <div class="evk-box"><h4>Lease &amp; pay-per-use</h4><p>Driver-owners rarely have bank credit. Daily or weekly payments matched to earnings - collected digitally - are what made rickshaw and two-wheeler finance work in comparable markets.</p></div>
  </div>
</section>

<!-- NUMBERS -->
<section class="evk-panel" id="evk-numbers" role="tabpanel" aria-labelledby="evk-tab-numbers">
  <h3 class="evk-h3">Numbers to know</h3>
  <div class="evk-nums">
    <div class="evk-num"><span class="evk-n">$108</span><span class="evk-d">Avg Li-ion pack $/kWh, 2025 (BNEF)</span></div>
    <div class="evk-num"><span class="evk-n">$81</span><span class="evk-d">Avg LFP pack $/kWh, 2025 (BNEF)</span></div>
    <div class="evk-num"><span class="evk-n">1,500 kW</span><span class="evk-d">BYD Flash Charging per connector (2026)</span></div>
    <div class="evk-num"><span class="evk-n">OCPP 2.1</span><span class="evk-d">Current charger protocol (2025, IEC 63584-210)</span></div>
    <div class="evk-num"><span class="evk-n">97%</span><span class="evk-d">Charger uptime required by US NEVI funding rules</span></div>
    <div class="evk-num"><span class="evk-n">Tk 7.6-10</span><span class="evk-d">BD EV charging tariff per kWh (reported)</span></div>
    <div class="evk-num"><span class="evk-n">3,000-6,000</span><span class="evk-d">LFP cycle life</span></div>
    <div class="evk-num"><span class="evk-n">80%</span><span class="evk-d">State of health at which EV packs typically retire</span></div>
    <div class="evk-num"><span class="evk-n">1,200</span><span class="evk-d">BD commercial charging-station target, 2030</span></div>
  </div>

  <h3 class="evk-h3">Terminology</h3>
  <div class="evk-scroll"><table class="evk-table">
    <tr><th>Term</th><th>Meaning</th><th>Why it matters</th></tr>
    <tr><td><b>OCPP</b></td><td>Open Charge Point Protocol (charger ↔ back-end)</td><td>Lets chargers and software from different vendors work together</td></tr>
    <tr><td><b>OCPI</b></td><td>Roaming protocol between charging networks</td><td>One app or card across networks, like mobile roaming</td></tr>
    <tr><td><b>ISO 15118-20</b></td><td>Vehicle-to-charger communication</td><td>Plug &amp; Charge and two-way (V2G) charging</td></tr>
    <tr><td><b>V2G / V2H</b></td><td>Vehicle-to-grid / -home</td><td>EV battery as a grid or backup-power asset</td></tr>
    <tr><td><b>CPO / eMSP</b></td><td>Charge Point Operator / e-Mobility Service Provider</td><td>Infrastructure owner vs customer-facing layer</td></tr>
    <tr><td><b>BaaS</b></td><td>Battery-as-a-Service</td><td>Battery leased separately from the vehicle</td></tr>
    <tr><td><b>C-rate</b></td><td>Charge/discharge rate relative to capacity</td><td>Battery stress: 0.1-0.5C overnight, 2-5C fast charging</td></tr>
    <tr><td><b>TCO</b></td><td>Total Cost of Ownership</td><td>The main argument for fleet electrification</td></tr>
    <tr><td><b>EVSE</b></td><td>Electric Vehicle Supply Equipment</td><td>The proper term for "charger" hardware</td></tr>
    <tr><td><b>CKD / SKD</b></td><td>Completely / Semi Knocked Down kits</td><td>Local assembly route to lower duty</td></tr>
  </table></div>

  <h3 class="evk-h3">Illustrative 3-year cost - CNG auto-rickshaw vs battery rickshaw (BDT)</h3>
  <div class="evk-scroll"><table class="evk-table">
    <tr><th>Cost item</th><th>CNG auto-rickshaw</th><th>Battery rickshaw (lead-acid)</th></tr>
    <tr><td>Vehicle</td><td>3-4 lakh</td><td>1.5-2.5 lakh</td></tr>
    <tr><td>Energy per day</td><td>400-600 (CNG)</td><td>80-120 (grid)</td></tr>
    <tr><td>Energy, 3 years (300 days/yr)</td><td>3.6-5.4 lakh</td><td>0.7-1.1 lakh</td></tr>
    <tr><td>Battery replacements</td><td>-</td><td>2 × 30-50k = 0.6-1.0 lakh</td></tr>
    <tr><td>Maintenance, 3 years</td><td>0.6-1.2 lakh</td><td>0.15-0.3 lakh</td></tr>
    <tr><td><b>3-year total</b></td><td><b>~7-10 lakh</b></td><td><b>~3-5 lakh</b></td></tr>
  </table></div>
  <p class="evk-note">Operator-level estimates, not survey data. The two vehicles are not like-for-like: they differ in speed, capacity, legal status and routes, and CNG auto prices in Dhaka are inflated by permit scarcity. Lead-acid packs (300-500 cycles) need replacing about every 1-1.5 years of daily use; an LFP pack lasts several years but costs more upfront.</p>
  <div class="evk-callout green"><b>Bottom line:</b> in Bangladesh the EV case is strongest where vehicles run all day - rickshaws, buses, delivery fleets - and running costs dominate. The constraints are charging reliability, battery quality and financing, not technology readiness.</div>
</section>
</div>

## Sources

Figures as of December 2026. The EV car rates come from NBR's FY27 tables: 64.25% up to $25,000 and 80.175% up to $50,000. The charger, e-bus and e-truck measures are budget proposals from June 2026, and I have not confirmed the final rates. Check with NBR before importing.

<details class="sources" markdown="1">
<summary>Show all sources</summary>

- Battery prices: [BloombergNEF - pack prices fall to $108/kWh (Dec 2025)](https://about.bnef.com/insights/clean-transport/lithium-ion-battery-pack-prices-fall-to-108-per-kilowatt-hour) · [Energy-Storage.news summary](https://www.energy-storage.news/li-ion-battery-pack-prices-fell-8-since-last-year-despite-metals-prices-rising-bloombergnef-says/)
- Lithium: [Mysteel - lithium carbonate outlook (Nov 2026)](https://www.mysteel.net/analysis/5150281-lithium-carbonate-in-2027-narrowing-deficit-meets-slowing-demand-growth) · [SMM - H1 2026 review](https://news.metal.com/newscontent/103999641-smm-analysis2026-h1-lithium-carbonate-market-review-and-h2-outlook)
- Sodium-ion: [CnEVPost - CATL sodium-ion in production cars](https://cnevpost.com/2026/02/05/catl-sodium-batteries-begin-deployment-in-production-passenger-vehicles/) · [Electrek - CATL sodium-ion rollout](https://electrek.co/2026/04/22/catl-launching-sodium-ion-batteries-evs-2026/)
- Charging: [CnEVPost - BYD 1,500 kW Flash Charging](https://cnevpost.com/2026/03/05/BYD-LAUNCHES-1500-KW-CHARGER-PLANS-20000-STATIONS-YEAR-END/) · [CnEVPost - 10,000 stations](https://cnevpost.com/2026/08/28/byd-flash-charging-10000-stations/) · [Open Charge Alliance - OCPP 2.1](https://openchargealliance.org/ocpp-2-1-is-now-available/)
- Bangladesh EV car tax: [NBR - hybrid and electric vehicle rates, FY27 (PDF, Bangla)](https://nbr.gov.bd/uploads/budget_at_a_glance/Hybrid_Car_and_Electric_Vehicles_(EV)_Related.pdf)
- Bangladesh budget: [The Daily Star - tax cuts poised to boost EV market](https://www.thedailystar.net/business/economy/news/tax-cuts-poised-boost-ev-market-4201531) · [Dhaka Tribune - duty cuts](https://www.dhakatribune.com/business/412485/duty-cuts-aim-to-boost-ev-adoption-in-budget) · [TBS - EV investments on budget perks](https://www.tbsnews.net/economy/ev-investments-spark-budget-perks-1487731)
- Bangladesh e-rickshaw rules: [Dhaka Tribune](https://www.dhakatribune.com/bangladesh/423296/bangladesh-issues-new-e-rickshaw-rules-makes) · [The Daily Star](https://www.thedailystar.net/news/transport/news/battery-powered-rickshaw-registration-now-mandatory-city-corporations-highways-major-bus-routes-4310816) · [Daily Waadaa](https://www.dailywaadaa.com/bangladesh/2026/10/30/bangladesh-moves-to-formalise-e-rickshaw-sector-for-first-time-fixes-12-year-lifespan)
- Bangladesh charging and registrations: [TBS - power reliability holds back charging](https://www.tbsnews.net/node/1487776) · [Financial Express - swap-station tariff](https://thefinancialexpress.com.bd/national/govt-plans-separate-tariff-structures-for-swapping-batteries) · [Climate Home News - charging worries](https://www.climatechangenews.com/?p=84552) · [MPEMR - EV charging guideline (archived)](https://web.archive.org/web/20240602094537/https://mpemr.gov.bd/assets/uploads/various/1711872073_Electric%20Vehicle%20Charging-english.pdf) · [The Daily Star - Automobile Industry Development Policy](https://www.thedailystar.net/node/2183061) · [CarBarn - EVs in Bangladesh 2026](https://www.carbarn.com.bd/blog/navigating-the-future-the-benefits-and-challenges-of-electric-cars-in-bangladesh)
- Battery swapping: [Bloomberg - Tiger New Energy](https://www.bloomberg.com/news/articles/2024-12-17/harvard-duo-powers-bangladesh-s-rickshaws-with-battery-startup) · [Manufacturing.net - $3.5M funding](https://www.manufacturing.net/operations/news/22913679/tiger-new-energys-battery-swapping-technology-receives-35m-push)
- Rare earths: [S&P Global - supply bottlenecks in 2026](https://www.spglobal.com/energy/en/news-research/latest-news/metals/012726-rare-earth-supply-bottlenecks-set-to-persist-in-2026) · [Yahoo Finance - export pause nears expiry](https://finance.yahoo.com/markets/commodities/articles/china-rare-earth-export-pause-123614106.html)
- Comparable markets: [e-Mobility+ - India charging stations](https://emobilityplus.com/2025/12/06/india-expands-ev-ecosystem-with-39485-charging-stations-new-policy-push-under-pm-e-drive-scheme) · [electrive - India approves chargers, awaits deployment](https://www.electrive.com/2026/08/05/india-approves-chargers-awaits-deployment/) · [The Star - Hanoi ban moved to 2028](https://www.thestar.com.my/aseanplus/aseanplus-news/2026/06/16/hanoi-to-ban-substandard-petrol-powered-motorcycles-in-inner-city-from-2028) · [Business Recorder - Pakistan EV Policy 2025-30](https://www.brecorder.com/news/40368626/pakistan-launches-national-electric-vehicle-policy-2025-30)

</details>

<script>
(function () {
  var root = document.querySelector('.evk');
  if (!root) return;
  root.classList.add('evk-js'); // without JS, all panels stay visible and the tab bar is hidden

  // Fade the right edge of tables that can scroll sideways, until scrolled to the end
  function markScroll(box) {
    var more = box.scrollWidth - box.clientWidth - box.scrollLeft > 4;
    // Scrollable tables take keyboard focus, named by the heading above them
    if (box.scrollWidth - box.clientWidth > 4) {
      var h = box.previousElementSibling;
      while (h && !h.classList.contains('evk-h3')) h = h.previousElementSibling;
      box.tabIndex = 0;
      box.setAttribute('role', 'region');
      box.setAttribute('aria-label', (h ? h.textContent : 'Table') + ', scrolls sideways');
    } else {
      box.removeAttribute('tabindex');
      box.removeAttribute('role');
      box.removeAttribute('aria-label');
    }
    box.classList.toggle('has-more', more);
  }
  var boxes = Array.prototype.slice.call(root.querySelectorAll('.evk-scroll'));
  function markAll() { boxes.forEach(markScroll); }
  boxes.forEach(function (b) { b.addEventListener('scroll', function () { markScroll(b); }, { passive: true }); });
  window.addEventListener('resize', markAll);
  var tabs = Array.prototype.slice.call(root.querySelectorAll('.evk-tab'));

  function select(tab, focus) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.classList.toggle('active', on);
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
      var panel = document.getElementById(t.getAttribute('aria-controls'));
      if (panel) panel.classList.toggle('active', on);
    });
    if (focus) tab.focus();
    markAll(); // hidden panels measure 0 wide, so re-check on every switch
  }

  tabs.forEach(function (tab, i) {
    tab.addEventListener('click', function () { select(tab, false); });
    tab.addEventListener('keydown', function (e) {
      var next = null;
      if (e.key === 'ArrowRight') next = tabs[(i + 1) % tabs.length];
      else if (e.key === 'ArrowLeft') next = tabs[(i - 1 + tabs.length) % tabs.length];
      else if (e.key === 'Home') next = tabs[0];
      else if (e.key === 'End') next = tabs[tabs.length - 1];
      if (next) { e.preventDefault(); select(next, true); }
    });
  });
  markAll();
})();
</script>
