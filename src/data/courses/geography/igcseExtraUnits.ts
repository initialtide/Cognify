import { AuthoredTopicSpec, buildAuthoredModule } from '../shared/cieCourseBuilder';

const IGCSE_GEO_EXTRA_SPEC: AuthoredTopicSpec[] = [
  {
    number: 5,
    title: 'Hydrology, Coastal Processes & Management (Theme 2 Depth)',
    accentColor: '#0284C7',
    cheatSummary: 'Drainage basin water balance, storm hydrographs & flood control, constructive vs destructive waves, coastal erosion/transportation (longshore drift), spits/bars, and hard vs soft coastal engineering.',
    cheatHeading: 'Theme 2 Hydrology & Coasts Synthesis (CIE 0460)',
    cheatPoints: [
      'Drainage basin flows: interception, infiltration (into soil), percolation (into bedrock), throughflow, groundwater baseflow, and surface runoff (overland flow) shaping flashy vs subdued storm hydrographs.',
      'Waves: **Constructive** (low height, long wavelength, strong swash > weak backwash → builds wide sandy beaches) vs **Destructive** (steep height, short wavelength, strong backwash > weak swash → erodes cliffs/beaches).',
      'Coastal landforms: Headlands & Bays (discordant rock bands) → Crack, Cave, Arch, Stack, Stump; Wave-Cut Notch & Platform; **Longshore drift** (angled swash + perpendicular gravity backwash) building **Spits** (curved hooks + sheltered saltmarsh) and **Bars**.',
      'Coastal engineering: **Hard** (sea walls, groynes — trap sediment yet starve beaches downdrift!, rock armour/rip-rap, gabions) vs **Soft** (beach nourishment, dune regeneration, managed retreat — cheaper & sustainable yet less immediate protection).',
    ],
    cheatPitfalls: [
      'Always link **groynes** to their key knock-on drawback (**terminal groyne syndrome**): trapping longshore drift protects one beach while accelerating severe erosion further downdrift!',
      'Explain *both* swash angle (driven by prevailing wind) and backwash angle (straight downslope at 90° under gravity) when describing longshore drift.',
      'Never confuse weathering (breaking down rock *in situ* via freeze-thaw/chemical action) with erosion (wearing away and *moving* rock via hydraulic action, abrasion, attrition, solution).',
    ],
    subtopics: [
      {
        id: 'iggeog-5-1',
        code: '5.1',
        slug: '5.1-drainage-basins-hydrographs-and-flood-management',
        title: 'Drainage Basins, Storm Hydrographs & River Flood Management',
        readingMinutes: 11,
        videoTitle: 'Waves, Water Energy & Hydrological Systems',
        youtubeId: 'sWWFOvcfi3E',
        videoChannel: 'Internet Geography',
        videoDuration: '05:10',
        courseMatchSummary: '3 of 3 sections match Cambridge IGCSE Geography (0460 Theme 2)',
        cards: [
          {
            title: 'Drainage Basin System & Storm Hydrograph Anatomy',
            summary: 'A river drainage basin acts as an open hydrological system whose physical and human features control flood speed and peak discharge.',
            bullets: [
              '**Key basin features**: **watershed** (highland boundary separating basins), **source**, **tributary**, **confluence** (where two rivers meet), and **mouth/estuary**.',
              '**Flows controlling lag time**: fast **surface runoff** (overland flow) causes steep rising limbs and short **lag time** (time between peak rainfall and peak discharge); slower **infiltration**, **throughflow**, and **percolation** into permeable rock aquifers flatten peaks.',
              '**Human amplifiers of flooding**: urbanisation replaces soil with impermeable tarmac and fast storm drains; deforestation eliminates canopy **interception** and root water uptake.',
            ],
            subHeading: 'Comparing Hard vs Soft River Flood Management',
            subBullets: [
              '**Hard engineering**: dams/reservoirs (control flow + HEP, yet expensive and flood upstream villages), concrete levees/embankments, and channel straightening (moves water faster, increasing downstream flood risk!).',
              '**Soft engineering**: afforestation (boosts interception), floodplain zoning (keeps housing off high-risk marshland), and washlands/wetland restoration.',
            ],
            exampleHeading: 'Case Study: Bangladesh (Ganges–Brahmaputra Delta)',
            examples: [
              'Low-lying deltaic relief (<10 m), monsoon rains, Himalayan snowmelt, and upstream deforestation combine to cause severe seasonal floods — managed through flood shelters, embankments, and early warnings.',
            ],
            glossaryPills: [
              { term: 'watershed', definition: 'Elevated ridge or boundary line separating one river drainage basin from an adjacent basin.' },
              { term: 'lag time', definition: 'Time delay between peak storm rainfall and peak river discharge shown on a storm hydrograph.' },
              { term: 'confluence', definition: 'Point where a tributary joins a larger main river channel.' },
            ],
            diagram: 'hydrological-drainage-basin',
            memoryAid: 'Flashy Flood Drivers = I.S.U.D. (Impermeable rock, Steep slopes, Urbanisation, Deforestation)!',
          },
          {
            title: 'Evaluating Flood Strategies Across LEDCs & MEDCs',
            summary: 'Effective flood management balances cost, land value, environmental sustainability, and downstream impacts.',
            bullets: [
              '**Channelisation trade-off**: concreting and straightening an urban river protects city offices quickly yet destroys aquatic habitats and sends flood surges faster into unprotected towns downstream.',
              '**Floodplain zoning**: restricts high-value homes/hospitals to higher terraces while reserving low-lying floodplains for grazing pasture or sports parks — cheap and sustainable, though impossible where historic cities already sit on floodplains.',
              '**Preparedness & forecasting**: telemetry gauges, satellite radar, and community evacuation drills save lives rapidly even in low-income basins.',
            ],
            subHeading: 'Exam Case-Study Tip (0460 Paper 1)',
            subBullets: [
              'Always include 2–3 place-specific facts (named river, cause, specific management scheme) to unlock full 7-mark Level 3 case-study credit.',
            ],
            exampleHeading: 'Soft Recovery: River Kissimmee / Afforestation Schemes',
            examples: [
              'Re-meandering artificially straightened channels restores natural wetland water storage, lengthening lag time and reviving biodiversity.',
            ],
            glossaryPills: [
              { term: 'floodplain zoning', definition: 'Soft-engineering land-use planning restricting expensive buildings away from high-risk river floodplains.' },
              { term: 'interception', definition: 'Capture and temporary storage of falling rainwater on tree leaves and vegetation canopies before it reaches soil.' },
              { term: 'impermeable rock', definition: 'Bedrock such as granite or clay that prevents water from percolating through, increasing rapid surface runoff.' },
            ],
            commonMistake: 'Writing that levees/embankments "permanently prevent all floods" — if discharge overtops a high embankment, trapped floodwater becomes deeper and far more destructive.',
          },
        ],
        checklistPoints: [
          'Define drainage basin stores and flows and explain what causes a short lag time on a storm hydrograph.',
          'Compare hard engineering (dams, levees, straightening) and soft engineering (afforestation, zoning) with clear pros and cons.',
          'Cite a named river flooding case study (e.g., Bangladesh / Ganges–Brahmaputra) linking physical and human causes.',
        ],
        mcqs: [
          {
            prompt: 'Which combination of drainage basin changes will MOST sharply shorten lag time and raise peak flood discharge?',
            options: [
              'Deforesting upland slopes and building impermeable urban housing estates with piped storm drains',
              'Planting dense upland conifer forests and creating wetland washlands',
              'Switching from clay soil to porous chalk bedrock',
              'Re-meandering a straightened lowland channel across pasture',
            ],
            correctIndex: 0,
            explanation: 'Removing canopy interception and sealing permeable soil forces rain directly into channels via rapid overland flow.',
          },
          {
            prompt: 'What is a major negative downstream side-effect of straightening and concrete-lining an upstream river section?',
            options: [
              'Reduced channel friction accelerates water downstream, increasing peak discharge and flood risk for settlements further down the valley',
              'It permanently dries up the river mouth',
              'It increases tree interception along the banks',
              'It lowers river velocity to zero',
            ],
            correctIndex: 0,
            explanation: 'Hard channelisation often shifts the flood problem downstream rather than reducing total basin runoff.',
          },
          {
            prompt: 'What does "lag time" measure on a storm hydrograph?',
            options: [
              'The time elapsed between peak rainfall and peak river discharge',
              'The total length of a river from source to sea',
              'The depth of the groundwater aquifer',
              'The annual average rainfall in millimetres',
            ],
            correctIndex: 0,
            explanation: 'Short lag time indicates a "flashy" basin at acute risk of sudden flooding.',
          },
        ],
        multiSelect: {
          prompt: 'Select TWO examples of SOFT engineering river flood management.',
          options: [
            'Afforestation across upland watersheds to increase canopy interception and root uptake',
            'Floodplain zoning restricting residential housing away from high-risk river margins',
            'Building massive concrete dams and flood walls along the river bank',
            'Straightening river meanders inside lined concrete channels',
          ],
          correctIndices: [0, 1],
          explanation: 'Soft engineering works with natural basin processes sustainably rather than fighting discharge with concrete barriers.',
        },
        fillBlank: {
          prompt: 'Complete the drainage basin terminology.',
          segments: ['The highland ridge separating two adjacent river basins is the ', ', while trees catching falling rain on leaves before it hits soil provide ', '.'],
          wordBank: ['watershed', 'interception', 'longshore drift', 'abrasion'],
          answers: ['watershed', 'interception'],
          explanation: 'Understanding stores and flows unlocks storm hydrograph analysis cleanly.',
        },
        flashcards: [
          { front: 'Distinguish infiltration from percolation.', backBullets: ['Infiltration: water soaking from the ground surface into topsoil.', 'Percolation: water trickling deeper downward from soil into permeable underlying bedrock.'] },
          { front: 'Why does urbanisation create a steep rising limb on a hydrograph?', backBullets: ['Tarmac/concrete are impermeable; gutters and storm sewers rush runoff straight into channels within minutes.'] },
          { front: 'Give two pros and two cons of building a major river dam.', backBullets: ['Pros: regulates seasonal peaks, stores drinking/irrigation water, generates clean HEP.', 'Cons: huge capital cost, displaces communities, traps fertile silt starving downstream deltas.'] },
          { front: 'What is a confluence?', backBullets: ['The point where a smaller tributary flows into the main river channel, sharply increasing downstream discharge.'] },
          { front: 'Why is Bangladesh exceptionally vulnerable to flooding?', backBullets: ['70%+ lies below 10 m on the Ganges–Brahmaputra delta, facing summer monsoon rain, Himalayan meltwater, cyclones, and upstream deforestation.'] },
        ],
        examStimulus: 'After dense forest on steep impermeable clay hillsides above Town X was cleared for a new concrete retail park, local river floods grew twice as severe.',
        examParts: [
          {
            label: '(a)',
            prompt: 'Explain how deforestation and urbanisation altered drainage basin flows to increase flood severity in Town X. [4 marks]',
            marks: 4,
            modelAnswer: 'Clearing the hillside forest eliminated tree canopy interception and root water uptake, so far more rainfall struck the steep clay slopes directly instead of evaporating or soaking slowly into soil. Replacing soil with impermeable concrete car parks and piped storm drains blocked infiltration and forced water into rapid surface runoff, sharply shortening lag time and driving a much higher peak river discharge through Town X.',
            markPoints: [
              { description: 'Deforestation reducing canopy interception / root uptake', keywords: ['interception', 'forest', 'canopy', 'uptake'] },
              { description: 'Urban impermeable concrete blocking infiltration', keywords: ['impermeable', 'concrete', 'infiltration', 'drains'] },
              { description: 'Shift to rapid surface runoff / overland flow', keywords: ['surface runoff', 'rapid', 'overland'] },
              { description: 'Link to shorter lag time and higher peak discharge', keywords: ['lag time', 'peak', 'discharge'] },
            ],
          },
        ],
      },
      {
        id: 'iggeog-5-2',
        code: '5.2',
        slug: '5.2-coastal-waves-erosion-landforms-and-longshore-drift',
        title: 'Coastal Waves, Erosion Landforms & Longshore Drift Transportation',
        readingMinutes: 11,
        videoTitle: 'Processes of Coastal Erosion & Landform Formation',
        youtubeId: 'jdXlmDU0tkQ',
        videoChannel: 'Internet Geography',
        videoDuration: '05:45',
        courseMatchSummary: '3 of 3 sections match Cambridge IGCSE Geography (0460 Theme 2)',
        cards: [
          {
            title: 'Constructive vs Destructive Waves & Four Erosion Processes',
            summary: 'Wave energy — controlled by wind speed, duration, and **fetch** (unbroken sea distance) — determines whether a coast builds up or retreats.',
            bullets: [
              '**Constructive vs Destructive waves**: **Constructive** waves have long wavelengths, low height (<1 m), low frequency (6–8/min), and strong **swash** > weak backwash (depositing sediment); **Destructive** waves have steep height, short wavelength, high frequency (10–14/min), plunging breakers, and strong **backwash** > swash (scouring beaches/cliffs).',
              '**Four marine erosion processes**: **Hydraulic action** (compressed air blasted into cliff cracks), **Abrasion / Corrasion** (pebbles hurled like sandpaper against rock), **Attrition** (clashing rocks knocking edges off each other to become smoother/smaller), and **Solution / Corrosion** (weakly acidic seawater dissolving chalk/limestone).',
              '**Headlands, Bays & Wave-Cut Platforms**: along **discordant coasts** (alternating hard/soft rock bands), soft clay erodes rapidly into sheltered **bays** while hard chalk/granite juts out as **headlands**; undercutting at high-tide mark creates a **wave-cut notch**, cliff collapse, and retreating **wave-cut platform**.',
            ],
            subHeading: 'Headland Sequence: Crack → Cave → Arch → Stack → Stump',
            subBullets: [
              'Wave refraction concentrates energy onto headland flanks: hydraulic action/abrasion widens a **crack** → hollows a **cave** → punches through into an **arch** → roof collapses under weathering/gravity leaving an isolated **stack** (e.g., Old Harry, Dorset) → eroded down to a low **stump**.',
            ],
            exampleHeading: 'Iconic UK Landform Sequence: Dorset Coast',
            examples: [
              'Swanage Bay (soft Wealden clays) flanked by Ballard Point chalk headland and Old Harry’s stacks/stumps classically illustrates differential coastal erosion.',
            ],
            glossaryPills: [
              { term: 'fetch', definition: 'Maximum uninterrupted distance of open ocean over which wind blows to generate wave size and energy.' },
              { term: 'hydraulic action', definition: 'Erosional force of waves compressing air inside rock fissures, widening cracks violently as pressure releases.' },
              { term: 'wave-cut platform', definition: 'Gently sloping rocky shelf exposed at low tide left behind as repeated notch undercutting forces a cliff face to retreat inland.' },
            ],
            diagram: 'coastal-landforms-processes',
            memoryAid: '4 Coastal Erosions = H.A.A.S. (Hydraulic action, Abrasion, Attrition, Solution); Headland = C-C-A-S-S (Crack, Cave, Arch, Stack, Stump)!',
          },
          {
            title: 'Longshore Drift & Coastal Sediment Transport',
            summary: 'Sediment moves steadily along coastlines in a zigzag conveyor belt driven by oblique prevailing winds.',
            bullets: [
              '**Longshore drift mechanism**: (1) Prevailing wind drives wave **swash** obliquely up the beach at an angle (e.g., 45°), carrying sand/shingle diagonally upslope; (2) Gravity pulls **backwash** straight back downslope at **90°** to the waterline; (3) Thousands of repeated cycles transport material laterally along the shore.',
              '**Four sediment transport modes**: **Traction** (rolling heavy boulders), **Saltation** (bouncing pebbles), **Suspension** (fine silt floating in water), and **Solution** (dissolved minerals).',
              '**Sub-aerial weathering & mass movement**: rainwater freeze-thaw, biological root action, slumping (rotational slips on saturated clay cliffs like Holderness), and rockfalls accelerate cliff retreat alongside marine undercutting.',
            ],
            subHeading: 'Why Wave Refraction Curves Energy onto Headlands',
            subBullets: [
              'Shallow water slows wave crests approaching headlands first, bending wave fronts around the headland flanks (concentrating erosion) while spreading energy weakly inside sheltered bays (encouraging sandy beach deposition).',
            ],
            exampleHeading: 'Rapid Retreat Case: Holderness Coast (Yorkshire)',
            examples: [
              'Unconsolidated glacial boulder clay facing huge North Sea fetch retreats ~2 metres per year through combined hydraulic action, abrasion, and rotational slumping.',
            ],
            glossaryPills: [
              { term: 'longshore drift', definition: 'Zigzag lateral transport of beach sediment driven by angled wind-powered swash and perpendicular gravity-driven backwash.' },
              { term: 'abrasion', definition: 'Sandpaper-like wearing away of coastal cliffs or platforms by rock fragments hurled against them by breaking waves.' },
              { term: 'destructive wave', definition: 'Steep, high-frequency storm wave whose strong backwash strips beach sediment away and accelerates cliff erosion.' },
            ],
            commonMistake: 'Describing attrition as wearing away the CLIFF — attrition ONLY occurs between loose pebbles colliding with *each other* in the water; abrasion wears away the cliff!',
          },
        ],
        checklistPoints: [
          'Contrast constructive and destructive waves by wavelength, frequency, swash/backwash balance, and beach impact.',
          'Explain the four marine erosion processes and trace formation of wave-cut platforms and crack → cave → arch → stack → stump.',
          'Describe the angled-swash / 90°-backwash mechanism of longshore drift clearly.',
        ],
        mcqs: [
          {
            prompt: 'Which coastal erosion process specifically describes loose pebbles colliding with EACH OTHER in breaking waves to become smaller and rounder?',
            options: [
              'Attrition',
              'Hydraulic action',
              'Abrasion',
              'Solution',
            ],
            correctIndex: 0,
            explanation: 'Attrition smooths and shrinks transported load itself; abrasion and hydraulic action attack the cliff face.',
          },
          {
            prompt: 'Why does sediment move laterally along a beach during longshore drift?',
            options: [
              'Prevailing winds push swash obliquely up the beach at an angle while gravity pulls backwash straight downslope at 90°, creating a zigzag path',
              'Both swash and backwash move strictly perpendicular at 90° to the shoreline',
              'Ocean tides pull boulders directly out into the deep ocean trench',
              'Constructive waves stop all sand movement completely',
            ],
            correctIndex: 0,
            explanation: 'Oblique wind-driven swash plus perpendicular gravity backwash produces net lateral drift along the coast.',
          },
          {
            prompt: 'What is the correct chronological sequence of headland erosional landforms?',
            options: [
              'Crack → Cave → Arch → Stack → Stump',
              'Stump → Stack → Arch → Cave → Crack',
              'Spit → Bar → Lagoon → Cliff → Cave',
              'Arch → Crack → Stump → Cave → Stack',
            ],
            correctIndex: 0,
            explanation: 'Marine erosion exploits lines of weakness sequentially until an arch roof collapses under gravity leaving a stack and ultimately a stump.',
          },
        ],
        multiSelect: {
          prompt: 'Select TWO defining features of a DESTRUCTIVE coastal wave.',
          options: [
            'Short wavelength, steep wave height, and high frequency (10–14 waves per minute)',
            'Powerful plunging backwash stronger than swash, stripping sand off the beach',
            'Gentle spilling swash much stronger than backwash, building wide sandy berms',
            'Very low wave height (<1 m) generated strictly by light local breezes',
          ],
          correctIndices: [0, 1],
          explanation: 'Steep storm-driven destructive waves remove sediment via dominant backwash and pound cliff bases.',
        },
        fillBlank: {
          prompt: 'Complete the coastal process definitions.',
          segments: ['The unbroken ocean distance wind blows to build wave energy is the ', ', while breaking waves trapping compressed air inside cliff cracks drive ', '.'],
          wordBank: ['fetch', 'hydraulic action', 'watershed', 'interception'],
          answers: ['fetch', 'hydraulic action'],
          explanation: 'Long fetch fuels high-energy waves that exploit cliff cracks through hydraulic action and abrasion.',
        },
        flashcards: [
          { front: 'Compare constructive vs destructive waves concisely.', backBullets: ['Constructive: low, long wavelength, 6–8/min, strong swash > backwash → builds beach.', 'Destructive: steep, short wavelength, 10–14/min, strong backwash > swash → erodes coast.'] },
          { front: 'How does a wave-cut platform form?', backBullets: ['Erosion carves a wave-cut notch between high/low tide marks; unsupported overhanging cliff collapses repeatedly.', 'As the cliff retreats inland, a gently sloping rocky wave-cut platform remains exposed at low tide.'] },
          { front: 'What is the difference between concordant and discordant coastlines?', backBullets: ['Discordant: rock bands meet the sea at right angles → headlands & bays.', 'Concordant: rock bands run parallel to the sea → coves (like Lulworth Cove) where outer hard rock is breached.'] },
          { front: 'How does sub-aerial weathering assist arch collapse?', backBullets: ['Rainwater chemical/freeze-thaw weathering weakens the unsupported arch roof from above while waves undercut its base until gravity collapses it into a stack.'] },
          { front: 'What are the four sediment transportation modes?', backBullets: ['Traction (rolling), Saltation (bouncing), Suspension (floating silt), Solution (dissolved salts).'] },
        ],
        examStimulus: 'An exposed chalk headland juts into a stormy sea experiencing a 600 km ocean fetch.',
        examParts: [
          {
            label: '(a)',
            prompt: 'Explain step-by-step how a coastal arch forms and eventually collapses into a stack. [4 marks]',
            marks: 4,
            modelAnswer: 'High-energy waves driven across the long fetch attack lines of weakness on the headland flanks via hydraulic action (compressing air in fissures) and abrasion (hurling sediment), widening a crack into a sea cave. Continued erosion deepens the cave right through the narrow headland to form a coastal arch. Over time, wave undercutting at the base combined with sub-aerial weathering weakening the unsupported roof causes the arch top to collapse under gravity, leaving an isolated pillar of rock called a stack.',
            markPoints: [
              { description: 'Hydraulic action and/or abrasion attacking lines of weakness/cracks', keywords: ['hydraulic action', 'abrasion', 'cracks', 'weakness'] },
              { description: 'Progression from crack → cave → cutting through headland to form an arch', keywords: ['cave', 'arch', 'headland', 'through'] },
              { description: 'Combined basal undercutting and sub-aerial weathering on arch roof', keywords: ['undercutting', 'weathering', 'roof', 'gravity'] },
              { description: 'Collapse leaving an isolated rock pillar (stack)', keywords: ['collapse', 'isolated', 'stack'] },
            ],
          },
        ],
      },
      {
        id: 'iggeog-5-3',
        code: '5.3',
        slug: '5.3-coastal-deposition-landforms-and-coastal-engineering',
        title: 'Coastal Deposition (Spits, Bars) & Hard vs Soft Coastal Engineering',
        readingMinutes: 11,
        videoTitle: 'Coastal Deposition Landforms & Spit Formation',
        youtubeId: 'zG9sKIIML7g',
        videoChannel: 'Internet Geography',
        videoDuration: '05:20',
        courseMatchSummary: '3 of 3 sections match Cambridge IGCSE Geography (0460 Theme 2)',
        cards: [
          {
            title: 'Coastal Deposition Landforms: Beaches, Spits, Bars & Sand Dunes',
            summary: 'Where wave energy drops in sheltered water or shallow estuaries, deposited sediment constructs dynamic landforms.',
            bullets: [
              '**Spit formation (e.g., Spurn Head, Hurst Castle)**: longshore drift carries sand/shingle along a coast until an abrupt bend or river estuary mouth causes wave energy to drop and sediment to accumulate outwards into open water; a secondary wind/wave shift curves the tip into a **recurved hook**, sheltering calm mudflats behind where halophyte plants colonise a **saltmarsh**.',
              '**Bar & Lagoon / Tombolo**: if a spit grows completely across a bay linking two headlands (with no strong river current breaking it), it forms a **bar** trapping a freshwater/brackish **lagoon** behind (e.g., Slapton Ley, Devon); if a spit connects the mainland to an offshore island, it forms a **tombolo** (e.g., Chesil Beach to Portland).',
              '**Coastal sand dunes**: onshore winds blow dry sand off wide sandy beaches onto obstacles (driftwood, marram grass), evolving landward from **embryo dunes → foredunes → yellow dunes → fixed grey dunes** via plant succession.',
            ],
            subHeading: 'Coral Reefs & Mangroves (Tropical Coasts)',
            subBullets: [
              'Warm (23–25°C), shallow (<25 m), clear, sunlit saline tropical seas support **coral reefs** (fringing, barrier, atoll) and tangled **mangrove swamps** — vital natural wave buffers shielding tropical coasts from storm surges!',
            ],
            exampleHeading: 'Why Spits Stop Growing Across Estuaries',
            examples: [
              'Strong tidal currents and river discharge scouring out of an estuary sweep away excess sand at the tip, preventing the spit from sealing the river completely.',
            ],
            glossaryPills: [
              { term: 'spit', definition: 'Long narrow finger of deposited sand or shingle extending from a coastal bend into open water via longshore drift, often with a hooked end and sheltered saltmarsh.' },
              { term: 'bar', definition: 'Depositional ridge of sand or shingle stretching fully across a bay between two headlands, enclosing a lagoon behind.' },
              { term: 'saltmarsh', definition: 'Low-energy sheltered mudflat ecosystem behind a spit colonised by salt-tolerant halophyte plants.' },
            ],
          },
          {
            title: 'Hard vs Soft Coastal Management & Terminal Groyne Syndrome',
            summary: 'Coastal planners must weigh economic value of towns against engineering budgets, ecology, and downdrift knock-on effects.',
            bullets: [
              '**Hard engineering**: **Sea walls** (curved concrete deflects wave energy; very durable yet £5,000+/m and visually intrusive); **Groynes** (timber/rock barriers trapping longshore drift to widen tourist beaches — YET cause **terminal groyne syndrome** starving downdrift beaches!); **Rock armour (rip-rap)** & **Gabions** (absorb wave energy cheaply yet need maintenance).',
              '**Soft engineering**: **Beach nourishment** (pumping offshore sand to rebuild natural wave buffer — looks natural, boosts tourism, yet requires repeated costly top-ups); **Dune regeneration** (fencing/planting marram grass); **Managed retreat (coastal realignment)** (allowing low-value farmland to flood into protective saltmarsh — cheap & ecologically rich, yet sparks fierce conflict with displaced farmers!).',
              '**Cost-Benefit Analysis (CBA)**: governments protect high-value resorts/ports (e.g., Mappleton, Hornsea on Holderness) with hard engineering while leaving low-value agricultural villages unprotected.',
            ],
            subHeading: 'Evaluating Coastal Conflict (Stakeholders)',
            subBullets: [
              'Homeowners and hoteliers demand hard sea walls; conservationists and taxpayers often prefer sustainable soft engineering or managed retreat — creating sharp political friction.',
            ],
            exampleHeading: 'Case Study: Mappleton Rock Groynes (Holderness Coast)',
            examples: [
              'Two £2 million rock groynes built in 1991 successfully protected Mappleton’s cliffside B1242 road, yet starved sediment southwards, accelerating erosion at Great Cowden farms to >10 m/yr!',
            ],
            glossaryPills: [
              { term: 'terminal groyne syndrome', definition: 'Accelerated downdrift coastal erosion caused when upstream groynes trap longshore drift sediment and starve beaches further along the coast.' },
              { term: 'beach nourishment', definition: 'Soft-engineering replenishment of an eroded beach using dredged offshore sand to absorb wave energy naturally.' },
              { term: 'managed retreat', definition: 'Sustainable coastal strategy allowing low-value land to flood intentionally into saltmarsh that naturally absorbs storm waves.' },
            ],
            memoryAid: 'Coastal Engineering Check: Groynes = Wide Local Beach / Starved Downdrift! Managed Retreat = Cheap & Eco / Angry Landowners!',
            commonMistake: 'Listing coastal defences without evaluating BOTH pros and cons — Cambridge 0460 top-band answers ALWAYS balance cost, durability, aesthetics, and downdrift impacts.',
          },
        ],
        checklistPoints: [
          'Explain step-by-step formation of a spit (with recurved hook and saltmarsh), a bar/lagoon, and a tombolo.',
          'Outline conditions required for tropical coral reefs and mangrove coastal buffers.',
          'Evaluate hard engineering (sea walls, groynes, rip-rap) against soft engineering (nourishment, managed retreat) using a named coastal case study.',
        ],
        mcqs: [
          {
            prompt: 'Why does a sheltered saltmarsh frequently develop directly behind a coastal spit?',
            options: [
              'The spit shields the water behind it from strong waves, allowing fine silt to settle into mudflats colonised by salt-tolerant plants',
              'Destructive storm waves pound the area behind the spit continuously',
              'Concrete groynes automatically plant saltmarsh grass',
              'River discharge disappears permanently behind every spit',
            ],
            correctIndex: 0,
            explanation: 'Low-energy sheltered conditions behind the hook allow silt flocculation and ecological succession into biodiverse saltmarshes.',
          },
          {
            prompt: 'What negative coastal consequence is known as "terminal groyne syndrome"?',
            options: [
              'Groynes trap longshore drift sediment locally, starving downdrift beaches of protective sand and accelerating cliff erosion further along the coast',
              'Sea walls collapsing immediately in calm summer weather',
              'Sand dunes growing too tall for tourists to cross',
              'Coral reefs growing rapidly inside cold Arctic waters',
            ],
            correctIndex: 0,
            explanation: 'Starving the coastal sediment budget downdrift creates classic stakeholder conflict (e.g., Mappleton vs Great Cowden).',
          },
          {
            prompt: 'Which combination of environmental conditions is essential for tropical coral reef growth?',
            options: [
              'Warm water (23–25°C), shallow depth (<25 m), clear sediment-free sunlit water, and normal marine salinity',
              'Freezing polar currents, deep dark trenches (>500 m), and muddy freshwater river mouths',
              'High turbidity silt runoff and heavy agricultural fertiliser pollution',
              'Sub-zero air temperatures with zero sunlight penetration',
            ],
            correctIndex: 0,
            explanation: 'Symbiotic zooxanthellae algae inside coral polyps require warm, clean, sunlit shallow seas to photosynthesise.',
          },
        ],
        multiSelect: {
          prompt: 'Select TWO advantages of SOFT engineering coastal management (such as beach nourishment or managed retreat) compared with concrete sea walls.',
          options: [
            'Lower upfront construction cost and preservation of natural scenic aesthetics or wetland habitats',
            'Works alongside natural coastal sediment flows without triggering severe downdrift terminal groyne erosion',
            'Guarantees zero maintenance forever without any sand replacement or land loss',
            'Prevents all low-lying farmland from ever flooding',
          ],
          correctIndices: [0, 1],
          explanation: 'Soft engineering harmonises with natural processes and ecosystems, though nourishment needs periodic replenishment and retreat sacrifices low-value land.',
        },
        fillBlank: {
          prompt: 'Complete the coastal deposition and management concepts.',
          segments: ['When a spit grows completely across a bay enclosing a lagoon it forms a ', ', while starving downdrift beaches by trapping sand behind upstream barriers causes ', '.'],
          wordBank: ['bar', 'terminal groyne syndrome', 'fetch', 'watershed'],
          answers: ['bar', 'terminal groyne syndrome'],
          explanation: 'Connecting sediment transport (longshore drift) directly to both landforms and engineering consequences earns top 0460 marks.',
        },
        flashcards: [
          { front: 'Why do coastal spits often develop a curved hook at their tip?', backBullets: ['Temporary changes in secondary wind and wave direction bend newly deposited sediment inward toward the sheltered bay.'] },
          { front: 'How does a tombolo differ from a bar?', backBullets: ['A bar stretches across a bay joining two headlands (trapping a lagoon); a tombolo joins the mainland out to an offshore island.'] },
          { front: 'Why is beach nourishment popular at tourist resorts yet expensive long-term?', backBullets: ['Creates wide natural sandy beaches attracting visitors and absorbing wave energy, yet storms and longshore drift wash sand away requiring repeated expensive dredging.'] },
          { front: 'Why does "managed retreat" often spark fierce local opposition?', backBullets: ['Requires sacrificing coastal farmland, cottages, or roads to the sea — locals feel abandoned despite overall cost-benefit savings.'] },
          { front: 'How do mangrove forests naturally defend tropical coastlines?', backBullets: ['Dense tangled prop roots dissipate storm-surge wave energy, trap protective mud sediment, and shelter juvenile fish nurseries.'] },
        ],
        examStimulus: 'A coastal town builds rock groynes to widen its beach for tourism, while farmers 3 km downdrift report cliff retreat doubling to 5 metres per year.',
        examParts: [
          {
            label: '(a)',
            prompt: 'Explain why building groynes at the town accelerated erosion at the farms downdrift, and evaluate one alternative soft-engineering option. [4 marks]',
            marks: 4,
            modelAnswer: 'The rock groynes block lateral longshore drift, trapping protective beach sand at the tourist town while starving the coastline 3 km downdrift (terminal groyne syndrome); without a wide beach to absorb wave energy, destructive waves directly pound and erode the farmers’ cliffs faster. An alternative soft-engineering approach such as beach nourishment replenishes sand naturally along the wider sediment cell without starving neighbours, though its key drawback is needing repeated expensive dredging after winter storms.',
            markPoints: [
              { description: 'Explains groynes blocking longshore drift / trapping sand locally', keywords: ['longshore drift', 'trapping', 'groynes', 'sand'] },
              { description: 'Links sediment starvation downdrift (terminal groyne syndrome) to faster cliff erosion', keywords: ['starving', 'terminal groyne', 'downdrift', 'erode'] },
              { description: 'Names and explains a valid soft-engineering alternative (beach nourishment / managed retreat / dunes)', keywords: ['beach nourishment', 'managed retreat', 'soft-engineering', 'replenishes'] },
              { description: 'Includes balanced evaluation noting a clear limitation (cost/storms/land loss)', keywords: ['drawback', 'expensive', 'storms', 'repeated'] },
            ],
          },
        ],
      },
    ],
  },
  {
    number: 6,
    title: 'Ecosystems, Map Skills & Fieldwork Investigation (Papers 2 & 4)',
    accentColor: '#15803D',
    cheatSummary: 'Tropical rainforests & hot deserts (Gersmehl nutrient cycle, plant adaptations, deforestation), Paper 2 Ordnance Survey map mastery (6-figure grid refs, contours, cross-sections), and Paper 4 fieldwork hypotheses, sampling & data presentation.',
    cheatHeading: 'Ecosystems, Paper 2 Map Skills & Paper 4 Fieldwork Toolkit (0460)',
    cheatPoints: [
      'Tropical Rainforests (equatorial, >2000 mm rain, ~27°C): 4 vertical layers (emergents, canopy, understorey, shrub), buttress roots, drip-tip leaves, lianas; **Nutrient Cycle**: huge **Biomass** store, rapid decomposition, thin leached **Soil** (so clearing forest kills fertility fast!).',
      'Hot Deserts (high-pressure subtropical belts ~30°N/S, <250 mm rain, huge diurnal range): xerophyte adaptations (cacti — waxy cuticle, spines reducing transpiration, deep taproots/shallow spreaders, nocturnal animals).',
      'Paper 2 Map Skills: 6-figure grid references ("along the corridor, up the stairs" — eastings BEFORE northings!), measuring curved distances along roads/rivers, reading contour spacing (close = steep, wide = gentle, V-shapes pointing uphill = river valleys), and compass bearings.',
      'Paper 4 Fieldwork: testable **hypotheses** (e.g., Bradshaw river model), **random / systematic / stratified sampling**, minimizing measurement error/bias, selecting appropriate graphs (scatter, choropleth, radial, kite, bipolar), and writing grounded **evaluations** (limitations + improvements).',
    ],
    cheatPitfalls: [
      'In 6-figure grid references, ALWAYS read **Eastings (bottom/top numbers) FIRST**, then **Northings (side numbers) SECOND** — flipping them loses easy Paper 2 marks instantly!',
      'Explain clearly WHY tropical rainforest soils (latosols) are actually infertile once trees are cut: heavy daily rain rapidly **leaches** nutrients away once the living biomass/canopy cycle is broken!',
      'In Paper 4 Evaluation questions, NEVER write "we should have been more careful" — give concrete methodological improvements (larger sample size, digital clinometer/flowmeter, repeat measurements across seasons, stratified site spacing).',
    ],
    subtopics: [
      {
        id: 'iggeog-6-1',
        code: '6.1',
        slug: '6.1-rainforests-hot-deserts-and-nutrient-cycle',
        title: 'Tropical Rainforests, Hot Deserts & The Nutrient Cycle',
        readingMinutes: 11,
        videoTitle: 'Understanding the Gersmehl Nutrient Cycle & Rainforest Ecosystems',
        youtubeId: 'lAVWNzQwYus',
        videoChannel: 'Internet Geography',
        videoDuration: '04:55',
        courseMatchSummary: '3 of 3 sections match Cambridge IGCSE Geography (0460 Theme 2)',
        cards: [
          {
            title: 'Tropical Rainforest Climate, Adaptations & Nutrient Cycle',
            summary: 'Equatorial convectional rain and constant warmth sustain Earth’s richest biodiversity — yet rest on a surprisingly fragile nutrient cycle.',
            bullets: [
              '**Equatorial climate**: located within 5°–10° of the Equator; intense overhead solar heating drives daily afternoon **convectional rainfall** (>2,000 mm/yr) and steady ~27°C temperatures with almost zero seasonal change.',
              '**Plant adaptations**: tall **emergents** (40–50 m) and dense **canopy** intercept light; **buttress roots** anchor giant trunks in shallow topsoil; waxy **drip-tip leaves** shed torrential rain preventing fungal rot; **lianas** and **epiphytes** climb toward canopy sunlight.',
              '**Gersmehl Nutrient Cycle**: heat and moisture decompose fallen **litter** rapidly into shallow roots so nearly all nutrients sit locked inside living **biomass** — once cleared for cattle ranching, logging, soy, or palm oil, heavy rain **leaches** exposed red *latosol* soil barren within 2–3 years!',
            ],
            subHeading: 'Impacts & Sustainable Rainforest Management',
            subBullets: [
              'Deforestation accelerates soil erosion, local drying, indigenous displacement, biodiversity collapse, and global CO₂ emissions — countered by **selective logging**, **ecotourism**, FSC timber certification, and debt-for-nature swaps.',
            ],
            exampleHeading: 'Case Study: Amazon Rainforest (Brazil)',
            examples: [
              'Cattle ranching (~70%+ of historic clearing), soy expansion, mining, and the Trans-Amazonian Highway drove rapid clearing, countered by satellite monitoring, indigenous reserves, and sustainable extractive forestry.',
            ],
            glossaryPills: [
              { term: 'convectional rainfall', definition: 'Intense afternoon tropical rain driven by strong solar heating causing warm moist air to rise rapidly, cool, and condense.' },
              { term: 'leaching', definition: 'Rapid downward washing of soluble soil nutrients out of topsoil by heavy percolating rainwater once forest cover is removed.' },
              { term: 'drip-tip leaves', definition: 'Pointed waxy rainforest leaf adaptations channelling torrential rain off quickly to prevent branch weight damage and fungal rot.' },
            ],
          },
          {
            title: 'Hot Deserts: Climate Controls & Xerophyte Survival',
            summary: 'Subtropical high-pressure belts (~20°–30° N/S) bring sinking dry air, cloudless skies, and extreme daily temperature swings.',
            bullets: [
              '**Why hot deserts are dry**: descending air of the **Hadley Cell** warms and suppresses cloud formation (Sahara, Arabian, Australian); cold offshore currents (Atacama/Namib) and mountain **rain shadows** intensify aridity (<250 mm/yr).',
              '**Huge diurnal temperature range**: cloudless skies allow fierce daytime solar heating (>45°C) followed by rapid nighttime long-wave radiation cooling (near 0°C).',
              '**Plant & animal adaptations (Xerophytes)**: cacti store water in fleshy succulent stems, replace leaves with **spines** (cutting transpiration & deterring grazers), seal moisture behind waxy cuticles, and pair shallow spreading roots (catching rare showers) with deep **taproots** reaching groundwater; desert foxes/rodents are **nocturnal** with large heat-radiating ears.',
            ],
            subHeading: 'Desertification Risk on Desert Margins (The Sahel)',
            subBullets: [
              'Overgrazing, fuelwood clearing, and climate droughts strip protective Sahel scrubland, triggering wind erosion — combated via stone bunds (*diguettes*), drought-resistant crops, and the Great Green Wall.',
            ],
            exampleHeading: 'Adaptive Ingenuity: The Saguaro Cactus',
            examples: [
              'Pleated accordion stems swell to store thousands of litres after rare flash storms while opening stomata only at cool night (CAM photosynthesis) to minimise water loss.',
            ],
            glossaryPills: [
              { term: 'xerophyte', definition: 'Plant specially adapted to survive arid desert conditions by storing water and minimising stomatal transpiration.' },
              { term: 'diurnal temperature range', definition: 'Difference between daytime maximum and nighttime minimum temperatures — extreme in cloudless hot deserts.' },
              { term: 'rain shadow', definition: 'Dry leeward zone behind a high mountain range where descending air warms after losing moisture on the windward slope.' },
            ],
            memoryAid: 'Rainforest = Big Biomass + Fast Decay + Rapid Leaching; Desert = Sinking Hadley Air + Extreme Diurnal Swing + Xerophyte Spines!',
            commonMistake: 'Saying tropical rainforests must have rich, deep fertile soil because the trees are huge — the exact opposite is true: nutrients reside in the *living biomass*, NOT the heavily leached topsoil!',
          },
        ],
        checklistPoints: [
          'Explain equatorial convectional rainfall, rainforest plant adaptations, and why deforestation causes rapid nutrient leaching.',
          'Explain why hot deserts occur near 30° N/S with huge diurnal temperature swings and xerophyte survival traits.',
          'Evaluate sustainable management approaches for rainforests (selective logging, ecotourism) and desert margins (stone bunds).',
        ],
        mcqs: [
          {
            prompt: 'Why does cleared tropical rainforest land rapidly lose agricultural fertility within just 2–3 years?',
            options: [
              'Most nutrients were stored in the living forest biomass; removing trees halts leaf-litter recycling and exposes thin soil to rapid nutrient leaching by torrential rain',
              'Tropical climates are too cold for bacteria to decompose organic matter',
              'Rainforests receive less than 250 mm of rainfall per year',
              'Buttress roots permanently poison underlying bedrock',
            ],
            correctIndex: 0,
            explanation: 'Breaking the tight biomass-litter-root nutrient loop allows heavy equatorial rain to wash away remaining minerals rapidly.',
          },
          {
            prompt: 'Why do hot deserts such as the Sahara experience an extreme diurnal (day-to-night) temperature range?',
            options: [
              'Descending high-pressure air leaves skies cloudless, maximising intense daytime heating and rapid overnight heat loss back to space',
              'Thick daily equatorial cloud cover traps warmth overnight',
              'Heavy nightly snowfall melts every morning',
              'Ocean currents reverse direction every twelve hours',
            ],
            correctIndex: 0,
            explanation: 'Without insulating cloud cover or moisture, daytime solar insolation scorches surfaces while nighttime long-wave radiation escapes swiftly.',
          },
          {
            prompt: 'How do spines instead of broad leaves help desert cacti (xerophytes) survive extreme aridity?',
            options: [
              'They drastically reduce surface area for stomatal transpiration water loss while deterring thirsty herbivores',
              'They trap torrential daily monsoon floods on the canopy',
              'They increase rapid evaporation to warm the stem',
              'They anchor 50-metre tall emergent trunks',
            ],
            correctIndex: 0,
            explanation: 'Minimising transpiration surface area and deterring grazing are classic xerophytic survival traits.',
          },
        ],
        multiSelect: {
          prompt: 'Select TWO sustainable methods that protect tropical rainforests while still supporting local livelihoods.',
          options: [
            'Selective logging targeting only mature high-value trees while leaving canopy ecosystems and saplings intact',
            'Community-run ecotourism generating local income directly dependent on preserving intact wildlife and forest cover',
            'Clear-felling vast tracts for extensive short-term cattle pastures',
            'Building unregulated highways through protected indigenous reserves',
          ],
          correctIndices: [0, 1],
          explanation: 'Selective logging and ecotourism align economic income directly with long-term forest conservation.',
        },
        fillBlank: {
          prompt: 'Complete the ecosystem adaptation and climate concepts.',
          segments: ['Torrential tropical rainfall washing soluble nutrients out of cleared soil is ', ', while plants adapted to arid deserts with spines and water-storing stems are ', '.'],
          wordBank: ['leaching', 'xerophytes', 'fetch', 'confluence'],
          answers: ['leaching', 'xerophytes'],
          explanation: 'Mastering ecological mechanisms connects physical climate directly to human management dilemmas.',
        },
        flashcards: [
          { front: 'Why do rainforest emergent trees grow giant buttress roots?', backBullets: ['Topsoil nutrients sit in the top 30 cm, so roots spread shallowly rather than deep.', 'Wide triangular buttresses prop up 45 m trunks against tropical winds.'] },
          { front: 'What are the three stores in the Gersmehl Nutrient Cycle?', backBullets: ['Biomass (living plants/animals — HUGE in rainforests), Litter (dead surface matter — tiny due to fast hot/wet decay), Soil (small/leached).'] },
          { front: 'How does the Hadley Cell create hot deserts around 30°N and 30°S?', backBullets: ['Warm air rises at the Equator (dumping rain), moves poleward aloft, cools, and sinks around 30° latitude — sinking air compresses, warms, and inhibits cloud condensation.'] },
          { front: 'How do stone bunds (*diguettes*) combat desertification in the Sahel?', backBullets: ['Low stone lines placed along contours slow surface runoff after rare storms, trapping topsoil and letting water soak into crops.'] },
          { front: 'Why are desert animals frequently nocturnal and pale-coloured?', backBullets: ['Burrowing underground by day avoids >45°C heat stress; pale coats reflect solar radiation and camouflage against sand.'] },
        ],
        examStimulus: 'After 500 hectares of Amazon rainforest were clear-felled for cattle grazing, local rivers turned muddy brown and grass pastures failed within three years.',
        examParts: [
          {
            label: '(a)',
            prompt: 'Explain how clearing the rainforest disrupted the nutrient cycle and caused both muddy rivers and declining pasture fertility. [4 marks]',
            marks: 4,
            modelAnswer: 'In an intact rainforest, most nutrients are held inside the living biomass and recycled swiftly from fallen litter into shallow roots. Clear-felling removes this living canopy and halts litter input, leaving bare soil exposed to intense equatorial convectional rain: rainwater rapidly washes soluble minerals downward via leaching (destroying pasture fertility within three years) while surface runoff erodes exposed topsoil straight into local rivers, turning them muddy brown.',
            markPoints: [
              { description: 'Identifies biomass as main nutrient store / disruption of litter recycling', keywords: ['biomass', 'litter', 'recycled', 'canopy'] },
              { description: 'Explains rapid leaching of exposed soil minerals destroying fertility', keywords: ['leaching', 'minerals', 'fertility', 'bare soil'] },
              { description: 'Explains soil erosion / surface runoff carrying exposed sediment into rivers', keywords: ['erosion', 'surface runoff', 'sediment', 'topsoil'] },
              { description: 'Links directly to intense equatorial convectional rainfall', keywords: ['convectional', 'equatorial', 'rain'] },
            ],
          },
        ],
      },
      {
        id: 'iggeog-6-2',
        code: '6.2',
        slug: '6.2-paper-2-map-skills-grids-contours-and-cross-sections',
        title: 'Paper 2 Map Skills: 6-Figure Grid References, Contours & Cross-Sections',
        readingMinutes: 11,
        videoTitle: 'Coastal & Spatial Process Visualisation for Paper 2 Map Analysis',
        youtubeId: 'pWhLny_5iM4',
        videoChannel: 'Internet Geography',
        videoDuration: '05:12',
        courseMatchSummary: '3 of 3 sections match Cambridge IGCSE Geography (0460 Paper 2)',
        cards: [
          {
            title: 'Precision OS Map Coordinates, Scale & Compass Bearings',
            summary: 'Paper 2 awards high guaranteed marks for crisp, exact reading of 1:25,000 and 1:50,000 topographic map extracts.',
            bullets: [
              '**4-Figure & 6-Figure Grid References**: always read **Eastings (horizontal x-axis along bottom) FIRST**, then **Northings (vertical y-axis along side) SECOND** ("Along the corridor, then up the stairs"); divide each grid square mentally into tenths (0–9) to pinpoint exact churches, bridges, or spot heights.',
              '**Scale & curved distance**: on a **1:50,000** map, `2 cm = 1 km` (on **1:25,000**, `4 cm = 1 km`); to measure winding roads or rivers accurately, mark short straight segments sequentially along a straight-edged strip of paper, then lay the strip against the linear scale bar!',
              '**16-point compass & 3-figure bearings**: bearings are always measured **clockwise from Grid North (000°)** as three digits (e.g., East = `090°`, South = `180°`, Northwest = `315°`).',
            ],
            subHeading: 'Reading Drainage & Settlement Patterns on Maps',
            subBullets: [
              'Identify **linear** settlements (following roads/valleys), **nucleated** (clustered around crossroads/bridges), and **dispersed** (isolated upland farms) — ALWAYS back every map claim with specific **grid references, road numbers, or spot heights**!',
            ],
            exampleHeading: 'Worked 6-Figure Pinpoint',
            examples: [
              'A church sitting 4 tenths across square 42 and 7 tenths up square 18 has 6-figure grid reference **424187** (never 187424!).',
            ],
            glossaryPills: [
              { term: '6-figure grid reference', definition: 'Six-digit map coordinate combining 3-digit Easting followed by 3-digit Northing to locate a feature within a 100 m × 100 m square.' },
              { term: 'contour interval', definition: 'Constant vertical height difference (typically 10 m or 20 m) separating adjacent brown contour lines on a topographic map.' },
              { term: 'three-figure bearing', definition: 'Direction angle measured clockwise from North (000° to 360°) written with three digits (e.g., 045°).' },
            ],
          },
          {
            title: 'Reading Relief: Contours, Gradients & Cross-Sections',
            summary: 'Translating flat 2D brown contour lines into 3D hills, valleys, spurs, and steep cliffs unlocks the trickiest Paper 2 questions.',
            bullets: [
              '**Contour rules**: closely packed contours = **steep slope**; widely spaced contours = **gentle/flat terrain**; closed concentric rings = **hill/knoll** (check spot height/trig pillar inside); **V-shaped contours pointing UPHILL** = **river valley** (the river flows opposite to the V’s tip!).',
              '**Drawing a Cross-Section**: lay a clean paper strip along line A–B → tick and label every contour height crossing the strip + key features (river, road) → transfer ticks onto the vertical height grid → join dots with a **smooth natural curve** (never a spiky ruler zig-zag!).',
              '**Describing relief systematically**: state (1) maximum/minimum heights (m), (2) slope steepness & aspect, (3) named landforms (valley, ridge, floodplain, plateau), and (4) compass quadrants (e.g., "steeply rising to 340 m in the north-west").',
            ],
            subHeading: 'Explaining Human-Physical Links on Paper 2',
            subBullets: [
              'Link map evidence directly: e.g., *"Roads wind along the 50 m valley floor avoiding steep closely spaced contours above 200 m in grid square 3421."*',
            ],
            exampleHeading: 'Checking River Flow Direction on Maps',
            examples: [
              'Rivers ALWAYS flow downhill from higher to lower contour values (and wider blue lines toward the sea/confluence) — check contour numbers + uphill-pointing V-bends!',
            ],
            glossaryPills: [
              { term: 'cross-section', definition: 'Side-on vertical profile slice drawn across a map transect showing exact relief elevation changes between two points.' },
              { term: 'nucleated settlement', definition: 'Compact village or town clustered tightly around a bridge, crossroads, or fertile lowland site.' },
              { term: 'gradient', definition: 'Ratio of vertical height rise to horizontal ground distance measuring slope steepness (e.g., 1 in 5 = steep).' },
            ],
            memoryAid: 'Map Gold Rules: Eastings FIRST (Corridor → Stairs); Close Contours = Steep; Valley V’s point UPHILL; Smooth Curve on Cross-Sections!',
            commonMistake: 'Joining cross-section dots with straight jagged ruler segments or forgetting to quote map evidence (exact grid references, contour heights, compass directions) when describing relief!',
          },
        ],
        checklistPoints: [
          'Determine 6-figure grid references (Eastings first), curved distances using paper strips, and 3-figure clockwise bearings accurately.',
          'Interpret contour spacing, uphill-pointing river valleys, spurs, and construct smooth-curve relief cross-sections.',
          'Support every Paper 2 settlement or relief description with explicit map evidence (grid refs, heights, compass directions).',
        ],
        mcqs: [
          {
            prompt: 'A bridge sits 6 tenths east of grid line 53 and 2 tenths north of grid line 81. What is its exact 6-figure grid reference?',
            options: [
              '536812',
              '812536',
              '532816',
              '653281',
            ],
            correctIndex: 0,
            explanation: 'Eastings always come first (53 + 6 = 536), followed by Northings (81 + 2 = 812) → 536812.',
          },
          {
            prompt: 'On a 1:50,000 topographic map, how do brown contour lines reveal a steep river valley?',
            options: [
              'Contours are packed closely together and bend into V-shapes pointing uphill toward higher elevations',
              'Contours sit very far apart with V-shapes pointing downhill toward the sea',
              'Blue squares replace all brown contour lines',
              'Every contour line has identical height 0 m',
            ],
            correctIndex: 0,
            explanation: 'Close spacing signifies steep valley sides, and V-notches cut into contours point upstream (uphill).',
          },
          {
            prompt: 'On a 1:50,000 scale map (where 2 cm = 1 km), a curved road measures 7.0 cm along a paper strip. What is its true ground length?',
            options: [
              '3.5 km',
              '7.0 km',
              '14.0 km',
              '1.75 km',
            ],
            correctIndex: 0,
            explanation: '7.0 cm ÷ 2 cm/km = 3.5 km actual ground distance.',
          },
        ],
        multiSelect: {
          prompt: 'Select TWO essential rules for scoring full marks when drawing a topographic cross-section on Paper 2.',
          options: [
            'Mark every contour crossing accurately along a straight paper strip and connect plotted heights with a smooth natural curve',
            'Label key map features (such as a river channel or main road) clearly at their exact horizontal positions along the profile',
            'Connect dots with sharp zigzag ruler lines to look tidy',
            'Guess heights roughly without checking the map’s contour interval',
          ],
          correctIndices: [0, 1],
          explanation: 'Accurate contour transfer, smooth natural landform curves, and labelled key features secure full cross-section marks.',
        },
        fillBlank: {
          prompt: 'Complete the Paper 2 topographic map skills rules.',
          segments: ['The fixed vertical elevation gap between neighbouring contour lines is the ', ', while a side-on terrain profile drawn from A to B is a ', '.'],
          wordBank: ['contour interval', 'cross-section', 'xerophyte', 'leaching'],
          answers: ['contour interval', 'cross-section'],
          explanation: 'Always check the contour interval in the map key before calculating hill heights or gradients.',
        },
        flashcards: [
          { front: 'How do you read a 3-figure compass bearing accurately?', backBullets: ['Place protractor 0° aligned due North on the origin point.', 'Read angle strictly CLOCKWISE and write 3 digits (e.g., 065°, 225°).'] },
          { front: 'Contrast linear, nucleated, and dispersed settlement patterns on a map.', backBullets: ['Linear: stretched along a road/valley/coast; Nucleated: clustered tightly around crossroads/bridge; Dispersed: scattered isolated farms on hills.'] },
          { front: 'How do you measure a winding river cleanly on Paper 2?', backBullets: ['Pivot a straight-edged scrap strip along each short straight bend, ticking segments sequentially, then measure total length on the scale bar.'] },
          { front: 'What does a 1:25,000 scale equal in cm per km vs 1:50,000?', backBullets: ['1:25,000 → 4 cm = 1 km (more detailed); 1:50,000 → 2 cm = 1 km (covers wider region).'] },
          { front: 'Why must Paper 2 descriptions ALWAYS include map evidence?', backBullets: ['Stating "it is hilly" scores low; writing "steep relief rises to 285 m in the NW (square 4128) with closely spaced 20 m contours" earns full marks.'] },
        ],
        examStimulus: 'On a 1:50,000 map extract, Town M lies on wide-spaced 10 m contours next to a bridge at grid reference 482195, while steep closely spaced contours rise to 310 m in the north-east with only scattered farmhouses.',
        examParts: [
          {
            label: '(a)',
            prompt: 'Using map evidence, describe the relief and explain two reasons why nucleated settlement developed at Town M rather than in the north-east. [4 marks]',
            marks: 4,
            modelAnswer: 'The area around Town M (482195) is flat, low-lying land shown by widely spaced 10 m contours, contrasting with steep upland slopes rising to 310 m with closely packed contours in the north-east. Nucleated settlement developed at Town M first because flat lowland terrain is far easier and cheaper for constructing houses, roads, and farmland than steep north-eastern hills; second, the river bridge at 482195 created a natural routeway focal point for trade and transport accessibility.',
            markPoints: [
              { description: 'Accurate map-evidenced relief description (flat/lowland 10 m wide contours vs steep 310 m NE)', keywords: ['482195', 'widely spaced', '310', 'steep'] },
              { description: 'Reason 1: Flat terrain easier/cheaper for building homes, roads, or farming', keywords: ['flat', 'building', 'cheaper', 'roads'] },
              { description: 'Reason 2: Bridge / river crossing acting as transport/trade focal point', keywords: ['bridge', 'transport', 'trade', 'focal'] },
              { description: 'Explicit contrast against steep scattered upland north-east', keywords: ['north-east', 'contrasting', 'upland'] },
            ],
          },
        ],
      },
      {
        id: 'iggeog-6-3',
        code: '6.3',
        slug: '6.3-paper-4-fieldwork-hypotheses-sampling-and-evaluation',
        title: 'Paper 4 Alternative to Coursework: Hypotheses, Sampling & Data Presentation',
        readingMinutes: 12,
        videoTitle: 'Coastal Management & Fieldwork Evaluation Skills (Paper 4)',
        youtubeId: 'jmCiIZ6boaQ',
        videoChannel: 'Internet Geography',
        videoDuration: '04:40',
        courseMatchSummary: '3 of 3 sections match Cambridge IGCSE Geography (0460 Paper 4)',
        cards: [
          {
            title: 'Fieldwork Design: Hypotheses, Sampling & Risk Assessment',
            summary: 'Paper 4 tests whether you can plan, collect, graph, analyse, and critically evaluate real physical and human geographical investigations.',
            bullets: [
              '**Testable Hypotheses**: clear directional statements rooted in geographical theory — e.g., Bradshaw river model (*"River velocity and cross-sectional area increase downstream while pebble angularity decreases"*) or urban CBD (*"Pedestrian count and building height decrease with distance from the CBD peak land value intersection"*).',
              '**Three Core Sampling Methods**: **Random** (random number generator eliminates personal bias, yet may accidentally cluster and miss key sections); **Systematic** (regular intervals — e.g., every 10 m up a beach transect or every 5th shopper — ensures even spatial coverage, yet risks periodic bias); **Stratified** (proportional sub-groups by age/land-use — ensures minority representation!).',
              '**Risk Assessments**: identify *specific hazard* + *concrete precaution* (e.g., slippery river rocks → wear sturdy waterproof boots & avoid measuring during high-flow storms; urban traffic/strangers → work in supervised groups wearing high-vis vests).',
            ],
            subHeading: 'Classic Paper 4 Equipment',
            subBullets: [
              '**Rivers**: tape measure, metre rule (depth), floating orange/stopwatch OR **digital flowmeter** (velocity), callipers + Powers roundness chart (pebbles). **Coasts**: ranging poles + **clinometer** (beach angle), quadrat, compass. **Urban**: tally clicker, **bipolar environmental quality survey** (-2 to +2), questionnaire.',
            ],
            exampleHeading: 'Avoiding Bias in Questionnaire Design',
            examples: [
              'Use mostly closed tick-box options for fast quantitative graphing plus 1–2 open "why?" prompts; avoid leading questions (*"Don’t you agree traffic is terrible?"*) and pilot-test first!',
            ],
            glossaryPills: [
              { term: 'systematic sampling', definition: 'Selecting fieldwork measurements at fixed regular intervals (e.g., every 5 m along a transect) to ensure even spatial coverage.' },
              { term: 'bipolar survey', definition: 'Environmental quality scoring sheet rating paired opposite traits (e.g., clean +2 to heavily littered -2) across urban or coastal sites.' },
              { term: 'clinometer', definition: 'Hand-held optical angle instrument paired with ranging poles to measure beach or hill slope gradients accurately.' },
            ],
          },
          {
            title: 'Data Presentation, Statistical Analysis & Rigorous Evaluation',
            summary: 'Choosing the right graph and writing sharp methodological evaluations unlocks full marks on Paper 4’s final questions.',
            bullets: [
              '**Matching graphs to data**: **Scatter graph + line of best fit** (correlation between two continuous variables like pebble size vs distance downstream); **Bar/Divided bar** (discrete site counts); **Pie/Proportional circles** (shares of a total); **Isoline/Choropleth** (spatial zones); **Radar/Kite diagram** (environmental quality or dune vegetation transects).',
              '**Data analysis & anomalies**: state overall trend clearly (positive/negative/no correlation), quote **exact supporting numerical figures** from tables/graphs, identify specific **anomalies**, and explain *geographical reasons* behind anomalies (e.g., a tributary entering or a groyne trapping sand!).',
              '**Evaluating limitations & improvements**: link a specific source of error directly to a precise upgrade — e.g., *"Floating oranges snagged on riverbed weeds → upgrade to a digital impellor flowmeter taking 3 repeats per site and averaging"* or *"Single Tuesday morning pedestrian count missed weekend shoppers → repeat counts morning/noon/evening on weekday AND Saturday."*',
            ],
            subHeading: 'Hypothesis Verdict Structure',
            subBullets: [
              'Open with a clear decision (**True / Partially True / False**), back it with at least 2–3 exact paired data statistics, and acknowledge any anomalous site honestly.',
            ],
            exampleHeading: 'High-Mark Paper 4 Evaluation Sentence',
            examples: [
              '"Bipolar environmental quality scores are subjective because two students judge \'litter\' differently; having the same pair score every site against photo benchmarks improves reliability."',
            ],
            glossaryPills: [
              { term: 'scatter graph', definition: 'Two-axis plot displaying correlation between two continuous variables using plotted points and a line of best fit.' },
              { term: 'anomaly', definition: 'Individual data measurement falling noticeably outside the main trend or line of best fit, requiring geographical explanation.' },
              { term: 'reliability', definition: 'Consistency and repeatability of fieldwork data strengthened by larger sample sizes, digital tools, and repeated averaged readings.' },
            ],
            memoryAid: 'Paper 4 Evaluation Formula = Specific Flaw (Not "be careful"!) + Why It Biased Data + Concrete Methodological Fix!',
            commonMistake: 'Writing generic Paper 4 improvements like "do it better next time" or "get better equipment" — ALWAYS name the exact tool (digital flowmeter, callipers, stratified sampling) and explain HOW it boosts accuracy!',
          },
        ],
        checklistPoints: [
          'Compare random, systematic, and stratified sampling and design concrete fieldwork risk assessments.',
          'Select optimal instruments and graphs (scatter, bipolar, kite, bar) for river, coastal, and urban investigations.',
          'Write data-backed hypothesis conclusions noting anomalies and concrete methodological improvements.',
        ],
        mcqs: [
          {
            prompt: 'Which sampling strategy is MOST appropriate for measuring beach slope angle and pebble size at regular 5-metre intervals from the waterline to the backshore?',
            options: [
              'Systematic sampling along a transect line',
              'Snowball sampling of local shoppers',
              'Randomly picking pebbles only where they look smoothest',
              'Measuring only one single point beside the car park',
            ],
            correctIndex: 0,
            explanation: 'Systematic sampling at fixed transect intervals captures gradual spatial change evenly from low to high beach.',
          },
          {
            prompt: 'Which graph type is BEST suited to test whether river pebble length decreases as distance downstream increases?',
            options: [
              'Scatter graph with a line of best fit',
              'Pie chart',
              'Bipolar environmental score table',
              'Simple sketch map with no numerical scale',
            ],
            correctIndex: 0,
            explanation: 'Scatter graphs test correlation between two continuous numerical variables and spotlight anomalies clearly.',
          },
          {
            prompt: 'Why is replacing a floating orange and stopwatch with a digital impellor flowmeter a strong Paper 4 evaluation improvement?',
            options: [
              'Floating oranges snag on weeds, drift in wind, and only measure surface speed, whereas a digital flowmeter measures true submerged channel velocity more reliably',
              'Digital flowmeters eliminate the need to visit the river at all',
              'Oranges sink immediately to the riverbed',
              'Flowmeters automatically interview tourists on the bank',
            ],
            correctIndex: 0,
            explanation: 'Linking a concrete measurement flaw to a named instrument fix secures full evaluation marks.',
          },
        ],
        multiSelect: {
          prompt: 'Select TWO specific ways to improve the reliability of a one-day town-centre pedestrian count investigation.',
          options: [
            'Repeat timed counts simultaneously at multiple sites during morning, midday, and late afternoon on BOTH a weekday and a weekend day',
            'Use handheld tally clickers with two students counting at each site and averaging results to minimise human miscounting',
            'Guess pedestrian numbers roughly from memory back in the classroom',
            'Count only inside one quiet side-alley for 30 seconds',
          ],
          correctIndices: [0, 1],
          explanation: 'Temporal replication across days/times plus dual-counter clickers reduce random timing bias and counting error.',
        },
        fillBlank: {
          prompt: 'Complete the Paper 4 fieldwork investigation terms.',
          segments: ['Measuring beach slope every 5 metres along a tape uses ', ', while a single site value falling sharply off a scatter graph’s line of best fit is an ', '.'],
          wordBank: ['systematic sampling', 'anomaly', 'contour interval', 'leaching'],
          answers: ['systematic sampling', 'anomaly'],
          explanation: 'Spotting anomalies and justifying sampling choices are staples of Cambridge 0460 Paper 4.',
        },
        flashcards: [
          { front: 'How do you calculate river discharge (Q) from fieldwork data?', backBullets: ['Measure channel width × average depth = Cross-Sectional Area (m²).', 'Multiply Area × mean velocity (m/s) = Discharge Q (m³/s or cumecs).'] },
          { front: 'Why are bipolar environmental quality surveys vulnerable to subjectivity?', backBullets: ['Different students rate "attractive" or "noisy" differently.', 'Fix: use shared photographic scoring benchmarks and have the same pair score every site.'] },
          { front: 'Compare one advantage and one disadvantage of Random Sampling.', backBullets: ['Advantage: removes researcher selection bias completely.', 'Disadvantage: pure chance can clump points together, missing important sections of a transect.'] },
          { front: 'How do you measure beach angle accurately using ranging poles and a clinometer?', backBullets: ['Place two poles at fixed distance (e.g., 5 m) along a straight transect, sight from a marked height on pole A to the identical height mark on pole B through the clinometer, and read degrees.'] },
          { front: 'What three items MUST appear in a full-mark Paper 4 Hypothesis Conclusion?', backBullets: ['1. Clear verdict (True / Partially True / False); 2. Exact supporting figures from data; 3. Acknowledgement/explanation of any anomalous site.'] },
        ],
        examStimulus: 'Students investigated whether river velocity increases downstream across 5 sites using a floating orange once at each site on a dry afternoon; Site 3 showed unexpectedly low velocity beside a fallen tree trunk.',
        examParts: [
          {
            label: '(a)',
            prompt: 'Explain the anomaly at Site 3 and recommend two concrete methodological improvements to make the fieldwork data more reliable. [4 marks]',
            marks: 4,
            modelAnswer: 'The anomalously low velocity at Site 3 was caused by the fallen tree trunk increasing channel friction and physically obstructing flow (and snagging the floating orange). To improve reliability, first replace the floating orange with a digital impellor flowmeter measuring true submerged velocity unaffected by surface wind or debris; second, take at least three repeated measurements across left, centre, and right channel positions at each site to calculate an accurate mean, and repeat fieldwork across different weather/seasonal flow conditions.',
            markPoints: [
              { description: 'Geographical explanation of Site 3 anomaly (fallen tree increasing friction / snagging flow)', keywords: ['tree', 'friction', 'obstructing', 'snagging'] },
              { description: 'Improvement 1: Upgrade to digital flowmeter avoiding surface wind/snagging bias', keywords: ['flowmeter', 'digital', 'submerged', 'wind'] },
              { description: 'Improvement 2: Repeat readings (3+ across channel width) and average into a mean', keywords: ['three', 'repeat', 'mean', 'width'] },
              { description: 'Additional temporal replication (different days/seasons) boosting reliability', keywords: ['seasonal', 'reliability', 'weather'] },
            ],
          },
        ],
      },
    ],
  },
];

const EXTRA_BUILT = buildAuthoredModule('iggeog-ext', IGCSE_GEO_EXTRA_SPEC, {
  startingExamNumber: 9,
});

export const IGCSE_GEO_EXTRA_TOPICS = EXTRA_BUILT.topics;
export const IGCSE_GEO_EXTRA_NOTES = EXTRA_BUILT.notes;
export const IGCSE_GEO_EXTRA_QUIZZES = EXTRA_BUILT.quizzes;
export const IGCSE_GEO_EXTRA_FLASHCARDS = EXTRA_BUILT.flashcards;
export const IGCSE_GEO_EXTRA_EXAMS = EXTRA_BUILT.examPractice;
export const IGCSE_GEO_EXTRA_CHEAT_SHEETS = EXTRA_BUILT.cheatSheets;
export const IGCSE_GEO_EXTRA_KEY_TERMS = EXTRA_BUILT.keyTerms;
