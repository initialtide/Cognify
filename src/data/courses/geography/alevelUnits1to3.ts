import { AuthoredTopicSpec } from '../shared/cieCourseBuilder';

export const ALEVEL_GEO_UNITS_1_TO_3: AuthoredTopicSpec[] = [
  {
    number: 1,
    title: 'Core Physical (Paper 1) — Hydrology & Fluvial Geomorphology',
    accentColor: '#0284C7',
    cheatSummary: 'Open drainage basin water balance (P = Q + E ± ΔS), storm hydrographs & lag time, Hjulström curve, fluvial erosion/deposition landforms, and hard vs soft flood engineering.',
    cheatFormula: 'Water Balance: P = Q + E ± ΔS | Discharge: Q = A × v (m³/s) | Hydraulic Radius: R = A / P',
    cheatHeading: 'Paper 1 Hydrology & River Processes Core',
    cheatPoints: [
      'Drainage basin = open system (inputs: precipitation; stores: interception, soil moisture, groundwater; flows: infiltration, percolation, throughflow, baseflow, overland flow; outputs: evapotranspiration, river discharge).',
      'Flashy hydrograph = short lag time, steep rising limb, high peak discharge (impermeable rock, steep slopes, intense rain, urbanisation, antecedent moisture).',
      'Hjulström curve: fine clay needs HIGH velocity to erode (cohesion) but stays suspended down to near-zero velocity; sand erodes most easily (~20 cm/s).',
      'Helicoidal flow drives lateral erosion on outer meander bends (river cliff) and deposition on inner bends (slip-off slope / point bar), evolving into oxbow lakes.',
    ],
    cheatPitfalls: [
      'Never confuse infiltration (surface → soil) with percolation (soil → underlying permeable bedrock).',
      'Always evaluate flood management across scale, cost-benefit, and downstream knock-on effects (e.g., hard embankments accelerate flood peaks downstream).',
      'Quote named case studies with dates/stats (e.g., Boscastle 2004, Bangladesh 1998/2022, River Kissimmee restoration).',
    ],
    subtopics: [
      {
        id: 'al-geo-1-1',
        code: '1.1',
        slug: '1.1-drainage-basin-systems-and-storm-hydrographs',
        title: 'Drainage Basin Systems, Water Balance & Storm Hydrographs',
        readingMinutes: 13,
        videoTitle: 'Precipitation, Water Use & Drainage Basins — Crash Course Geography #11',
        youtubeId: '68G1ikYRNxg',
        videoChannel: 'CrashCourse',
        videoDuration: '10:42',
        courseMatchSummary: '3 of 3 sections match Cambridge International A-Level Geography (9696 Paper 1)',
        cards: [
          {
            title: 'The Drainage Basin as an Open Hydrological System',
            summary: 'Water enters a basin as precipitation, moves across surface and subsurface pathways, and exits via river runoff and evapotranspiration.',
            bullets: [
              '**Water balance equation**: **P = Q + E ± ΔS** (Precipitation = Runoff/Discharge + Evapotranspiration ± Change in Soil/Groundwater Storage).',
              '**Pathways controlling speed**: overland flow (Hortonian & saturation-excess) reaches channels in minutes–hours; throughflow takes hours–days; groundwater baseflow takes weeks–years.',
              '**Soil moisture budget**: water surplus (winter/wet season, P > PET), soil moisture utilisation, deficit (dry summer), and recharge.',
            ],
            subHeading: 'Hortonian vs Saturation-Excess Overland Flow',
            subBullets: [
              '**Hortonian overland flow**: rainfall intensity exceeds soil infiltration capacity (common on baked clays or urban tarmac).',
              '**Saturation-excess flow**: water table rises to the surface after prolonged antecedent rainfall so no further infiltration is possible.',
            ],
            exampleHeading: 'Case example: Urbanisation in the River Lea Basin (London)',
            examples: [
              'Replacing permeable pasture with impermeable roofs, roads, and storm drains cuts lag time by >50% and sharply raises peak storm discharge.',
            ],
            glossaryPills: [
              { term: 'infiltration capacity', definition: 'Maximum rate (mm/hr) at which a given soil can absorb falling precipitation.' },
              { term: 'antecedent moisture', definition: 'Water already stored in soil prior to a storm event, reducing remaining infiltration capacity.' },
            ],
            diagram: 'hydrological-drainage-basin',
            memoryAid: 'Fast = Overland (Surface); Medium = Throughflow (Soil); Slow = Baseflow (Bedrock)!',
          },
          {
            title: 'Storm Hydrographs: Lag Time, Rising Limb & Basin Controls',
            summary: 'Storm hydrographs plot river discharge Q (cumecs) over time against storm rainfall to diagnose flood risk.',
            bullets: [
              '**Key anatomy**: approach segment (baseflow), **rising limb** (steepness tracks surface runoff speed), **peak discharge**, **lag time** (peak rainfall → peak discharge), and **recession limb** (dominated by throughflow/baseflow).',
              '**Physical controls**: circular basins concentrate tributaries simultaneously (shorter lag time than elongated basins); impermeable granite/clay and steep relief amplify flashiness.',
              '**Human controls**: deforestation eliminates canopy interception and root macropores; ploughing downslope creates rills; afforestation and permeable SuDS lengthen lag time.',
            ],
            subHeading: 'Comparing Flashy vs Subdued Hydrographs',
            subBullets: [
              'Compare chalk/limestone basins (subdued, groundwater-fed) against upland impermeable slate basins (flashy, rapid peak).',
            ],
            exampleHeading: 'Case example: Boscastle Flash Flood (August 2004)',
            examples: [
              '200 mm of convective rain fell in 4 hours onto steep, already-saturated impermeable slates in the Valency basin, generating a 3 m wall of water.',
            ],
            glossaryPills: [
              { term: 'lag time', definition: 'Time interval between peak storm rainfall and peak river discharge on a storm hydrograph.' },
              { term: 'storm hydrograph', definition: 'Graph showing how a river’s discharge responds over time to a specific precipitation event.' },
            ],
            commonMistake: 'Describing high rainfall alone as causing a flashy hydrograph without linking to basin permeability, shape, antecedent moisture, and land use.',
          },
          {
            title: 'Human Modifications to Basin Flows & Abstraction',
            summary: 'Dams, abstraction, and land-use change alter every term of the drainage basin water balance.',
            bullets: [
              '**Dams & Reservoirs**: store wet-season peaks (flattening downstream hydrographs) but raise open-water evaporation and trap sediment (hungry water erodes downstream deltas!).',
              '**Groundwater abstraction**: pumping aquifers faster than recharge lowers the water table, dries chalk streams, and causes coastal saltwater intrusion.',
              '**Sustainable Drainage Systems (SuDS)**: swales, retention ponds, and permeable pavements restore infiltration and attenuate urban peaks.',
            ],
            subHeading: 'Exam Evaluation of Basin Modifications',
            subBullets: [
              'Always weigh local flood-risk reduction against unintended ecological or downstream impacts.',
            ],
            exampleHeading: 'Case example: Aswan High Dam (River Nile, Egypt)',
            examples: [
              'Eliminated seasonal downstream flooding and provides HEP, but traps ~98% of fertile Nile silt, starving the Nile Delta and accelerating coastal erosion.',
            ],
            glossaryPills: [
              { term: 'evapotranspiration', definition: 'Combined water output to the atmosphere via direct surface evaporation and plant stomatal transpiration.' },
            ],
          },
        ],
        checklistPoints: [
          'Explain all stores, flows, and outputs in the water balance P = Q + E ± ΔS.',
          'Compare flashy and subdued storm hydrographs using physical and human basin factors.',
          'Evaluate human interventions (urbanisation, deforestation, dams, abstraction, SuDS) with named examples.',
        ],
        mcqs: [
          {
            prompt: 'Which combination of drainage basin characteristics produces the FLASHIEST storm hydrograph?',
            options: [
              'Circular basin, impermeable clay bedrock, steep relief, urbanised land use',
              'Elongated basin, permeable chalk bedrock, dense forest cover',
              'Gentle slopes, dry sandy soil, high interception storage',
              'Low drainage density, limestone karst, gentle prolonged drizzle',
            ],
            correctIndex: 0,
            explanation: 'Impermeable surfaces, steep relief, urbanisation, and circular geometry funnel runoff to the gauge rapidly, minimising lag time.',
          },
          {
            prompt: 'What is the hydrological difference between infiltration and percolation?',
            options: [
              'Infiltration enters soil from the surface; percolation moves deeper from soil into underlying bedrock',
              'Infiltration moves water uphill; percolation moves laterally across tarmac',
              'Percolation occurs only during droughts; infiltration occurs only in forests',
              'Infiltration is an atmospheric output; percolation is an input',
            ],
            correctIndex: 0,
            explanation: 'Infiltration crosses the ground–soil interface; percolation moves vertically down from the soil zone into groundwater aquifers.',
          },
          {
            prompt: 'What does lag time measure on a storm hydrograph?',
            options: [
              'Time elapsed between peak rainfall and peak river discharge',
              'Duration of the storm rainfall event',
              'Time required for baseflow to reach zero',
              'Difference between maximum and minimum discharge',
            ],
            correctIndex: 0,
            explanation: 'Lag time = time of peak discharge minus time of peak rainfall.',
          },
        ],
        multiSelect: {
          prompt: 'Select TWO direct hydrological impacts of rapid urbanisation on a drainage basin.',
          options: [
            'Reduced infiltration due to impermeable tarmac and concrete surfaces',
            'Shorter lag time and higher peak discharge via storm drains',
            'Increased canopy interception and evapotranspiration',
            'Higher groundwater recharge into deep aquifers',
          ],
          correctIndices: [0, 1],
          explanation: 'Impermeable surfaces and artificial guttering bypass soil storage, speeding runoff into river channels.',
        },
        fillBlank: {
          prompt: 'Complete the drainage basin water balance equation:',
          segments: ['Precipitation (P) equals River Discharge (Q) plus ', ' plus or minus ', '.'],
          wordBank: ['Evapotranspiration (E)', 'Change in Storage (ΔS)', 'Hydraulic Radius', 'Lag Time'],
          answers: ['Evapotranspiration (E)', 'Change in Storage (ΔS)'],
          explanation: 'P = Q + E ± ΔS accounts for every input, output, and storage change in an open basin.',
        },
        flashcards: [
          { front: 'State the drainage basin water balance equation.', backBullets: ['P = Q + E ± ΔS', 'P = precipitation, Q = runoff/discharge, E = evapotranspiration, ΔS = change in storage.'] },
          { front: 'Distinguish Hortonian vs saturation-excess overland flow.', backBullets: ['Hortonian: rainfall intensity > infiltration capacity.', 'Saturation-excess: soil already saturated (high water table / antecedent moisture).'] },
          { front: 'Define lag time on a storm hydrograph.', backBullets: ['Time between peak rainfall and peak river discharge.', 'Shorter lag time indicates higher flash-flood hazard.'] },
          { front: 'How does basin shape affect a hydrograph?', backBullets: ['Circular basins deliver tributary peaks simultaneously → shorter lag time & higher peak.', 'Elongated basins stagger arrival times → longer lag time & flatter peak.'] },
          { front: 'What is a major negative downstream effect of large dams?', backBullets: ['Trap river sediment → clear "hungry water" scours downstream beds & starves coastal deltas (e.g., Aswan Dam).'] },
        ],
        examStimulus: '[Cambridge A-Level Geography 9696/11 Style] A rural drainage basin on permeable sandstone is converted into a dense suburban housing estate with paved roads and concrete storm drains.',
        examParts: [
          {
            label: '(a)',
            prompt: 'Explain how urbanisation alters the shape of the storm hydrograph.',
            marks: 4,
            modelAnswer: 'Impermeable tarmac and roofs greatly reduce infiltration and vegetation interception, increasing rapid overland flow. Storm drains channel runoff directly into the river, resulting in a shorter lag time, steeper rising limb, and much higher peak discharge.',
            markPoints: [
              { markDescription: 'Impermeable surfaces reduce infiltration / interception', requiredKeywordGroups: [['impermeable', 'tarmac', 'concrete'], ['infiltration', 'interception']] },
              { markDescription: 'Increases overland / surface runoff via drains', requiredKeywordGroups: [['overland', 'surface runoff', 'drains']] },
              { markDescription: 'Shorter lag time and steeper rising limb / higher peak discharge', requiredKeywordGroups: [['shorter lag', 'lag time'], ['peak', 'rising limb']] },
            ],
          },
        ],
      },
      {
        id: 'al-geo-1-2',
        code: '1.2',
        slug: '1.2-river-channel-processes-landforms-and-flood-management',
        title: 'River Channel Processes, Hjulström Curve, Landforms & Flood Management',
        readingMinutes: 13,
        videoTitle: 'How Rivers Shape the Landscape — Crash Course Geography #23',
        youtubeId: 'CDEj62HGNkk',
        videoChannel: 'CrashCourse',
        videoDuration: '11:18',
        courseMatchSummary: '3 of 3 sections match Cambridge International A-Level Geography (9696 Paper 1)',
        cards: [
          {
            title: 'Channel Flow, Hydraulic Radius & the Hjulström Curve',
            summary: 'Channel efficiency (R = A/P) and velocity dictate whether sediment of a given diameter is eroded, transported, or deposited.',
            bullets: [
              '**Hydraulic radius (R = A / P)**: cross-sectional area divided by wetted perimeter; higher R means less friction per unit water and faster turbulent flow.',
              '**Erosion & Transport**: abrasion (corrasion), hydraulic action, cavitation, solution, attrition; transport via traction, saltation, suspension, solution.',
              '**Hjulström curve anomaly**: cohesive clay particles (<0.01 mm) need HIGH critical erosion velocity (~100 cm/s) because electrostatic bonds glue them together, yet stay in suspension until velocity drops nearly to 0 cm/s!',
            ],
            subHeading: 'Laminar, Turbulent & Helicoidal Flow',
            subBullets: [
              '**Helicoidal flow**: corkscrew secondary circulation at river bends scours the outer bank and sweeps eroded bedload diagonally onto the inner point bar.',
            ],
            exampleHeading: 'Worked comparison: Clay vs Sand on Hjulström Curve',
            examples: [
              'Medium sand (~0.5 mm) has the LOWEST critical erosion velocity (~20 cm/s) because it lacks clay’s cohesion yet is far lighter than gravel.',
            ],
            glossaryPills: [
              { term: 'Hjulström curve', definition: 'Log-log graph plotting critical erosion and settling velocities against sediment particle diameter.' },
              { term: 'helicoidal flow', definition: 'Corkscrew-like secondary flow in meanders that erodes the outer concave bank and deposits sediment on the inner convex point bar.' },
            ],
            memoryAid: 'Clay is Sticky to Start eroding, Slow to Stop moving!',
          },
          {
            title: 'Fluvial Landforms: Upper, Middle & Lower Course Evolution',
            summary: 'Vertical incision dominates upper courses, lateral meander migration shapes middle valleys, and deposition builds floodplains, levées, and deltas.',
            bullets: [
              '**Upper course**: V-shaped valleys, interlocking spurs, rapids, potholes, and retreating waterfalls carving gorges (caprock undercutting via hydraulic action + abrasion in plunge pool).',
              '**Middle course**: riffle-and-pool sequences initiate thalweg swing → asymmetric meander bends (outer river cliff, inner slip-off slope) → neck narrowed & breached during flood → **oxbow lake** sealed by deposition.',
              '**Lower course**: **levées** build up during overbank floods (coarse heavy silt drops immediately on channel banks while fine clay spreads across the floodplain); **braided channels** form under high variable discharge & coarse bedload; **arcuate/bird’s-foot/cuspate deltas** form where flocculation meets low tidal energy.',
            ],
            subHeading: 'Flocculation in Delta Formation',
            subBullets: [
              'Saltwater ions neutralise negative charges on fine freshwater clay particles, causing them to clump (flocculate) and sink into prodelta beds.',
            ],
            exampleHeading: 'Case example: River Tees (High Force Waterfall) & Mississippi Bird’s-Foot Delta',
            examples: [
              'At High Force, resistant Whin Sill dolerite overlies softer limestone/shale; at the Mississippi mouth, river sediment supply overwhelms weak Gulf tides to extend distributary fingers.',
            ],
            glossaryPills: [
              { term: 'thalweg', definition: 'Line connecting the deepest points and fastest flow velocity along a river channel.' },
              { term: 'flocculation', definition: 'Clumping and rapid settling of fine clay particles when freshwater mixes with saline seawater at an estuary or delta.' },
            ],
          },
          {
            title: 'Flood Recurrence Intervals & Hard vs Soft Flood Management',
            summary: 'Balance engineering protection against cost, ecological impact, and downstream displacement of flood peaks.',
            bullets: [
              '**Recurrence interval (T = (n + 1)/m)**: a "1-in-100-year flood" has a 1% probability of occurring in ANY given year (climate change is shortening return periods!).',
              '**Hard engineering**: dams/reservoirs, channelisation/straightening, flood-relief channels (e.g., Jubilee River), concrete levées/embankments (protect urban hubs immediately, but costly and transfer flood energy downstream).',
              '**Soft engineering**: afforestation, wetland/washland restoration (e.g., Kissimmee River, Florida), floodplain zoning, and early-warning telemetry (cheaper, biodiverse, but cannot protect dense pre-existing CBDs alone).',
            ],
            subHeading: 'Writing Top-Band 15-Mark 9696 Evaluations',
            subBullets: [
              'Conclude that an **integrated catchment approach** (soft upstream retention + targeted hard urban defences + forecasting) outperforms either strategy alone.',
            ],
            exampleHeading: 'Case example: Bangladesh Flood Action Plan vs Community Warnings',
            examples: [
              'High-cost embankments on the Brahmaputra–Ganges frequently breached during monsoon surges, shifting focus toward raised flood shelters (killas), forecasting, and floating agriculture.',
            ],
            glossaryPills: [
              { term: 'recurrence interval', definition: 'Average statistical time period between river floods equalling or exceeding a specified peak discharge.' },
            ],
            commonMistake: 'Claiming a 1-in-100-year flood can only happen once per century — it means a 1% probability EVERY single year!',
          },
        ],
        checklistPoints: [
          'Interpret hydraulic radius, flow types, and the Hjulström curve (including clay cohesion).',
          'Explain landform formation across upper, middle, and lower courses (meanders, oxbow lakes, levées, deltas).',
          'Evaluate hard vs soft river flood management with named HIC and LIC/MIC case studies.',
        ],
        mcqs: [
          {
            prompt: 'Why do tiny clay particles (<0.01 mm) require a HIGHER river velocity to be eroded than medium sand on the Hjulström curve?',
            options: [
              'Electrostatic cohesion binds clay particles tightly together',
              'Clay particles are denser than granite pebbles',
              'Clay cannot be transported in suspension',
              'Turbulent flow does not affect small grains',
            ],
            correctIndex: 0,
            explanation: 'Cohesive electrostatic forces stick flat clay platelets together, requiring high velocity to detach them.',
          },
          {
            prompt: 'How do natural river levées form along a lower-course channel?',
            options: [
              'Repeated overbank flooding drops heaviest coarse sediment immediately on the banks as velocity falls',
              'Helicoidal flow scoops clay from the floodplain onto the bank',
              'Saltwater flocculation freezes sediment along the upper valley',
              'Tectonic uplift raises both channel margins equally',
            ],
            correctIndex: 0,
            explanation: 'When a river overtops its banks, friction rapidly slows flow so coarsest sediment settles right on the bank edge, building raised levées over successive floods.',
          },
          {
            prompt: 'What is a major hydrological risk of straightening and concrete-lining an urban river channel?',
            options: [
              'It accelerates discharge downstream, worsening flood peaks for downstream settlements',
              'It permanently increases groundwater storage',
              'It lowers the hydraulic radius of the channel',
              'It eliminates all bedload transport',
            ],
            correctIndex: 0,
            explanation: 'Reducing channel roughness speeds water out of the protected zone, transferring a higher, faster flood peak downstream.',
          },
        ],
        multiSelect: {
          prompt: 'Select TWO processes central to meander evolution and oxbow lake formation.',
          options: [
            'Helicoidal flow driving outer-bank erosion and inner-bank point-bar deposition',
            'Neck cut-off during high-discharge flood flow followed by deposition sealing the abandoned loop',
            'Saltwater flocculation along steep upper-course gorges',
            'Vertical downcutting through resistant dolerite caprock',
          ],
          correctIndices: [0, 1],
          explanation: 'Helicoidal flow migrates bends laterally until the narrow neck is breached during flood and cut off by alluvial deposition.',
        },
        fillBlank: {
          prompt: 'Complete the river channel efficiency formula:',
          segments: ['Hydraulic radius R equals cross-sectional area divided by ', ', and a higher R indicates ', ' channel friction per unit water.'],
          wordBank: ['wetted perimeter', 'lower', 'thalweg depth', 'higher'],
          answers: ['wetted perimeter', 'lower'],
          explanation: 'R = A / P; larger hydraulic radius means less bed/bank contact per volume of water, hence lower friction and faster flow.',
        },
        flashcards: [
          { front: 'Why does medium sand have the lowest critical erosion velocity on the Hjulström curve?', backBullets: ['Lighter than gravel/pebbles, yet lacks the cohesive electrostatic stickiness of tiny clay particles.'] },
          { front: 'Explain helicoidal flow in a meander bend.', backBullets: ['Corkscrew secondary current: surface flow erodes outer concave river cliff; bed current sweeps sediment to inner convex slip-off slope.'] },
          { front: 'How do natural levées form?', backBullets: ['During floods, overflowing water loses velocity from friction and immediately deposits heaviest coarse sediment on bank tops; repeated floods build raised ridges.'] },
          { front: 'Define flocculation in delta formation.', backBullets: ['Saline seawater ions cause fine negatively charged freshwater clay particles to clump together and settle rapidly.'] },
          { front: 'Compare hard vs soft flood engineering.', backBullets: ['Hard (dams, embankments): rapid high protection but expensive and can worsen downstream floods.', 'Soft (afforestation, wetlands, zoning): sustainable & biodiverse but needs land and time.'] },
        ],
        examStimulus: '[Cambridge A-Level Geography 9696/11 Style] Evaluate how meanders evolve into oxbow lakes and explain why clay behaves anomalously on the Hjulström curve.',
        examParts: [
          {
            label: '(a)',
            prompt: 'Explain the formation of meanders and oxbow lakes.',
            marks: 4,
            modelAnswer: 'Riffle-and-pool sequences swing the thalweg side to side, establishing helicoidal flow. Fast flow erodes the outer concave bank by hydraulic action and abrasion (forming a river cliff), while slow flow deposits sediment on the inner slip-off slope. Over time lateral migration narrows the meander neck until a flood cuts straight across; subsequent deposition seals the abandoned loop to form an oxbow lake.',
            markPoints: [
              { markDescription: 'Helicoidal flow / thalweg swings to erode outer concave bank', requiredKeywordGroups: [['helicoidal', 'thalweg'], ['outer', 'concave', 'erod']] },
              { markDescription: 'Deposition on inner convex bank (slip-off slope / point bar)', requiredKeywordGroups: [['inner', 'convex', 'slip-off', 'point bar'], ['deposit']] },
              { markDescription: 'Neck narrowed and breached during flood', requiredKeywordGroups: [['neck'], ['flood', 'cut', 'breach']] },
              { markDescription: 'Deposition seals abandoned channel to leave oxbow lake', requiredKeywordGroups: [['seal', 'deposit', 'cut off'], ['oxbow']] },
            ],
          },
        ],
      },
    ],
  },
  {
    number: 2,
    title: 'Core Physical (Paper 1) — Atmosphere, Weather, Rocks & Weathering',
    accentColor: '#2563EB',
    cheatSummary: 'Diurnal & global energy budgets, tri-cellular circulation (Hadley/Ferrel/Polar), lapse rates & precipitation, urban heat islands, plate tectonics, Peltier weathering diagram, and mass movement.',
    cheatFormula: 'Day Net Radiation = (S_in − S_ref) − L_net | DALR = 9.8 °C/km | SALR ≈ 5–6 °C/km',
    cheatHeading: 'Atmosphere, Weather & Lithosphere Core',
    cheatPoints: [
      'Global energy surplus (<38° latitude) transfers poleward via atmospheric tri-cellular circulation (Hadley, Ferrel, Polar cells) and thermohaline ocean currents (e.g., Gulf Stream).',
      'Atmospheric stability: compare Environmental Lapse Rate (ELR) against Dry Adiabatic Lapse Rate (DALR ~9.8 °C/km) and Saturated Adiabatic Lapse Rate (SALR ~5.5 °C/km); ELR > DALR = absolute instability (cumulonimbus storms).',
      'Urban Heat Island (UHI): low-albedo tarmac absorbs shortwave radiation, anthropogenic heat warms air, canyon geometry traps outgoing longwave radiation.',
      'Peltier diagram links climate to weathering: strong chemical weathering (hydrolysis, carbonation) peaks in hot, wet tropics; freeze-thaw peaks in cold oscillating periglacial climates.',
    ],
    cheatPitfalls: [
      'Always distinguish incoming SHORTWAVE solar radiation from outgoing LONGWAVE terrestrial infrared radiation in energy budget questions.',
      'Mass movement is driven by Shear Stress exceeding Shear Strength (pore-water pressure reduces friction along slip planes!).',
      'Granite (coarse, jointed, feldspar-rich) weathers by hydrolysis + freeze-thaw; limestone (CaCO₃, bedded, jointed) weathers primarily by carbonation.',
    ],
    subtopics: [
      {
        id: 'al-geo-2-1',
        code: '2.1',
        slug: '2.1-global-energy-budgets-and-atmospheric-circulation',
        title: 'Diurnal & Global Energy Budgets, Tri-Cellular Circulation & Ocean Transfers',
        readingMinutes: 13,
        videoTitle: 'What Does the Atmosphere Do? — Crash Course Geography #6',
        youtubeId: '11ZI9aqurfA',
        videoChannel: 'CrashCourse',
        videoDuration: '11:24',
        courseMatchSummary: '3 of 3 sections match Cambridge International A-Level Geography (9696 Paper 1)',
        cards: [
          {
            title: 'Six-Factor Daytime & Four-Factor Nighttime Energy Budgets',
            summary: 'Surface heating depends on balancing incoming shortwave insolation, albedo reflection, outgoing longwave radiation, and latent/sensible heat fluxes.',
            bullets: [
              '**Daytime energy budget (6 components)**: incoming shortwave solar radiation (insolation), reflected solar radiation (**albedo**: fresh snow ~85%, dark asphalt ~10%), surface absorption, sensible heat transfer, latent heat transfer (evaporation cools), and net longwave radiation.',
              '**Nighttime energy budget (4 components)**: zero incoming solar radiation! Dominated by outgoing longwave terrestrial radiation (producing radiation cooling & dew/frost on clear nights), counter-radiation from clouds, subsurface ground heat release, and latent heat release (condensation).',
              '**Role of cloud cover**: thick daytime clouds reflect shortwave insolation (cooler days); thick nighttime clouds absorb & re-emit longwave radiation (warmer nights → smaller diurnal range!).',
            ],
            subHeading: 'Albedo Feedback Mechanism',
            subBullets: [
              'Melting Arctic sea ice exposes dark ocean water (albedo drops from ~85% to ~10%), absorbing far more insolation and amplifying warming (positive feedback!).',
            ],
            exampleHeading: 'Case example: Hot Desert vs Equatorial Diurnal Range',
            examples: [
              'Sahara clear skies give extreme 45 °C days and 5 °C nights (40 °C diurnal range), whereas cloudy Amazonia stays within 24–31 °C.',
            ],
            glossaryPills: [
              { term: 'albedo', definition: 'Proportion (percentage) of incoming shortwave solar radiation reflected directly back into space by a surface.' },
              { term: 'sensible heat transfer', definition: 'Movement of thermal energy by conduction and convection that directly changes air temperature.' },
            ],
            memoryAid: 'Shortwave IN from the Sun; Longwave OUT from the Earth!',
          },
          {
            title: 'Latitudinal Energy Imbalance & Tri-Cellular Atmospheric Model',
            summary: 'Low latitudes enjoy a net radiation surplus while poles run a deficit; winds and ocean currents constantly redistribute heat poleward.',
            bullets: [
              '**Why tropics are hotter**: higher solar angle concentrates insolation onto a smaller surface area and passes through a thinner atmospheric path (less scattering/absorption); lower albedo than polar ice.',
              '**Hadley Cell (0°–30°)**: intense equatorial heating drives rising air (ITCZ low-pressure rain belt) → poleward aloft → sinking dry air at 30°N/S (subtropical high-pressure desert belt) → Trade Winds deflected by the **Coriolis force**.',
              '**Ferrel (30°–60°) & Polar (60°–90°) Cells**: mid-latitude Westerlies meet cold Polar Easterlies along the Polar Front (~60°), generating Rossby waves and mid-latitude depressions.',
            ],
            subHeading: 'Ocean Currents & Thermohaline Conveyor',
            subBullets: [
              'Warm surface currents (Gulf Stream / North Atlantic Drift) transfer ~20% of global poleward heat, keeping NW Europe ~5–10 °C warmer than Labrador at the same latitude.',
            ],
            exampleHeading: 'Seasonal Shift of the ITCZ & Monsoons',
            examples: [
              'In July the ITCZ migrates north over India, pulling moisture-laden SW monsoon winds from the Indian Ocean onto the heated Tibetan plateau.',
            ],
            glossaryPills: [
              { term: 'Coriolis effect', definition: 'Apparent deflection of moving air/water caused by Earth’s rotation — right in the Northern Hemisphere, left in the Southern.' },
              { term: 'ITCZ', definition: 'Intertropical Convergence Zone — equatorial low-pressure trough where NE and SE Trade Winds meet and rise, producing intense convectional rain.' },
            ],
            commonMistake: 'Writing that clouds "block heat from leaving" without naming absorption and re-emission of outgoing LONGWAVE terrestrial radiation.',
          },
          {
            title: 'Lapse Rates, Atmospheric Stability & Precipitation Mechanisms',
            summary: 'Air parcels rise and form clouds whenever their cooling adiabatic rate keeps them warmer (less dense) than surrounding air.',
            bullets: [
              '**DALR (~9.8 °C/km)** cools unsaturated rising air via adiabatic expansion; once the **dew point** is reached, condensation releases latent heat, slowing cooling to **SALR (~5.5 °C/km)**.',
              '**Stability states**: **Stable** (ELR < SALR: rising parcel becomes colder/denser and sinks back → clear or stratus); **Unstable** (ELR > DALR: parcel stays warmer and shoots upward → towering cumulonimbus storms); **Conditionally unstable** (SALR < ELR < DALR: unstable once forced to saturation).',
              '**Three uplift mechanisms**: convectional (surface heating), orographic/relief (mountains forcing air up, leaving dry rain shadows leeward), and frontal (warm air forced over dense cold air at mid-latitude fronts).',
            ],
            subHeading: 'Bergeron–Findeisen & Collision–Coalescence',
            subBullets: [
              'Raindrops grow heavy enough to fall via ice-crystal growth in cold clouds (Bergeron) or droplet merging in warm tropical clouds (coalescence).',
            ],
            exampleHeading: 'Worked stability check: ELR = 11 °C/km vs DALR = 9.8 °C/km',
            examples: [
              'Since ELR (11) > DALR (9.8), any displaced air parcel stays warmer than surrounding air → absolute instability and rapid thunderstorm development.',
            ],
            glossaryPills: [
              { term: 'adiabatic cooling', definition: 'Temperature drop of a rising air parcel solely due to expansion under lower atmospheric pressure, with no heat exchange.' },
            ],
          },
        ],
        checklistPoints: [
          'Account for all six daytime and four nighttime surface energy budget transfers.',
          'Explain latitudinal radiation surplus/deficit and heat transfer via Hadley, Ferrel, Polar cells and ocean currents.',
          'Diagnose atmospheric stability using ELR, DALR, and SALR and explain convectional, orographic, and frontal uplift.',
        ],
        mcqs: [
          {
            prompt: 'Why do clear desert nights experience much sharper cooling than overcast tropical nights?',
            options: [
              'Without clouds, outgoing longwave terrestrial radiation escapes directly to space with little counter-radiation',
              'Deserts have higher nighttime incoming shortwave insolation',
              'Sand has an albedo of 95% at night',
              'The Coriolis force reverses over deserts at night',
            ],
            correctIndex: 0,
            explanation: 'Clouds absorb outgoing longwave infrared radiation and re-radiate much of it back to the surface; clear skies allow rapid radiative heat loss.',
          },
          {
            prompt: 'If the Environmental Lapse Rate (ELR) is 12 °C/km while DALR is 9.8 °C/km, what is the stability condition of the atmosphere?',
            options: ['Absolutely unstable', 'Absolutely stable', 'Conditionally unstable', 'Temperature inversion'],
            correctIndex: 0,
            explanation: 'ELR > DALR means even dry rising air remains warmer and more buoyant than surrounding air, driving strong vertical uplift.',
          },
          {
            prompt: 'Which atmospheric cell causes persistent high pressure and hot deserts around 30°N and 30°S?',
            options: ['Descending limb of the Hadley Cell', 'Rising limb of the Polar Cell', 'Polar Front jet stream', 'ITCZ convergence'],
            correctIndex: 0,
            explanation: 'Air rising at the equator cools aloft, moves poleward, and descends adiabatically around 30° latitude, warming and drying to form subtropical deserts.',
          },
        ],
        multiSelect: {
          prompt: 'Select TWO reasons why equatorial regions receive more concentrated insolation than polar regions.',
          options: [
            'High solar angle concentrates energy onto a smaller surface area',
            'Solar rays travel through a shorter atmospheric thickness, reducing scattering and absorption',
            'Equatorial surfaces have much higher ice albedo than the poles',
            'The Coriolis force focuses solar radiation onto the equator',
          ],
          correctIndices: [0, 1],
          explanation: 'High overhead sun reduces both surface spread and atmospheric path attenuation; polar ice actually has higher albedo.',
        },
        fillBlank: {
          prompt: 'Complete the adiabatic lapse rate relationship:',
          segments: ['Rising unsaturated air cools at the ', ' (~9.8 °C/km), but once condensation begins, latent heat release slows cooling to the ', ' (~5.5 °C/km).'],
          wordBank: ['DALR', 'SALR', 'ELR', 'ITCZ'],
          answers: ['DALR', 'SALR'],
          explanation: 'Condensation releases latent heat, making the Saturated Adiabatic Lapse Rate (SALR) lower than the Dry Adiabatic Lapse Rate (DALR).',
        },
        flashcards: [
          { front: 'Why is SALR lower than DALR?', backBullets: ['Once rising air reaches dew point, condensation releases latent heat of vaporisation, partially offsetting adiabatic expansion cooling.'] },
          { front: 'Explain the albedo positive feedback loop in the Arctic.', backBullets: ['Warming melts bright snow/ice (albedo ~85%) → exposes dark ocean (albedo ~10%) → more shortwave absorption → further warming.'] },
          { front: 'Name the three cells of the tri-cellular model and their latitude zones.', backBullets: ['Hadley (0°–30°), Ferrel (30°–60°), Polar (60°–90°).'] },
          { front: 'How does the Coriolis effect deflect winds in each hemisphere?', backBullets: ['Right in the Northern Hemisphere; Left in the Southern Hemisphere (zero right at the Equator).'] },
          { front: 'Contrast stable vs unstable air using ELR, DALR, and SALR.', backBullets: ['Stable: ELR < SALR (parcel sinks back).', 'Unstable: ELR > DALR (parcel rises vigorously → storms).'] },
        ],
        examStimulus: '[Cambridge A-Level Geography 9696/11 Style] Explain why not all incoming shortwave solar radiation reaches Earth’s surface and how clouds alter the nighttime energy budget.',
        examParts: [
          {
            label: '(a)',
            prompt: 'Explain two atmospheric processes that reduce incoming shortwave radiation before it reaches the ground, and explain the nighttime effect of cloud cover.',
            marks: 4,
            modelAnswer: 'Incoming shortwave radiation is reflected back to space by cloud tops and aerosols (albedo), scattered by atmospheric gases, and absorbed by ozone and water vapour. At night, thick cloud cover absorbs outgoing longwave terrestrial radiation and re-emits counter-radiation back to the surface, reducing radiative cooling and keeping nighttime temperatures warmer.',
            markPoints: [
              { markDescription: 'Names reflection (albedo), scattering, or absorption by clouds/gases', requiredKeywordGroups: [['reflect', 'albedo', 'scatter', 'absorb'], ['cloud', 'ozone', 'aerosol', 'gas']] },
              { markDescription: 'Clouds absorb outgoing longwave radiation at night', requiredKeywordGroups: [['longwave', 'terrestrial', 'infrared'], ['absorb']] },
              { markDescription: 'Re-emits counter-radiation downwards, keeping nights warmer', requiredKeywordGroups: [['re-emit', 'counter-radiation', 'back to'], ['warmer', 'reduce', 'cooling']] },
            ],
          },
        ],
      },
      {
        id: 'al-geo-2-2',
        code: '2.2',
        slug: '2.2-climate-change-and-urban-microclimates',
        title: 'Enhanced Greenhouse Effect, Global Climate Change & Urban Heat Islands',
        readingMinutes: 12,
        videoTitle: 'How Do We Classify Climates & Climate Change? — Crash Course Geography #13',
        youtubeId: 'xiGhLGFkJjo',
        videoChannel: 'CrashCourse',
        videoDuration: '11:40',
        courseMatchSummary: '3 of 3 sections match Cambridge International A-Level Geography (9696 Paper 1)',
        cards: [
          {
            title: 'Natural vs Enhanced Greenhouse Effect & Climate Forcing',
            summary: 'Greenhouse gases transmit shortwave insolation but absorb and re-emit outgoing longwave terrestrial radiation.',
            bullets: [
              '**Natural greenhouse effect**: H₂O, CO₂, CH₄, and N₂O keep Earth’s mean temperature at ~+15 °C instead of −18 °C.',
              '**Anthropogenic forcing**: fossil-fuel combustion (CO₂ >420 ppm), cattle/wet-rice agriculture & permafrost thaw (CH₄, ~28× warming potential of CO₂), fertilisers (N₂O), and deforestation (removes carbon sinks).',
              '**Natural climate drivers**: Milankovitch orbital cycles (eccentricity 100 kyr, axial tilt 41 kyr, precession 26 kyr), solar sunspot output, and volcanic sulfate aerosols (short-term cooling via higher stratospheric albedo).',
            ],
            subHeading: 'Positive vs Negative Climate Feedbacks',
            subBullets: [
              'Positive feedbacks (ice-albedo decline, permafrost methane release) amplify warming; negative feedbacks (increased low-level cloud reflection) dampen it.',
            ],
            exampleHeading: 'Case example: Uneven Spatial Impacts of Global Warming',
            examples: [
              'Arctic amplification warms polar regions >3× the global average, whereas small island states (Maldives, Tuvalu) face existential sea-level rise from thermal expansion and ice-sheet melt.',
            ],
            glossaryPills: [
              { term: 'enhanced greenhouse effect', definition: 'Additional trapping of outgoing longwave radiation caused by human-emitted greenhouse gases such as CO₂ and CH₄.' },
              { term: 'Milankovitch cycles', definition: 'Periodic variations in Earth’s orbit (eccentricity), axial tilt (obliquity), and wobble (precession) driving glacial–interglacial shifts.' },
            ],
          },
          {
            title: 'Urban Microclimates: Urban Heat Island (UHI), Wind & Precipitation',
            summary: 'Cities modify surface albedo, heat capacity, roughness, and pollution, creating distinct urban heat islands and altered rainfall.',
            bullets: [
              '**Urban Heat Island (UHI)**: urban centres are 2–8 °C warmer than surrounding rural areas (strongest on calm, clear winter nights!).',
              '**Causes of UHI**: dark low-albedo tarmac/brick absorbs and stores heat during the day and releases it slowly at night; **urban canyon geometry** traps outgoing longwave radiation; anthropogenic waste heat from buildings/traffic; scarce vegetation reduces evaporative cooling.',
              '**Wind & Rainfall**: tall buildings increase surface roughness (lowering mean wind speed but creating **Venturi funnelling** canyons); thermal uplift + hygroscopic particulates act as condensation nuclei, raising convectional storm rainfall downwind of cities.',
            ],
            subHeading: 'Photochemical Smog & Temperature Inversions',
            subBullets: [
              'Under anticyclonic subsidence inversions, warm air aloft acts as a lid trapping NOₓ and VOCs over basins (e.g., Los Angeles, Beijing), reacting in sunlight to form ground-level ozone smog.',
            ],
            exampleHeading: 'Case example: London Urban Heat Island & Cooling Corridors',
            examples: [
              'Central London averages ~4 °C warmer at night than rural Surrey; mitigation includes green roofs, urban tree planting, white cool-roof coatings, and ULEZ emission controls.',
            ],
            glossaryPills: [
              { term: 'urban heat island', definition: 'Phenomenon where built-up metropolitan cores record significantly higher air temperatures than surrounding rural land, peaking on calm clear nights.' },
              { term: 'Venturi effect', definition: 'Acceleration of airflow when wind is channelled through narrow gaps between tall urban buildings.' },
            ],
            memoryAid: 'UHI peaks on Calm, Clear Nights — dark surfaces release stored heat while canyons trap longwave radiation!',
          },
          {
            title: 'Evaluating Climate Mitigation vs Adaptation Strategies',
            summary: 'Global climate policy pairs emissions mitigation (reducing drivers) with local adaptation (coping with unavoidable impacts).',
            bullets: [
              '**Mitigation**: renewable energy transition, carbon pricing/ETS, afforestation/REDD+, and carbon capture & storage (CCS).',
              '**Adaptation**: raised sea walls (Thames Barrier, Netherlands Delta Works), drought-tolerant crops, urban greening, and managed retreat.',
              '**Spatial inequality**: HICs hold greater capital/technology for adaptation, while LICs emit least per capita yet suffer the harshest agricultural and coastal shocks.',
            ],
            subHeading: 'Structured Evaluation for Paper 1 15-Mark Essays',
            subBullets: [
              'Assess effectiveness across spatial scales (local vs global) and time scales (short-term cost vs long-term resilience).',
            ],
            exampleHeading: 'Case example: Paris Agreement (2015) vs Local City Cooling',
            examples: [
              'Global mitigation faces free-rider problems despite NDC targets, so cities like Singapore combine national pledges with vertical greenery and district cooling.',
            ],
            glossaryPills: [
              { term: 'hygroscopic nuclei', definition: 'Microscopic urban dust, soot, and aerosol particles upon which water vapour condenses to form cloud droplets and fog.' },
            ],
            commonMistake: 'Confusing stratospheric ozone depletion (UV radiation/CFCs) with the enhanced greenhouse effect (outgoing longwave infrared/CO₂ & CH₄)!',
          },
        ],
        checklistPoints: [
          'Distinguish natural Milankovitch/volcanic drivers from anthropogenic enhanced greenhouse forcing.',
          'Explain all causes and spatial/temporal patterns of the Urban Heat Island and urban precipitation/wind changes.',
          'Evaluate climate mitigation and adaptation strategies across HIC and LIC/MIC contexts.',
        ],
        mcqs: [
          {
            prompt: 'Under which weather conditions is the Urban Heat Island temperature difference between city centre and countryside GREATEST?',
            options: [
              'Calm, clear nights under high pressure',
              'Windy, overcast afternoons',
              'Heavy cyclonic frontal storms',
              'Strong winter gales with thick cloud',
            ],
            correctIndex: 0,
            explanation: 'Low wind prevents horizontal mixing while clear skies let rural areas cool rapidly via longwave radiation as urban canyons retain stored heat.',
          },
          {
            prompt: 'Why do large industrial cities often experience slightly MORE intense thunderstorms and fog than surrounding countryside?',
            options: [
              'Thermal uplift from the UHI combined with abundant hygroscopic pollution particulates acting as condensation nuclei',
              'Urban parks freeze water vapour faster',
              'Concrete increases surface evapotranspiration',
              'Tall skyscrapers block the Coriolis force',
            ],
            correctIndex: 0,
            explanation: 'Extra warmth triggers convective uplift while particulates provide abundant condensation nuclei.',
          },
          {
            prompt: 'How do major explosive volcanic eruptions temporarily cool global temperatures?',
            options: [
              'Stratospheric sulfate aerosols increase planetary albedo, reflecting incoming shortwave insolation',
              'Lava absorbs atmospheric CO₂ instantly',
              'Ash clouds enhance nighttime counter-radiation',
              'Volcanoes slow Earth’s orbital eccentricity',
            ],
            correctIndex: 0,
            explanation: 'Sulfate aerosols injected into the stratosphere scatter incoming solar radiation back to space for 1–3 years.',
          },
        ],
        multiSelect: {
          prompt: 'Select TWO primary physical causes of the Urban Heat Island.',
          options: [
            'Dark low-albedo building materials absorbing shortwave insolation and releasing stored heat at night',
            'Reduced evapotranspiration due to scarce vegetation and rapid urban surface drainage',
            'Higher rural anthropogenic waste heat emissions',
            'Stratospheric ozone holes directly heating city streets',
          ],
          correctIndices: [0, 1],
          explanation: 'Low albedo/high thermal capacity materials plus minimal evaporative cooling drive urban heat retention.',
        },
        fillBlank: {
          prompt: 'Complete the greenhouse mechanism:',
          segments: ['Greenhouse gases transmit incoming ', ' solar radiation but absorb and re-emit outgoing ', ' terrestrial radiation.'],
          wordBank: ['shortwave', 'longwave', 'ultraviolet', 'convective'],
          answers: ['shortwave', 'longwave'],
          explanation: 'Shortwave insolation passes through to warm Earth, which emits longwave infrared radiation absorbed by GHGs.',
        },
        flashcards: [
          { front: 'Why do cities show the biggest UHI effect on calm, clear nights?', backBullets: ['Rural land cools rapidly under clear skies, while city brick/tarmac releases stored daytime heat and canyons trap longwave radiation with no wind dispersion.'] },
          { front: 'Name the three Milankovitch orbital cycles.', backBullets: ['Eccentricity (~100 kyr), axial tilt/obliquity (~41 kyr), precession/wobble (~26 kyr).'] },
          { front: 'Explain how urban geometry affects city wind speed.', backBullets: ['Higher surface roughness slows average wind overall, but narrow streets between skyscrapers create localised high-speed Venturi gusts.'] },
          { front: 'Distinguish greenhouse effect from ozone depletion.', backBullets: ['Greenhouse effect = CO₂/CH₄ trapping outgoing longwave infrared heat.', 'Ozone depletion = CFCs breaking stratospheric O₃, increasing incoming UV-B.'] },
          { front: 'Give two UHI mitigation strategies.', backBullets: ['Urban green corridors/green roofs (increase evapotranspiration) and high-albedo white "cool roofs"/pavements.'] },
        ],
        examStimulus: '[Cambridge A-Level Geography 9696/11 Style] Explain how urban surface properties and atmospheric pollution modify both temperature and precipitation over a large city.',
        examParts: [
          {
            label: '(a)',
            prompt: 'Explain two causes of higher temperatures and one cause of increased precipitation in urban areas.',
            marks: 4,
            modelAnswer: 'Dark low-albedo surfaces such as tarmac absorb high shortwave solar radiation and release stored heat slowly at night, while anthropogenic heat from traffic and heating adds warmth and reduced vegetation limits evaporative cooling. Strong thermal convection from this urban heat island lifts air laden with hygroscopic pollution particles (condensation nuclei), triggering more frequent convectional rainfall.',
            markPoints: [
              { markDescription: 'Low albedo / heat storage / canyon trapping of longwave radiation', requiredKeywordGroups: [['albedo', 'tarmac', 'canyon', 'absorb', 'stored heat']] },
              { markDescription: 'Anthropogenic heat or reduced evapotranspiration from sparse vegetation', requiredKeywordGroups: [['anthropogenic', 'traffic', 'heating', 'evaporat', 'vegetation']] },
              { markDescription: 'Thermal uplift + hygroscopic condensation nuclei increase convectional rain', requiredKeywordGroups: [['nuclei', 'pollution', 'particulat', 'convect'], ['rain', 'precipit']] },
            ],
          },
        ],
      },
      {
        id: 'al-geo-2-3',
        code: '2.3',
        slug: '2.3-plate-tectonics-weathering-and-slope-processes',
        title: 'Plate Tectonics, Weathering Processes (Peltier) & Slope Mass Movement',
        readingMinutes: 13,
        videoTitle: 'How Does the Earth Create Different Landforms? — Crash Course Geography #20',
        youtubeId: '1gMU7zfDqfg',
        videoChannel: 'CrashCourse',
        videoDuration: '11:02',
        courseMatchSummary: '3 of 3 sections match Cambridge International A-Level Geography (9696 Paper 1)',
        cards: [
          {
            title: 'Global Plate Tectonics: Driving Forces & Margin Landforms',
            summary: 'Ridge push and dense slab pull drive lithospheric plates across divergent, convergent, and conservative margins.',
            bullets: [
              '**Driving mechanisms**: **slab pull** (cold, dense oceanic lithosphere sinking into the asthenosphere at subduction zones — now recognised as the dominant driver!) + **ridge push** (gravitational sliding down elevated mid-ocean ridges) + mantle convection.',
              '**Divergent (Constructive)**: sea-floor spreading forms mid-ocean ridges (Mid-Atlantic Ridge), rift valleys (East African Rift), and shield basaltic volcanism.',
              '**Convergent (Destructive)**: Oceanic–Continental → ocean trench, fold mountains (Andes), explosive composite volcanoes; Oceanic–Oceanic → deep trench (Mariana) & volcanic island arcs (Japan); Continental–Continental → colossal fold mountains (Himalayas) with powerful shallow earthquakes but NO volcanism.',
            ],
            subHeading: 'Conservative Margins & Intraplate Hotspots',
            subBullets: [
              'Conservative margins (San Andreas Fault) lock and release elastic strain in shallow earthquakes; mantle plumes build island chains (Hawaii) far from plate boundaries.',
            ],
            exampleHeading: 'Case example: Nazca–South American Convergent Margin (Andes)',
            examples: [
              'Dense basaltic Nazca plate subducts beneath granitic South America along the Peru–Chile Trench, generating Benioff-zone earthquakes and andesitic stratovolcanoes.',
            ],
            glossaryPills: [
              { term: 'slab pull', definition: 'Primary tectonic driving force whereby cold, dense subducting oceanic lithosphere sinks under gravity and pulls the trailing plate behind it.' },
              { term: 'Wadati–Benioff zone', definition: 'Dipping planar zone of shallow-to-deep earthquake foci tracing a subducting oceanic slab into the mantle.' },
            ],
            diagram: 'tectonic-plate-margins',
          },
          {
            title: 'Physical & Chemical Weathering, Peltier Diagram & Lithology',
            summary: 'Climate controls weathering type and speed (Van’t Hoff’s Law: +10 °C doubles–triples chemical reaction rate), modified by rock mineralogy and joints.',
            bullets: [
              '**Physical (mechanical) weathering**: **freeze-thaw** (water expands ~9% upon freezing inside cracks across 0 °C cycles), **heating–cooling insolation** (exfoliation/granular disintegration in deserts), **salt crystal growth**, and **pressure release / dilatation** (unloading overburden creates curved sheeting joints).',
              '**Chemical weathering**: **hydrolysis** (acidic water converts feldspar in granite into soft kaolin clay), **carbonation** (weak carbonic acid H₂CO₃ dissolves limestone CaCO₃ into soluble calcium bicarbonate), and **oxidation** (rusting of iron-rich minerals).',
              '**Rock controls**: dense jointing/bedding planes boost surface area for water ingress; quartz resists chemical attack while calcite and feldspar dissolve rapidly.',
            ],
            subHeading: 'Reading the Peltier Climate–Weathering Diagram',
            subBullets: [
              'Strong chemical weathering dominates >20 °C & >1500 mm rain (humid tropics); strong mechanical weathering peaks around −5 °C to 0 °C with moderate moisture (freeze-thaw zone).',
            ],
            exampleHeading: 'Granite Tors vs Limestone Karst Pavement',
            examples: [
              'Deep tropical-age hydrolysis rotted closely jointed granite on Dartmoor while leaving widely spaced corestones exposed as upland tors; carbonation widens vertical joints in Yorkshire limestone into grikes separating flat clints.',
            ],
            glossaryPills: [
              { term: 'hydrolysis', definition: 'Chemical reaction between acidic water (H⁺ ions) and silicate minerals such as feldspar in granite, decomposing rock into clay.' },
              { term: 'pressure release (dilatation)', definition: 'Mechanical weathering where removal of overlying rock weight causes underlying granite to expand and fracture parallel to the surface.' },
            ],
            commonMistake: 'Describing weathering as erosion — weathering breaks rock down IN SITU (in place) with NO transport, whereas erosion involves movement!',
          },
          {
            title: 'Slope Processes, Mass Movement & Slope Stabilisation',
            summary: 'Slopes fail whenever downslope Shear Stress overcomes internal Shear Strength (friction + cohesion).',
            bullets: [
              '**Factor of Safety = Shear Strength / Shear Stress**: failure occurs when FS < 1 (triggered by undercutting toe, adding weight/water, or seismic shaking).',
              '**Role of pore-water pressure**: heavy rain saturates slope regolith, adding mass AND pushing soil grains apart so friction collapses → triggers rapid landslides/mudflows!',
              '**Mass movement spectrum**: **heave/soil creep** (slowest, <1 cm/yr, forms terracettes), **flows** (saturated mudflows/earthflows), **slides** (translational along bedding planes; rotational slumps along curved slip planes in weak clays), and **falls** (steep rockfalls forming scree/talus cones).',
            ],
            subHeading: 'Engineering Slope Management',
            subBullets: [
              'Pinning/rock bolts, gabion toe-walls, shotcrete, grading/terracing, drainage pipes (crucial to cut pore-water pressure!), and afforestation (roots bind soil & intercept rain).',
            ],
            exampleHeading: 'Case example: Hong Kong Slope Safety System',
            examples: [
              'Following catastrophic 1972 Po Shan landslides on deeply weathered granite, Hong Kong’s Geotechnical Engineering Office installed deep horizontal drains, soil nails, and retaining walls, cutting fatalities dramatically.',
            ],
            glossaryPills: [
              { term: 'pore-water pressure', definition: 'Pressure exerted by groundwater filling spaces between soil/rock grains, reducing grain-to-grain friction and triggering slope failure.' },
            ],
            memoryAid: 'Weathered IN PLACE = Weathering; Moved by GRAVITY = Mass Movement; Moved by WATER/WIND/ICE = Erosion!',
          },
        ],
        checklistPoints: [
          'Explain slab pull, ridge push, and landforms at all four plate boundary types.',
          'Differentiate mechanical vs chemical weathering processes and apply the Peltier climate–weathering model.',
          'Analyse slope failure via Shear Strength vs Shear Stress, pore-water pressure, and slope management engineering.',
        ],
        mcqs: [
          {
            prompt: 'Which chemical weathering process specifically decomposes feldspar minerals in granite into kaolin clay?',
            options: ['Hydrolysis', 'Carbonation', 'Dilatation', 'Salt crystal growth'],
            correctIndex: 0,
            explanation: 'Hydrogen ions in slightly acidic water react with orthoclase feldspar via hydrolysis to produce soft kaolinite clay.',
          },
          {
            prompt: 'Why does intense prolonged rainfall frequently trigger rotational slumps and mudflows on clay cliffs?',
            options: [
              'Increased weight raises shear stress while elevated pore-water pressure reduces friction and shear strength',
              'Rainwater freezes instantly inside clay minerals',
              'Water increases cohesive bonding between sand grains indefinitely',
              'Rainwater removes the basal wave-cut notch',
            ],
            correctIndex: 0,
            explanation: 'Water adds mass (higher shear stress) and lubricates/separates grains via pore-water pressure (lower shear strength), pushing Factor of Safety below 1.',
          },
          {
            prompt: 'What geological features form at a Continental–Continental convergent plate margin such as the Himalayas?',
            options: [
              'Fold mountains and strong shallow earthquakes, with little or no volcanic activity',
              'Deep ocean trench and basaltic shield volcanoes',
              'Mid-ocean ridge and submarine pillow lavas',
              'Island arc above a steep Wadati–Benioff subduction zone',
            ],
            correctIndex: 0,
            explanation: 'Buoyant continental crust resists subduction, buckling upwards into fold mountains without mantle partial melting for volcanism.',
          },
        ],
        multiSelect: {
          prompt: 'Select TWO engineering methods that directly increase the Factor of Safety of an unstable slope.',
          options: [
            'Installing perforated drainage pipes to lower pore-water pressure',
            'Re-grading/terracing the slope to reduce slope angle and shear stress',
            'Excavating the base (toe) of the slope to create a vertical cliff',
            'Constructing heavy apartment blocks directly on the upper crest',
          ],
          correctIndices: [0, 1],
          explanation: 'Drainage restores shear strength and terracing lowers downslope shear stress; toe excavation and crest loading destabilise slopes.',
        },
        fillBlank: {
          prompt: 'Complete the weathering definitions:',
          segments: ['Limestone (CaCO₃) dissolves primarily through ', ', whereas overlying rock removal causes granite sheeting joints via ', '.'],
          wordBank: ['carbonation', 'pressure release (dilatation)', 'abrasion', 'slab pull'],
          answers: ['carbonation', 'pressure release (dilatation)'],
          explanation: 'Weak carbonic acid dissolves CaCO₃ (carbonation); unloading overburden triggers expansion joints (pressure release/dilatation).',
        },
        flashcards: [
          { front: 'Why is slab pull now viewed as stronger than mantle convection alone?', backBullets: ['Cold, dense subducting oceanic lithosphere sinks under gravity, exerting a direct downward tensile pull on the trailing plate.'] },
          { front: 'Distinguish carbonation from hydrolysis.', backBullets: ['Carbonation: carbonic acid dissolves CaCO₃ in limestone into soluble calcium bicarbonate.', 'Hydrolysis: H⁺ ions chemically alter silicate feldspar in granite into clay.'] },
          { front: 'What does Van’t Hoff’s Law state for chemical weathering?', backBullets: ['Every 10 °C rise in temperature roughly doubles to triples the rate of chemical weathering reactions (peak in hot, wet tropics).'] },
          { front: 'Define Factor of Safety for slopes.', backBullets: ['FS = Shear Strength / Shear Stress. Failure occurs when FS < 1.'] },
          { front: 'How does rotational slumping differ from translational sliding?', backBullets: ['Rotational slump moves along a curved concave slip plane in homogeneous clay/weak rock; translational slide moves along a flat bedding plane/joint.'] },
        ],
        examStimulus: '[Cambridge A-Level Geography 9696/11 Style] Assess how climate and rock structure interact to control the rate and type of weathering.',
        examParts: [
          {
            label: '(a)',
            prompt: 'Explain how rock type (mineralogy) and rock structure (joints/bedding planes) affect the rate of weathering.',
            marks: 4,
            modelAnswer: 'Rock mineralogy dictates chemical susceptibility: calcite in limestone dissolves rapidly via carbonation and feldspar in granite alters by hydrolysis, whereas quartz is highly resistant. Rock structure controls permeability and exposed surface area: closely spaced joints, faults, and bedding planes allow acidic water to penetrate deeply, accelerating both chemical decay and freeze-thaw shattering.',
            markPoints: [
              { markDescription: 'Mineral composition controls chemical resistance (e.g., calcite/feldspar vs quartz)', requiredKeywordGroups: [['calcite', 'feldspar', 'quartz', 'mineral'], ['carbonation', 'hydrolysis', 'resistan', 'dissolv']] },
              { markDescription: 'Joints/bedding planes increase permeability and surface area for water ingress', requiredKeywordGroups: [['joint', 'bedding', 'crack', 'fault'], ['water', 'surface area', 'penetrat', 'permeab']] },
            ],
          },
        ],
      },
    ],
  },
  {
    number: 3,
    title: 'Core Human (Paper 2) — Population & Migration Dynamics',
    accentColor: '#DB2777',
    cheatSummary: 'Demographic Transition Model (Stages 1–5), population pyramids, dependency ratios, Malthus vs Boserup food-population theories, pro-/anti-natalist policies, and Lee’s migration model.',
    cheatFormula: 'Natural Increase = CBR − CDR | Dependency Ratio = [(<15 + >64) / (15–64)] × 100',
    cheatHeading: 'Paper 2 Population & Migration Core Models',
    cheatPoints: [
      'DTM tracks 5 stages from high stationary (Stage 1) → rapid growth as CDR plunges (Stage 2) → falling CBR (Stage 3) → low stationary (Stage 4) → ageing natural decline (Stage 5, e.g. Japan, Germany).',
      'Malthus (1798): geometric population growth outstrips arithmetic food growth → positive checks (famine/disease) or preventive checks; Boserup (1965): "necessity is the mother of invention" — population pressure sparks agricultural innovation (Green Revolution, GM crops, drip irrigation).',
      'Lee’s Migration Model: origin push/pull factors + destination push/pull factors separated by intervening obstacles (borders, oceans, cost, visas) and personal perceptions.',
      'Stepwise migration (rural → market town → regional city → megacity/international) & Ravenstein’s laws (most migrants travel short distances; long-distance migrants favour major economic hubs).',
    ],
    cheatPitfalls: [
      'Never equate high population DENSITY with overpopulation — Singapore and Netherlands are densely populated yet economically prosperous (high carrying capacity via trade/tech)!',
      'Always disaggregate migration impacts into ORIGIN vs DESTINATION and ECONOMIC vs SOCIAL/DEMOGRAPHIC (remittances vs brain drain; labour supply vs service strain).',
      'In essays on food shortages, address BOTH physical causes (drought, locusts, soil degradation) AND human/political causes (conflict, export cash crops, poverty/distribution — Amartya Sen’s entitlement thesis!).',
    ],
    subtopics: [
      {
        id: 'al-geo-3-1',
        code: '3.1',
        slug: '3.1-natural-population-change-dtm-and-food-security',
        title: 'Natural Population Change, Demographic Transition Model & Food–Resource Debates',
        readingMinutes: 13,
        videoTitle: 'How Populations Grow and Change — Crash Course Geography #33',
        youtubeId: 'JpAiBg0hrfQ',
        videoChannel: 'CrashCourse',
        videoDuration: '10:48',
        courseMatchSummary: '3 of 3 sections match Cambridge International A-Level Geography (9696 Paper 2)',
        cards: [
          {
            title: 'Demographic Transition Model (DTM) & Population Structure',
            summary: 'Birth rates, death rates, fertility, and age-sex pyramids evolve systematically with healthcare, female education, and urbanisation.',
            bullets: [
              '**Core metrics**: Crude Birth Rate (CBR), Crude Death Rate (CDR), Total Fertility Rate (TFR — replacement level ≈ 2.1), Infant Mortality Rate (IMR), and **Dependency Ratio** = [(Youth <15 + Elderly >64) / Working 15–64] × 100.',
              '**DTM Stages 1–5**: Stage 2 (clean water/vaccines drop CDR → youth bulge); Stage 3 (female literacy, contraception, lower IMR cut CBR); Stage 4 (low stationary); Stage 5 (TFR < 1.5 → natural decrease & ageing population, e.g., Japan, South Korea, Italy).',
              '**Critique of DTM**: Eurocentric timeline (modern LICs pass Stage 2–3 far faster via imported medicine); ignores migration shocks, HIV/AIDS reversals, and coercive policies (China’s former One-Child Policy).',
            ],
            subHeading: 'Demographic Dividend vs Ageing Crisis',
            subBullets: [
              'When fertility falls rapidly after a youth bulge, the working-age share peaks (low dependency ratio = **demographic dividend**), powering rapid Asian Tiger growth before eventually turning into an ageing pension burden.',
            ],
            exampleHeading: 'Case example: China (Anti-Natalist → Three-Child) vs Japan (Ageing Stage 5)',
            examples: [
              'China’s 1979–2015 One-Child Policy cut TFR from 5.8 to ~1.1, accelerating an acute 4-2-1 elderly dependency crisis and gender imbalance; Japan now has >29% aged 65+.',
            ],
            glossaryPills: [
              { term: 'demographic dividend', definition: 'Temporary economic growth boost when falling fertility creates a large working-age population relative to youth and elderly dependents.' },
              { term: 'total fertility rate (TFR)', definition: 'Average number of children a woman would bear over her lifetime at current age-specific fertility rates (replacement ≈ 2.1).' },
            ],
            memoryAid: 'Stage 2 = Death Drops; Stage 3 = Births Bend down; Stage 5 = Ageing Shrink!',
          },
          {
            title: 'Carrying Capacity, Overpopulation & Malthus vs Boserup',
            summary: 'Whether population outruns resources depends on technology, trade, and equitable distribution, not raw headcount alone.',
            bullets: [
              '**Carrying capacity & Optimum population**: maximum sustainable population at a given tech/living standard; **overpopulation** means too many people for current resources/tech (e.g., Sahel rural poverty), while **underpopulation** means too few workers to exploit resources fully (e.g., Australia, Canada).',
              '**Thomas Malthus (1798)**: population grows geometrically (1, 2, 4, 8) while food grows arithmetically (1, 2, 3, 4), inevitably triggering **positive checks** (famine, war, disease) unless **preventive checks** (delayed marriage/abstinence) curb births; Neo-Malthusians (Club of Rome) apply this to finite fossil fuels & climate.',
              '**Ester Boserup (1965)**: population pressure stimulates agricultural intensification — multi-cropping, HYV seeds (Green Revolution), fertilisers, hydroponics, and GM drought-tolerant crops raise carrying capacity.',
            ],
            subHeading: 'Amartya Sen & Distribution Reality',
            subBullets: [
              'Global agriculture already produces >2,900 kcal/person/day: modern famines stem chiefly from **conflict, poverty, food waste, and unequal entitlement**, not absolute global shortage.',
            ],
            exampleHeading: 'Case example: Green Revolution in Punjab, India',
            examples: [
              'High-yielding wheat/rice varieties + irrigation tripled grain output (validating Boserup), yet caused groundwater depletion, salinisation, and debt among smallholders (warning for Neo-Malthusians).',
            ],
            glossaryPills: [
              { term: 'carrying capacity', definition: 'Maximum population size an environment can sustain indefinitely given available resources, technology, and living standards.' },
              { term: 'Boserup’s theory', definition: 'Optimistic hypothesis that rising population pressure drives technological innovation and agricultural intensification.' },
            ],
          },
          {
            title: 'Evaluating Food Security & Population Management Policies',
            summary: 'Effective policies empower women’s education and sustainable agriculture rather than relying solely on coercion or emergency aid.',
            bullets: [
              '**Voluntary fertility decline (Kerala, India)**: >94% female literacy, maternal healthcare, and land rights reduced TFR below replacement WITHOUT coercion.',
              '**Pro-natalist policies (France, Singapore)**: subsidised childcare, generous parental leave, tax rebates (France lifted TFR ~1.8, whereas Singapore remains ~1.0 due to high housing/work-culture pressures).',
              '**Sustainable food security**: micro-irrigation (drip), drought-resistant seeds, agroforestry, fair-trade storage reducing post-harvest losses, and peace-building.',
            ],
            subHeading: 'Structure for 15-Mark Population Essays',
            subBullets: [
              'Weigh technological solutions (HYVs, GM, vertical farming) against socioeconomic barriers (cost to poor farmers, debt, ecological salinisation, governance).',
            ],
            exampleHeading: 'Case example: Pro-Natalist Contrast — France vs Singapore',
            examples: [
              'Cash bonuses alone rarely lift fertility in hyper-competitive cities unless paired with affordable childcare and work–life cultural norms.',
            ],
            glossaryPills: [
              { term: 'food security', definition: 'State in which all people at all times have physical, social, and economic access to sufficient, safe, and nutritious food.' },
            ],
            commonMistake: 'Treating Boserup and Malthus as purely right/wrong instead of evaluating WHERE each applies (e.g., Boserup in irrigated MICs vs Neo-Malthusian water/soil limits in arid Sahel).',
          },
        ],
        checklistPoints: [
          'Analyse DTM stages, dependency ratios, and population pyramids with critical limitations.',
          'Compare Malthus, Neo-Malthusian, Boserup, and entitlement perspectives on food security.',
          'Evaluate pro-natalist and anti-natalist population policies with named national case studies.',
        ],
        mcqs: [
          {
            prompt: 'Why does the natural increase rate surge rapidly during Stage 2 of the Demographic Transition Model?',
            options: [
              'Death rates fall sharply due to clean water and medicine while birth rates remain high',
              'Birth rates double while death rates rise',
              'Net immigration exceeds total births',
              'Fertility drops below 2.1 replacement level',
            ],
            correctIndex: 0,
            explanation: 'Improvements in sanitation, nutrition, and vaccines cut CDR rapidly while cultural/economic birth rates lag behind.',
          },
          {
            prompt: 'Which thinker argued that "necessity is the mother of invention", so population growth stimulates agricultural innovation?',
            options: ['Ester Boserup', 'Thomas Malthus', 'Everett Lee', 'Ernst Ravenstein'],
            correctIndex: 0,
            explanation: 'Boserup (1965) argued rising population pressure pushes societies to adopt higher-yielding farming methods.',
          },
          {
            prompt: 'Which country exemplifies Stage 5 natural population decline and an inverted ageing pyramid?',
            options: ['Japan', 'Niger', 'Kenya', 'Bangladesh'],
            correctIndex: 0,
            explanation: 'Japan has ultra-low TFR (~1.2), long life expectancy (>84 years), and CDR > CBR.',
          },
        ],
        multiSelect: {
          prompt: 'Select TWO valid criticisms of the classic Demographic Transition Model.',
          options: [
            'It is based on 19th-century European history and underestimates how quickly LICs pass Stage 2–3 today',
            'It excludes the demographic impact of international migration and state fertility policies',
            'It omits birth rates completely from its axes',
            'It predicts death rates never fall below 40 per 1,000',
          ],
          correctIndices: [0, 1],
          explanation: 'The DTM is Eurocentric and assumes a closed population with no migration or government policy intervention.',
        },
        fillBlank: {
          prompt: 'Complete Malthus’s contrasting growth laws:',
          segments: ['Malthus argued population grows ', ' while food supply grows only ', ', eventually triggering positive checks.'],
          wordBank: ['geometrically', 'arithmetically', 'linearly', 'logistically'],
          answers: ['geometrically', 'arithmetically'],
          explanation: 'Geometric (exponential) population growth outstrips arithmetic (linear) agricultural expansion in Malthus’s model.',
        },
        flashcards: [
          { front: 'State the Dependency Ratio formula.', backBullets: ['[(Population <15 + Population >64) ÷ Working-age population (15–64)] × 100.'] },
          { front: 'Contrast Malthus vs Boserup in one line each.', backBullets: ['Malthus (pessimistic): population outruns food → famine/checks.', 'Boserup (optimistic): population pressure drives farming innovation (raising carrying capacity).'] },
          { front: 'What is the demographic dividend?', backBullets: ['Economic window when falling birth rates leave a high proportion of working-age adults and few dependents.'] },
          { front: 'Why did Kerala reduce fertility without coercive laws?', backBullets: ['High female literacy (>94%), accessible healthcare, lower infant mortality, and women’s empowerment.'] },
          { front: 'Give two limitations of Green Revolution technology for LIC food security.', backBullets: ['High cost of seeds/fertilisers excludes poorest farmers; heavy irrigation causes groundwater depletion & salinisation.'] },
        ],
        examStimulus: '[Cambridge A-Level Geography 9696/21 Style] "Technology is the ultimate solution to food shortages in LICs and MICs."',
        examParts: [
          {
            label: '(a)',
            prompt: 'Give ONE argument supporting technology (Boserup) and ONE limitation showing why technology alone cannot end food shortages.',
            marks: 4,
            modelAnswer: 'Supporting Boserup’s view, technologies such as high-yielding varieties, drip irrigation, and drought-resistant GM crops dramatically boost yields per hectare and raise carrying capacity (e.g., Green Revolution wheat in India). However, technology alone fails when impoverished farmers cannot afford seeds and fertilisers, or when armed conflict, poor transport infrastructure, and unequal food distribution block access even where food exists.',
            markPoints: [
              { markDescription: 'Technological yield boost (HYV, irrigation, GM crops, Boserup)', requiredKeywordGroups: [['hyv', 'high-yielding', 'irrigation', 'gm', 'boserup', 'yield']] },
              { markDescription: 'Socioeconomic/political limit (cost/affordability, conflict, distribution, environmental degradation)', requiredKeywordGroups: [['cost', 'afford', 'conflict', 'distribut', 'poverty', 'debt', 'salin']] },
            ],
          },
        ],
      },
      {
        id: 'al-geo-3-2',
        code: '3.2',
        slug: '3.2-migration-models-patterns-and-management',
        title: 'Internal & International Migration Models, Impacts & Policy Management',
        readingMinutes: 12,
        videoTitle: 'Where and Why Do People Move? — Crash Course Geography #32',
        youtubeId: '5Z55k7CqZ0c',
        videoChannel: 'CrashCourse',
        videoDuration: '10:55',
        courseMatchSummary: '3 of 3 sections match Cambridge International A-Level Geography (9696 Paper 2)',
        cards: [
          {
            title: 'Lee’s Push–Pull Model, Obstacles, Constraints & Barriers',
            summary: 'Migration decisions balance perceived origin pushes and destination pulls filtered by intervening obstacles and personal factors.',
            bullets: [
              '**Lee’s Model (1966)**: Origin (+ / − / 0 factors) → **Intervening obstacles** → Destination (+ / − / 0 factors). Perception matters: migrants often overestimate destination pulls!',
              '**CIE 9696 exact distinction**: **Obstacles** can be overcome with effort/money (mountain ranges, distance, language); **Constraints** limit who can move (age, low income, family care duties); **Barriers** legally or physically block movement (closed borders, visa bans, walls).',
              '**Typologies**: voluntary economic vs forced refugee/asylum/IDP (Internally Displaced Person); internal rural–urban & counter-urbanisation vs international labour flows.',
            ],
            subHeading: 'Todaro & Stepwise Migration Models',
            subBullets: [
              'Todaro argues rural migrants move to cities even facing short-term informal unemployment because expected lifetime urban earnings exceed rural farm wages.',
            ],
            exampleHeading: 'Case example: Rural–Urban Migration in China (Hukou System)',
            examples: [
              '>290 million internal migrant workers powered coastal SEZ factories (Shenzhen, Shanghai), constrained by the hukou household registration system that restricted access to urban schools and healthcare.',
            ],
            glossaryPills: [
              { term: 'intervening obstacle', definition: 'Factor such as distance, travel cost, or language difference that impedes migration between origin and destination.' },
              { term: 'remittances', definition: 'Money earned by international or internal migrants and transferred back home to support families and local investment.' },
            ],
            commonMistake: 'Using "obstacles", "constraints", and "barriers" interchangeably on 9696 Paper 2 — define each cleanly with examples!',
          },
          {
            title: 'Impacts on Source (Origin) vs Destination Areas',
            summary: 'Evaluate migration impacts systematically across economic, demographic, social, and political dimensions at BOTH ends of the stream.',
            bullets: [
              '**Source (Origin) Positives**: **remittances** (e.g., >$60B/yr to Mexico; ~9% of Philippines GDP) fund housing, schooling, and clinics; lowers local unemployment; returning migrants bring skills ("brain gain").',
              '**Source (Origin) Negatives**: **brain drain** (loss of doctors, engineers, teachers); ageing/skewed rural demographic structure (elderly left behind → abandoned farmland).',
              '**Destination Positives & Negatives**: fills skilled & manual labour shortages, boosts tax revenues and cultural diversity, offsets ageing populations; may strain local housing, schools, and NHS/health capacity in arrival hotspots and trigger political tension.',
            ],
            subHeading: 'Chain Migration & Ethnic Enclaves',
            subBullets: [
              'Pioneer migrants establish social networks that lower cost and risk for relatives and villagers following later (chain migration).',
            ],
            exampleHeading: 'Case example: Mexico–USA International Migration Corridor',
            examples: [
              'Economic wage differentials (~5× higher US wages) and US agricultural/service labour demand drive northbound movement, generating massive Mexican remittances alongside US border enforcement debates.',
            ],
            glossaryPills: [
              { term: 'brain drain', definition: 'Emigration of highly educated and skilled professionals from LICs/MICs toward higher-paying HIC destinations.' },
              { term: 'chain migration', definition: 'Process whereby established migrants assist kin and community members to join them at the same destination.' },
            ],
            memoryAid: 'Always structure migration impacts as a 2×2 grid: Origin vs Destination × Positive vs Negative!',
          },
          {
            title: 'Managing Internal & International Migration',
            summary: 'States manage flows via points-based immigration visas, regional development, and bilateral labour agreements.',
            bullets: [
              '**Points-based immigration (Australia, Canada, UK)**: scores applicants on qualifications, shortage-occupation skills, age, and language to attract talent while limiting unskilled inflow.',
              '**Internal migration management**: rural development schemes, secondary growth-pole cities (e.g., Brasilia, Egypt’s New Administrative Capital), and rural-enterprise subsidies reduce hyper-urbanisation pressure on primate megacities.',
              '**Refugee & Humanitarian governance**: 1951 UN Refugee Convention guarantees non-refoulement; >70% of global refugees are hosted in neighbouring LICs/MICs (e.g., Turkey, Lebanon, Uganda), requiring international burden-sharing.',
            ],
            subHeading: 'Evaluating Border Controls vs Root-Cause Investment',
            subBullets: [
              'Hard border walls alone rarely halt desperate migration and push migrants toward dangerous smuggling routes; combining legal pathways with origin-country job creation proves far more sustainable.',
            ],
            exampleHeading: 'Case example: Indonesia Transmigration & China Western Development',
            examples: [
              'China invested heavily in inland Chengdu/Chongqing rail & tech hubs to retain rural workers in western provinces and relieve coastal megacity congestion.',
            ],
            glossaryPills: [
              { term: 'internally displaced person (IDP)', definition: 'Person forced to flee home by conflict or disaster who remains inside their own country’s borders (unlike a cross-border refugee).' },
            ],
          },
        ],
        checklistPoints: [
          'Distinguish push/pull factors, obstacles, constraints, barriers, and Lee/Todaro/stepwise models.',
          'Evaluate economic, social, and demographic impacts on BOTH origin and destination regions.',
          'Assess internal and international migration management policies with named examples.',
        ],
        mcqs: [
          {
            prompt: 'In Cambridge 9696 terminology, which of the following is best classified as a BARRIER to international migration?',
            options: [
              'Strict visa bans and militarised border fences legally blocking entry',
              'A migrant’s elderly age or low personal savings',
              'The physical distance across a sea route',
              'Higher average wages in the destination country',
            ],
            correctIndex: 0,
            explanation: 'Barriers legally or physically prevent movement; constraints reflect personal limits (age/savings), while obstacles can be overcome with effort/cost.',
          },
          {
            prompt: 'What is a key POSITIVE economic impact of international emigration on a source LIC/MIC?',
            options: [
              'Inflow of remittances supporting household consumption, education, and local investment',
              'Rapid loss of university-trained doctors and engineers',
              'Sharp increase in the elderly dependency ratio in rural villages',
              'Collapse of local agricultural output',
            ],
            correctIndex: 0,
            explanation: 'Remittances often exceed official foreign aid in volume and directly reach families.',
          },
          {
            prompt: 'How does an Internally Displaced Person (IDP) differ from a refugee under international law?',
            options: [
              'An IDP flees within their own country without crossing an international border',
              'An IDP moves voluntarily purely for higher wages',
              'A refugee never crosses a national frontier',
              'IDPs are exclusively seasonal agricultural workers',
            ],
            correctIndex: 0,
            explanation: 'Refugees cross an international border fleeing persecution/conflict; IDPs stay within their home country.',
          },
        ],
        multiSelect: {
          prompt: 'Select TWO common demographic consequences of selective young-adult out-migration from rural origin regions.',
          options: [
            'Ageing remaining rural population and rising elderly dependency ratio',
            'Falling rural birth rates due to the departure of reproductive-age adults',
            'Immediate surge in urban-to-rural commuting',
            'Elimination of all remittance inflows',
          ],
          correctIndices: [0, 1],
          explanation: 'Young adults of working and childbearing age migrate first, leaving rural villages older with lower CBR.',
        },
        fillBlank: {
          prompt: 'Complete Lee’s migration framework:',
          segments: ['Migrants weigh origin push factors and destination pull factors across ', ', while established pioneers encourage kin to follow via ', '.'],
          wordBank: ['intervening obstacles', 'chain migration', 'urban canyons', 'carrying capacity'],
          answers: ['intervening obstacles', 'chain migration'],
          explanation: 'Lee’s model places intervening obstacles between origin and destination; social networks generate chain migration.',
        },
        flashcards: [
          { front: 'Differentiate obstacles, constraints, and barriers to migration.', backBullets: ['Obstacles: surmountable hurdles (distance, cost, language).', 'Constraints: personal limits (age, health, family ties).', 'Barriers: legal/physical blocks (closed borders, visa bans).'] },
          { front: 'Define brain drain vs brain gain.', backBullets: ['Brain drain: loss of skilled workers from origin.', 'Brain gain: destination gains skilled workers, or origin benefits when skilled migrants return.'] },
          { front: 'What is stepwise migration?', backBullets: ['Moving in progressive stages: village → small market town → regional city → capital megacity / abroad.'] },
          { front: 'How does China’s hukou system manage internal migration?', backBullets: ['Ties public healthcare/schooling to registered rural or urban birthplace, discouraging permanent unplanned urban settlement.'] },
          { front: 'State two pros and two cons of international immigration for an HIC destination.', backBullets: ['Pros: fills labour shortages, lowers ageing dependency, boosts tax base & cultural diversity.', 'Cons: localised housing/service pressure, potential social/political friction.'] },
        ],
        examStimulus: '[Cambridge A-Level Geography 9696/21 Style] Explain why governments sometimes try to control internal rural–urban migration and evaluate one economic benefit and one cost of international migration for an origin country.',
        examParts: [
          {
            label: '(a)',
            prompt: 'Explain one economic benefit and one economic/demographic cost of international emigration for an origin country.',
            marks: 4,
            modelAnswer: 'A major economic benefit is remittances sent home by emigrants, which boost household incomes, fund schooling and healthcare, and stimulate local construction (e.g., Mexico or the Philippines). However, selective emigration of skilled professionals causes brain drain (shortages of doctors and engineers) and leaves behind an ageing population with a higher dependency ratio.',
            markPoints: [
              { markDescription: 'Remittances raise household income / investment / foreign currency', requiredKeywordGroups: [['remittance'], ['income', 'invest', 'school', 'health', 'econom']] },
              { markDescription: 'Brain drain (loss of skilled workers) or ageing/dependency demographic cost', requiredKeywordGroups: [['brain drain', 'skilled', 'ageing', 'dependency']] },
            ],
          },
        ],
      },
    ],
  },
];
