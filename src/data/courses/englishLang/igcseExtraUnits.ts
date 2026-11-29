import { AuthoredSubtopicSpec, AuthoredTopicSpec, buildAuthoredModule } from '../shared/cieCourseBuilder';

export const IGCSE_ENGLANG_EXTRA_T3_SUB: AuthoredSubtopicSpec = {
  id: 'englang-3-2',
  code: '3.2',
  slug: '3.2-atmospheric-description-sensory-zoom-and-pacing',
  title: 'Atmospheric Description: Sensory Zoom, Pathetic Fallacy & Pacing',
  readingMinutes: 11,
  videoTitle: 'Distinctive Narrative Perspective & Descriptive Crafting (Third Person)',
  youtubeId: 'RlU1Oe9Znak',
  videoChannel: 'Mr Bruff',
  videoDuration: '08:15',
  courseMatchSummary: '3 of 3 sections match Cambridge IGCSE First Language English (0500 Paper 2)',
  cards: [
    {
      title: 'Camera-Lens Descriptive Structure: Wide Shot to Micro-Zoom',
      summary: 'High-scoring Cambridge 0500 descriptive compositions move purposefully like a film camera rather than randomly listing adjectives.',
      bullets: [
        '**Structured progression**: open with a wide establishing panorama (skyline, weather, light), zoom into two contrasting mid-ground details (movement, faces, sounds), linger on one vivid **micro-zoom** object (cracked teacup, flickering neon), then pull back with a subtle tonal shift.',
        '**Precision verbs over adjective stacks**: replace bloated *"the big, old, scary, dark house"* with razor-sharp kinetic verbs (*"the shutters rattled; damp plaster peeled in blistered curls"*).',
        '**Multi-sensory layering**: anchor sight alongside auditory texture (distant gulls, ticking radiator), smell (wet tarmac, cinnamon), and tactile temperature.',
      ],
      subHeading: 'Avoiding the "Plot-Drift" Trap in Descriptive Tasks',
      subBullets: [
        'In 0500 Paper 2 Section B, choosing a **Descriptive** title requires sustaining atmosphere and sensory immersion — NOT sliding into an action-packed car chase!',
      ],
      exampleHeading: 'Band 1 Micro-Upgrade',
      examples: [
        'Basic: "The market was noisy and colourful." Band 1: "Canvas awnings snapped like sails above pyramids of bruised figs while brass scales clanged beneath a chorus of rapid bargaining."',
      ],
      glossaryPills: [
        { term: 'zoom structure', definition: 'Descriptive sequencing moving deliberately from wide establishing panorama to intimate micro-detail and shifting atmospheric close.' },
        { term: 'kinetic verb', definition: 'Dynamic action verb (e.g., buckled, hissed, fractured) creating vivid movement without relying on stacked adjectives.' },
      ],
      diagram: 'narrative-dramatic-arc',
      memoryAid: 'Descriptive 4-Step Camera: Wide Panorama → Mid-Ground Contrast → Micro-Detail Zoom → Atmospheric Shift!',
    },
    {
      title: 'Pathetic Fallacy, Structural Motifs & Controlled Pacing',
      summary: 'Controlling sentence length and recurring motifs turns scenery into an emotional mirror.',
      bullets: [
        '**Subtle pathetic fallacy**: match shifting light, wind, or shadows organically to mood (*"a bruised violet dusk pressed against the glass"*) rather than clichés (*"the sky cried tears"*).',
        '**Recurring motif**: weave one physical detail (e.g., a rusting harbour bell or drifting ash) from paragraph 1 into the final sentence with transformed resonance.',
        '**Syntactic pacing**: pair elongated multi-clause sentences for sweeping stillness against crisp single-clause fragments (*"Silence snapped."*) for sudden tension.',
      ],
      subHeading: 'Time & Tense Discipline',
      subBullets: [
        'Pick either past tense or present tense before writing line 1 and hold it rigorously across all 350–450 words — accidental tense slips cap Paper 2 accuracy bands.',
      ],
      exampleHeading: 'Circular Framing Technique',
      examples: [
        'Opening with dawn mist veiling an empty station platform and closing as evening fog reclaims the same tracks delivers effortless structural cohesion.',
      ],
      glossaryPills: [
        { term: 'circular structure', definition: 'Compositional framing returning to an opening image or motif at the end with altered emotional resonance.' },
        { term: 'sensory imagery', definition: 'Language evoking sight, sound, touch, smell, and taste to immerse the reader physically inside a scene.' },
      ],
      commonMistake: 'Stuffing five rare thesaurus words into every line ("cerulean, lugubrious, cacophonous") — forced purple prose sounds unnatural and damages Band 1 authenticity.',
    },
  ],
  checklistPoints: [
    'Plan descriptive compositions using a deliberate wide-to-micro camera sequence.',
    'Replace stacked adjectives with precise kinetic verbs and multi-sensory detail.',
    'Sustain a consistent tense, recurring motif, and varied sentence pacing without drifting into melodramatic plot.',
  ],
  mcqs: [
    {
      prompt: 'Which sentence BEST demonstrates Band 1 IGCSE 0500 descriptive precision?',
      options: [
        'Salt spray stung the rusted railings as trawlers groaned against timber pilings beneath a low pewter sky.',
        'The very big, old, wet, scary ocean was extremely noisy and very dark and bad.',
        'Then suddenly a pirate jumped onto the boat and fought everyone with a laser sword.',
        'The harbour had boats and water and birds and it was quite windy.',
      ],
      correctIndex: 0,
      explanation: 'Specific concrete nouns, tactile sensation, and vivid verbs ("stung", "groaned") create atmosphere without artificial thesaurus overload.',
    },
    {
      prompt: 'What is the most frequent structural error candidates make when answering an IGCSE 0500 Descriptive Composition prompt?',
      options: [
        'Drifting out of rich sensory atmosphere into a rushed melodramatic action story with dialogue and plot twists',
        'Opening with a wide panoramic establishing paragraph',
        'Maintaining one consistent verb tense throughout',
        'Ending by revisiting an opening motif with shifted mood',
      ],
      correctIndex: 0,
      explanation: 'Cambridge distinguishes Descriptive from Narrative tasks: Descriptive marks reward sustained atmospheric craft and sensory focus.',
    },
    {
      prompt: 'How does syntactic pacing reinforce atmospheric mood in descriptive prose?',
      options: [
        'Flowing multi-clause sentences slow time for serene panoramas, while sudden short sentences enact abrupt shifts or tension',
        'Using identical eight-word sentences in every line creates maximum suspense',
        'Eliminating all commas and full stops improves readability',
        'Repeating the exact same adjective six times signals Band 1 style',
      ],
      correctIndex: 0,
      explanation: 'Deliberate variation in sentence length mirrors the physical rhythm of the scene.',
    },
  ],
  multiSelect: {
    prompt: 'Select TWO reliable techniques for elevating an IGCSE 0500 descriptive composition into Band 1.',
    options: [
      'Weaving a subtle recurring motif across a wide-to-micro-to-wide circular structure',
      'Layering auditory, olfactory, and tactile details alongside sharp kinetic verbs',
      'Switching randomly between past and present tense every paragraph',
      'Cramming three obscure dictionary synonyms before every noun',
    ],
    correctIndices: [0, 1],
    explanation: 'Cohesive structural framing and authentic multi-sensory verb choices consistently earn top Cambridge marks.',
  },
  fillBlank: {
    prompt: 'Complete the descriptive writing craft principles.',
    segments: ['Replacing weak adjective lists with strong action words relies on ', ', while returning to an opening image at the end creates a ', '.'],
    wordBank: ['kinetic verbs', 'circular structure', 'counter-argument', 'rhetorical question'],
    answers: ['kinetic verbs', 'circular structure'],
    explanation: 'Strong verbs energise sentences locally while circular framing unifies the whole 400-word composition.',
  },
  flashcards: [
    { front: 'What is the ideal word count target for IGCSE 0500 Paper 2 Section B Composition?', backBullets: ['350–450 words of tightly crafted prose.', 'Quality, precision, and structural control vastly outweigh sprawling 900-word essays with careless errors.'] },
    { front: 'How do you upgrade pathetic fallacy from cliché to Band 1?', backBullets: ['Skip "the angry clouds wept tears"; instead link concrete atmospheric cues ("bruised dusk", "airless heat") subtly to inner mood.'] },
    { front: 'Why should you avoid over-using thesaurus adjectives?', backBullets: ['Unfamiliar words used slightly off-register sound robotic and jar the reader.', 'Simple exact nouns + kinetic verbs feel effortlessly mature.'] },
    { front: 'What is a "micro-zoom" paragraph?', backBullets: ['Focusing closely on one tiny sensory object (peeling paint, steamed lens, trembling sparrow) to anchor emotion concretely.'] },
    { front: 'How does Narrative writing differ from Descriptive writing in 0500 Paper 2?', backBullets: ['Narrative builds character motivation, subtle conflict, and turning point across time; Descriptive paints immersive atmospheric snapshots with minimal plot.'] },
  ],
  examStimulus: 'Prompt: "Describe a crowded railway station just before the final train of the evening departs."',
  examParts: [
    {
      label: '(a)',
      prompt: 'Explain two structural and linguistic strategies you would use to achieve Band 1 in this descriptive task. [4 marks]',
      marks: 4,
      modelAnswer: 'First, I would build a circular zoom structure: opening with a wide panorama of vaulted iron arches and glowing departure boards, zooming into micro-details like steaming coffee cups and frantic footsteps, and returning to the hushed empty concourse once the tail-lights vanish. Second, I would replace stacked adjectives with vivid kinetic verbs and multi-sensory imagery (hissing brakes, sharp diesel scent, echoing announcements) while varying long sweeping sentences against short punchy fragments as the whistle blows.',
      markPoints: [
        { description: 'Planned zoom/circular structure moving from panorama to micro-detail and shift', keywords: ['zoom', 'circular', 'panorama', 'micro'] },
        { description: 'Kinetic verbs and multi-sensory imagery (sound, smell, sight)', keywords: ['kinetic', 'sensory', 'hissing', 'echoing'] },
        { description: 'Deliberate sentence pacing variation (long vs short fragments)', keywords: ['sentence', 'pacing', 'short', 'long'] },
        { description: 'Consistent atmosphere tailored directly to the station prompt', keywords: ['station', 'concourse', 'departure', 'whistle'] },
      ],
    },
  ],
};

