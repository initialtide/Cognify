import { AuthoredTopicSpec } from '../shared/cieCourseBuilder';

export const ALEVEL_LIT_UNITS_1_TO_3: AuthoredTopicSpec[] = [
  {
    number: 1,
    title: 'AS Paper 1 — Poetry: Form, Metre, Imagery & Close Reading',
    accentColor: '#7C3AED',
    cheatSummary: 'Analysing poetic architecture (sonnets, dramatic monologues, elegies, free verse), prosody (iambic pentameter, caesura, enjambment, volta), figurative imagery, tone, and unseen/passage-based poetry essays.',
    cheatHeading: 'Paper 1 Poetry Close-Reading Toolkit (CIE 9695)',
    cheatPoints: [
      'Form creates meaning: Petrarchan (octave + sestet, volta at line 9) vs Shakespearean sonnets (3 quatrains + rhyming couplet); dramatic monologues (Browning, Duffy) create ironic gap between speaker and implied auditor.',
      'Prosody & Rhythm: never merely spot "iambic pentameter" — explain WHY a poet breaks metre (trochaic inversion, spondee, caesura, enjambment) to enact emotional disruption or breathless urgency.',
      'Sound & Imagery: link sibilance, plosives, assonance, extended metaphors (conceits), and semantic fields directly to shifting speaker psychology and thematic tension.',
      'Paper 1 Passage Analysis: trace progression from opening stanza → structural turning point (volta/shift) → final cadence rather than ticking off disconnected technique lists ("feature-spotting").',
    ],
    cheatPitfalls: [
      'Avoid "feature-spotting" ("the poet uses enjambment to make the reader read on") — specify the precise emotional, rhythmic, or cognitive effect created at that exact moment in the poem.',
      'Never confuse the poet with the poetic speaker/persona — always write "the speaker", "the persona", or "Dickinson constructs a speaker who...".',
      'Always track tonal shifts and ambiguities across the whole poem; Cambridge top-band essays love unpacking tension, irony, and alternative interpretations.',
    ],
    subtopics: [
      {
        id: 'al-lit-1-1',
        code: '1.1',
        slug: '1.1-poetic-form-metre-and-structural-architecture',
        title: 'Poetic Form, Metre, Rhyme & Structural Architecture',
        readingMinutes: 13,
        videoTitle: 'How and Why We Read Poetry & Literature — Crash Course Literature #1',
        youtubeId: 'MSYw502dJNY',
        videoChannel: 'CrashCourse',
        videoDuration: '11:15',
        courseMatchSummary: '3 of 3 sections match Cambridge International A-Level Literature in English (9695 Paper 1)',
        cards: [
          {
            title: 'Poetic Forms & How Structure Generates Meaning',
            summary: 'Poets choose, adapt, or subvert traditional forms — sonnets, villanelles, elegies, dramatic monologues, and free verse — to enact emotional order or fracture.',
            bullets: [
              '**Sonnet architecture**: **Petrarchan sonnet** (14 lines: ABBAABBA octave posing a problem + CDECDE sestet resolving it after a **volta** at line 9) vs **Shakespearean sonnet** (3 quatrains + epigrammatic closing couplet often flipping irony in lines 13–14).',
              '**Dramatic monologue & Elegy**: dramatic monologues (e.g., Browning’s *My Last Duchess*) expose an egotistical speaker’s unconscious self-betrayal to a silent listener; elegies move from raw lament to consolation — though modern elegies (Wilfred Owen, Seamus Heaney) often refuse neat closure.',
              '**Free verse & stanzaic rupture**: rejecting regular rhyme/metre mirrors psychological fragmentation, spontaneity, or defiance of social convention (Walt Whitman, T.S. Eliot, Carol Ann Duffy).',
            ],
            subHeading: 'Tracking the Volta (Turning Point)',
            subBullets: [
              'Even non-sonnets pivot emotionally or logically — locate signals like "Yet", "But", tense shifts, or abrupt stanza breaks to reveal the poem’s argument.',
            ],
            exampleHeading: 'Applied Form Analysis: Wilfred Owen’s *Anthem for Doomed Youth*',
            examples: [
              'Owen hijacks the traditional love sonnet form to commemorate slaughtered soldiers, pitting harsh battlefield racket in the octave against hushed funeral grief in the sestet.',
            ],
            glossaryPills: [
              { term: 'volta', definition: 'The structural turning point in a sonnet or lyric poem where argument, perspective, or emotional tone pivots decisively.' },
              { term: 'dramatic monologue', definition: 'Poem spoken by an invented persona addressing a silent listener, often revealing unconscious irony or psychological flaws.' },
            ],
          },
          {
            title: 'Prosody: Metre, Caesura, Enjambment & Rhythmic Disruption',
            summary: 'Meter establishes an auditory expectation so that every rhythmic break carries emotional voltage.',
            bullets: [
              '**Metric feet**: **iamb** (da-DUM, conversational heartbeat), **trochee** (DUM-da, forceful/incantatory), **spondee** (DUM-DUM, heavy emphasis), and **anapaest** (da-da-DUM, galloping momentum).',
              '**Line endings**: **end-stopped lines** create finality, control, or restraint; **enjambment** (run-on lines without punctuation) drives syntactic spill-over, breathlessness, or double meanings across line breaks.',
              '**Caesura**: a mid-line pause marked by punctuation (full stop, dash, semicolon) that fractures steady rhythm to signal hesitation, trauma, or sudden interruption.',
            ],
            subHeading: 'Rhyme Schemes & Pararhyme (Half-Rhyme)',
            subBullets: [
              'Full **heroic couplets** convey wit and certainty (Pope); **pararhyme / half-rhyme** (matching consonants with dissonant vowels, e.g., *escaped/scooped* in Owen) creates eerie unease and unresolved dissonance.',
            ],
            exampleHeading: 'Precision Micro-Analysis: Enjambment + Caesura',
            examples: [
              'When an enjambed clause rushes across a stanza break only to collide with a mid-line full stop, the sudden rhythmic halt physically mimics emotional shock.',
            ],
            glossaryPills: [
              { term: 'enjambment', definition: 'Continuation of a grammatical sentence across a poetic line or stanza break without terminal punctuation, creating momentum or ambiguity.' },
              { term: 'caesura', definition: 'A deliberate pause within the middle of a poetic line, typically marked by punctuation, disrupting rhythmic flow for dramatic effect.' },
            ],
            memoryAid: 'Never Feature-Spot! Formula: Form/Prosody Choice + Exact Quote + Psychological/Thematic Effect in Context!',
            commonMistake: 'Writing generic stock phrases like "the caesura makes the reader pause and think" — always tie the pause to the speaker’s exact feeling (grief, hesitation, defiance) at that word.',
          },
          {
            title: 'Structural Progression Across Whole Poems',
            summary: 'Top Cambridge essays read poems chronologically and architecturally — comparing opening, development, climax, and ending.',
            bullets: [
              '**Opening hooks**: note whether the poem begins *in media res* (mid-action), with an imperative command, a question, or a deceptive pastoral calm.',
              '**Circular vs Linear structure**: circular poems returning to their opening image can signal trapped obsession or inescapable grief; linear narratives trace disillusionment or epiphany.',
              '**Ambiguous endings**: resist forcing one tidy "moral" — examine how unresolved last lines, half-rhymes, or open questions keep competing interpretations alive.',
            ],
            subHeading: 'Comparing Two Poems (Comparative Technique)',
            subBullets: [
              'Anchor comparisons in *how* two poets deploy contrasting forms (e.g., tight ballad quatrains vs loose free verse) to explore shared themes like memory or power.',
            ],
            exampleHeading: 'Exam Paragraph Starter',
            examples: [
              '"While the opening quatrain’s regular iambic tetrameter projects quiet composure, the abrupt medial caesura in line 11 fractures that poise, exposing the speaker’s repressed dread..."',
            ],
            glossaryPills: [
              { term: 'pararhyme', definition: 'Consonant half-rhyme with contrasting vowel sounds (e.g., hall/hell) used to evoke dissonance, unease, or thwarted harmony.' },
            ],
          },
        ],
        checklistPoints: [
          'Explain how specific poetic forms (sonnets, dramatic monologues, elegies, free verse) shape thematic meaning.',
          'Analyse metrical variations, caesura, enjambment, and pararhyme with precise psychological effects rather than generic clichés.',
          'Trace architectural shifts from opening stanza through the volta to closing cadence.',
        ],
        mcqs: [
          {
            prompt: 'Why did WWI poet Wilfred Owen frequently employ pararhyme (half-rhyme such as "groined/groaned") instead of full rhyme?',
            options: [
              'To generate auditory dissonance and thwarted resolution reflecting the trauma and disillusionment of trench warfare',
              'Because he did not know traditional English rhyme patterns',
              'To make war sound cheerful and harmonious',
              'To imitate 18th-century satirical heroic couplets',
            ],
            correctIndex: 0,
            explanation: 'Pararhyme denies the ear comforting harmonic closure, embodying psychological unease and shattered ideals.',
          },
          {
            prompt: 'In a Petrarchan sonnet, where does the traditional volta (structural/emotional turn) occur?',
            options: [
              'Between the opening eight-line octave and the concluding six-line sestet (at line 9)',
              'Strictly on the very first word of line 1',
              'Only in the closing rhyming couplet of lines 13–14',
              'Petrarchan sonnets never contain a volta',
            ],
            correctIndex: 0,
            explanation: 'The Petrarchan octave presents a dilemma or premise which pivots at line 9 into reflection or reversal in the sestet.',
          },
          {
            prompt: 'What is the chief analytical error known as "feature-spotting" in Cambridge 9695 poetry essays?',
            options: [
              'Listing poetic devices with vague boilerplate comments ("makes the reader read on") instead of linking them to specific meaning and tone',
              'Quoting concise two- or three-word phrases embedded smoothly inside analytical sentences',
              'Tracking how tone shifts across the volta to the closing line',
              'Distinguishing the poet from the poetic speaker',
            ],
            correctIndex: 0,
            explanation: 'Examiners reward integrated analysis showing *how* form and language create complex meaning, never mechanical device checklists.',
          },
        ],
        multiSelect: {
          prompt: 'Select TWO literary effects commonly achieved through dramatic monologue form.',
          options: [
            'Exposing dramatic irony as an egotistical or unstable speaker inadvertently reveals flaws to the reader',
            'Implicating a silent implied auditor inside a tense, immediate theatrical situation',
            'Eliminating any distinction between the poet’s biography and the speaker’s voice',
            'Guaranteeing every stanza follows strict ABAB rhyming couplets',
          ],
          correctIndices: [0, 1],
          explanation: 'Dramatic monologues thrive on the ironic gap between what the speaker believes they are projecting and what the reader perceives.',
        },
        fillBlank: {
          prompt: 'Complete the technical vocabulary of poetic structure.',
          segments: ['A mid-line punctuated pause fracturing rhythm is a ', ', whereas syntactic overflow across line breaks without punctuation is ', '.'],
          wordBank: ['caesura', 'enjambment', 'volta', 'pararhyme'],
          answers: ['caesura', 'enjambment'],
          explanation: 'Caesura halts and fragments; enjambment accelerates and spills over — their interplay controls a poem’s emotional pulse.',
        },
        flashcards: [
          { front: 'Compare the structure of Petrarchan vs Shakespearean sonnets.', backBullets: ['Petrarchan: octave (ABBAABBA) + volta + sestet (CDECDE/CDCDCD).', 'Shakespearean: 3 quatrains (ABAB CDCD EFEF) + epigrammatic closing couplet (GG).'] },
          { front: 'What is trochaic inversion in an iambic pentameter line?', backBullets: ['Starting an iambic line with a stressed-unstressed foot (DUM-da) instead of da-DUM.', 'Creates emphatic urgency, disruption, or sudden emotional force.'] },
          { front: 'Why must essays distinguish the poet from the poetic speaker?', backBullets: ['Poets construct fictional or heightened personas — even in lyrical or confessional verse.', 'Separating poet and persona allows analysis of irony, distance, and deliberate artistic craft.'] },
          { front: 'How does an elegy’s structure traditionally unfold?', backBullets: ['Moves from grief/lament → praise of the dead → philosophical consolation.', 'Modernist/war elegies frequently subvert or withhold that final consolation.'] },
          { front: 'Why do short embedded quotations outperform long block quotes in Paper 1?', backBullets: ['Embedding 2–5 word micro-quotes lets you zoom into individual verbs, connotations, and sound patterns.', 'Keeps analytical momentum high without wasting time paraphrasing.'] },
        ],
        examStimulus: 'In a poem’s opening two stanzas, regular end-stopped iambic lines describe an orderly garden; in the final stanza, enjambment and sharp caesuras fracture the verse as winter frost destroys the blooms.',
        examParts: [
          {
            label: '(a)',
            prompt: 'Explain how the structural contrast between the opening stanzas and the final stanza creates thematic meaning. [4 marks]',
            marks: 4,
            modelAnswer: 'In the opening stanzas, regular iambic metre and end-stopped lines enact controlled harmony and composure, mirroring the speaker’s fragile illusion of permanence in the orderly garden. In the final stanza, this controlled architecture pivots at a structural volta: enjambment accelerates the onset of frost while abrupt caesuras fracture the rhythm, physically embodying shock, loss of control, and the inescapable vulnerability of beauty to time.',
            markPoints: [
              { description: 'Link regular iambic/end-stopped form to order, control, or illusion of permanence', keywords: ['iambic', 'end-stopped', 'order', 'control'] },
              { description: 'Identify structural turn/contrast (volta) in final stanza', keywords: ['volta', 'contrast', 'pivot', 'fracture'] },
              { description: 'Specific effects of enjambment (acceleration) and caesura (fragmentation/shock)', keywords: ['enjambment', 'caesura', 'shock', 'rhythm'] },
              { description: 'Link structural shift to wider thematic meaning (transience/vulnerability)', keywords: ['vulnerability', 'permanence', 'time'] },
            ],
          },
        ],
      },
      {
        id: 'al-lit-1-2',
        code: '1.2',
        slug: '1.2-imagery-metaphor-persona-and-sound-effects',
        title: 'Imagery, Metaphor, Persona & Sound Effects (Dickinson & Lyric Traditions)',
        readingMinutes: 13,
        videoTitle: 'The Poetry of Emily Dickinson — Crash Course Literature #8',
        youtubeId: 'R4WwhOdk_Eg',
        videoChannel: 'CrashCourse',
        videoDuration: '10:25',
        courseMatchSummary: '3 of 3 sections match Cambridge International A-Level Literature in English (9695 Paper 1)',
        cards: [
          {
            title: 'Figurative Architecture: Extended Metaphors, Conceits & Semantic Fields',
            summary: 'Great poetry layers interlocking images rather than isolated ornaments, building psychological landscapes through semantic resonance.',
            bullets: [
              '**Extended metaphor & Metaphysical conceit**: sustained figurative parallels stretching across stanzas — John Donne’s twin compasses (*A Valediction: Forbidding Mourning*) fuse intellectual precision with spiritual devotion; Emily Dickinson personifies Death as a polite carriage driver (*Because I could not stop for Death*).',
              '**Semantic fields**: clusters of vocabulary drawn from a shared domain (e.g., legal, anatomical, religious, commercial) reveal hidden tensions — e.g., commercial diction inside a love poem exposes transactional anxiety.',
              '**Symbolism & Oxymoron**: concrete objects (mirrors, seasons, thresholds) accumulate layered symbolic resonance across a collection, while **oxymoron** and **paradox** crystallise divided desire ("loving hate", Dickinson’s "Zero at the Bone").',
            ],
            subHeading: 'Emily Dickinson’s Idiosyncratic Craft',
            subBullets: [
              'Combines hymn-book **common metre** (alternating 8- and 6-syllable lines) with subversive **em-dashes**, capitalised nouns, slant rhyme, and startling domestic-meets-cosmic metaphors to interrogate mortality, faith, and female autonomy.',
            ],
            exampleHeading: 'Micro-Analysis: Dickinson’s Em-Dashes',
            examples: [
              'Instead of smooth syntactic closure, Dickinson’s dashes suspend thought in breathless silence — allowing conflicting readings (terror vs awe, doubt vs faith) to vibrate simultaneously.',
            ],
            glossaryPills: [
              { term: 'conceit', definition: 'An elaborate, intellectually ingenious extended metaphor linking two strikingly dissimilar concepts (characteristic of Metaphysical poetry).' },
              { term: 'semantic field', definition: 'Group of words sharing a common domain of meaning (e.g., warfare, finance, liturgy) creating subtle thematic subtext.' },
            ],
          },
          {
            title: 'Phonology & Soundscapes: Sibilance, Plosives, Assonance & Tone',
            summary: 'Poetry is an acoustic art: consonant friction and vowel duration evoke physical texture and emotional temperature.',
            bullets: [
              '**Sibilance (/s/, /sh/, /z/)**: context-dependent! Can whisper soothing serenity in a lullaby OR hiss with sinister menace, treachery, or cold wind in a gothic poem.',
              '**Plosives (/p/, /b/, /t/, /d/, /k/, /g/)**: percussive oral stops enacting violence, anger, gunfire, or stubborn determination; **fricatives** (/f/, /v/, /th/) create breathy friction or exhaustion.',
              '**Assonance & Onomatopoeia**: long open vowels ("o", "oo", "aw") slow pace for solemn mourning or vastness; clipped short vowels quicken anxiety or wit.',
            ],
            subHeading: 'Syntactic Register & Diction Shifts',
            subBullets: [
              'Watch for collision between Latinate/abstract diction ("Eternity", "Immortality") and stark Anglo-Saxon monosyllables ("cold", "bone", "stone") — Dickinson frequently deflates grand abstractions with blunt bodily nouns.',
            ],
            exampleHeading: 'Contextual Sound Warning',
            examples: [
              'Never write "sibilance always sounds like a snake" — prove from surrounding imagery whether the /s/ sounds evoke seductive whispering, sea spray, or venom!',
            ],
            glossaryPills: [
              { term: 'sibilance', definition: 'Repetition of soft hissing consonant sounds (s, sh, z) whose emotional effect (soothing, eerie, menacing) depends entirely on imagery and context.' },
              { term: 'common metre', definition: 'Alternating lines of iambic tetrameter (8 syllables) and iambic trimeter (6 syllables), traditional in ballads and hymns and subverted by Emily Dickinson.' },
            ],
            memoryAid: 'D.I.S.T. Close Reading: Diction/Semantic field, Imagery/Conceit, Soundscape (Plosives/Sibilance/Vowels), Tone/Ambiguity!',
            commonMistake: 'Attributing fixed universal meanings to sound devices ("plosives always mean anger") — sound effects ONLY reinforce what semantics and imagery establish.',
          },
          {
            title: 'Voice, Persona, Irony & Register',
            summary: 'Assessing *who* speaks, *how reliably* they perceive themselves, and *what distance* separates poet from speaker unlocks A* analysis.',
            bullets: [
              '**Lyric "I" vs Constructed Persona**: Romantic lyrics (Keats, Wordsworth) cultivate intimate meditative subjectivity, yet still craft deliberate artistic stances; ironic personas (T.S. Eliot’s *Prufrock*, Dickinson’s posthumous voices) dramatise self-deception or social alienation.',
              '**Tone & Modality**: track auxiliary verbs ("must", "might", "could not"), exclamations, rhetorical questions, and understatement (*litotes*) to gauge shifting certainty vs vulnerability.',
              '**Intertextuality & Allusion**: biblical, classical, or literary echoes invite readers to measure present decline against mythic grandeur (e.g., Eliot’s *The Waste Land* or Carol Ann Duffy’s feminist revisions of myth).',
            ],
            subHeading: 'Handling Ambiguity & Paradox',
            subBullets: [
              'Cambridge examiners prize essays that hold two plausible readings in tension ("Simultaneously reading as spiritual transcendence and suffocating entrapment...").',
            ],
            exampleHeading: 'Allusion in Action',
            examples: [
              'Dickinson’s subtle inversions of Christian hymn metre let her sound outwardly devout while quietly questioning orthodox certainty about salvation.',
            ],
            glossaryPills: [
              { term: 'persona', definition: 'The fictional voice or character constructed by a poet to speak a poem, distinct from the biographical author.' },
            ],
          },
        ],
        checklistPoints: [
          'Analyse extended metaphors, conceits, and semantic fields as integrated systems of meaning.',
          'Evaluate acoustic effects (sibilance, plosives, vowel length) strictly in relation to surrounding imagery and tone.',
          'Examine speaker persona, irony, register shifts, and allusion without conflating poet and voice.',
        ],
        mcqs: [
          {
            prompt: 'Why is Emily Dickinson’s frequent use of hymn-book common metre combined with jagged dashes and slant rhymes so effective?',
            options: [
              'The tension between familiar devotional hymn rhythm and fractured punctuation/rhyme dramatises spiritual doubt, grief, and fierce individuality',
              'It shows she wished to conform strictly to traditional Victorian church orthodoxy',
              'It eliminates all figurative imagery from her verse',
              'It prevents readers from identifying any speaker voice',
            ],
            correctIndex: 0,
            explanation: 'Subverting an expected devotional form creates powerful ironic dissonance between outward hymn-like regularity and turbulent inner thought.',
          },
          {
            prompt: 'What is a "semantic field" in close poetic analysis?',
            options: [
              'A cluster of words linked by a shared conceptual domain (such as law, warfare, or commerce) that builds thematic subtext',
              'The physical margin width printed around a stanza',
              'A rigid fourteen-line rhyme scheme',
              'A literal summary of the poet’s biography',
            ],
            correctIndex: 0,
            explanation: 'Tracking semantic fields uncovers subtle ideological or emotional undercurrents — such as financial language infiltrating a romantic lyric.',
          },
          {
            prompt: 'What makes a sound-effect comment (such as sibilance or plosives) earn top marks in Cambridge Paper 1?',
            options: [
              'Anchoring the acoustic effect specifically to surrounding imagery, word connotations, and emotional tone rather than assigning a universal cliché',
              'Stating that every /s/ sound in English poetry symbolises a snake',
              'Counting how many consonants appear in stanza one without quoting words',
              'Ignoring meaning and analysing phonetics alone',
            ],
            correctIndex: 0,
            explanation: 'Phonology is expressive only when paired with semantics — sibilance can soothe like gentle waves or hiss with bitter venom depending on diction.',
          },
        ],
        multiSelect: {
          prompt: 'Select TWO hallmark features of a Metaphysical conceit (e.g., John Donne).',
          options: [
            'An extended, intellectually daring comparison linking two seemingly unrelated domains (such as lovers’ souls and geometric compasses)',
            'Sustained logical development of the metaphor across multiple lines or stanzas to argue an emotional or philosophical point',
            'Avoidance of all wit, paradox, and argumentative structure',
            'Exclusive reliance on simple pastoral nature clichés',
          ],
          correctIndices: [0, 1],
          explanation: 'Metaphysical conceits yoke disparate ideas through sharp intellectual reasoning and paradox.',
        },
        fillBlank: {
          prompt: 'Complete the literary analysis concepts.',
          segments: ['An elaborate, intellectually surprising extended metaphor is a ', ', while a recurring vocabulary network drawn from one thematic domain (e.g., courtroom law) forms a ', '.'],
          wordBank: ['conceit', 'semantic field', 'volta', 'caesura'],
          answers: ['conceit', 'semantic field'],
          explanation: 'Recognising both macro conceits and subtle semantic fields lifts close reading far above surface paraphrase.',
        },
        flashcards: [
          { front: 'How does John Donne’s compass conceit work in *A Valediction: Forbidding Mourning*?', backBullets: ['Compares separated lovers’ souls to the twin legs of a draftsman’s compass.', 'Though one roams, the fixed centre leans and draws the wanderer home — turning geometric precision into spiritual constancy.'] },
          { front: 'What is the stylistic effect of contrasting Latinate diction with Anglo-Saxon monosyllables?', backBullets: ['Latinate abstract words sound elevated, clinical, or detached; blunt Anglo-Saxon monosyllables sound visceral, earthly, and urgent.', 'Their collision creates stark emotional deflation or pathos.'] },
          { front: 'Define *litotes* and explain its tonal effect.', backBullets: ['Deliberate understatement using negation (e.g., "no small sorrow").', 'Conveys restrained intensity, ironic modesty, or stoic control.'] },
          { front: 'Why does Emily Dickinson often speak through posthumous ("after-death") personas?', backBullets: ['Creates chilling detachment to inspect mortality, social funerals, and consciousness from beyond the grave.', 'Challenges pious sentimental Victorian mourning conventions.'] },
          { front: 'How should you weave intertextual allusions into an essay?', backBullets: ['Identify the source briefly, then analyse *how* the poet transforms, ironises, or subverts the original myth or scripture.', 'Never drop biographical or classical trivia without textual impact.'] },
        ],
        examStimulus: 'In a lyric poem about grief, the speaker initially uses a legal semantic field ("lease", "debt", "foreclosed") before shifting in the closing quatrain to stark sensory monosyllables ("cold stone, bare rain").',
        examParts: [
          {
            label: '(a)',
            prompt: 'Analyse how the poet’s shift in diction and semantic field shapes the reader’s understanding of the speaker’s grief. [4 marks]',
            marks: 4,
            modelAnswer: 'The opening legal and financial semantic field ("lease", "debt", "foreclosed") frames human life and love as temporary borrowed property rather than permanent possession, suggesting the speaker tries to rationalise grief through austere, detached logic. When this conceptual armour breaks in the closing quatrain, the shift to stark Anglo-Saxon monosyllables ("cold stone, bare rain") strips away abstract metaphor, confronting the reader with raw physical desolation and emotional emptiness.',
            markPoints: [
              { description: 'Analysis of legal/financial semantic field framing life as temporary/borrowed or emotional detachment', keywords: ['semantic field', 'temporary', 'detached', 'borrowed'] },
              { description: 'Contrast with blunt sensory monosyllables ("cold stone, bare rain")', keywords: ['monosyllables', 'sensory', 'stark', 'physical'] },
              { description: 'Insight into speaker’s psychological shift from rationalising to raw grief', keywords: ['rationalise', 'grief', 'desolation', 'emptiness'] },
              { description: 'Concise embedded quotation supporting analysis', keywords: ['foreclosed', 'cold stone', 'lease'] },
            ],
          },
        ],
      },
      {
        id: 'al-lit-1-3',
        code: '1.3',
        slug: '1.3-unseen-and-passage-based-poetry-analysis',
        title: 'Unseen & Passage-Based Poetry Analysis: Close Reading Technique',
        readingMinutes: 12,
        videoTitle: 'Unseen Poetry: How to Analyse an Unfamiliar Poem Systematically',
        youtubeId: 'Sr_GJ-G2_vo',
        videoChannel: 'First Rate Tutors',
        videoDuration: '09:15',
        courseMatchSummary: '3 of 3 sections match Cambridge International A-Level Literature in English (9695 Paper 1)',
        cards: [
          {
            title: 'The 10-Minute Unseen Annotation Protocol',
            summary: 'Confronting an unfamiliar poem under exam pressure becomes effortless with a repeatable reading method.',
            bullets: [
              '**Read 1 — Literal situation & voice**: Who is speaking? To whom? What happens literally from start to finish? What does the **title** set up (or ironise)?',
              '**Read 2 — Tone, tension & turning point**: Mark emotional contrasts and circle the **volta** where attitude, tense, or imagery pivots.',
              '**Read 3 — Craft & micro-details**: Underline 8–10 high-voltage words/images, line breaks, rhyme shifts, and acoustic clusters that *prove* your thesis about the poem’s tension.',
            ],
            subHeading: 'Handling Obscurity Without Panic',
            subBullets: [
              'If one line feels cryptic, look at surrounding imagery and syntax — and **turn ambiguity into an asset** by articulating two competing readings ("This enigmatic image resists tidy resolution, suggesting simultaneously...").',
            ],
            exampleHeading: 'Thesis-First Opening Strategy',
            examples: [
              'Never open with "In this poem the poet uses metaphors and rhyme." Open with an interpretive thesis: "Through shifting pastoral imagery and fractured syntax, the poem stages a quiet battle between nostalgia and disillusionment."',
            ],
            glossaryPills: [
              { term: 'close reading', definition: 'Sustained, line-by-line attention to diction, syntax, imagery, form, and sound to uncover layered textual meaning.' },
              { term: 'textual ambiguity', definition: 'Rich capacity of poetic language to sustain two or more valid, coexisting layers of meaning or emotional tone.' },
            ],
          },
          {
            title: 'Organising Passage-Based Essays: Chronological Progression vs Thematic',
            summary: 'For Cambridge Paper 1(b) passage questions, tracing the poem’s unfolding movement prevents mechanical repetition and reveals dynamic development.',
            bullets: [
              '**Architectural progression (Recommended)**: Intro (overarching conceptual thesis) → Opening section (establishing voice/world) → Development & tension → Turning point (volta/climax) → Closing resolution/ambiguity.',
              '**Integrated AO1–AO4 paragraphs**: weave form, language, imagery, and tone *together* inside each paragraph rather than writing one segregated paragraph on "rhyme" and another on "metaphors".',
              '**Linking passage to whole collection (Paper 1b set-text questions)**: situate the printed poem cleanly within the poet’s wider preoccupations and recurrent motifs without drifting away from close reading of the extract.',
            ],
            subHeading: 'Upgrading Analytical Verbs',
            subBullets: [
              'Replace weak "shows/uses" with precision verbs: *enacts, destabilises, undercuts, dramatises, foregrounds, ironises, crystallises, juxtaposes*.',
            ],
            exampleHeading: 'Weak vs A* Analytical Sentence',
            examples: [
              'Weak: "The metaphor of winter shows the speaker is sad." A*: "Casting memory as a \'petrified winter\' arrests vitality into mineral permanence, fusing grief with eerie aesthetic preservation."',
            ],
            glossaryPills: [
              { term: 'juxtaposition', definition: 'Deliberate placement of contrasting images, tones, or registers side by side to sharpen tension or irony.' },
            ],
            memoryAid: 'Unseen 3-Pass Protocol: Pass 1 = Literal Voice/Title; Pass 2 = Tone & Volta; Pass 3 = 8–10 High-Voltage Micro-Quotes!',
            commonMistake: 'Splitting your essay into mechanical "Paragraph 1: Imagery, Paragraph 2: Structure, Paragraph 3: Sound" — integrated chronological analysis tracks how devices collaborate to evolve meaning.',
          },
          {
            title: 'Evaluating Alternative Interpretations & Reader Response',
            summary: 'Cambridge Band 6 rewards personal, perceptive engagement that weighs rival readings directly from textual evidence.',
            bullets: [
              '**Tentative critical sophistication**: phrases like "While an initial reading might view X as..., the ironic register of Y invites a darker counter-reading..." signal independent judgement.',
              '**Syntax & punctuation clues**: passive voice can signal powerlessness; imperative verbs assert dominance or desperation; rhetorical questions pull readers into moral complicity.',
              '**Concluding without repetition**: end by illuminating the poem’s lingering final resonance or unresolved paradox rather than restating your introduction word-for-word.',
            ],
            subHeading: 'Checking Your Paragraph Density',
            subBullets: [
              'Aim for 2–3 short embedded quotes per paragraph with deep word-level interrogation ("the verb X carries connotations of...").',
            ],
            exampleHeading: 'Exam Readiness Check',
            examples: [
              'Ask after every paragraph: "Did I explain *why* the poet crafted this choice and *what effect* it exerts on a reader, or did I merely translate the stanza into prose?"',
            ],
            glossaryPills: [
              { term: 'pathetic fallacy', definition: 'Projection of human emotions or psychological states onto weather, landscape, or inanimate nature.' },
            ],
          },
        ],
        checklistPoints: [
          'Apply the 3-pass unseen annotation protocol to build an overarching thesis within 10 minutes.',
          'Integrate form, language, syntax, and phonology chronologically across the poem’s progression.',
          'Unpack textual ambiguity and weigh nuanced alternative interpretations supported by embedded micro-quotations.',
        ],
        mcqs: [
          {
            prompt: 'Why is an integrated chronological structure usually stronger than segregated "Imagery / Structure / Sound" paragraphs in a passage-based poetry essay?',
            options: [
              'It tracks how form, diction, sound, and tone work together dynamically as the poem’s argument evolves toward its ending',
              'It allows students to avoid analysing poetic structure entirely',
              'It removes the need for an opening thesis statement',
              'It guarantees you never need to quote from the poem',
            ],
            correctIndex: 0,
            explanation: 'Poems unfold sequentially in time; tracing how devices collaborate across the opening, volta, and close captures real artistic progression.',
          },
          {
            prompt: 'What is the BEST strategy when encountering an ambiguous or cryptic metaphor in an unseen poem?',
            options: [
              'Explore two plausible, textually grounded interpretations and discuss how that deliberate ambiguity enriches the poem’s tension',
              'Skip the stanza completely and pretend it does not exist',
              'Claim the poet made a grammatical mistake',
              'Write a biographical essay about another poet instead',
            ],
            correctIndex: 0,
            explanation: 'Top-band Cambridge essays embrace deliberate literary ambiguity rather than forcing reductive single-sentence translations.',
          },
          {
            prompt: 'Which analytical verb choice demonstrates the highest Band 6 literary precision?',
            options: [
              '"The abrupt syntax destabilises the speaker’s facade of stoic composure..."',
              '"The poet uses punctuation to show the speaker feels bad..."',
              '"This line has lots of commas which makes the reader stop..."',
              '"The writer put a metaphor here to make the poem interesting..."',
            ],
            correctIndex: 0,
            explanation: 'Precise verbs ("destabilises", "enacts", "ironises") link stylistic craft directly to psychological and thematic effect.',
          },
        ],
        multiSelect: {
          prompt: 'Select TWO habits that distinguish an A* close-reading paragraph from simple paraphrase.',
          options: [
            'Embedding brief 2–5 word quotations and interrogating specific word connotations, syntax, and tonal shifts',
            'Weighing an alternative or ironic counter-reading grounded directly in textual nuance',
            'Retelling the literal plot of each stanza line by line without examining language choices',
            'Inserting long six-line block quotations followed by one vague sentence',
          ],
          correctIndices: [0, 1],
          explanation: 'Micro-level lexical interrogation plus nuanced interpretive debate are hallmarks of top Cambridge 9695 scripts.',
        },
        fillBlank: {
          prompt: 'Complete the unseen poetry close-reading strategies.',
          segments: ['Placing contrasting images side by side to sharpen irony is ', ', while projecting human grief onto storm clouds or barren landscapes is ', '.'],
          wordBank: ['juxtaposition', 'pathetic fallacy', 'dramatic monologue', 'pararhyme'],
          answers: ['juxtaposition', 'pathetic fallacy'],
          explanation: 'Recognising juxtaposition and pathetic fallacy helps uncover how poets externalise internal conflict.',
        },
        flashcards: [
          { front: 'Why should you always analyse the poem’s title first?', backBullets: ['Titles frame reader expectations, signal genre/allusion, or establish irony undercut by the body text.', 'Often returns with changed resonance by the closing line.'] },
          { front: 'What can shifts in grammatical voice (active vs passive) reveal in poetry?', backBullets: ['Active verbs project agency, violence, or mastery.', 'Passive constructions ("was broken", "am borne") evoke helplessness, fatalism, or loss of control.'] },
          { front: 'How do you avoid "paraphrase trap" in passage essays?', backBullets: ['Never ask "what happens next?" — ask "HOW does the poet’s language shape our reaction here?"', 'Start sentences with analytical concepts or craft choices rather than "Then the speaker says...".'] },
          { front: 'Give five high-precision analytical verbs to replace "shows".', backBullets: ['Enacts, destabilises, ironises, crystallises, juxtaposes (also: undercuts, foregrounds, evokes, subverts).'] },
          { front: 'How should a Paper 1(b) passage essay connect to the wider set collection?', backBullets: ['Keep ~85% focused on intense close reading of the printed poem.', 'Weave concise conceptual links to recurring motifs or contrasting tones elsewhere in the poet’s oeuvre.'] },
        ],
        examStimulus: 'A candidate writes: "In stanza 2 the poet uses enjambment to make the reader keep reading and uses the word \'shadow\' to show the speaker is sad."',
        examParts: [
          {
            label: '(a)',
            prompt: 'Explain two weaknesses in this candidate’s comment and rewrite it as a Band 6 close-reading observation. [4 marks]',
            marks: 4,
            modelAnswer: 'First, the comment relies on vague feature-spotting ("makes the reader keep reading") without linking enjambment to emotional meaning; second, "shows the speaker is sad" is reductive and ignores rich connotations of "shadow". An upgraded Band 6 observation would argue: "Enjambment spills the speaker’s syntax breathlessly across the line break, enacting an uncontainable surge of memory, while the image of a \'shadow\' carries layered connotations of lingering haunting and diminished identity rather than simple sadness."',
            markPoints: [
              { description: 'Diagnoses generic feature-spotting on enjambment', keywords: ['feature-spotting', 'vague', 'enjambment', 'meaning'] },
              { description: 'Diagnoses reductive/simplistic emotion ("sad") ignoring word connotations', keywords: ['reductive', 'connotations', 'shadow', 'sad'] },
              { description: 'Upgraded analysis linking enjambment to psychological/rhythmic effect', keywords: ['enacting', 'syntax', 'line break', 'memory'] },
              { description: 'Nuanced lexical analysis of "shadow" (haunting/ambiguity/diminished self)', keywords: ['haunting', 'identity', 'layered'] },
            ],
          },
        ],
      },
    ],
  },
  {
    number: 2,
    title: 'AS Paper 1 & 2 — Prose Fiction: Narrative Voice, Modernism & Gothic',
    accentColor: '#0284C7',
    cheatSummary: 'Narrative perspective, unreliable narrators (Nick Carraway in The Great Gatsby), focalisation, modernist symbolism & time, and 19th-century Realism/Gothic critique (Jane Eyre, Frankenstein).',
    cheatHeading: 'Prose Fiction Narrative & Structural Toolkit (CIE 9695)',
    cheatPoints: [
      'Narrative architecture: homodiegetic (first-person participant like Nick Carraway or Jane Eyre) vs heterodiegetic (third-person omniscient/limited); always interrogate narratorial bias, blind spots, and retrospective framing!',
      'Modernist prose (Fitzgerald, Woolf, Joyce): fragmented chronology, lyrical symbolism (green light, Valley of Ashes, Eckleburg’s eyes), interior consciousness, and disillusionment with material progress.',
      '19th-century Gothic & Bildungsroman (Brontë’s *Jane Eyre*, Shelley’s *Frankenstein*): frame narratives, doubling/foils (Jane/Bertha; Victor/Creature), sublime landscapes, and critique of gender, class, and scientific hubris.',
      'Prose essays MUST analyse prose craft (sentence syntax, parataxis vs hypotaxis, dialogue pacing, descriptive framing, narrative gaps) — never treat characters as real people detached from the author’s literary construction!',
    ],
    cheatPitfalls: [
      'Never accept first-person narrators at face value — Nick Carraway claims "I am one of the few honest people I have ever known" while repeatedly omitting, romanticising, and contradicting himself!',
      'Avoid retelling plot ("Gatsby throws parties and loves Daisy"); analyse HOW Fitzgerald structures Gatsby’s delayed entrance in Chapter 3 and retrospective elegiac diction to mythologise yet critique him.',
      'Remember every character is an authorial construct — write "Brontë deploys Bertha Mason as a Gothic double to dramatise..." rather than "Bertha was mad because...".',
    ],
    subtopics: [
      {
        id: 'al-lit-2-1',
        code: '2.1',
        slug: '2.1-narrative-perspective-and-unreliable-narrators',
        title: 'Narrative Perspective, Unreliable Narrators & Focalisation (The Great Gatsby)',
        readingMinutes: 13,
        videoTitle: 'Narrative Voice & Structure — The Great Gatsby Part 1 (Crash Course Literature #4)',
        youtubeId: 'xw9Au9OoN88',
        videoChannel: 'CrashCourse',
        videoDuration: '11:36',
        courseMatchSummary: '3 of 3 sections match Cambridge International A-Level Literature in English (9695 Paper 1/2)',
        cards: [
          {
            title: 'Types of Narrative Voice & Focalisation',
            summary: 'Who tells the story — and through whose eyes events are filtered — controls reader sympathy, suspense, and irony.',
            bullets: [
              '**Homodiegetic (First-person) vs Heterodiegetic (Third-person)**: first-person narrators offer intimate subjectivity and direct voice (Nick Carraway, Jane Eyre), whereas third-person narrators range from intrusive Victorian omniscience (George Eliot) to tight **limited focalisation** mirroring one character’s inner mind.',
              '**Narrator vs Focaliser (Gérard Genette)**: distinguish *who speaks* from *who sees* — a third-person narrator can describe a room strictly through a frightened child’s perceptual limits, creating poignant dramatic irony.',
              '**Retrospective framing**: when an older narrator recounts youth (*Gatsby*, *Jane Eyre*), a double perspective emerges between naive experiencing self and wiser (or self-justifying) narrating self.',
            ],
            subHeading: 'Prose Syntax & Rhythm',
            subBullets: [
              '**Parataxis** (short, clipped unsubordinated clauses) creates stark tension or modernist detachment; **hypotaxis** (layered subordinate clauses) enacts lyrical reflection, hesitation, or ornate Victorian decorum.',
            ],
            exampleHeading: 'Case Study: Nick Carraway’s Retrospective Frame',
            examples: [
              'Nick writes *The Great Gatsby* two years after 1922 from the Midwest — his retrospective disillusionment bathes Gatsby’s summer glamour in elegiac doom from Chapter 1 onward.',
            ],
            glossaryPills: [
              { term: 'focalisation', definition: 'The perceptual perspective or consciousness through which events and descriptions are filtered in a narrative.' },
              { term: 'unreliable narrator', definition: 'A narrator whose biases, self-deception, omissions, or limited insight force the reader to question their account of events.' },
            ],
            diagram: 'narrative-dramatic-arc',
            memoryAid: 'Interrogate Every Narrator: Who Speaks? Who Sees (Focalises)? When Are They Telling It? What Are They Hiding?',
          },
          {
            title: 'Diagnosing Unreliable Narration: Nick Carraway in *The Great Gatsby*',
            summary: 'Fitzgerald makes Nick simultaneously Gatsby’s chief myth-maker and a deeply compromised witness.',
            bullets: [
              '**Self-contradiction**: Nick boasts he is "inclined to reserve all judgments", yet spends the novel delivering scathing moral verdicts on Tom, Daisy, Jordan, and Gatsby’s partygoers.',
              '**Selective sympathy & complicity**: Nick condemns Gatsby’s "foul dust" yet exempts Gatsby himself as "gorgeous", facilitates Gatsby’s affair with Daisy, and conceals his own break-up with a woman back West.',
              '**Structural pay-off**: Nick’s oscillation between attraction and repulsion mirrors the reader’s own ambivalent fascination with wealth, spectacle, and illusion.',
            ],
            subHeading: 'Frame Narratives & Nested Voices',
            subBullets: [
              'In *Frankenstein* (Walton → Victor → Creature) and *Wuthering Heights* (Lockwood → Nelly Dean), concentric narrative layers force readers to sift competing testimonies without a single absolute authority.',
            ],
            exampleHeading: 'Textual Clue: Delayed Protagonist Entrance',
            examples: [
              'Fitzgerald withholds Gatsby’s actual dialogue until Chapter 3 — filtering him first through wild party rumours ("he killed a man", "German spy") so we see how myth eclipses reality.',
            ],
            glossaryPills: [
              { term: 'frame narrative', definition: 'Outer storytelling structure encasing an inner narrative (or nested narratives), creating narrative distance and competing perspectives.' },
              { term: 'parataxis', definition: 'Placing short clauses side by side without subordinating conjunctions to create immediacy, tension, or abrupt rhythm.' },
            ],
            commonMistake: 'Treating Nick Carraway as Fitzgerald’s flawless moral mouthpiece — top-band essays examine how Fitzgerald subtly exposes Nick’s snobbery, nostalgia, and romantic projection.',
          },
          {
            title: 'Setting, Atmosphere & Narrative Architecture',
            summary: 'Novelists construct spatial geography and plot arcs to embody ideological conflict.',
            bullets: [
              '**Symbolic geography in *Gatsby***: **East Egg** (inherited "old money" arrogance — Tom & Daisy), **West Egg** (ostentatious "new money" — Gatsby), **Valley of Ashes** (industrial wasteland paying the human cost of elite excess — George & Myrtle Wilson), and **New York City** (moral chaos).',
              '**Narrative arc & Freytag’s Pyramid**: exposition → inciting incident → rising complications → climax (Chapter 7 Plaza Hotel confrontation & Myrtle’s death) → denouement (Gatsby’s lonely funeral & green-light coda).',
              '**Structural ellipses & gaps**: what a novelist deliberately skips over (such as Gatsby’s criminal dealings with Wolfsheim) creates sinister mystery.',
            ],
            subHeading: 'Dialogue vs Narration',
            subBullets: [
              'Compare characters’ polished public dialogue with clipped interruptions, silences, and physical gestures to expose unspoken power hierarchies.',
            ],
            exampleHeading: 'Structural Contrast: Chapter 3 Party vs Chapter 9 Funeral',
            examples: [
              'Hundreds of uninvited guests swarm Gatsby’s dazzling summer mansion, yet only Nick, Gatsby’s father, and Owl Eyes attend his rain-soaked burial — structurally indicting Jazz Age superficiality.',
            ],
            glossaryPills: [
              { term: 'denouement', definition: 'Final resolution phase of a narrative arc where central conflicts unravel and thematic aftershocks settle.' },
            ],
          },
        ],
        checklistPoints: [
          'Distinguish first-person, third-person omniscient, limited focalisation, and frame narrative techniques.',
          'Analyse textual indicators of unreliable narration in Nick Carraway and explain Fitzgerald’s artistic purpose.',
          'Evaluate how symbolic geography, narrative pacing, and structural contrasts build thematic critique.',
        ],
        mcqs: [
          {
            prompt: 'Why does F. Scott Fitzgerald withhold Jay Gatsby’s direct speaking appearance until Chapter 3 of *The Great Gatsby*?',
            options: [
              'Filtering Gatsby first through party rumours and Nick’s yearning gaze establishes Gatsby as a mythic projection before revealing the vulnerable man beneath',
              'Fitzgerald forgot to include Gatsby in the first two chapters',
              'To prove Gatsby is the novel’s omniscient narrator',
              'To show that East Egg and West Egg share identical values',
            ],
            correctIndex: 0,
            explanation: 'Delayed introduction lets wild speculation build an aura of glamour and illegality, dramatising the gulf between Gatsby’s constructed persona and Jimmy Gatz.',
          },
          {
            prompt: 'What is the narratological difference between a "narrator" and a "focaliser"?',
            options: [
              'The narrator is the voice speaking the text, whereas the focaliser is the consciousness/perspective through whose eyes events are perceived',
              'Focalisers exist only in poetic sonnets',
              'A narrator is always reliable whereas a focaliser is always dishonest',
              'They are identical synonyms with zero distinction',
            ],
            correctIndex: 0,
            explanation: 'Separating who speaks from who perceives lets analysts explain how third-person narratives still trap readers inside one character’s limited biases.',
          },
          {
            prompt: 'Which textual detail MOST clearly signals Nick Carraway’s potential unreliability in *The Great Gatsby*?',
            options: [
              'He claims to "reserve all judgments" and be exceptionally honest yet constantly delivers sharp moral judgements while selectively excusing Gatsby',
              'He lives next door to Gatsby in West Egg',
              'He works as a bond salesman in New York',
              'He attends Gatsby’s funeral in Chapter 9',
            ],
            correctIndex: 0,
            explanation: 'Direct self-contradiction between Nick’s declared impartiality and his deeply romanticised, selective narration alerts attentive readers to his bias.',
          },
        ],
        multiSelect: {
          prompt: 'Select TWO literary functions of a concentric frame narrative (such as Mary Shelley’s *Frankenstein*).',
          options: [
            'Compelling readers to weigh competing, subjective testimonies rather than accepting a single authoritative truth',
            'Highlighting structural parallels and foils across nested speakers (Walton’s ambition echoing Victor’s hubris)',
            'Eliminating all ambiguity from the plot’s moral message',
            'Preventing any character from speaking in the first person',
          ],
          correctIndices: [0, 1],
          explanation: 'Nested framing turns reliability itself into a central theme, inviting readers to judge Victor’s self-pity against the Creature’s eloquence.',
        },
        fillBlank: {
          prompt: 'Complete the narrative analysis terms.',
          segments: ['Filtering third-person narration through one character’s perceptual bias is ', ', while encasing nested testimonies inside an outer storyteller creates a ', '.'],
          wordBank: ['focalisation', 'frame narrative', 'pararhyme', 'volta'],
          answers: ['focalisation', 'frame narrative'],
          explanation: 'Both techniques control reader proximity, empathy, and sceptical distance.',
        },
        flashcards: [
          { front: 'How does symbolic geography operate in *The Great Gatsby*?', backBullets: ['East Egg (old aristocratic wealth/carelessness) vs West Egg (brash nouveau riche).', 'Valley of Ashes exposes industrial human wreckage beneath elite glamour.'] },
          { front: 'What is the effect of retrospective first-person narration?', backBullets: ['Creates dual consciousness: naive younger self experiencing events vs older self judging them with hindsight.', 'Infuses bright scenes with poignant foreshadowing and irony.'] },
          { front: 'Compare parataxis and hypotaxis in prose style.', backBullets: ['Parataxis: short coordinate sentences — urgency, emotional shock, stripped realism.', 'Hypotaxis: complex subordinate clauses — elegance, hesitation, intricate reflection.'] },
          { front: 'Why do Cambridge examiners penalise treating characters as "real people"?', backBullets: ['Characters are crafted textual devices serving thematic, symbolic, and structural roles.', 'Always credit the author’s deliberate choices ("Fitzgerald constructs Daisy to expose...").'] },
          { front: 'What dramatic function does Chapter 7’s sweltering Plaza Hotel scene serve on the narrative arc?', backBullets: ['Acts as the structural climax where Gatsby’s illusion collides head-on with Tom’s brute class entitlement.', 'Immediately precipitates Myrtle’s death and Gatsby’s tragic downfall.'] },
        ],
        examStimulus: 'In Chapter 1 of *The Great Gatsby*, Nick Carraway declares he is "inclined to reserve all judgments", yet describes Tom Buchanan’s "cruel body" and Gatsby’s dream as exempt from the "foul dust" floating in its wake.',
        examParts: [
          {
            label: '(a)',
            prompt: 'Explain how Fitzgerald uses Nick Carraway’s narrative voice here to shape the reader’s response to both Nick and Gatsby. [4 marks]',
            marks: 4,
            modelAnswer: 'Fitzgerald immediately establishes Nick as a subtly unreliable narrator through ironic self-contradiction: claiming to "reserve all judgments" while delivering cutting visual verdicts ("cruel body") reveals Nick’s moral fastidiousness and hidden bias. Simultaneously, Nick’s retrospective framing elevates Gatsby above the surrounding "foul dust", seducing the reader into sharing his romantic mythologising of Gatsby while alerting critical readers to question how far Gatsby’s beauty is Nick’s own projection.',
            markPoints: [
              { description: 'Identifies Nick’s self-contradiction / unreliability ("reserve all judgments" vs "cruel body")', keywords: ['unreliable', 'contradiction', 'bias', 'cruel'] },
              { description: 'Recognises retrospective framing mythologising Gatsby above "foul dust"', keywords: ['retrospective', 'mythologising', 'foul dust', 'romantic'] },
              { description: 'Explains dual reader effect (drawn into sympathy yet alerted to sceptically evaluate projection)', keywords: ['reader', 'sympathy', 'projection', 'question'] },
              { description: 'Credits Fitzgerald’s deliberate authorial craft', keywords: ['fitzgerald', 'ironic', 'framing'] },
            ],
          },
        ],
      },
      {
        id: 'al-lit-2-2',
        code: '2.2',
        slug: '2.2-symbolism-time-irony-and-modernist-prose',
        title: 'Symbolism, Time, Irony & The American Dream (Modernist Prose)',
        readingMinutes: 13,
        videoTitle: 'Symbolism, Time & The American Dream — The Great Gatsby Part 2 (Crash Course Literature #5)',
        youtubeId: 'cn0WZ8-0Z1Y',
        videoChannel: 'CrashCourse',
        videoDuration: '11:39',
        courseMatchSummary: '3 of 3 sections match Cambridge International A-Level Literature in English (9695 Paper 1/2)',
        cards: [
          {
            title: 'Dynamic Symbolism: Objects Whose Meaning Evolves',
            summary: 'Unlike rigid allegories, modernist symbols accumulate shifting, contradictory meanings across a novel.',
            bullets: [
              '**The Green Light**: begins as Gatsby’s romantic yearning for Daisy across the bay, widens into the promise of the American Dream (echoing Dutch sailors’ "fresh, green breast of the new world"), and ultimately exposes the cruel illusion of chasing an unreachable future.',
              '**The Eyes of Doctor T.J. Eckleburg**: a faded optometrist billboard over the Valley of Ashes; for desperate George Wilson they represent the all-seeing "eyes of God", yet Fitzgerald’s irony reveals they are merely commercial detritus watching over a spiritually hollow consumer society.',
              '**Clocks, cars & colour motifs**: Gatsby knocking over Nick’s broken mantelpiece clock symbolises his doomed attempt to freeze time ("Can’t repeat the past? Why of course you can!"); white/gold imagery associates Daisy with fragile purity and corrupting money ("Her voice is full of money").',
            ],
            subHeading: 'Avoiding Crass Symbol-Equating',
            subBullets: [
              'Never write "the green light = money"; explain how green simultaneously blends hope, fertility, envy, traffic "go", and dollar bills — creating rich polysemy.',
            ],
            exampleHeading: 'Iconic Prose Line: "Her voice is full of money"',
            examples: [
              'Gatsby himself — not Nick — utters this line, proving that even Gatsby’s romantic devotion is inextricably fused with class aspiration and capitalist spectacle.',
            ],
            glossaryPills: [
              { term: 'motif', definition: 'A recurring image, sound, object, or phrase woven throughout a literary text to unify and develop central themes.' },
              { term: 'polysemy', definition: 'Capacity of a literary symbol or phrase to hold multiple overlapping, evolving meanings simultaneously.' },
            ],
          },
          {
            title: 'Modernist Disillusionment, Time & Tragedy of Aspiration',
            summary: 'Post-WWI modernist writers shattered 19th-century confidence in linear progress, capturing fractured identity and hollow consumerism.',
            bullets: [
              '**Critique of the American Dream**: contrasts Benjamin Franklin’s self-improving thrift (echoed in young Jimmy Gatz’s boyhood schedule) against Jazz Age bootlegging, inherited East Egg impunity ("careless people"), and social stratification that slams the door on self-made outsiders.',
              '**Modernist temporality**: rather than neat chronological growth, modernist novels (Fitzgerald, Woolf’s *Mrs Dalloway*) explore recursive memory, traumatic WWI aftershocks, and the haunting pull of the past ("borne back ceaselessly into the past").',
              '**Tragic grandeur vs hollow folly**: is Gatsby "great" because of his "extraordinary gift for hope", or pathetic because he invests transcendent devotion into a shallow, materialistic idol?',
            ],
            subHeading: 'Context Without Bolting It On (AO3)',
            subBullets: [
              'Weave 1920s Prohibition, post-WWI disillusionment, and rigid class mobility directly into textual analysis rather than dumping a separate history paragraph.',
            ],
            exampleHeading: 'Closing Cadence of *The Great Gatsby*',
            examples: [
              'Fitzgerald’s rhythmic closing metaphor ("boats against the current") universalises Gatsby’s defeat from one man’s obsession into the human tragedy of striving against time.',
            ],
            glossaryPills: [
              { term: 'Modernism', definition: 'Early 20th-century literary movement responding to WWI and urban modernity through fragmented chronology, interior subjectivity, and disillusionment with progress.' },
              { term: 'irony', definition: 'Contrast between surface appearance or expectation and underlying reality — structural, dramatic, or verbal.' },
            ],
            memoryAid: 'Three Dimensions of Modernist Symbols: Literal Object → Psychological Meaning → Wider Cultural Critique!',
            commonMistake: 'Writing a history essay about Prohibition or the Roaring Twenties — contextual facts only earn marks when directly illuminating *how* the text creates meaning.',
          },
          {
            title: 'Stream of Consciousness, Free Indirect Style & Modernist Voice',
            summary: 'Beyond Fitzgerald, modernist prose revolutionised how fiction renders the texture of inner thought.',
            bullets: [
              '**Stream of consciousness (Virginia Woolf, James Joyce)**: mimics fluid associative thought, sensory impressions, and abrupt memory leaps rather than ordered external plot.',
              '**Epiphany**: brief, luminous moments of sudden perception (Joyce’s *Dubliners*, Woolf’s "moments of being") replacing melodramatic Victorian plot twists.',
              '**Fragmentation & Alienation**: bustling modern cities paradoxically isolate characters inside private consciousnesses, reflected in elliptical dialogue and montage scene cuts.',
            ],
            subHeading: 'Comparing Victorian Realism & Modernism',
            subBullets: [
              'Victorian realism trusts an external moral narrator to explain social cause and effect; Modernism doubts objective certainty and locates reality inside fractured subjective perception.',
            ],
            exampleHeading: 'Stylistic Shift: Woolf’s *Mrs Dalloway*',
            examples: [
              'The chime of Big Ben links London strangers externally while each character drifts across deeply private past traumas — blending objective clock time with subjective psychological time.',
            ],
            glossaryPills: [
              { term: 'stream of consciousness', definition: 'Modernist narrative mode rendering the continuous, associative flow of a character’s inner thoughts, memories, and sensory perceptions.' },
            ],
          },
        ],
        checklistPoints: [
          'Analyse evolving modernist symbols (green light, Eckleburg’s eyes, clocks) without reductive one-word equations.',
          'Evaluate the tension between Gatsby’s romantic idealism and Fitzgerald’s sharp critique of the American Dream.',
          'Contrast modernist prose innovations (fragmented time, epiphany, stream of consciousness) with 19th-century realism.',
        ],
        mcqs: [
          {
            prompt: 'Why is the faded billboard of Doctor T.J. Eckleburg’s eyes in the Valley of Ashes so powerfully ironic?',
            options: [
              'While desperate George Wilson mistakes it for the watchful eyes of God, it is actually decaying commercial advertising presiding over a spiritually hollow wasteland',
              'It represents God’s active rescue of the poor in West Egg',
              'It proves Gatsby earned his fortune strictly through honest optometry',
              'It celebrates unchecked industrial manufacturing',
            ],
            correctIndex: 0,
            explanation: 'Fitzgerald exposes a culture where commercial branding has usurped moral and spiritual authority.',
          },
          {
            prompt: 'What does Gatsby’s line describing Daisy — "Her voice is full of money" — reveal about his romantic ideal?',
            options: [
              'Even Gatsby’s passionate idealism is inextricably intertwined with capitalist wealth, status, and material glamour',
              'Gatsby despises money and wishes to live in poverty',
              'Daisy is a frugal working-class character from the Valley of Ashes',
              'Nick misheard Gatsby completely',
            ],
            correctIndex: 0,
            explanation: 'Gatsby’s dream fuses spiritual yearning with mercenary acquisition — illustrating the core corruption of the American Dream.',
          },
          {
            prompt: 'How does modernist fiction (such as Woolf or Fitzgerald) typically treat time differently from traditional Victorian chronological plots?',
            options: [
              'It foregrounds subjective memory, recursive haunting by the past, and sudden psychological epiphanies alongside or against linear clock time',
              'It refuses to include any flashbacks or memories',
              'It always resolves every conflict with a neat wedding and inheritance',
              'It avoids interior character psychology completely',
            ],
            correctIndex: 0,
            explanation: 'Modernism interrogates linear progress, showing how trauma and nostalgia continuously bend subjective time.',
          },
        ],
        multiSelect: {
          prompt: 'Select TWO reasons why Fitzgerald’s closing metaphor ("boats against the current, borne back ceaselessly into the past") elevates the novel’s ending.',
          options: [
            'It expands Gatsby’s private obsession with Daisy into a universal elegy for human longing and the impossibility of reclaiming lost innocence',
            'Its lyrical, rhythmic cadence balances admiration for human "capacity for wonder" against tragic recognition of historical inevitability',
            'It proves Gatsby successfully repeated the past and won Daisy back',
            'It introduces a brand-new comic subplot in Chapter 9',
          ],
          correctIndices: [0, 1],
          explanation: 'The elegiac coda sustains the novel’s central ambivalence — mourning both the grandeur and futility of American aspiration.',
        },
        fillBlank: {
          prompt: 'Complete the modernist prose terminology.',
          segments: ['A recurring unifying image woven across chapters is a ', ', whereas the ability of a symbol like the green light to carry multiple layered meanings is ', '.'],
          wordBank: ['motif', 'polysemy', 'parataxis', 'denouement'],
          answers: ['motif', 'polysemy'],
          explanation: 'Tracking recurring motifs and polysemic symbols uncovers deep thematic architecture in modernist novels.',
        },
        flashcards: [
          { front: 'How does the Valley of Ashes function structurally and thematically?', backBullets: ['Industrial wasteland linking West Egg and Manhattan.', 'Exposes the hidden working-class suffering and moral decay subsidising East/West Egg luxury.'] },
          { front: 'What does Gatsby knocking over Nick’s defunct clock in Chapter 5 symbolise?', backBullets: ['Embodies Gatsby’s desperate yet clumsy attempt to arrest and reverse five lost years.', 'Foreshadows that time cannot be bought or rewound.'] },
          { front: 'Why are Tom and Daisy called "careless people" in Chapter 9?', backBullets: ['Inherited wealth insulates them from moral or legal consequences after destroying Gatsby, Myrtle, and George.', 'Indicts entrenched class privilege over meritocratic mythology.'] },
          { front: 'Define a modernist "epiphany".', backBullets: ['Sudden quiet flash of inner revelation triggered by an ordinary detail (Joyce, Woolf).', 'Replaces external melodramatic climaxes with psychological clarity.'] },
          { front: 'How should historical context (AO3) be integrated in prose essays?', backBullets: ['Embed context concisely to explain textual tensions (e.g., Prohibition wealth, post-WWI disillusionment).', 'Never write standalone historical summary paragraphs divorced from close reading.'] },
        ],
        examStimulus: 'In Chapter 6 of *The Great Gatsby*, Gatsby insists: "Can’t repeat the past? Why of course you can!"',
        examParts: [
          {
            label: '(a)',
            prompt: 'Explore how Fitzgerald uses Gatsby’s obsession with time to critique the American Dream. [4 marks]',
            marks: 4,
            modelAnswer: 'Gatsby’s defiant exclamation exposes both the seductive grandeur and fatal hubris of the American Dream: believing sheer willpower and accumulated wealth can erase five years of class history mirrors the frontier illusion of endless self-reinvention. Yet Fitzgerald undermines Gatsby’s optimism through structural irony — echoing his clumsy knocking over of Nick’s stopped clock and culminating in the closing metaphor of "boats against the current, borne back ceaselessly into the past", proving rigid class inheritance and time inevitably defeat self-made mythmaking.',
            markPoints: [
              { description: 'Links Gatsby’s obsession with repeating the past to American Dream self-reinvention/hubris', keywords: ['american dream', 'reinvention', 'willpower', 'hubris'] },
              { description: 'Connects to wider motifs/structure (stopped clock / closing "boats against the current")', keywords: ['clock', 'boats against the current', 'past', 'irony'] },
              { description: 'Identifies underlying class/historical reality defeating Gatsby’s illusion', keywords: ['class', 'time', 'defeat', 'illusion'] },
              { description: 'Sustained focus on Fitzgerald’s craft and dual tone (grandeur vs futility)', keywords: ['fitzgerald', 'grandeur', 'tragic', 'optimism'] },
            ],
          },
        ],
      },
      {
        id: 'al-lit-2-3',
        code: '2.3',
        slug: '2.3-realism-gothic-atmosphere-and-social-critique',
        title: 'Realism, Gothic Atmosphere & Social Critique (Jane Eyre & Frankenstein)',
        readingMinutes: 13,
        videoTitle: 'Gothic, Class & Gender — Jane Eyre (Crash Course Literature #207)',
        youtubeId: 'Z8tqY8fX0Ec',
        videoChannel: 'CrashCourse',
        videoDuration: '11:52',
        courseMatchSummary: '3 of 3 sections match Cambridge International A-Level Literature in English (9695 Paper 2/4)',
        cards: [
          {
            title: 'The Gothic Mode: Uncanny Doubles, Entrapment & The Sublime',
            summary: '19th-century writers fused Gothic terror with psychological realism to expose repressed anxieties around gender, empire, class, and science.',
            bullets: [
              '**Gothic doubling (Doppelgängers)**: in *Jane Eyre*, **Bertha Mason** locked in Thornfield’s attic acts as Jane’s repressed passionate double (Sandra Gilbert & Susan Gubar, *The Madwoman in the Attic*, 1979) — tearing the wedding veil Jane unconsciously fears; in *Frankenstein*, the **Creature** embodies Victor’s monstrous ego and abandoned responsibility.',
              '**Spaces of confinement & The Sublime**: claustrophobic interiors (the **Red Room**, Thornfield’s third storey, Victor’s charnel workshop) dramatise patriarchal or obsessive imprisonment, contrasting with vast Romantic **Sublime** landscapes (Yorkshire moors, Alpine glaciers at Montanvert) evoking awe and existential terror.',
              '**Transgression & hubris**: Gothic protagonists cross moral or natural boundaries — Victor usurping maternal creation ("Modern Prometheus"), Rochester attempting bigamy — triggering catastrophic retribution.',
            ],
            subHeading: 'Postcolonial Gothic Critique (Gayatri Spivak / Jean Rhys)',
            subBullets: [
              'Postcolonial critics expose how Brontë secures English Jane’s feminist liberation at the expense of silencing and destroying Jamaican Creole Bertha Mason — inspiring Jean Rhys’s counter-novel *Wide Sargasso Sea* (1966).',
            ],
            exampleHeading: 'Iconic Episode: The Red Room (*Jane Eyre*, Ch. 2)',
            examples: [
              'Crimson drapery, cold mirror, and ghostly dread externalise orphaned Jane’s class marginalisation and female rage inside Gateshead’s patriarchal household.',
            ],
            glossaryPills: [
              { term: 'Bildungsroman', definition: 'Coming-of-age novel tracing a protagonist’s moral, psychological, and social maturation from childhood to adulthood.' },
              { term: 'the Sublime', definition: 'Romantic aesthetic experience of awe mixed with terror inspired by vast, untamed nature (mountains, storms, arctic ice).' },
            ],
          },
          {
            title: 'Realism, Bildungsroman & Direct Reader Address',
            summary: 'Charlotte Brontë’s hybrid style blends gritty 19th-century social realism with passionate interior confession.',
            bullets: [
              '**Five-stage Bildungsroman geography (*Jane Eyre*)**: Gateshead (oppression) → Lowood (institutional discipline/faith) → Thornfield (passion/temptation) → Moor House (spiritual autonomy & inheritance) → Ferndean (companionate equality).',
              '**Direct address ("Reader, I married him")**: pulls the reader into intimate moral complicity, asserting active female agency — notice Jane chooses the *active verb* "I married him" rather than passive Victorian "was married to"!',
              '**Social realism & Victorian class critique**: exposes the precarious limbo of the **governess** (educated like gentry, paid like a servant), evangelical hypocrisy (Mr Brocklehurst starving Lowood orphans while dressing his daughters in silk), and women’s legal dependency before Married Women’s Property Acts.',
            ],
            subHeading: 'Fire vs Ice Imagery Motif',
            subBullets: [
              'Brontë structures Jane’s inner struggle through elemental symbolism: **fire** (Rochester, Bertha, passionate rebellion) vs **ice** (St John Rivers’ cold austere duty), seeking balanced self-possession between both extremes.',
            ],
            exampleHeading: 'Textual Landmark: Jane’s Manifesto (Chapter 12)',
            examples: [
              '"Women are supposed to be very calm generally: but women feel just as men feel" — one of Victorian literature’s boldest assertions of intellectual and emotional equality.',
            ],
            glossaryPills: [
              { term: 'doppelgänger', definition: 'A literary double or shadowy counterpart mirroring a protagonist’s repressed desires, fears, or dark potential.' },
              { term: 'Byronic hero', definition: 'Brooding, charismatic, morally flawed Romantic archetype (e.g., Mr Rochester) blending dark past secrets with intense passion.' },
            ],
            memoryAid: 'Jane Eyre’s 5 Settings = G-L-T-M-F (Gateshead, Lowood, Thornfield, Moor House, Ferndean) — every setting marks a stage of selfhood!',
            commonMistake: 'Calling *Jane Eyre* purely radical feminism without acknowledging its tensions — Jane still seeks companionate marriage and benefits from colonial Madeira inheritance while Bertha is silenced.',
          },
          {
            title: 'Science, Empathy & Monstrosity in *Frankenstein*',
            summary: 'Mary Shelley’s nested Gothic fable questions who the true monster is: the abandoned creation or the irresponsible creator.',
            bullets: [
              '**Romantic critique of Enlightenment hubris**: Victor Frankenstein’s obsessive laboratory ambition mirrors unchecked Promethean science detached from domestic empathy and ethical accountability.',
              '**Lockean *tabula rasa* & social rejection**: the Creature begins benevolent, learning language and compassion from the De Laceys (and reading *Paradise Lost*) — turning vengeful only after universal horrified rejection ("I am malicious because I am miserable").',
              '**Nested ambiguity**: giving the Creature the eloquent central chapters lets Shelley subvert Victor’s demonising outer narrative, forcing readers to confront society’s prejudice against difference.',
            ],
            subHeading: 'Comparing *Jane Eyre* & *Frankenstein* (Paper 4 Synthesis)',
            subBullets: [
              'Both interrogate social exclusion, the longing for equal companionship, and the destructive cost of unchecked male egotism (Victor / Rochester / St John).',
            ],
            exampleHeading: 'Allusion: Milton’s *Paradise Lost*',
            examples: [
              'The Creature identifies agonisingly with both Adam (demanding a creator’s love) and Satan (envious outcast burning with revenge), elevating him into a tragic Romantic anti-hero.',
            ],
            glossaryPills: [
              { term: 'Gothic', definition: 'Literary genre utilising claustrophobic settings, doubles, transgression, and atmospheric dread to explore repressed psychological and social anxieties.' },
            ],
          },
        ],
        checklistPoints: [
          'Analyse Gothic conventions (doubles, sublime nature, confinement, transgression) as vehicles for psychological and social critique.',
          'Trace *Jane Eyre*’s five-stage Bildungsroman architecture, fire/ice motifs, and active feminist voice alongside postcolonial tensions.',
          'Evaluate Mary Shelley’s critique of scientific hubris and social alienation through *Frankenstein*’s nested frame structure.',
        ],
        mcqs: [
          {
            prompt: 'Why is the grammatical structure of Jane’s famous closing declaration — "Reader, I married him" — critically significant?',
            options: [
              'Placing "I" as the active grammatical subject asserts female autonomy and companionate equality, subverting passive Victorian marriage norms',
              'It shows Jane was forced into marriage against her will by St John Rivers',
              'It proves Brontë used an omniscient third-person narrator throughout',
              'It signals the novel is a satire rejecting all human affection',
            ],
            correctIndex: 0,
            explanation: 'Combined with Jane’s financial independence and Rochester’s humbling, the active syntax marks hard-won mutual equality.',
          },
          {
            prompt: 'How did Sandra Gilbert and Susan Gubar (*The Madwoman in the Attic*) interpret Bertha Mason’s role in *Jane Eyre*?',
            options: [
              'As Jane’s repressed Gothic double acting out the fiery female anger and rebellion against patriarchal marriage that polite Victorian Jane must suppress',
              'As a purely comic background servant with no thematic significance',
              'As a celebration of Victorian British colonial plantations',
              'As evidence that Brontë disliked all Gothic conventions',
            ],
            correctIndex: 0,
            explanation: 'Bertha tears Jane’s wedding veil and burns oppressive Thornfield, dramatising the terrifying rage trapped within patriarchal domesticity.',
          },
          {
            prompt: 'What philosophical idea about human nature does the Creature’s early kindness and later violence ("I am malicious because I am miserable") dramatise in *Frankenstein*?',
            options: [
              'Lockean/Rousseauist nurture — the Creature is born benevolent (tabula rasa) and driven to monstrosity only by Victor’s abandonment and societal prejudice',
              'Biological determinism proving physical ugliness automatically causes innate evil',
              'Unqualified praise for unchecked Enlightenment laboratory ambition',
              'Complete irrelevance of family sympathy and education',
            ],
            correctIndex: 0,
            explanation: 'Shelley indicts parental neglect and prejudiced exclusion rather than portraying the Creature as innately evil.',
          },
        ],
        multiSelect: {
          prompt: 'Select TWO literary functions of the fire-versus-ice motif across *Jane Eyre*.',
          options: [
            'Contrasting Rochester and Bertha’s consuming, perilous passion ("fire") against St John Rivers’ austere, joyless duty ("ice")',
            'Dramatising Jane’s developmental quest to balance fierce emotional integrity with principled self-respect',
            'Demonstrating that Brontë wrote strictly non-symbolic journalistic realism',
            'Proving Jane preferred living permanently in Lowood School',
          ],
          correctIndices: [0, 1],
          explanation: 'Elemental imagery maps Jane’s psychological journey between surrendering to passion without equality and submitting to loveless spiritual tyranny.',
        },
        fillBlank: {
          prompt: 'Complete the 19th-century prose genre concepts.',
          segments: ['A novel tracing a protagonist’s moral growth from youth to independence is a ', ', while a shadowy counterpart mirroring repressed desires is a ', '.'],
          wordBank: ['Bildungsroman', 'doppelgänger', 'dramatic monologue', 'conceit'],
          answers: ['Bildungsroman', 'doppelgänger'],
          explanation: '*Jane Eyre* brilliantly fuses realist Bildungsroman maturation with dark Gothic doubling.',
        },
        flashcards: [
          { front: 'How does Gayatri Spivak’s postcolonial reading complicate *Jane Eyre*’s feminism?', backBullets: ['Argues British female individualism (Jane) is purchased by dehumanising and killing Jamaican Creole Bertha Mason.', 'Notes Jane’s sudden financial autonomy derives from Uncle Eyre’s colonial Madeira trade.'] },
          { front: 'What is a Byronic hero (e.g., Mr Rochester)?', backBullets: ['Moody, arrogant, charismatic, scarred by secret guilt and defiant of conventional morality.', 'Fascinates yet endangers Jane until humbled by Thornfield’s fire.'] },
          { front: 'Why is *Frankenstein* subtitled *The Modern Prometheus*?', backBullets: ['Links Victor to the mythic Titan who stole divine fire and brought suffering through overreaching hubris.', 'Questions whether scientific ambition without ethical care destroys both creator and creation.'] },
          { front: 'What role does the Romantic Sublime play in *Frankenstein*?', backBullets: ['Vast Alpine glaciers and Arctic ice dwarf Victor’s arrogance while mirroring his spiritual isolation.', 'Also highlights the Creature’s superhuman endurance and alienation.'] },
          { front: 'How does Mr Brocklehurst expose Victorian religious hypocrisy in *Jane Eyre*?', backBullets: ['Preaches austerity and starves Lowood orphans while his own family flaunts velvet and curls.', 'Contrasts sharply with Helen Burns’s genuine compassionate Christianity.'] },
        ],
        examStimulus: 'Both Charlotte Brontë in *Jane Eyre* and Mary Shelley in *Frankenstein* harness Gothic conventions to critique 19th-century social and gender hierarchies.',
        examParts: [
          {
            label: '(a)',
            prompt: 'Explain two ways in which Gothic elements serve social or psychological critique in 19th-century fiction. [4 marks]',
            marks: 4,
            modelAnswer: 'First, Gothic doubling (doppelgängers) externalises repressed desires and moral guilt: in *Jane Eyre*, Bertha Mason locked in Thornfield’s attic enacts the fierce rage against patriarchal confinement that polite Victorian Jane must suppress, while Frankenstein’s Creature mirrors Victor’s unchecked egotism. Second, claustrophobic interiors (like the Red Room) and vast Sublime landscapes expose institutional cruelty, female powerlessness, and human hubris when protagonists transgress ethical boundaries.',
            markPoints: [
              { description: 'Gothic doubling / doppelgänger externalising repressed rage or hubris (Bertha / Creature)', keywords: ['doubling', 'doppelgänger', 'bertha', 'creature'] },
              { description: 'Claustrophobic confinement (Red Room / attic) or Sublime landscapes exposing powerlessness/hubris', keywords: ['confinement', 'red room', 'sublime', 'hubris'] },
              { description: 'Direct link to 19th-century gender/patriarchal or scientific social critique', keywords: ['patriarchal', 'victorian', 'critique', 'transgress'] },
              { description: 'Clear analytical focus on Gothic craft rather than plot summary', keywords: ['externalises', 'repressed', 'mirrors'] },
            ],
          },
        ],
      },
    ],
  },
  {
    number: 3,
    title: 'AS Paper 2 & A-Level Paper 3 — Shakespearean Tragedy & Dramatic Craft',
    accentColor: '#B91C1C',
    cheatSummary: 'Aristotelian vs Shakespearean tragedy (hamartia, peripeteia, anagnorisis, catharsis), soliloquies, blank verse vs prose, metatheatre, gender & power in *Hamlet* and *Macbeth*, and performance interpretation.',
    cheatHeading: 'Shakespearean Tragedy & Stagecraft Core (CIE 9695)',
    cheatPoints: [
      'Tragic architecture: Aristotle’s hamartia (error/flaw), hubris, peripeteia (reversal of fortune), anagnorisis (tragic recognition), and catharsis — expanded by Shakespeare with comic relief (Gravediggers, Porter) and political collapse.',
      'Verse vs Prose & Soliloquy: blank verse (unrhymed iambic pentameter) signals noble composure; prose signals madness, scheming, comic earthiness, or emotional breakdown; shared/split lines race dramatic tension; soliloquies forge intimate audience complicity.',
      'Always write about a PLAY IN PERFORMANCE: analyse stage directions, entrances/exits, props (Yorick’s skull, dagger, crown), silence, eavesdropping, and contrasting directorial stagings!',
      'Rich critical debate on *Hamlet* (Coleridge’s paralyzing overthinking vs political/moral scruple; Freudian Oedipal readings; Feminist critiques of Ophelia’s & Gertrude’s silenced agency).',
    ],
    cheatPitfalls: [
      'Never treat a Shakespeare play like a novel ("the reader reads...") — always write "the audience witnesses", "on stage", "a director could stage...", and analyse theatrical sightlines and pauses!',
      'Do not reduce *hamartia* solely to a simplistic "fatal personality flaw" — in Aristotle and Shakespeare it equally means a catastrophic *error of judgement* under impossible moral pressure.',
      'Quote meter and caesura accurately when analysing soliloquies — e.g., the famous extra unstressed 11th syllable (feminine ending) in "To be, or not to be, that is the question" enacting restless uncertainty!',
    ],
    subtopics: [
      {
        id: 'al-lit-3-1',
        code: '3.1',
        slug: '3.1-shakespearean-tragedy-soliloquy-and-hamlet',
        title: 'Shakespearean Tragedy, Soliloquy, Iambic Pentameter & Characterisation (Hamlet)',
        readingMinutes: 14,
        videoTitle: 'Ghosts, Revenge & Soliloquy — Hamlet Part 1 (Crash Course Literature #203)',
        youtubeId: 'My14mZa-eq8',
        videoChannel: 'CrashCourse',
        videoDuration: '12:08',
        courseMatchSummary: '3 of 3 sections match Cambridge International A-Level Literature in English (9695 Paper 3)',
        cards: [
          {
            title: 'Tragic Architecture: Classical Terms & Shakespearean Innovation',
            summary: 'Shakespeare inherits classical tragic structures while deepening psychological interiority and moral ambiguity.',
            bullets: [
              '**Aristotelian foundations**: noble protagonist falls via **hamartia** (error of judgement or tragic flaw), triggering **peripeteia** (sudden reversal of fortune), **anagnorisis** (painful self-recognition), and audience **catharsis** (emotional purging of pity and fear).',
              '**Revenge tragedy conventions (*Hamlet*)**: adapts Thomas Kyd’s Senecan formula (ghost demanding vengeance, feigned madness, play-within-a-play, bloody final catastrophe) — yet radically inverts action into **philosophical hesitation** questioning the justice of vengeance itself.',
              '**Political & cosmic disorder**: Elizabethan audiences held the **Great Chain of Being**; regicide (Claudius murdering King Hamlet; Macbeth murdering Duncan) unleashes disease imagery ("something is rotten in the state of Denmark") and cosmic upheaval until rightful order is bloodily restored.',
            ],
            subHeading: 'Dramatic Relief & Structural Contrasts',
            subBullets: [
              'Shakespeare’s Act 5 Gravediggers juxtapose earthy dark humour against mortality, sharpening pathos right before Ophelia’s funeral and the fatal duel.',
            ],
            exampleHeading: 'Peripeteia in *Hamlet* (Act 3 Scene 4)',
            examples: [
              'Hamlet impulsively stabs through the arras killing Polonius instead of Claudius — reversing his moral high ground, driving Ophelia mad, and turning Laertes into his vengeful foil.',
            ],
            glossaryPills: [
              { term: 'hamartia', definition: 'Aristotelian term for a tragic hero’s fatal error of judgement or internal flaw that precipitates downfall.' },
              { term: 'peripeteia', definition: 'Sudden, ironic reversal of fortune marking the decisive downward pivot of a tragedy.' },
            ],
            diagram: 'narrative-dramatic-arc',
            memoryAid: 'Tragic Vocabulary: Hamartia (Fatal Error) → Peripeteia (Reversal) → Anagnorisis (Recognition) → Catharsis (Emotional Purging)!',
          },
          {
            title: 'Soliloquies, Blank Verse, Prose & Shared Lines',
            summary: 'Shakespeare encodes shifting psychological stability directly into the rhythmic architecture of his verse.',
            bullets: [
              '**Soliloquy & audience complicity**: speaking alone on stage lets Hamlet test existential terror, self-disgust, and moral doubt directly with the audience — making spectators intimate confidants inside a spying court.',
              '**Blank verse disruption**: regular **iambic pentameter** signals self-command; broken meter, **feminine endings** (11 syllables, e.g., *"To be, or not to be, that is the question"*), abrupt caesuras, and **antithesis** (*"to be / not to be"*, *"suffer / take arms"*) enact a mind torn between incompatible impulses.',
              '**Shifts to prose**: Hamlet drops into nimble, punning prose during his "antic disposition" (Act 2–3) and with the Gravediggers — allowing sharp satirical critique while keeping Claudius’s spies guessing whether his madness is feigned or real.',
            ],
            subHeading: 'Metatheatre (*The Mousetrap*, Act 3 Scene 2)',
            subBullets: [
              'Staging a play-within-a-play blurs reality and illusion ("the play’s the thing / Wherein I’ll catch the conscience of the King"), exposing how Elsinore itself is a stage of political performance and surveillance.',
            ],
            exampleHeading: 'Micro-Verse Analysis: Act 1 Scene 2',
            examples: [
              'Hamlet’s jagged dashes and exclamations ("Frailty, thy name is woman! — A little month...") shatter Claudius’s smooth, balanced antithetical court rhetoric, immediately establishing moral friction.',
            ],
            glossaryPills: [
              { term: 'soliloquy', definition: 'Extended dramatic speech delivered by a character alone on stage, revealing private thought and building direct intimacy with the audience.' },
              { term: 'metatheatre', definition: 'Self-reflexive drama drawing explicit attention to performance, acting, and theatrical illusion (such as *The Mousetrap* in *Hamlet*).' },
            ],
            commonMistake: 'Explaining Hamlet’s delay with a single simplistic cliché ("he was weak/indecisive") — weigh theological fear of damnation (Ghost as devil, praying Claudius), Renaissance humanist conscience, and dramatic necessity!',
          },
          {
            title: 'Foils, Mirrors & Critical Debates on Hamlet’s Delay',
            summary: 'Shakespeare illuminates his protagonist by surrounding him with stark structural foils.',
            bullets: [
              '**Three Avenging Sons**: **Hamlet** (philosophical, reflective, morally scrupulous) contrasted with **Fortinbras** (decisive, militaristic soldier risking lives for "an eggshell") and **Laertes** (impulsive hothead willing to "cut his throat i’th’ church").',
              '**Changing critical interpretations**: Romantic critics (**Coleridge, Goethe**) saw an overly delicate intellect crushed by action; **A.C. Bradley** highlighted melancholic trauma; **Psychoanalytic critics (Ernest Jones / Freud)** read repressed Oedipal rivalry; modern **political critics** read Hamlet as a lone dissenting conscience trapped in a corrupt surveillance state.',
              '**Act 5 transformation**: returning from his sea voyage, Hamlet achieves quiet stoic acceptance ("the readiness is all"), trading agonised soliloquy for calm existential clarity before death.',
            ],
            subHeading: 'Performance Choices Changing Character Meaning',
            subBullets: [
              'Staging the Closet Scene (Act 3.4) with a tender vs violent Hamlet, or visibly showing vs hiding the Ghost from Gertrude, radically shifts whether the audience views Hamlet as heroic avenger or unhinged fanatic.',
            ],
            exampleHeading: 'Exam Pay-Off: Comparing Foils',
            examples: [
              'Laertes’ reckless willingness to poison his sword paradoxically *vindicates* Hamlet’s earlier hesitation — proving blind revenge corrodes honour.',
            ],
            glossaryPills: [
              { term: 'catharsis', definition: 'Aristotelian emotional purging of pity and fear experienced by an audience at the climax of a tragedy.' },
            ],
          },
        ],
        checklistPoints: [
          'Apply classical and Shakespearean tragic terminology (hamartia, peripeteia, anagnorisis, catharsis, foils) accurately.',
          'Analyse soliloquies, blank verse disruptions, prose shifts, and metatheatre with attention to stage performance.',
          'Weigh diverse critical interpretations (Coleridge, Bradley, psychoanalytic, political) of Hamlet’s moral hesitation.',
        ],
        mcqs: [
          {
            prompt: 'How do the feminine endings (unstressed 11th syllables) in Hamlet’s "To be, or not to be" soliloquy contribute to its dramatic effect?',
            options: [
              'Their trailing, unresolved rhythmic cadences enact Hamlet’s restless mental oscillation and inability to reach tidy certainty',
              'They prove Hamlet is speaking carefree comedic prose',
              'They show Claudius has already confessed his guilt',
              'They rigidly enforce heroic rhyming couplets',
            ],
            correctIndex: 0,
            explanation: 'Four consecutive feminine endings ("question", "suffer", "fortune", "troubles") withhold firm masculine rhythmic closure, voicing intellectual unease.',
          },
          {
            prompt: 'What key structural function do Laertes and Fortinbras serve in *Hamlet*?',
            options: [
              'As parallel avenging sons and character foils whose impulsive or militaristic action illuminates Hamlet’s philosophical conscience',
              'As comic servants replacing the Gravediggers',
              'As Claudius’s loyal brothers from England',
              'As supernatural spirits sent by Old Hamlet',
            ],
            correctIndex: 0,
            explanation: 'Contrasting Hamlet with hotheaded Laertes and pragmatic Fortinbras frames his delay as ethical depth rather than mere cowardice.',
          },
          {
            prompt: 'Why is *The Mousetrap* (Act 3 Scene 2) a classic example of Shakespearean metatheatre?',
            options: [
              'A play staged inside the play foregrounds performance, illusion, and spectatorship, turning Claudius’s court into both audience and actors on trial',
              'It removes all actors from the stage for thirty minutes',
              'It converts tragedy permanently into silent pantomime',
              'It eliminates dramatic irony between Hamlet and Claudius',
            ],
            correctIndex: 0,
            explanation: 'Metatheatre mirrors Elsinore’s wider theme of "seems" vs "is" — where every courtier performs loyalty while spying.',
          },
        ],
        multiSelect: {
          prompt: 'Select TWO plausible explanations grounded in *Hamlet*’s text for Hamlet’s delay in killing Claudius.',
          options: [
            'Protestant/Renaissance theological anxiety that the Ghost could be a tempting demon or that killing Claudius at prayer would send him to Heaven',
            'Moral revulsion at descending into the same corrupt violence as Claudius inside a surveillance court',
            'Hamlet forgets his father died until Act 5',
            'Claudius permanently leaves Denmark in Act 1',
          ],
          correctIndices: [0, 1],
          explanation: 'Shakespeare layers theological, ethical, psychological, and political hurdles rather than reducing delay to one simple defect.',
        },
        fillBlank: {
          prompt: 'Complete the dramatic tragedy terms.',
          segments: ['A sudden tragic reversal of fortune is ', ', while a self-reflexive play-within-a-play exploring illusion and spectatorship is ', '.'],
          wordBank: ['peripeteia', 'metatheatre', 'focalisation', 'pararhyme'],
          answers: ['peripeteia', 'metatheatre'],
          explanation: 'Peripeteia pivots the tragic arc downward; metatheatre interrogates truth and performance.',
        },
        flashcards: [
          { front: 'How does Claudius’s opening court speech (Act 1.2) use rhetoric to mask guilt?', backBullets: ['Smooth balanced oxymorons and antithesis ("auspicious and a dropping eye", "mirth in funeral").', 'Projects controlled statesmanlike harmony while subtly glossing over hasty incestuous marriage.'] },
          { front: 'Why does Hamlet shift into prose during his "antic disposition"?', backBullets: ['Breaks dignified court blank verse to unsettle Polonius and Claudius’s spies.', 'Allows barbed satirical puns ("conception is a blessing") under the cover of folly.'] },
          { front: 'What is *anagnorisis* in tragedy?', backBullets: ['Moment of painful self-discovery when a tragic hero confronts truth about their actions or fate.', 'In *Hamlet* Act 5, evolves into stoic acceptance ("There is special providence in the fall of a sparrow").'] },
          { front: 'Why must Paper 3 essays discuss the play "in performance"?', backBullets: ['Drama exists on stage in 3D space — tone, silence, blocking, props, and eavesdropping alter meaning radically.', 'Discussing alternative stagings earns high AO1/AO5 marks.'] },
          { front: 'What does Yorick’s skull (Act 5.1) symbolise as a stage prop?', backBullets: ['*Memento mori* — physical leveller reducing conquerors (Alexander), politicians, and jesters to identical dust.', 'Shifts Hamlet from horrified dread of death to calm acceptance.'] },
        ],
        examStimulus: 'In Act 3 Scene 3 of *Hamlet*, Hamlet discovers Claudius kneeling alone in prayer, draws his sword, then sheathes it — unaware that Claudius’s prayer is hollow.',
        examParts: [
          {
            label: '(a)',
            prompt: 'Analyse how Shakespeare uses dramatic irony and stagecraft in this scene to deepen the play’s tragedy. [4 marks]',
            marks: 4,
            modelAnswer: 'Shakespeare generates piercing dramatic irony through a double stage tableau: Hamlet hovers unseen above the kneeling King with a drawn sword, rationalising delay because he believes killing Claudius in prayer will send his soul to Heaven, yet the audience immediately hears Claudius’s closing rhyming couplet ("My words fly up, my thoughts remain below") proving his repentance is empty. This theatrical irony intensifies the tragedy by exposing both Hamlet’s lethal over-calculation — which directly causes Polonius’s accidental murder minutes later — and the spiritual hypocrisy rotting Elsinore’s throne.',
            markPoints: [
              { description: 'Explains the double dramatic irony (Hamlet assumes grace vs Claudius’s hollow prayer)', keywords: ['dramatic irony', 'prayer', 'heaven', 'hollow'] },
              { description: 'Engages with stagecraft / visual tableau (drawn sword hovering over kneeling King)', keywords: ['stage', 'tableau', 'sword', 'kneeling'] },
              { description: 'Links delay directly to tragic consequence (Polonius’s murder / peripeteia)', keywords: ['polonius', 'over-calculation', 'consequence', 'tragedy'] },
              { description: 'Exposes thematic corruption / spiritual hypocrisy at Elsinore', keywords: ['hypocrisy', 'elsinore', 'repentance'] },
            ],
          },
        ],
      },
      {
        id: 'al-lit-3-2',
        code: '3.2',
        slug: '3.2-stagecraft-gender-power-and-tragic-resolution',
        title: 'Stagecraft, Gender, Power & Tragic Resolution (Hamlet & Macbeth)',
        readingMinutes: 13,
        videoTitle: 'Gender, Power & Regicide — Hamlet Part 2 (Crash Course Literature #204)',
        youtubeId: 'nDCohlKUufs',
        videoChannel: 'CrashCourse',
        videoDuration: '11:30',
        courseMatchSummary: '3 of 3 sections match Cambridge International A-Level Literature in English (9695 Paper 3)',
        cards: [
          {
            title: 'Gender, Patriarchal Control & Female Voice in Tragedy',
            summary: 'Shakespearean tragedies expose how patriarchal surveillance silences, polices, or demonises women who cross domestic limits.',
            bullets: [
              '**Ophelia & Gertrude (*Hamlet*)**: Ophelia is policed by father Polonius, brother Laertes, and bitter Hamlet ("Get thee to a nunnery"), used as bait in espionage until **madness** paradoxically becomes her ONLY unfiltered protest voice (distributing symbolic herbs and bawdy ballads); Gertrude sits caught between diplomatic silence and contested agency — viewed as complicit weak mother in older criticism, yet often staged today as a savvy survivor protecting her son.',
              '**Lady Macbeth & Gender Inversion (*Macbeth*)**: invokes dark spirits to "unsex me here", equating ruthlessness with masculinity ("When you durst do it, then you were a man") — yet her sleepwalking breakdown (Act 5.1) in fragmented prose exposes the unbearable psychic cost of suppressed conscience.',
              '**Feminist critical lenses (Elaine Showalter)**: Showalter traced how centuries of staging romanticised Ophelia’s drowning into passive decorative beauty, urging directors to restore her sharp anger and political victimhood.',
            ],
            subHeading: 'Patriarchal Honour & Masculinity',
            subBullets: [
              'Both *Hamlet* and *Macbeth* interrogate toxic warrior masculinity — showing how goading men to "be a man" through bloodshed destroys both perpetrator and state.',
            ],
            exampleHeading: 'Stage Contrast: Ophelia’s Mad Scene (Act 4.5)',
            examples: [
              'Handing rosemary (remembrance), rue (repentance), and fennel (flattery/infidelity) directly to Claudius and Gertrude converts mad songs into stinging public indictment.',
            ],
            glossaryPills: [
              { term: 'stichomythia', definition: 'Rapid-fire, alternating single-line dialogue exchanges creating verbal fencing, urgency, and escalating conflict.' },
              { term: 'dramatic irony', definition: 'Theatrical gap where the audience holds crucial knowledge concealed from characters on stage, heightening suspense or pathos.' },
            ],
          },
          {
            title: 'Power, Surveillance, Guilt & Corruption of the State',
            summary: 'Shakespearean tragedy binds personal psychological collapse inseparably to political legitimacy.',
            bullets: [
              '**Surveillance states**: Elsinore is thick with hidden curtains (arras), hired spies (Rosencrantz & Guildenstern, Reynaldo), and staged traps; *Macbeth*’s Scotland degenerates into a paranoid police state ("There’s not a one of them but in his house / I keep a servant fee’d").',
              '**Guilt & imagery of pollution**: Claudius’s "primal eldest curse" echoes Cain and Abel; Macbeth’s blood-stained hands ("Will all great Neptune’s ocean wash this blood / Clean from my hand?") contrast starkly with Lady Macbeth’s initial hubris ("A little water clears us of this deed") — before reversing in Act 5 ("Out, damned spot!").',
              '**Equivocation & Appearance vs Reality**: witches’ prophecies ("fair is foul", Birnam Wood) and Claudius’s smiling court show language itself rotting under tyranny.',
            ],
            subHeading: 'Shared Half-Lines & Dramatic Pacing',
            subBullets: [
              'Right after Duncan’s murder (*Macbeth* 2.2), Macbeth and Lady Macbeth split single ten-syllable lines ("Didst thou not hear a noise?" / "I heard the owl scream"), forcing actors to jump cues in breathless terror.',
            ],
            exampleHeading: 'Symbolic Reversal: Water & Blood (*Macbeth*)',
            examples: [
              'In Act 2 Lady Macbeth dismisses blood as easily washed away; by Act 5 her obsessive hand-washing pantomime shows psychological guilt triumphing over pragmatic cynicism.',
            ],
            glossaryPills: [
              { term: 'equivocation', definition: 'Deliberately ambiguous half-truths designed to mislead (prominent in *Macbeth*’s witches and Jacobean Gunpowder Plot anxieties).' },
              { term: 'hubris', definition: 'Excessive arrogant pride or defiance of moral/natural limits that invites tragic nemesis.' },
            ],
            memoryAid: 'Stagecraft Triad: Sightlines/Blocking + Sound/Silence + Props/Lighting — weave at least ONE into every drama body paragraph!',
            commonMistake: 'Describing Lady Macbeth or Gertrude statically — trace their *dramatic arc* from Act 1 to Act 5 and highlight how different stage productions radically reshape audience sympathy.',
          },
          {
            title: 'Tragic Resolution, Order & Unresolved Ambiguity',
            summary: 'Shakespeare closes his tragedies with corpses, political succession, and lingering uneasy questions rather than neat triumph.',
            bullets: [
              '**Bitter restoration (*Hamlet* Act 5.2)**: Horatio survives to tell Hamlet’s story, yet Denmark’s throne passes to Norwegian **Fortinbras** — the very rival Old Hamlet once defeated, leaving political sovereignty deeply ironic!',
              '**Fragile peace (*Macbeth* Act 5.9)**: Malcolm reclaims Scotland and promises healing titles, yet the memory of Banquo’s lineage and cycles of violent ambition shadow the ending (many modern directors have Fleance appear silently at the coronation).',
              '**Catharsis vs nihilism**: while Macbeth’s "Tomorrow, and tomorrow, and tomorrow" voices bleak existential despair, audiences still experience tragic awe at human potential wasted by ambition or poisoned duty.',
            ],
            subHeading: 'Using Critics Productively (AO5)',
            subBullets: [
              'Cite critics briefly to spark debate rather than bowing to them: "While A.C. Bradley views X as..., a modern feminist staging exposes Y..."',
            ],
            exampleHeading: 'Theatrical Coda: Four Captains Bearing Hamlet',
            examples: [
              'Fortinbras orders a soldier’s funeral for Hamlet — an ironic honour for a philosopher-prince who died through court intrigue rather than open battlefield combat.',
            ],
            glossaryPills: [
              { term: 'blocking', definition: 'The deliberate physical positioning, movement, proximity, and entrances/exits of actors on stage to convey power and emotion.' },
            ],
          },
        ],
        checklistPoints: [
          'Evaluate how gender power dynamics shape Ophelia, Gertrude, and Lady Macbeth using feminist and theatrical lenses.',
          'Analyse shared half-lines, stichomythia, equivocation, and recurring blood/disease imagery across political tragedies.',
          'Assess the ambiguous political and emotional resolutions closing *Hamlet* and *Macbeth*.',
        ],
        mcqs: [
          {
            prompt: 'Why does Shakespeare split single lines of iambic pentameter between Macbeth and Lady Macbeth immediately after Duncan’s murder (Act 2 Scene 2)?',
            options: [
              'Shared half-lines force actors to jump cues without pause, enacting frantic paranoia, breathless adrenaline, and fractured composure',
              'To slow the scene down into relaxed leisurely conversation',
              'To prove the murder had not happened yet',
              'To convert the dialogue into formal rhyming sonnets',
            ],
            correctIndex: 0,
            explanation: 'Metrically linked shared lines eliminate pauses between speakers, physically encoding shared panic in the rhythm itself.',
          },
          {
            prompt: 'How does Ophelia’s Act 4 madness paradoxically expand her expressive power inside Elsinore’s patriarchal court?',
            options: [
              'Stripped of polite daughterly obedience, her fragmented songs and symbolic herbs voice blunt accusations about betrayal and corruption',
              'She becomes Queen of Denmark and arrests Claudius',
              'She refuses to speak a single word on stage',
              'She marries Fortinbras peacefully',
            ],
            correctIndex: 0,
            explanation: 'Feminist critics note that only in madness can Ophelia escape Polonius’s and Claudius’s policing to speak dangerous truths.',
          },
          {
            prompt: 'Why is Fortinbras’s assumption of the Danish throne at the end of *Hamlet* politically ironic?',
            options: [
              'The Norwegian rival whose father Old Hamlet defeated wins Denmark effortlessly without a battle after the entire royal Danish line self-destructs',
              'Fortinbras is secretly Hamlet’s younger brother',
              'Claudius survives to share the crown with Fortinbras',
              'Denmark transitions immediately into a modern republic',
            ],
            correctIndex: 0,
            explanation: 'Order returns only at the steep cost of Danish dynastic extinction — undercutting simple triumphant closure.',
          },
        ],
        multiSelect: {
          prompt: 'Select TWO effective ways to integrate performance awareness into a Cambridge A-Level Shakespeare essay.',
          options: [
            'Discussing how contrasting directorial choices in blocking, tone, or prop placement (e.g., Gertrude’s silence or the Ghost’s visibility) reshape audience sympathy',
            'Analysing theatrical silences, eavesdropping sightlines, and transitions between blank verse and prose as live stage signals',
            'Describing Shakespeare’s plays solely as private novels read silently without actors',
            'Listing famous movie actors’ personal biographies unrelated to the text',
          ],
          correctIndices: [0, 1],
          explanation: 'Treating the playscript as a live blueprint for actors and audiences elevates analysis immediately into top mark bands.',
        },
        fillBlank: {
          prompt: 'Complete the Shakespearean drama terms.',
          segments: ['Rapid, alternating single-line verbal fencing is ', ', while the deliberate ambiguity of the witches’ half-truths in *Macbeth* exemplifies Jacobean ', '.'],
          wordBank: ['stichomythia', 'equivocation', 'polysemy', 'Bildungsroman'],
          answers: ['stichomythia', 'equivocation'],
          explanation: 'Stichomythia sharpens interpersonal clash; equivocation exposes how corrupt language traps ambitious minds.',
        },
        flashcards: [
          { front: 'How does Elaine Showalter critique traditional stagings of Ophelia?', backBullets: ['Victorian theatre sentimentalised Ophelia into a pretty, passive flower-maiden.', 'Modern feminist stagings emphasise patriarchal entrapment, political silencing, and raw grief-driven protest.'] },
          { front: 'Contrast Macbeth’s and Lady Macbeth’s arcs regarding guilt.', backBullets: ['Act 2: Macbeth is terrified by blood; Lady Macbeth dismisses it pragmatically.', 'Act 5: Macbeth hardens into numb nihilism ("Tomorrow..."), while Lady Macbeth unravels in sleepwalking prose ("Out, damned spot!").'] },
          { front: 'What is the theatrical function of the Porter scene in *Macbeth* (Act 2.3)?', backBullets: ['Dark comic relief contrasting hell-gate jokes with real murder upstairs.', 'Introduces key theme of "equivocation" while giving Macbeth time to wash his bloodstained hands offstage.'] },
          { front: 'How can a director stage Gertrude differently in the Closet Scene (Act 3.4)?', backBullets: ['Either guilty and shaken, or fiercely protective of Hamlet against Claudius in later scenes (e.g., knowingly drinking the poisoned cup).', 'Shows how textual gaps invite multiple valid interpretations.'] },
          { front: 'Why does Lady Macbeth speak in fragmented prose during the Sleepwalking Scene (5.1)?', backBullets: ['Abandoning her earlier commanding blank verse enacts complete psychological collapse and loss of royal composure.', 'Short obsessive imperatives ("To bed, to bed") mimic trapped circular trauma.'] },
        ],
        examStimulus: 'In Act 5 Scene 1 of *Macbeth*, Lady Macbeth sleepwalks holding a taper, rubbing her hands and speaking in disjointed prose: "Out, damned spot! out, I say!"',
        examParts: [
          {
            label: '(a)',
            prompt: 'Analyse how Shakespeare uses stagecraft, props, and prose here to dramatise Lady Macbeth’s tragic reversal. [4 marks]',
            marks: 4,
            modelAnswer: 'Shakespeare uses stark theatrical reversal to contrast Lady Macbeth’s earlier commanding blank verse with fractured, obsessive prose, signalling the collapse of her ruthless self-control. On stage, the lit taper prop embodies her childlike dread of darkness — reversing her Act 1 invocation to "thick night" — while her repetitive hand-washing mime ironises her Act 2 boast that "a little water clears us of this deed", compelling the audience to witness conscience destroying hubris in real time.',
            markPoints: [
              { description: 'Contrast between earlier commanding blank verse and Act 5 fragmented prose', keywords: ['blank verse', 'prose', 'collapse', 'control'] },
              { description: 'Stagecraft & props (lit taper reversing Act 1 "thick night", hand-washing mime)', keywords: ['taper', 'thick night', 'hand-washing', 'stage'] },
              { description: 'Structural irony echoing Act 2 ("a little water clears us")', keywords: ['water', 'ironises', 'reversal', 'act 2'] },
              { description: 'Direct audience impact witnessing conscience overcoming hubris', keywords: ['audience', 'conscience', 'hubris'] },
            ],
          },
        ],
      },
    ],
  },
];