export const IGCSE_ENGLANG_EXTRA_T4_SUB: AuthoredSubtopicSpec = {
  id: 'englang-4-2',
  code: '4.2',
  slug: '4.2-discursive-persuasive-essays-and-rhetoric',
  title: 'Discursive & Persuasive Writing: Counter-Arguments, Ethos & Rhetoric',
  readingMinutes: 11,
  videoTitle: 'Sustained Crafting of Linguistic Devices & Extended Metaphor in Persuasive Writing',
  youtubeId: 'MvirrJr9aTU',
  videoChannel: 'Mr Bruff',
  videoDuration: '09:05',
  courseMatchSummary: '3 of 3 sections match Cambridge IGCSE First Language English (0500 Paper 2)',
  cards: [
    {
      title: 'Aristotelian Persuasion: Ethos, Logos & Pathos',
      summary: 'Mature persuasive and discursive writing wins readers through balanced credibility, concrete logic, and controlled emotional resonance — never shouting.',
      bullets: [
        '**Ethos (Credibility)**: establish a calm, fair-minded authoritative voice ("As educators and parents alike recognise...") rather than aggressive slang or insulting opponents.',
        '**Logos (Evidence & Reasoning)**: build structured cause-and-effect arguments anchored in plausible real-world examples, comparisons, and logical concessions.',
        '**Pathos & Sustained Extended Metaphor**: weave a unifying figurative thread across paragraphs (e.g., comparing unchecked smartphone distraction to a "quiet thief" or "digital fog") to elevate style naturally.',
      ],
      subHeading: 'Mastering the Counter-Argument & Rebuttal Move',
      subBullets: [
        'Devote a crisp paragraph to the strongest opposing view (*"Admittedly, proponents argue that..."*), then dismantle it calmly (*"Yet this overlooks..."*) — proving intellectual maturity and boosting 0500 Paper 2 Evaluation marks!',
      ],
      exampleHeading: 'Band 1 Persuasive Concession',
      examples: [
        '"While critics rightly warn that restricting cars in city centres inconveniences delivery fleets, targeted off-peak freight windows preserve commerce while reclaiming breathable air for residents."',
      ],
      glossaryPills: [
        { term: 'ethos, logos, pathos', definition: 'Classical persuasive triad balancing speaker credibility (ethos), logical evidence (logos), and emotional appeal (pathos).' },
        { term: 'counter-argument', definition: 'Explicit acknowledgement and reasoned rebuttal of the strongest opposing perspective to strengthen persuasive authority.' },
      ],
    },
    {
      title: 'Rhetorical Architecture: Anaphora, Tricolon & Discourse Markers',
      summary: 'Deliberate rhetorical patterning makes speeches, articles, and discursive letters memorable and authoritative.',
      bullets: [
        '**Tricolon (Rule of Three) & Anaphora**: repeating an opening stem across three ascending clauses (*"We owe students focus; we owe teachers respect; we owe communities a future"*) builds cadence without sounding clunky.',
        '**Cohesive discourse markers**: ditch robotic *"Firstly, Secondly, In conclusion"* in favour of organic logical connectors (*"More crucially", "Conversely", "Beyond short-term convenience", "Ultimately"*).',
        '**Discursive vs Persuasive distinction**: **Persuasive** advocates one clear viewpoint passionately yet fairly; **Discursive** weighs multiple competing angles evenly before reaching a measured personal conclusion.',
      ],
      subHeading: 'Direct Reader Engagement',
      subBullets: [
        'Use **hypophora** (posing a sharp question and immediately answering it) and inclusive pronouns (*"we", "our"*) sparingly for maximum punch.',
      ],
      exampleHeading: 'Hypophora vs Empty Rhetorical Question',
      examples: [
        'Weak: "Isn’t pollution bad?" Band 1 Hypophora: "Can any city truly call itself prosperous when children breathe toxic air on their walk to school? Clearly not."',
      ],
      glossaryPills: [
        { term: 'anaphora', definition: 'Deliberate repetition of a word or phrase at the start of successive clauses to build rhythmic emphasis and urgency.' },
        { term: 'hypophora', definition: 'Rhetorical device in which the writer poses a pointed question and immediately supplies a decisive answer.' },
      ],
      memoryAid: 'Persuasive Band 1 = Calm Ethos + Extended Metaphor + Fair Counter-Argument Rebuttal + Crisp Hypophora!',
      commonMistake: 'Relying on fake outrageous statistics ("99.7% of doctors at Harvard proved...") — Cambridge examiners immediately spot invented numbers; use realistic reasoning and grounded examples instead!',
    },
  ],
  checklistPoints: [
    'Balance ethos, logos, and controlled pathos without slipping into aggressive ranting or fake statistics.',
    'Include an explicit counter-argument and reasoned rebuttal paragraph to demonstrate evaluation.',
    'Replace mechanical connectors ("Firstly/Secondly") with fluid discourse markers, anaphora, and hypophora.',
  ],
  mcqs: [
    {
      prompt: 'Why does acknowledging and rebutting a strong counter-argument raise marks in IGCSE 0500 Directed/Persuasive writing?',
      options: [
        'It establishes fair-minded ethos and demonstrates mature critical evaluation rather than one-sided ranting',
        'It proves the writer has changed their mind halfway through',
        'It replaces the need for clear paragraphs',
        'It allows the writer to invent absurd statistics',
      ],
      correctIndex: 0,
      explanation: 'Addressing opponents fairly before dismantling their premise persuades sceptical readers far more effectively than ignoring objections.',
    },
    {
      prompt: 'Which rhetorical technique is illustrated by: "Will shorter school weeks boost wellbeing? Evidence from trial districts suggests yes — provided core literacy stays protected."?',
      options: [
        'Hypophora',
        'Pathetic fallacy',
        'Onomatopoeia',
        'Circular narration',
      ],
      correctIndex: 0,
      explanation: 'Hypophora poses a sharp question and immediately answers it to steer reader reasoning cleanly.',
    },
    {
      prompt: 'What is the key structural difference between a DISCURSIVE essay and a PERSUASIVE speech?',
      options: [
        'Discursive writing weighs competing perspectives evenly before a measured conclusion, whereas persuasive writing drives decisively toward one clear stance',
        'Discursive writing forbids using logical evidence',
        'Persuasive writing must never mention an opposing viewpoint',
        'There is zero difference in tone or structure between them',
      ],
      correctIndex: 0,
      explanation: 'Matching register and structural balance directly to the task’s purpose (VARPF) secures top Writing marks.',
    },
  ],
  multiSelect: {
    prompt: 'Select TWO stylistic choices that elevate persuasive articles or speeches into Band 1.',
    options: [
      'Sustaining one subtle extended metaphor alongside crisp tricolon and anaphora',
      'Using organic cohesive discourse markers ("Conversely", "More crucially") instead of repetitive "Firstly, Secondly"',
      'Inventing extreme fake statistics ("98.9% of teenagers hate books")',
      'Insulting readers who disagree in capital letters',
    ],
    correctIndices: [0, 1],
    explanation: 'Controlled figurative unity and sophisticated cohesion demonstrate confident command of rhetoric.',
  },
  fillBlank: {
    prompt: 'Complete the rhetorical craft definitions.',
    segments: ['Establishing fair, authoritative speaker credibility builds ', ', while repeating an opening phrase across successive clauses uses ', '.'],
    wordBank: ['ethos', 'anaphora', 'pathetic fallacy', 'circular structure'],
    answers: ['ethos', 'anaphora'],
    explanation: 'Credible ethos earns trust while rhythmic anaphora makes key arguments unforgettable.',
  },
  flashcards: [
    { front: 'Define Ethos, Logos, and Pathos concisely.', backBullets: ['Ethos: trustworthy credibility; Logos: reasoned evidence/logic; Pathos: evocative emotional resonance.', 'Strong arguments combine all three in proportion to audience.'] },
    { front: 'What is a tricolon?', backBullets: ['A parallel series of three words, phrases, or clauses building climactic rhythm ("clearer air, quieter streets, healthier children").'] },
    { front: 'How should you introduce a counter-argument gracefully?', backBullets: ['"Admittedly, critics contend...", "While proponents rightly note..." followed cleanly by "Yet this overlooks..." or "Nevertheless...".'] },
    { front: 'Why are invented "99% statistics" dangerous in 0500 Paper 2?', backBullets: ['They damage ethos by sounding fabricated and juvenile; concrete reasoning and nuanced real-world examples read far more persuasively.'] },
    { front: 'How does an extended metaphor help persuasive prose?', backBullets: ['Anchors abstract arguments in one memorable thread (e.g., comparing urban green spaces to "the city’s lungs"), proving Band 1 stylistic control.'] },
  ],
  examStimulus: 'Task: Write a persuasive article for a national youth magazine arguing whether smartphones should be locked away during school hours.',
  examParts: [
    {
      label: '(a)',
      prompt: 'Write a model counter-argument and rebuttal paragraph (~70 words) demonstrating ethos, logos, and one named rhetorical device. [4 marks]',
      marks: 4,
      modelAnswer: 'Admittedly, opponents argue that smartphones provide instant research access and reassure anxious parents during emergencies. Yet this overlooks a stubborn reality: school offices already relay urgent messages reliably, while unchecked pockets buzz with algorithmic distraction every few minutes. Can genuine deep concentration survive seventy notifications before lunch? Clearly not — locking devices away does not reject technology; it protects the quiet focus young minds need to master it.',
      markPoints: [
        { description: 'Fair acknowledgement of opposing viewpoint establishing balanced ethos', keywords: ['admittedly', 'opponents', 'research', 'emergencies'] },
        { description: 'Logical rebuttal dismantling the objection (school offices / distraction)', keywords: ['overlooks', 'distraction', 'offices', 'yet'] },
        { description: 'Effective rhetorical device (hypophora / antithesis / metaphor)', keywords: ['can genuine', 'clearly not', 'algorithmic'] },
        { description: 'Authoritative, measured register appropriate to a youth magazine', keywords: ['protects', 'focus', 'technology'] },
      ],
    },
  ],
};

const IGCSE_ENGLANG_EXTRA_TOPICS_SPEC: AuthoredTopicSpec[] = [
  {
    number: 5,
    title: 'Paper 1 Mastery — Implicit Meaning, Extended Response & Text Comparison',
    accentColor: '#0284C7',
    cheatSummary: 'Decoding implicit inference and writer attitude (Q1/Q2), nailing Q3 Extended Response (voice, VARPF, Bullet 3 development), and comparing perspectives across dual passages.',
    cheatHeading: 'Paper 1 Reading & Extended Response Formulae (0500)',
    cheatPoints: [
      'Explicit vs Implicit meaning: explicit is stated directly on the page; implicit must be deduced from tone, irony, word choice, and unspoken context.',
      'Paper 1 Q3 Extended Response (25 marks = 15 Reading + 10 Writing): cover ALL 3 bullets evenly (aim 5 distinct text-rooted details per bullet!), adopt the exact persona/format (VARPF), and infer Bullet 3 logically from text clues without wild sci-fi invention!',
      'Own-words transformation: NEVER lift phrases straight from Text C into Q3 — filter every fact through your assigned character’s natural voice and attitudes.',
      'Dual-passage comparison: compare *viewpoints, tone, and methods* side-by-side ("Whereas Passage A adopts..., Passage B counters...") rather than summarising each passage separately.',
    ],
    cheatPitfalls: [
      'Never neglect Bullet 3 in Paper 1 Q3 — Bullet 3 carries the hardest implicit/evaluative Reading marks and differentiates Band 1 from Band 3!',
      'Do not invent brand-new dramatic events in Q3 (like aliens or sudden deaths) — every developed detail must stay anchored plausibly to hints in Text C.',
      'In Q2(d) Writer’s Effect, choose 3 rich figurative/connotative images per paragraph — never pick plain literal facts just because they are easy to spot.',
    ],
    subtopics: [
      {
        id: 'englang-5-1',
        code: '5.1',
        slug: '5.1-implicit-meaning-tone-and-bias-in-non-fiction',
        title: 'Decoding Implicit Meaning, Tone & Bias in Non-Fiction (0500 Q1 & Q2)',
        readingMinutes: 11,
        videoTitle: 'Paper 1 Question 2 in Detail: Language & Implicit Meaning Walkthrough',
        youtubeId: 'HblzTRxJ_-4',
        videoChannel: 'Mr Bruff',
        videoDuration: '16:29',
        courseMatchSummary: '3 of 3 sections match Cambridge IGCSE First Language English (0500 Paper 1)',
        cards: [
          {
            title: 'Explicit Facts vs Implicit Inference & Subtext',
            summary: 'Top Cambridge Reading bands reward reading *between* the lines to uncover unspoken emotions, sarcasm, and attitude.',
            bullets: [
              '**Explicit meaning**: directly stated facts (*"The ferry departed twenty minutes late"*).',
              '**Implicit inference**: deduced from connotation, understatement, and detail (*"The captain avoided eye contact as passengers clutched lifejackets"* implies concealed anxiety and deteriorating safety).',
              '**Spotting writer bias & tone**: track loaded verbs (*claimed* vs *proved*), hyperbole, ironic quotation marks, and selective omissions to identify whether a journalist is sceptical, nostalgic, mocking, or admiring.',
            ],
            subHeading: 'Precision Own-Words Paraphrasing (Q1)',
            subBullets: [
              'When asked "using your own words", swap EVERY core noun, verb, and adjective with an accurate contextual synonym — keeping key technical nouns only when no synonym exists.',
            ],
            exampleHeading: 'Worked Example: Implicit Tone',
            examples: [
              'Text: "Our \'luxury eco-lodge\' boasted a roof that helpfully admitted refreshing midnight rain." Inference: sarcastic quotation marks and ironic adverb "helpfully" expose shoddy maintenance and bitter disappointment.',
            ],
            glossaryPills: [
              { term: 'implicit meaning', definition: 'Attitude, emotion, or fact suggested indirectly through diction, tone, and context rather than stated literally.' },
              { term: 'ironic quotation marks', definition: 'Scare quotes placed around a phrase (e.g., "luxury") to signal scepticism, sarcasm, or distance from a claim.' },
            ],
          },
          {
            title: 'Zooming into Word Connotations & Figurative Layers (Q2d)',
            summary: 'Cambridge 0500 Q2(d) tests your ability to unpack literal meaning PLUS associative connotations across two specified paragraphs.',
            bullets: [
              '**3-Step Micro-Formula per Image**: (1) Embed a short 2–5 word phrase; (2) Explain its **literal meaning** in context; (3) Unpack its **connotations/imagery** and exact mood effect on the reader.',
              '**Opening overview sentence**: start each paragraph section with a crisp summary of the *overall atmosphere* before unpacking three rich choices.',
              '**Selecting high-yield quotes**: pick metaphors, dynamic verbs, sensory adjectives, and personification — skip flat factual dates or plain nouns.',
            ],
            subHeading: 'Checking Coverage',
            subBullets: [
              'Three strong choices from Paragraph A + three from Paragraph B (total 6 deeply unpacked images) unlocks full 15/15 Q2(d) marks cleanly.',
            ],
            exampleHeading: 'Band 1 Q2(d) Sentence',
            examples: [
              '"The metaphor \'throttled by concrete\' literally describes dense urban construction, yet carries violent connotations of suffocation, conveying the writer’s claustrophobic dismay at vanishing countryside."',
            ],
            glossaryPills: [
              { term: 'connotation', definition: 'Emotional, sensory, or cultural associations carried by a word beyond its literal dictionary definition.' },
              { term: 'denotation', definition: 'The strict literal dictionary meaning of a word before associative connotations are unpacked.' },
            ],
            memoryAid: 'Q2(d) Formula = Overall Effect + 3 Rich Quotes × (Literal Denotation + Associative Connotation + Emotional Impact)!',
            commonMistake: 'Explaining a word by repeating the same root word ("\'frantically\' shows he moved in a frantic way") — always translate the root meaning into fresh contextual synonyms!',
          },
        ],
        checklistPoints: [
          'Distinguish explicit facts from implicit inference, irony, and writer bias in non-fiction passages.',
          'Paraphrase every core content word cleanly in own-words comprehension questions.',
          'Apply the Denotation → Connotation → Effect formula to six high-yield figurative quotes in Q2(d).',
        ],
        mcqs: [
          {
            prompt: 'Why is the phrase "the valley was \'throttled by concrete\'" an ideal quote selection for IGCSE 0500 Q2(d) Writer’s Effect?',
            options: [
              'The violent metaphor combines clear literal context (dense construction) with rich connotations of suffocation and hostility',
              'It is a plain numerical statistic requiring zero inference',
              'It allows the candidate to repeat the word "concrete" three times',
              'It contains zero emotional attitude from the writer',
            ],
            correctIndex: 0,
            explanation: 'High-yield Q2(d) choices pack vivid figurative imagery and clear tonal connotations.',
          },
          {
            prompt: 'What error prevents a student from earning marks when writing: "The adverb \'reluctantly\' means she acted with reluctance"?',
            options: [
              'Tautology — repeating the root word instead of defining its meaning in fresh own words (e.g., hesitantly / unwillingly)',
              'Using an embedded short quotation',
              'Identifying a word class accurately',
              'Answering in continuous English prose',
            ],
            correctIndex: 0,
            explanation: 'Cambridge mark schemes explicitly withhold credit when candidates echo the same word root without demonstrating comprehension.',
          },
          {
            prompt: 'How do sarcastic quotation marks around "luxury" in a travel review function?',
            options: [
              'They signal implicit irony, mocking the gap between marketing promises and poor reality',
              'They prove the hotel genuinely exceeded every expectation',
              'They indicate neutral objective scientific reporting',
              'They mark an exact direct speech quote from the reviewer',
            ],
            correctIndex: 0,
            explanation: 'Punctuation choices like scare quotes act as subtle tonal signals of writer scepticism.',
          },
        ],
        multiSelect: {
          prompt: 'Select TWO essential ingredients of a full-mark IGCSE 0500 Q2(d) Writer’s Effect response.',
          options: [
            'An opening overview sentence identifying the overall mood or effect of each designated paragraph',
            'Unpacking BOTH literal meaning in context AND imaginative connotations for three strong figurative choices per paragraph',
            'Picking six plain factual dates and times with zero figurative meaning',
            'Concluding every quote with "this makes the reader want to read on"',
          ],
          correctIndices: [0, 1],
          explanation: 'Overall effect + literal grounding + connotative depth is the exact Cambridge Q2(d) Band 1 recipe.',
        },
        fillBlank: {
          prompt: 'Complete the Q2(d) language analysis terminology.',
          segments: ['A word’s literal dictionary meaning is its ', ', whereas the emotional and cultural associations radiating from it are its ', '.'],
          wordBank: ['denotation', 'connotation', 'hypophora', 'anaphora'],
          answers: ['denotation', 'connotation'],
          explanation: 'Unpacking denotation first proves comprehension; unpacking connotation unlocks top-band literary effect marks.',
        },
        flashcards: [
          { front: 'How many words should each Q2(d) quotation usually be?', backBullets: ['Short and surgical: 2–6 words focusing cleanly on the core image.', 'Avoid copying entire two-line sentences.'] },
          { front: 'What is "tautology" in own-words comprehension?', backBullets: ['Defining a word using its own root ("exhausted means full of exhaustion").', 'Always substitute genuine synonyms ("drained of energy", "fatigued").'] },
          { front: 'How do you spot subtle writer bias in a newspaper article?', backBullets: ['Check loaded verbs (*boasted, admitted, claimed*), emotive adjectives, selective quoting, and ironic understatement.'] },
          { front: 'What does an "overall effect" sentence do in Q2(d)?', backBullets: ['Summarises the overarching atmosphere or impression of the whole paragraph in one crisp sentence before diving into three micro-quotes.'] },
          { front: 'Why should you avoid writing "this creates an image in the reader’s head"?', backBullets: ['Empty generic filler true of every metaphor ever written.', 'Specify *what exact picture and feeling* (e.g., claustrophobia, fragile elegance, threat) is evoked.'] },
        ],
        examStimulus: 'Extract from travel writing: "By dusk, the old harbour surrendered to a thick pewter fog that swallowed every lamp-post until the pier became a ghost ship adrift in silence."',
        examParts: [
          {
            label: '(a)',
            prompt: 'Write a Band 1 Writer’s Effect analysis covering the overall effect and two strong figurative choices from this sentence. [4 marks]',
            marks: 4,
            modelAnswer: 'Overall, the sentence evokes an eerie, claustrophobic atmosphere of isolation as twilight consumes the harbour. First, the verb "surrendered" literally describes the port disappearing into mist, yet carries military connotations of helpless defeat, suggesting nature effortlessly overpowers human order. Second, the metaphor "a ghost ship adrift" literally portrays the foggy pier jutting into dark water, while evoking haunted abandonment and uncanny stillness that leaves the reader feeling unsettled and cut off from safety.',
            markPoints: [
              { description: 'Clear opening overall mood/atmosphere statement (eerie, isolated, claustrophobic)', keywords: ['overall', 'eerie', 'isolation', 'atmosphere'] },
              { description: 'Unpacks quote 1 ("surrendered" or "swallowed") with literal context + connotations', keywords: ['surrendered', 'defeat', 'helpless', 'overpowers'] },
              { description: 'Unpacks quote 2 ("ghost ship adrift" or "pewter fog") with literal context + connotations', keywords: ['ghost ship', 'haunted', 'abandonment', 'stillness'] },
              { description: 'Specific reader impact without generic clichés', keywords: ['unsettled', 'reader', 'cut off'] },
            ],
          },
        ],
      },
      {
        id: 'englang-5-2',
        code: '5.2',
        slug: '5.2-paper-1-q3-extended-response-voice-and-inference',
        title: 'Paper 1 Question 3 Extended Response: Voice, Register & Bullet 3 Inference',
        readingMinutes: 12,
        videoTitle: 'Final Tips & Top-Band Strategy for Reading Extended Response (Paper 1)',
        youtubeId: 'Pb-bWkWvyeY',
        videoChannel: 'Mr Bruff',
        videoDuration: '08:20',
        courseMatchSummary: '3 of 3 sections match Cambridge IGCSE First Language English (0500 Paper 1)',
        cards: [
          {
            title: 'Cracking the 25-Mark Paper 1 Q3 Reading + Writing Balance',
            summary: 'Question 3 carries 15 Reading marks (content + development) and 10 Writing marks (voice, structure, accuracy) — making it the decisive pivot of Paper 1.',
            bullets: [
              '**Three-colour highlight plan**: read Text C with three coloured pens (or labels B1, B2, B3) matching the three prompt bullets — aim for **at least 5 distinct text-anchored points per bullet** (~15 total ideas) before drafting!',
              '**VARPF persona lock**: check **Voice** (whose role are you playing?), **Audience**, **Register** (formal report vs chatty letter vs candid journal), **Purpose**, and **Format** (letter sign-off, interview Q&A, newspaper headline/byline).',
              '**Consistent persona voice**: filter EVERY fact through the character’s bias, emotions, and personal stakes — never sound like a detached student copying a textbook summary!',
            ],
            subHeading: 'Text-Anchored Development vs Wild Invention',
            subBullets: [
              'Valid **development** infers plausible emotions, motives, or next steps directly rooted in Text C clues; invalid **invention** fabricates dramatic characters or plot twists absent from the text (earns ZERO Reading marks!).',
            ],
            exampleHeading: 'Example: Valid Development of Bullet 3',
            examples: [
              'If Text C mentions a guide nervously checking frayed rope before dusk, developing *"I realised we must replace all climbing harnesses before accepting another group"* is high-band text-grounded inference.',
            ],
            glossaryPills: [
              { term: 'VARPF', definition: 'Directed-writing checklist covering Voice, Audience, Register, Purpose, and Format to sustain authentic persona.' },
              { term: 'text-grounded inference', definition: 'Developing implicit feelings, opinions, or future consequences logically from subtle clues inside the source passage without inventing unrelated plot.' },
            ],
          },
          {
            title: 'Bullet 3 Parity & Avoiding Copying Traps',
            summary: 'Most middle-band students write two long paragraphs on Bullet 1 and rush Bullet 3 in two hurried lines — losing 6+ easy Reading marks!',
            bullets: [
              '**Equal structural weight**: allocate roughly **1/3 of your 250–350 word response to each bullet**, weaving seamless persona transitions rather than printing clunky "Bullet 1:" headings.',
              '**Zero verbatim lifting**: paraphrase all Text C facts into fresh vocabulary matching your character’s voice so examiners clearly see independent comprehension.',
              '**Authentic openings & closings**: begin immediately in character (*"Dear Editor,", "Entry 4 — Still shaking off the mountain frost..."*) and close consistently with the required text type.',
            ],
            subHeading: 'Interview Format Trap',
            subBullets: [
              'In 0500 Q3 **Interview** tasks, Cambridge prints the three exact interview questions — use ONLY those three questions verbatim (never invent extra questions!) and pour all detail into the interviewee’s rich, voiced answers.',
            ],
            exampleHeading: 'Journal vs Newspaper Report Register',
            examples: [
              'Journal: reflective first person, candid doubts, conversational contractions. Newspaper report: formal third-person objective lead ("Who/What/Where/When"), concise quotes, headline and subheading.',
            ],
            glossaryPills: [
              { term: 'register', definition: 'Level of formality, vocabulary choice, and grammatical tone tailored precisely to a specific audience and text genre.' },
              { term: 'bullet parity', definition: 'Giving balanced coverage and developed detail across all three bullet points of a Cambridge Directed Writing or Extended Response task.' },
            ],
            memoryAid: 'Q3 Golden Ratio: 3 Bullets × 5 Text-Rooted Ideas = 15 Reading Marks + Convincing VARPF Voice = 25/25!',
            commonMistake: 'Writing a newspaper article in chatty first-person slang ("OMG you won’t believe what happened!") or adding extra made-up interview questions in an Interview task.',
          },
        ],
        checklistPoints: [
          'Harvest ~5 distinct Text C ideas per bullet point (15 total) ensuring strong coverage of implicit Bullet 3.',
          'Apply VARPF accurately to maintain an authentic, consistent persona and format from opening to closing.',
          'Paraphrase all source facts into original voiced language without verbatim copying or ungrounded plot invention.',
        ],
        mcqs: [
          {
            prompt: 'Why do Cambridge 0500 examiners stress giving full, developed attention to Bullet 3 in Paper 1 Question 3?',
            options: [
              'Bullet 3 typically tests higher-order implicit inference and character reflection needed to reach Band 1 Reading marks',
              'Bullets 1 and 2 carry zero Reading marks',
              'Bullet 3 allows students to write a completely unrelated fictional adventure',
              'Examiners read only the final paragraph of Question 3',
            ],
            correctIndex: 0,
            explanation: 'Balanced 3-bullet parity with logical implicit development of Bullet 3 unlocks the top 13–15 Reading mark band.',
          },
          {
            prompt: 'What strict format rule applies when Paper 1 Question 3 asks for an INTERVIEW?',
            options: [
              'Use ONLY the three exact printed interviewer questions without inventing extra questions, delivering rich voiced detail in the interviewee’s answers',
              'Delete all interviewer questions and write a formal business letter instead',
              'Invent ten brand-new rapid-fire questions from the journalist',
              'Copy Text C word-for-word inside quotation marks',
            ],
            correctIndex: 0,
            explanation: 'Cambridge explicitly instructs candidates to base interviews strictly on the three given questions.',
          },
          {
            prompt: 'Which response best exemplifies valid "text-grounded development" rather than ungrounded invention?',
            options: [
              'Inferring a character’s cautious future safety plan directly from a textual clue describing frayed ropes and sudden fog',
              'Adding a helicopter rescue and volcanic eruption never hinted at in Text C',
              'Copying two entire sentences directly from Text C without changing words',
              'Ignoring Bullet 2 completely to write longer sentences for Bullet 1',
            ],
            correctIndex: 0,
            explanation: 'Strong development grows organically out of subtle textual evidence, demonstrating deep reading comprehension.',
          },
        ],
        multiSelect: {
          prompt: 'Select TWO practices that immediately protect and boost your Paper 1 Question 3 Writing score (out of 10).',
          options: [
            'Sustaining a believable persona voice and register appropriate to the audience and genre throughout',
            'Organising ideas seamlessly into logical paragraphs with varied sentence structures and accurate punctuation',
            'Lifting whole descriptive sentences directly from Text C unchanged',
            'Mixing formal newspaper tone with casual text-message abbreviations',
          ],
          correctIndices: [0, 1],
          explanation: 'Authentic voice, genre control, clear paragraphing, and original paraphrasing drive the 10 Writing marks.',
        },
        fillBlank: {
          prompt: 'Complete the Paper 1 Question 3 strategy.',
          segments: ['Matching persona, audience, formality, and genre relies on ', ', while balancing all three prompt prompts equally ensures strong ', '.'],
          wordBank: ['VARPF', 'bullet parity', 'denotation', 'hypophora'],
          answers: ['VARPF', 'bullet parity'],
          explanation: 'VARPF + 3-bullet parity guarantees you cover both Reading and Writing rubrics completely.',
        },
        flashcards: [
          { front: 'How are the 25 marks split in Cambridge 0500 Paper 1 Question 3?', backBullets: ['15 marks for Reading (accurate facts + implicit inference + development across all 3 bullets).', '10 marks for Writing (authentic voice, format/register, cohesion, technical accuracy).'] },
          { front: 'What does VARPF stand for?', backBullets: ['Voice, Audience, Register, Purpose, Format — check all five in 30 seconds before writing.'] },
          { front: 'How many words should Paper 1 Question 3 be?', backBullets: ['Aim for 250–350 crisp, well-developed words covering ~15 text-rooted details.', 'Quality paraphrasing beats bloated repetition.'] },
          { front: 'What sign-off rule governs formal letters?', backBullets: ['Dear Sir/Madam (unknown name) → Yours faithfully.', 'Dear Ms Patel (named recipient) → Yours sincerely.'] },
          { front: 'Why should you NEVER lift phrases verbatim from Text C in Q3?', backBullets: ['Verbatim lifting hides whether you actually understood the passage and breaks character voice.', 'Always re-voice details in your persona’s natural idiom.'] },
        ],
        examStimulus: 'In Text C, an expedition photographer admits she ignored local weather warnings, lost her spare batteries in a frozen creek, and noticed her guide’s quiet anger as darkness fell.',
        examParts: [
          {
            label: '(a)',
            prompt: 'Write a short journal entry (~65 words) as the photographer addressing Bullet 3 ("how this experience will change your approach to future trips"), showing authentic voice and text-grounded inference. [4 marks]',
            marks: 4,
            modelAnswer: 'Sitting beside the stove tonight, the guide’s quiet frustration still stings far worse than the frost. Never again will I brush aside local weather warnings chasing one dramatic shot. Before my next expedition, I intend to waterproof every spare battery in sealed pouches and treat local guides as equal safety partners rather than hired helpers — a breathtaking photograph is worthless if stubbornness endangers the whole team.',
            markPoints: [
              { description: 'Authentic candid journal voice/register (first-person reflective tone)', keywords: ['tonight', 'stings', 'never again', 'i intend'] },
              { description: 'Anchored directly to Text C clues (ignored weather warnings, spare batteries, guide’s anger)', keywords: ['weather warnings', 'battery', 'guide'] },
              { description: 'Plausible text-grounded future development (waterproof pouches, listening to guides)', keywords: ['waterproof', 'partners', 'next expedition'] },
              { description: 'Paraphrased freshly without robotic lifting', keywords: ['stubbornness', 'photograph', 'endangers'] },
            ],
          },
        ],
      },
      {
        id: 'englang-5-3',
        code: '5.3',
        slug: '5.3-synthesising-and-evaluating-dual-passages',
        title: 'Synthesising & Evaluating Dual Passages: Perspectives & Paper 2 Q1',
        readingMinutes: 11,
        videoTitle: 'Comparing Viewpoints & Synthesising Two Non-Fiction Texts',
        youtubeId: 'tNb3RdGEmYA',
        videoChannel: 'Mr Bruff',
        videoDuration: '09:30',
        courseMatchSummary: '3 of 3 sections match Cambridge IGCSE First Language English (0500 Paper 2 Q1)',
        cards: [
          {
            title: 'Paper 2 Section A (Q1 Directed Writing): Evaluating Two Texts Together',
            summary: 'Cambridge 0500 Paper 2 Question 1 (40 marks = 15 Reading + 25 Writing!) asks you to evaluate arguments across Text A and Text B inside a real-world genre (letter, speech, article).',
            bullets: [
              '**Beyond summary → EVALUATION**: do NOT merely list what Text A and Text B say — actively *judge, weigh, challenge, or endorse* their assumptions, hidden biases, and real-world feasibility!',
              '**Synthesising across both texts**: pair related points from Text A and Text B inside the same paragraph (*"While Text A celebrates remote work’s commuter savings, Text B exposes the hidden isolation eroding team mentorship"*).',
              '**Spotting blind spots & vested interests**: ask *who benefits* from each argument — e.g., a tech CEO praising AI automation has a financial bias you can incisively challenge in your own voice!',
            ],
            subHeading: 'Marking Breakdown Reminder (Paper 2 Q1)',
            subBullets: [
              'Writing carries **25 of the 40 marks** here — meaning fluent persuasive style, cohesive structure, mature vocabulary, and spotless punctuation matter hugely alongside sharp reading evaluation!',
            ],
            exampleHeading: 'High-Level Evaluative Synthesis',
            examples: [
              '"Both writers agree urban congestion demands urgent action, yet whereas the first proposes punitive tolls that squeeze low-income commuters, the second rightly champions reliable public transit first."',
            ],
            glossaryPills: [
              { term: 'synthesis', definition: 'Weaving related ideas from two or more source passages together around a shared theme rather than summarising each text separately.' },
              { term: 'vested interest', definition: 'Personal, financial, or institutional stake that may bias a writer’s argument and should be interrogated critically.' },
            ],
          },
          {
            title: 'Comparative Discourse & Selecting Textual Ammunition',
            summary: 'Turn source details into crisp ammunition serving your own persuasive thesis.',
            bullets: [
              '**Comparative connectives**: *Whereas, Conversely, By contrast, Echoing this concern, More convincingly, Unlike the rose-tinted claim that...*.',
              '**Implicit challenge**: interrogate sweeping generalisations or emotive exaggerations in Text A/B politely yet firmly to prove Band 1 critical engagement.',
              '**Balanced personal verdict**: end your speech, letter, or article with a decisive, practical recommendation synthesising the best evidence from both passages.',
            ],
            subHeading: 'Avoiding "Text A says... Text B says..."',
            subBullets: [
              'In a real letter or speech, NEVER write "In Text A, paragraph 3 says..."! Naturalise ideas into the real world (*"Advocates of four-day weeks frequently cite improved morale..."*).',
            ],
            exampleHeading: 'Naturalising Source Material',
            examples: [
              'Wrong: "Text B says school uniforms save money." Right: "Supporters of strict uniforms rightly point out that standardised attire shields families from costly brand competition."',
            ],
            glossaryPills: [
              { term: 'critical evaluation', definition: 'Testing the validity, fairness, practicality, and potential blind spots of ideas found in source passages rather than accepting them passively.' },
              { term: 'naturalised reference', definition: 'Integrating source ideas smoothly into an authentic real-world genre (speech/article/letter) without artificially saying "Text A says".' },
            ],
            memoryAid: 'Paper 2 Q1 = Synthesise Both Texts + Challenge Blind Spots + Naturalise into Authentic Persuasive Voice (25 Writing Marks)!',
            commonMistake: 'Writing "According to Text A" inside a speech or formal letter — breaking the illusion of the target genre immediately caps Paper 2 Q1 Writing marks!',
          },
        ],
        checklistPoints: [
          'Synthesise overlapping and conflicting arguments across Text A and Text B rather than summarising them sequentially.',
          'Evaluate writers’ biases, practical flaws, and assumptions explicitly rather than passively listing points.',
          'Naturalise source details smoothly inside the target genre without writing "Text A says".',
        ],
        mcqs: [
          {
            prompt: 'Why should candidates NEVER write phrases like "In Text A, line 14 says..." during Cambridge 0500 Paper 2 Question 1?',
            options: [
              'It breaks the authentic persona and real-world genre (letter, speech, article), hurting the 25-mark Writing score',
              'Paper 2 Question 1 forbids using ideas from Text A',
              'Examiners cannot read Text A themselves',
              'It makes the essay too persuasive',
            ],
            correctIndex: 0,
            explanation: 'Absorb and evaluate source ideas naturally ("Proponents claim...", "Critics caution...") as if speaking or writing in real life.',
          },
          {
            prompt: 'What elevates a Paper 2 Q1 Reading score from Band 3 ("summarises ideas") into Band 1 ("evaluates critically")?',
            options: [
              'Testing the practicality, fairness, hidden assumptions, and vested interests behind both passages’ claims to build an independent judgement',
              'Copying every single statistic from Text A and Text B in exact original order',
              'Agreeing 100% uncritically with Text A while ignoring Text B',
              'Writing a fictional poem instead of the required article',
            ],
            correctIndex: 0,
            explanation: 'Evaluation means actively weighing strengths, weaknesses, and unintended consequences of the source arguments.',
          },
          {
            prompt: 'How are the 40 marks distributed in IGCSE 0500 Paper 2 Section A (Question 1)?',
            options: [
              '15 marks for Reading (assimilation & critical evaluation of both texts) and 25 marks for Writing (style, voice, structure, accuracy)',
              '40 marks for Reading and 0 marks for Writing',
              '20 marks for handwriting neatness and 20 for spelling',
              '10 marks for Text A summary and 30 for quoting verbatim',
            ],
            correctIndex: 0,
            explanation: 'With 25 marks devoted to Writing, persuasive flair, structure, and grammatical control are paramount.',
          },
        ],
        multiSelect: {
          prompt: 'Select TWO strong techniques for synthesising dual passages effectively.',
          options: [
            'Grouping conflicting claims around shared themes using comparative connectors ("Whereas...", "Conversely...")',
            'Questioning who financially benefits from a sweeping claim or testing whether a proposal works for all social groups',
            'Summarising all of Text A first, then summarising all of Text B with zero connection',
            'Ignoring Text B completely if you prefer Text A’s viewpoint',
          ],
          correctIndices: [0, 1],
          explanation: 'Thematic cross-referencing and questioning vested interests demonstrate crisp Band 1 evaluation.',
        },
        fillBlank: {
          prompt: 'Complete the Paper 2 Directed Writing concepts.',
          segments: ['Weaving points from two passages together around shared themes is ', ', while embedding source facts organically into a speech without saying "Text A" uses ', '.'],
          wordBank: ['synthesis', 'naturalised reference', 'tautology', 'denotation'],
          answers: ['synthesis', 'naturalised reference'],
          explanation: 'Smooth synthesis and naturalised references make your essay read like a published editorial rather than an exam script.',
        },
        flashcards: [
          { front: 'What distinguishes Summary (Paper 1 Q1f) from Directed Writing (Paper 2 Q1)?', backBullets: ['Paper 1 Summary: strictly neutral, concise (≤120 words), ZERO personal opinion.', 'Paper 2 Q1: voiced, evaluative, persuasive/discursive (~250–350 words), actively judging both texts!'] },
          { front: 'How can you challenge an overly idealistic argument in Text A?', backBullets: ['Test real-world cost, fairness across income groups, unintended side effects, or short-term vs long-term trade-offs.'] },
          { front: 'Give four natural phrases to introduce source ideas without saying "Text B".', backBullets: ['"Sceptics rightly caution...", "Advocates often boast...", "On closer inspection, the claim that...", "While financial savings appear tempting...".'] },
          { front: 'What is a "vested interest"?', backBullets: ['A hidden commercial, political, or personal gain motivating a writer’s one-sided framing — spotting it earns instant Band 1 evaluation credit.'] },
          { front: 'How should Paper 2 Q1 end?', backBullets: ['Close with a decisive, practical final recommendation matching your target format (e.g., urging readers/governors to adopt a balanced compromise).'] },
        ],
        examStimulus: 'Text A (a fast-fashion executive) claims ultra-cheap clothing democratises style for young people; Text B (an environmental journalist) argues disposable trends pollute rivers and exploit garment workers.',
        examParts: [
          {
            label: '(a)',
            prompt: 'Write a short evaluative synthesis paragraph (~70 words) for a school magazine article weighing both arguments naturally without saying "Text A/B". [4 marks]',
            marks: 4,
            modelAnswer: 'Proponents of ultra-cheap fashion understandably argue that low prices allow budget-conscious teenagers to express individuality without elitist price tags — though coming from retail executives, that altruism carries an obvious commercial vested interest. More crucially, bargain-bin clothing hides steep true costs: synthetic dyes choke waterways while underpaid factory workers subsidise every disposable trend. True democratic style lies not in buying more landfill-bound garments, but in creative thrift, repairs, and durable quality.',
            markPoints: [
              { description: 'Synthesises both sides cleanly in one naturalised paragraph (zero "Text A/B")', keywords: ['proponents', 'low prices', 'waterways', 'workers'] },
              { description: 'Explicit critical evaluation spotting executive vested interest / hidden true cost', keywords: ['vested interest', 'true costs', 'commercial', 'hides'] },
              { description: 'Appropriate magazine article register and rhythmic style', keywords: ['altruism', 'disposable', 'democratic'] },
              { description: 'Constructive nuanced conclusion (thrift/durability)', keywords: ['thrift', 'durable', 'quality'] },
            ],
          },
        ],
      },
    ],
  },
  {
    number: 6,
    title: 'Paper 2 Craft — Genre Transformation, Narrative Voice & Technical Polish',
    accentColor: '#7C3AED',
    cheatSummary: 'Mastering every Cambridge 0500 genre convention (speech, letter, article, report, journal, interview), first- vs third-person narrative craft, complex punctuation (semicolons, colons, dashes), and final proofreading.',
    cheatHeading: 'Paper 2 Genre Mastery & Technical Accuracy Toolkit (0500)',
    cheatPoints: [
      'Six core 0500 genres: Formal Letter (Dear Sir/Madam → Yours faithfully), Speech (direct audience address, rhetorical cadence), Article (engaging headline, subheadings/strapline, lively voice), Report (objective formal headings, findings + recommendations), Journal (candid first-person reflection), Interview (3 given questions only).',
      'Narrative Perspective: First-person creates intimate voice and potential unreliability; Third-person limited lets you shift smoothly between close psychology and crisp atmospheric framing — pick ONE perspective and stay consistent!',
      'Punctuation as meaning-maker: **semicolon (;)** links two tightly balanced independent clauses; **colon (:)** introduces a dramatic reveal or list; **paired em-dashes (— ... —)** insert crisp parenthetical tension.',
      'Final 4-Minute Proofread: hunt comma splices, homophones (*their/there/they’re, affect/effect, its/it’s*), accidental tense flips, and repetitive sentence starters.',
    ],
    cheatPitfalls: [
      'Comma splices ("It rained all night, we stayed indoors") are the #1 technical error blocking Band 1 accuracy — fix instantly with a semicolon (;), full stop, or conjunction!',
      'Never draw elaborate newspaper column boxes or tiny cartoons in an exam booklet — neat standard paragraphs with a crisp headline and strapline look cleaner and earn higher marks.',
      'In Narrative compositions, limit cast size to 2–3 characters and a tight timeframe (15 minutes to 1 evening) — sprawling multi-year soap operas rush endings and collapse characterization.',
    ],
    subtopics: [
      {
        id: 'englang-6-1',
        code: '6.1',
        slug: '6.1-transforming-genres-speeches-reports-and-articles',
        title: 'Transforming Genres: Speeches, Articles, Journals & Formal Reports',
        readingMinutes: 11,
        videoTitle: 'Mastering Non-Fiction Formats, Purpose & Reader Engagement',
        youtubeId: 'yKZ_Tr2Y-CE',
        videoChannel: 'Mr Bruff',
        videoDuration: '07:55',
        courseMatchSummary: '3 of 3 sections match Cambridge IGCSE First Language English (0500 Paper 1/2)',
        cards: [
          {
            title: 'Genre Blueprints: Matching Layout, Tone & Structure Precisely',
            summary: 'Every Cambridge directed-writing genre carries subtle signals that instantly convince an examiner you command real-world communication.',
            bullets: [
              '**Speech**: greet the specific audience naturally (*"Good morning, Year 11..."*), deploy spoken rhythm (inclusive *"we"*, short punchy questions, tricolon), sign off with a memorable call to action — NO "Speech:" title needed.',
              '**Article**: punchy thematic **headline** (alliteration/pun/contrast), brief **strapline**, engaging hook opening, lively persuasive voice (semi-formal for magazines; authoritative for broadsheets), strong final kicker.',
              '**Formal Report**: factual title (*"Report on Campus Recycling Facilities"*), crisp **subheadings** (*Introduction, Current Challenges, Recommendations*), objective impersonal passive/formal phrasing (*"It was observed that..."*), concrete closing action points.',
            ],
            subHeading: 'Letters & Journals',
            subBullets: [
              '**Formal Letter**: clear purpose in sentence 1 (*"I am writing to express grave concern regarding..."*), measured polite authority, accurate complimentary close. **Journal**: date/context cue, candid raw emotions, introspective shifts.',
            ],
            exampleHeading: 'Register Transformation Drill',
            examples: [
              'Report: "Inadequate lighting along the eastern path poses a safety hazard." Speech: "Walk down that eastern path at dusk and tell me you feel safe — we cannot wait for an accident to install streetlamps!"',
            ],
            glossaryPills: [
              { term: 'strapline', definition: 'Concise secondary sentence directly beneath an article’s headline summarising the central angle to hook readers.' },
              { term: 'impersonal register', definition: 'Objective, formal phrasing (avoiding slang and contractions) typical of official reports and formal evaluations.' },
            ],
          },
          {
            title: 'Audience Calibration & Structural Signposting',
            summary: 'Who is reading your work dictates diction, sentence length, and emotional temperature.',
            bullets: [
              '**Peer/Youth audience**: relatable anecdotes, lively idioms, dynamic pacing — yet still grammatically clean and free of lazy text-speak.',
              '**Authority/Board audience (Headteacher, Council, MP)**: respectful ethos, pragmatic budget/feasibility awareness, structured logical transitions.',
              '**Opening hooks & closing kickers**: never open with *"Today I am going to talk about..."* — open with a vivid image, startling contrast, or direct question that commands immediate attention.',
            ],
            subHeading: 'Avoiding Over-Formatting Distractions',
            subBullets: [
              'Skip drawing fake newspaper columns, boxes, or illustrations — Cambridge marks prose control and genre voice, not graphic layout.',
            ],
            exampleHeading: 'Strong Speech Opening vs Weak Opening',
            examples: [
              'Weak: "Hello everyone, today my speech is about litter." Strong: "Look beneath your desk right now — three plastic wrappers from break-time already tell the story of how casually we treat our shared home."',
            ],
            glossaryPills: [
              { term: 'call to action', definition: 'Memorable closing directive in a speech or persuasive article urging the audience to adopt a specific concrete step.' },
              { term: 'headline hook', definition: 'Concise, attention-grabbing article title using contrast, wordplay, or active urgency to frame a viewpoint.' },
            ],
            memoryAid: '6 Genres Quick Check: Speech (Audience+Rhythm), Article (Headline+Strapline), Report (Objective Subheadings), Letter (Purpose+Faithfully/Sincerely), Journal (Candid Reflection), Interview (3 Given Qs Only)!',
            commonMistake: 'Writing a Formal Report using chatty exclamations ("The canteen is totally awesome!") — a report must sustain objective, measured formal language with actionable recommendations.',
          },
        ],
        checklistPoints: [
          'Distinguish the exact conventions, openings, and registers of Speeches, Articles, Reports, Letters, Journals, and Interviews.',
          'Calibrate diction and tone cleanly between youth/peer audiences and formal institutional authorities.',
          'Avoid flat announcements ("Today I will talk about...") and distracting fake newspaper columns.',
        ],
        mcqs: [
          {
            prompt: 'Which combination of features BEST fits a Cambridge 0500 Formal Report to a town council?',
            options: [
              'Factual title, logical subheadings (Findings / Recommendations), objective impersonal register, and practical closing actions',
              'Chatty slang, rhetorical exclamation marks, and "Dear Diary" opening',
              'Multi-column hand-drawn boxes with cartoon illustrations',
              'Emotional personal anecdotes attacking councillors by name',
            ],
            correctIndex: 0,
            explanation: 'Formal reports prioritise clarity, structured subheadings, objective tone, and actionable recommendations.',
          },
          {
            prompt: 'Which opening line is MOST effective for a persuasive assembly speech to fellow students?',
            options: [
              '"Pause for five seconds and count how many notifications have already interrupted your morning — we are losing our attention one ping at a time."',
              '"Hello, today I have been asked to write a speech about phones."',
              '"In Text A, the writer states that phones are distracting."',
              '"Report on Mobile Telephone Usage: Introduction."',
            ],
            correctIndex: 0,
            explanation: 'Immediate direct audience engagement and concrete vivid framing hook listeners from line 1.',
          },
          {
            prompt: 'Which complimentary close pairs correctly with a formal letter addressed "Dear Ms Alvarez"?',
            options: [
              'Yours sincerely',
              'Yours faithfully',
              'Cheers mate',
              'Best wishes forever',
            ],
            correctIndex: 0,
            explanation: 'Named recipient → Yours sincerely; unnamed recipient ("Dear Sir/Madam") → Yours faithfully.',
          },
        ],
        multiSelect: {
          prompt: 'Select TWO genre hallmarks of a lively magazine or newspaper feature ARTICLE.',
          options: [
            'An engaging headline paired with a crisp strapline framing the article’s angle',
            'A strong opening hook and memorable closing kicker sustaining a distinctive journalistic voice',
            'Signing off with "Yours faithfully, Head of Department"',
            'Drawing three tiny vertical newspaper columns with pencil borders',
          ],
          correctIndices: [0, 1],
          explanation: 'Headline, strapline, vivid hook, and crisp journalistic voice deliver authentic article flair cleanly.',
        },
        fillBlank: {
          prompt: 'Complete the genre transformation terms.',
          segments: ['A formal report relies on an objective ', ' with clear subheadings, while a persuasive speech closes powerfully with a memorable ', '.'],
          wordBank: ['impersonal register', 'call to action', 'circular structure', 'denotation'],
          answers: ['impersonal register', 'call to action'],
          explanation: 'Matching linguistic register and structural closure to genre unlocks Band 1 Writing marks.',
        },
        flashcards: [
          { front: 'How does a Broadsheet editorial differ from a Youth Magazine article?', backBullets: ['Broadsheet: measured, formal-authoritative diction, nuanced irony.', 'Youth Magazine: energetic, accessible, engaging humour — still grammatically spotless!'] },
          { front: 'What three sections structure nearly every Formal Report cleanly?', backBullets: ['1. Introduction / Purpose; 2. Key Findings / Current Issues; 3. Practical Recommendations / Conclusion.'] },
          { front: 'Why should speeches avoid overly dense four-line academic sentences?', backBullets: ['Speeches are meant to be heard aloud — rhythmic variation, crisp short statements, and rhetorical triads land far stronger orally.'] },
          { front: 'How do you make a Journal entry sound authentic rather than like a dry summary?', backBullets: ['Include candid self-questioning, sensory memories, dashes/pauses, and evolving personal emotion rather than neat chronological reporting.'] },
          { front: 'What is a "strapline"?', backBullets: ['A crisp one-line teaser right beneath an article’s headline explaining the core hook and tone.'] },
        ],
        examStimulus: 'Fact: A school’s library stays closed after 3:30 pm, leaving students without quiet study space or printers before exams.',
        examParts: [
          {
            label: '(a)',
            prompt: 'Transform this single fact into TWO contrasting 1–2 sentence openings: (i) an objective Formal Report sentence and (ii) an engaging Speech opening. [4 marks]',
            marks: 4,
            modelAnswer: '(i) Formal Report: Current library operating hours conclude at 3:30 pm, restricting quiet study access and printing facilities for examination candidates after lessons end. (ii) Speech: Walk past our locked library doors at 3:35 pm during exam season and ask yourself where students without quiet desks or home printers are supposed to revise — closing our best resource right when we need it most makes no sense.',
            markPoints: [
              { description: 'Report sentence uses objective, formal impersonal register accurately', keywords: ['operating', 'restricting', 'candidates', 'conclude'] },
              { description: 'Speech opening uses direct audience engagement / spoken rhythm / rhetoric', keywords: ['ask yourself', 'locked', 'revise', 'our'] },
              { description: 'Preserves core factual detail cleanly in both formats', keywords: ['3:30', 'printers', 'quiet', 'library'] },
              { description: 'Sharp deliberate tonal contrast between the two genres', keywords: ['formal report', 'speech', 'makes no sense'] },
            ],
          },
        ],
      },
      {
        id: 'englang-6-2',
        code: '6.2',
        slug: '6.2-narrative-perspective-character-and-arc',
        title: 'Narrative Perspective & Voice: First-Person vs Third-Person Crafting',
        readingMinutes: 11,
        videoTitle: 'Distinctive First-Person Narrative Perspective in Creative Composition',
        youtubeId: 'ALOtHV9IE-M',
        videoChannel: 'Mr Bruff',
        videoDuration: '08:30',
        courseMatchSummary: '3 of 3 sections match Cambridge IGCSE First Language English (0500 Paper 2)',
        cards: [
          {
            title: 'Choosing Perspective: Intimate First-Person vs Third-Person Limited',
            summary: 'A distinctive, believable narrative voice instantly elevates a 400-word exam story above generic action plots.',
            bullets: [
              '**First-person ("I")**: delivers immediate interiority, distinctive idiom, and **unreliable narration** (letting readers glimpse clues the narrator misses or conceals!).',
              '**Third-person limited ("she/he")**: stays tightly anchored inside one protagonist’s sensory lens while letting the prose remain lyrical and subtly ironic.',
              '**Show, don’t tell characterisation**: reveal nerves, pride, or guilt through physical micro-behaviours (*"she pleated the bus ticket into razor-sharp squares"*) rather than flat labels (*"she was very nervous"*).',
            ],
            subHeading: 'Tight Scope = Deeper Craft',
            subBullets: [
              'Zoom into **one decisive 20-minute episode** with **at most 2–3 characters** (e.g., an audition waiting room, returning a lost heirloom, a tense family dinner) rather than cramming a ten-year blockbuster into 450 words.',
            ],
            exampleHeading: 'Opening *In Media Res*',
            examples: [
              'Skip "I woke up, brushed my teeth, and ate toast." Start right inside tension: "The envelope had been sitting unopened beside my mother’s keys since Tuesday."',
            ],
            glossaryPills: [
              { term: 'in media res', definition: 'Opening a narrative directly in the middle of a charged moment or dilemma to hook reader curiosity immediately.' },
              { term: 'show, don’t tell', definition: 'Revealing emotion and personality through concrete physical gestures, dialogue subtext, and sensory cues rather than abstract emotional labels.' },
            ],
          },
          {
            title: 'Crafting Believable Dialogue, Conflict & Resonant Endings',
            summary: 'Subtle internal conflict and spare, punctuated dialogue outperform loud clichés and "it was all a dream" twists.',
            bullets: [
              '**Spare, purposeful dialogue**: keep dialogue under ~20% of the story; start a **new line for every new speaker**, tuck commas/question marks *inside* speech marks, and pair lines with revealing action beats instead of melodramatic adverbs (*"he hissed angrily"*).',
              '**Internal turning point (epiphany)**: the most moving 0500 narratives hinge on a quiet shift of insight, forgiveness, or truth rather than car explosions.',
              '**Banished cliché endings**: avoid *"Then I woke up and it was all a dream"*, sudden amnesia, or unexplained cliffhangers — aim for an echoing final image that lingers emotionally.',
            ],
            subHeading: 'Structural Foreshadowing',
            subBullets: [
              'Plant one tiny concrete detail early (a scratched watch, a half-forgotten key) that gains quiet emotional payoff at the climax.',
            ],
            exampleHeading: 'Clean Dialogue Punctuation',
            examples: [
              '"You promised you wouldn’t sell it," Maya murmured, her fingers freezing on the brass latch.\n"Promises don’t fix a leaking roof," her uncle replied without looking up.',
            ],
            glossaryPills: [
              { term: 'foreshadowing', definition: 'Subtle planting of early objects, cues, or dialogue hints that prepare and deepen the emotional resonance of a story’s turning point.' },
              { term: 'action beat', definition: 'Short physical gesture paired with spoken dialogue to reveal unspoken emotion without clunky adverbs.' },
            ],
            memoryAid: 'Band 1 Narrative Formula: In Media Res Hook + 2 Characters + Tight 20-Minute Arc + Show Don’t Tell + Quiet Echoing Ending!',
            commonMistake: 'Writing "It was all a dream!" or cramming five action scenes and eight characters into 450 words — compressed scale allows real psychological texture and Band 1 style.',
          },
        ],
        checklistPoints: [
          'Choose first-person or third-person limited intentionally and maintain consistent viewpoint and tense.',
          'Start *in media res* within a tight timeframe and small cast using "show, don’t tell" characterisation.',
          'Punctuate spare dialogue accurately (new speaker, new line) and close with an earned, non-cliché resolution.',
        ],
        mcqs: [
          {
            prompt: 'Why do experienced Cambridge 0500 examiners advise focusing a 400-word narrative composition on ONE brief scene with 2–3 characters?',
            options: [
              'A tight timeframe leaves space for vivid sensory atmosphere, subtle character depth, and controlled pacing rather than rushed plot summaries',
              'Examiners forbid stories with any human dialogue',
              'Short timeframes allow students to end with "it was all a dream"',
              'Cambridge requires every story to take place inside a classroom',
            ],
            correctIndex: 0,
            explanation: 'Attempting an epic multi-year saga in 400 words forces breathless plot listing; zooming into one tense episode unlocks rich literary craft.',
          },
          {
            prompt: 'Which line BEST illustrates "show, don’t tell" with a strong dialogue action beat?',
            options: [
              '"Everything’s fine," Leo said, snapping his pencil cleanly in half beneath the table.',
              '"Everything’s fine," Leo shouted extremely angrily and nervously because he felt stressed.',
              'Leo felt really anxious and sad about his upcoming exam results.',
              'Then suddenly Leo woke up and realised the whole exam had been a dream.',
            ],
            correctIndex: 0,
            explanation: 'The silent physical snap directly contradicts Leo’s calm words, creating instant subtext and psychological realism.',
          },
          {
            prompt: 'Which dialogue punctuation rule is strictly required for top accuracy marks in narrative writing?',
            options: [
              'Begin a fresh paragraph/line every time a new speaker begins talking, placing closing punctuation inside the quotation marks',
              'Run all speakers together inside one single unbroken paragraph',
              'Place commas and question marks outside the closing quotation marks',
              'Omit quotation marks altogether in realistic dialogue',
            ],
            correctIndex: 0,
            explanation: 'Clean dialogue layout ("New speaker, new line") makes exchanges immediately clear and proves strong technical control.',
          },
        ],
        multiSelect: {
          prompt: 'Select TWO effective narrative techniques that immediately hook a reader and unify a short story.',
          options: [
            'Opening *in media res* right inside an intriguing tension rather than a mundane morning routine',
            'Planting a subtle concrete object early as foreshadowing that pays off emotionally at the story’s turning point',
            'Ending abruptly with "and then I woke up in bed"',
            'Explaining every character’s emotion explicitly with stacked adverbs ("sadly, terribly, angrily")',
          ],
          correctIndices: [0, 1],
          explanation: 'Immediate tension plus understated foreshadowing gives a 400-word composition the polish of a published short story.',
        },
        fillBlank: {
          prompt: 'Complete the narrative composition techniques.',
          segments: ['Starting a story directly inside an unresolved moment of tension opens ', ', while revealing emotion through physical gesture instead of labels applies ', '.'],
          wordBank: ['in media res', 'show, don’t tell', 'strapline', 'vested interest'],
          answers: ['in media res', 'show, don’t tell'],
          explanation: 'Combining immediate openings with physical characterisation transforms ordinary plots into compelling fiction.',
        },
        flashcards: [
          { front: 'Why should narratives avoid starting with "My alarm rang at 7 am"?', backBullets: ['Wastes precious opening momentum on boring routine.', 'Start right at the threshold where something genuinely shifts (*in media res*).'] },
          { front: 'How can a first-person narrator create subtle dramatic irony?', backBullets: ['Let the narrator boast or rationalise while concrete details (other characters’ silence, physical clues) signal truth to the reader.'] },
          { front: 'What is the ideal proportion of dialogue in a 400-word exam story?', backBullets: ['Roughly 15–25% — short, loaded exchanges revealing subtext rather than pages of empty small talk.'] },
          { front: 'How do you craft a resonant ending without cheesy twists?', backBullets: ['Echo an opening image or planted motif with subtle emotional change showing the character sees their world differently now.'] },
          { front: 'Why does "new speaker, new line" matter so much?', backBullets: ['Prevents confusing walls of speech and signals fluent mastery of standard written English conventions.'] },
        ],
        examStimulus: 'Draft sentence: "Sarah walked into the audition hall. She was very nervous and scared she would forget her lines."',
        examParts: [
          {
            label: '(a)',
            prompt: 'Rewrite this flat opening into a 2–3 sentence Band 1 *in media res* opening using "show, don’t tell" and strong sensory detail. [4 marks]',
            marks: 4,
            modelAnswer: 'Before the stage manager even called her name, Sarah had folded the script corners into damp, trembling origami. Under the humming fluorescent strip, the cold metal chair seemed to tilt beneath her while her opening speech dissolved into white static behind her eyes.',
            markPoints: [
              { description: 'Opens *in media res* inside immediate audition tension', keywords: ['stage manager', 'called', 'before', 'opening'] },
              { description: 'Replaces "nervous/scared" with physical "show, don’t tell" behaviour', keywords: ['trembling', 'folded', 'damp', 'origami'] },
              { description: 'Includes crisp sensory atmosphere (sound/touch/sight)', keywords: ['humming', 'fluorescent', 'cold metal'] },
              { description: 'Vivid figurative phrasing conveying mental blankness/anxiety', keywords: ['dissolved', 'static', 'tilt'] },
            ],
          },
        ],
      },
      {
        id: 'englang-6-3',
        code: '6.3',
        slug: '6.3-sentence-variety-punctuation-and-proofreading',
        title: 'Sentence Variety, Punctuation Control & Final Proofreading Audit',
        readingMinutes: 10,
        videoTitle: 'Top-Band Technical Accuracy, Punctuation & Composition Polish',
        youtubeId: 'A7I1_pZ7g5Q',
        videoChannel: 'Mr Bruff',
        videoDuration: '08:10',
        courseMatchSummary: '3 of 3 sections match Cambridge IGCSE First Language English (0500 Paper 1/2)',
        cards: [
          {
            title: 'Ambitious Punctuation: Semicolons, Colons & Paired Em-Dashes',
            summary: 'Nearly 40% of Paper 2 Composition marks reward accurate, varied sentence craft and punctuation used for deliberate stylistic effect.',
            bullets: [
              '**Semicolon (;)**: joins two closely related **complete independent clauses** without a conjunction (*"The ferry horn groaned; nobody moved toward the ramp"*), creating elegant balance and killing comma splices!',
              '**Colon (:)**: introduces a punchy reveal, explanation, or emphatic final thought (*"She checked every pocket before realising the truth: the passport was still on the kitchen table"*).',
              '**Paired em-dashes (— ... —)**: frame a dramatic interrupting aside or sensory surge (*"The crowd — hushed only seconds earlier — erupted into whistles"*).',
            ],
            subHeading: 'Varying Sentence Openings Smoothly',
            subBullets: [
              'Break repetitive "The... / I... / He..." starts with **fronted adverbials** (*"Beyond the breakwater..."*), **present/past participles** (*"Clutching the battered ledger..."*), and occasional **minor sentences** for shock.',
            ],
            exampleHeading: 'Fixing the #1 Accuracy Killer: Comma Splice',
            examples: [
              'Comma splice (ERROR): "The rain pounded the glass, the candle flickered out." Fixed 3 ways: full stop (`.`), semicolon (`;`), or conjunction (`, and`).',
            ],
            glossaryPills: [
              { term: 'comma splice', definition: 'Grammatical error joining two complete independent clauses with only a comma instead of a full stop, semicolon, or conjunction.' },
              { term: 'fronted participle clause', definition: 'Opening a sentence with an -ing or -ed verb phrase (e.g., "Gripping the railing, ...") to create fluid syntactic variety.' },
            ],
          },
          {
            title: 'The 4-Minute Final Proofreading Audit',
            summary: 'Saving four dedicated minutes at the end of Paper 1 and Paper 2 routinely salvages an entire grade boundary.',
            bullets: [
              '**Pass 1 — Punctuation & Comma Splices**: scan every comma linking two full subjects+verbs and upgrade to a semicolon or full stop.',
              '**Pass 2 — Tense & Subject-Verb Consistency**: confirm past/present verbs never drift accidentally mid-paragraph and singular/plural subjects agree (*"A cluster of gulls sweeps"*).',
              '**Pass 3 — Homophones & Apostrophes**: verify *its* (possessive, NO apostrophe!) vs *it’s* (it is), *their/there/they’re*, *affect* (verb) vs *effect* (noun), and *definite / separate / necessary / environment*.',
            ],
            subHeading: 'Precision Apostrophe Rule',
            subBullets: [
              'Singular possession: *the student’s bag*; plural ending in -s: *the students’ bags*; contractions: *couldn’t, won’t* — NEVER stick apostrophes onto plain plurals (*apple’s* = ERROR!).',
            ],
            exampleHeading: 'High-Frequency Exam Confusables',
            examples: [
              'Remember: **A**ffect = **A**ction (verb: *"Noise affects concentration"*); **E**ffect = **E**nd result (noun: *"The effect was immediate"*).',
            ],
            glossaryPills: [
              { term: 'semicolon balance', definition: 'Using a semicolon to link two closely related independent clauses cleanly, avoiding comma splices while creating poised rhythm.' },
              { term: 'homophone precision', definition: 'Correctly distinguishing identical-sounding words with distinct spellings and meanings (their/there/they’re, its/it’s, affect/effect).' },
            ],
            memoryAid: '4-Minute Proofread = C.T.H.A. (Comma splices, Tense lock, Homophones, Apostrophes)!',
            commonMistake: 'Dropping semicolons before dependent fragments ("Although it rained; we walked") — BOTH sides of a semicolon must stand as complete sentences!',
          },
        ],
        checklistPoints: [
          'Deploy semicolons, colons, and paired dashes accurately to enhance rhythm and emphasis.',
          'Eliminate comma splices and vary sentence openings with fronted adverbials and participle clauses.',
          'Execute the 4-minute C.T.H.A. proofreading audit to catch tense slips, homophones, and apostrophe errors.',
        ],
        mcqs: [
          {
            prompt: 'Which sentence uses a semicolon with 100% grammatical accuracy?',
            options: [
              'The stadium floodlights snapped off; a stunned murmur rolled across the terraces.',
              'Although the rain hammered the roof; we stayed inside.',
              'She packed three essentials; boots, a torch, and matches.',
              'Running rapidly down the narrow stone lane; he dropped his keys.',
            ],
            correctIndex: 0,
            explanation: 'A semicolon separates two complete independent clauses closely linked in meaning (lists after an intro need a colon, not a semicolon).',
          },
          {
            prompt: 'Which correction properly eliminates the comma splice in: "The bell rang, students surged into the courtyard"?',
            options: [
              'The bell rang; students surged into the courtyard.',
              'The bell rang, students, surged into the courtyard.',
              'The bell rang students surged into the courtyard.',
              'The bell, rang, students surged into the courtyard.',
            ],
            correctIndex: 0,
            explanation: 'Two complete independent clauses require a semicolon, full stop, or coordinating conjunction (e.g., ", and").',
          },
          {
            prompt: 'Which sentence uses "its/it’s" and "affect/effect" completely accurately?',
            options: [
              'It’s clear that prolonged drought affects harvests and leaves its effect on rural towns for years.',
              'Its clear that prolonged drought effects harvests and leaves it’s affect on rural towns.',
              'It’s clear that prolonged drought effects harvests and leaves it’s effect on rural towns.',
              'Its clear that prolonged drought affects harvests and leaves its affect on rural towns.',
            ],
            correctIndex: 0,
            explanation: 'It’s = it is; its = possessive; affect = verb (action); effect = noun (result).',
          },
        ],
        multiSelect: {
          prompt: 'Select TWO grammatical errors that most frequently cap Paper 2 Writing technical accuracy below Band 1.',
          options: [
            'Comma splices linking two independent sentences with only a comma',
            'Accidental tense shifts mid-narrative and confused homophones (its/it’s, their/there)',
            'Using a colon cleanly to introduce a dramatic revelation',
            'Opening a paragraph with a fronted participle clause for syntactic variety',
          ],
          correctIndices: [0, 1],
          explanation: 'Fixing comma splices, tense slips, and homophones during a final 4-minute proofread rapidly raises accuracy bands.',
        },
        fillBlank: {
          prompt: 'Complete the technical accuracy rules.',
          segments: ['Joining two full independent sentences with only a comma creates a ', ', which can be fixed cleanly with a balanced ', ' or full stop.'],
          wordBank: ['comma splice', 'semicolon', 'strapline', 'anaphora'],
          answers: ['comma splice', 'semicolon'],
          explanation: 'Turning comma splices into crisp semicolons converts a major penalty into a Band 1 punctuation strength!',
        },
        flashcards: [
          { front: 'When is a colon (:) stylistically superior to a semicolon (;)?', backBullets: ['Use a colon to introduce a dramatic reveal, explanation, or list ("Only one obstacle remained: the locked iron gate").', 'Use a semicolon to balance two equal closely related independent clauses.'] },
          { front: 'What is a "dangling participle" to watch out for?', backBullets: ['Wrong: "Walking down the street, the trees looked tall" (implies the trees were walking!).', 'Fixed: "Walking down the street, Maya noticed the towering oaks."'] },
          { front: 'How do you remember *its* vs *it’s* effortlessly?', backBullets: ['Expand it to "it is" or "it has" — if that sounds right, write *it’s*; if showing possession ("the dog wagged its tail"), NEVER use an apostrophe!'] },
          { front: 'Give three strong ways to vary consecutive sentence starters.', backBullets: ['1. Fronted prepositional/adverbial phrase ("Beneath the arches..."); 2. Participle opener ("Glancing back..."); 3. Crisp short subject-verb contrast.'] },
          { front: 'Why should you NEVER skip proofreading even when tired?', backBullets: ['Catching just 5–6 careless homophones, missing capitals, and comma splices lifts Paper 2 W5 accuracy into the top mark band.'] },
        ],
        examStimulus: 'Unedited draft: "Its obvious that late night screens effect teenagers sleep, they arrive exhausted, their unable to concentrate."',
        examParts: [
          {
            label: '(a)',
            prompt: 'Rewrite this sentence with 100% technical accuracy (fixing apostrophes, homophones, and comma splices) using at least one semicolon or colon. [4 marks]',
            marks: 4,
            modelAnswer: 'It’s obvious that late-night screens affect teenagers’ sleep: they arrive exhausted; consequently, they’re unable to concentrate.',
            markPoints: [
              { description: 'Corrects "Its" → "It’s" and "their" → "they’re"', keywords: ['it\'s', 'its', 'they\'re', 'they are'] },
              { description: 'Corrects verb "effect" → "affect" and plural possessive "teenagers’"', keywords: ['affect', 'teenagers'] },
              { description: 'Eliminates both comma splices using valid colon/semicolon/full stop', keywords: [':', ';', 'consequently', 'exhausted'] },
              { description: 'Produces clean, accurate hyphenated/punctuated standard English', keywords: ['sleep', 'concentrate', 'obvious'] },
            ],
          },
        ],
      },
    ],
  },
];

// Build Topics 3/4 extra subtopics using a temp single-topic wrapper to extract notes/quizzes/flashcards/exams/keyTerms cleanly
const EXTRA_T34_BUILT = buildAuthoredModule(
  'englang-ext34',
  [
    {
      number: 3,
      title: 'Narrative & Descriptive Composition',
      accentColor: '#E11D48',
      cheatSummary: '',
      cheatHeading: '',
      cheatPoints: [],
      cheatPitfalls: [],
      subtopics: [IGCSE_ENGLANG_EXTRA_T3_SUB],
    },
    {
      number: 4,
      title: 'Argumentative Writing & Technical Accuracy',
      accentColor: '#E11D48',
      cheatSummary: '',
      cheatHeading: '',
      cheatPoints: [],
      cheatPitfalls: [],
      subtopics: [IGCSE_ENGLANG_EXTRA_T4_SUB],
    },
  ],
  { startingExamNumber: 7 }
);

const EXTRA_T56_BUILT = buildAuthoredModule(
  'englang-ext56',
  IGCSE_ENGLANG_EXTRA_TOPICS_SPEC,
  { startingExamNumber: 9 }
);

export const IGCSE_ENGLANG_EXTRA_T3_SUBTOPIC_DEF = EXTRA_T34_BUILT.topics[0].subtopics[0];
export const IGCSE_ENGLANG_EXTRA_T4_SUBTOPIC_DEF = EXTRA_T34_BUILT.topics[1].subtopics[0];
export const IGCSE_ENGLANG_EXTRA_TOPICS = EXTRA_T56_BUILT.topics;
export const IGCSE_ENGLANG_EXTRA_NOTES = { ...EXTRA_T34_BUILT.notes, ...EXTRA_T56_BUILT.notes };
export const IGCSE_ENGLANG_EXTRA_QUIZZES = [...EXTRA_T34_BUILT.quizzes, ...EXTRA_T56_BUILT.quizzes];
export const IGCSE_ENGLANG_EXTRA_FLASHCARDS = [...EXTRA_T34_BUILT.flashcards, ...EXTRA_T56_BUILT.flashcards];
export const IGCSE_ENGLANG_EXTRA_EXAMS = [...EXTRA_T34_BUILT.examPractice, ...EXTRA_T56_BUILT.examPractice];
export const IGCSE_ENGLANG_EXTRA_CHEAT_SHEETS = EXTRA_T56_BUILT.cheatSheets;
export const IGCSE_ENGLANG_EXTRA_KEY_TERMS = [...EXTRA_T34_BUILT.keyTerms, ...EXTRA_T56_BUILT.keyTerms];
