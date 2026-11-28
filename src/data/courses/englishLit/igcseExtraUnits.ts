import { AuthoredTopicSpec, buildAuthoredModule } from '../shared/cieCourseBuilder';

const IGCSE_LIT_EXTRA_SPEC: AuthoredTopicSpec[] = [
  {
    number: 5,
    title: 'Shakespeare, Classical & Modern Drama Depth (Paper 3)',
    accentColor: '#991B1B',
    cheatSummary: 'Shakespearean soliloquies, dramatic irony & tragic structure, integrating historical context naturally without bolt-on history, and analysing modern drama stagecraft, subtext, and tension.',
    cheatHeading: 'Paper 3 Drama Performance & Context Playbook (0475)',
    cheatPoints: [
      'Drama is written to be PERFORMED: analyse stage directions, entrances/exits, dramatic irony, silences, props, and audience reaction ("an audience watching..."), never just "the reader".',
      'Shakespearean craft: blank verse (iambic pentameter) vs prose shifts, soliloquies creating intimate complicity, antithesis, and tragic turning points (hamartia → climax → downfall).',
      'Contextual integration: weave Elizabethan Great Chain of Being, Victorian gender norms, or postcolonial tensions in 1–2 concise sentences illuminating a specific quote — NEVER dump a separate history paragraph!',
      'Modern drama (Arthur Miller, J.B. Priestley, Tennessee Williams): lighting, soundscapes, domestic props, pauses, and unspoken subtext expose hidden guilt and class/gender conflict.',
    ],
    cheatPitfalls: [
      'Avoid "bolted-on context" ("In Jacobean times people believed in witches...") disconnected from textual analysis — link context directly to *how Shakespeare uses witches to tempt Macbeth’s ambition*.',
      'Never narrate plot scene-by-scene ("Then Macbeth kills Banquo and sees a ghost") — anchor every paragraph in a sharp conceptual argument about dramatic craft and theme.',
      'Do not ignore stage directions in modern plays: lighting changes ("brighter and harder" in *An Inspector Calls*) carry huge symbolic weight!',
    ],
    subtopics: [
      {
        id: 'iglit-5-1',
        code: '5.1',
        slug: '5.1-shakespearean-characterisation-soliloquies-and-irony',
        title: 'Shakespearean Characterisation, Soliloquies & Dramatic Irony',
        readingMinutes: 12,
        videoTitle: 'Shakespeare Drama Craft: Answering Every Macbeth & Tragedy Question',
        youtubeId: 'iHI15xLwbNk',
        videoChannel: 'First Rate Tutors',
        videoDuration: '11:20',
        courseMatchSummary: '3 of 3 sections match Cambridge IGCSE Literature in English (0475 Paper 3)',
        cards: [
          {
            title: 'Soliloquies, Asides & Audience Complicity',
            summary: 'Shakespeare uses solo speeches to peel back public royal masks and draw theatregoers inside a protagonist’s divided mind.',
            bullets: [
              '**Soliloquy vs Aside**: a **soliloquy** lets a character alone on stage wrestle aloud with temptation, terror, or grief (e.g., Macbeth’s *"Is this a dagger which I see before me?"*); a brief **aside** shares secret scheming directly with the audience while other characters remain clueless onstage.',
              '**Dramatic irony**: when King Duncan praises Macbeth’s castle as *"pleasant"* right after Lady Macbeth has plotted his murder inside it, the gulf between Duncan’s innocence and the audience’s dread heightens horror.',
              '**Tragic arc**: exposition → tempting catalyst → fatal error (**hamartia**) → climax/reversal → isolated catastrophe and restored moral order.',
            ],
            subHeading: 'Verse vs Prose as Emotional Barometer',
            subBullets: [
              'Noble characters speak smooth **iambic pentameter** when composed; fractured lines, abrupt caesuras, or a drop into **prose** (e.g., Lady Macbeth sleepwalking) audibly signal psychological collapse.',
            ],
            exampleHeading: 'Iconic Contrast: Macbeth Act 1 vs Act 5',
            examples: [
              'Act 1’s tortured conditional *"If it were done when ’tis done"* shows active conscience; Act 5’s flat exhausted repetition (*"Tomorrow, and tomorrow, and tomorrow"*) enacts spiritual numbness.',
            ],
            glossaryPills: [
              { term: 'soliloquy', definition: 'Extended speech delivered by a dramatic character alone onstage, exposing private conflicts directly to the audience.' },
              { term: 'dramatic irony', definition: 'Theatrical tension created when the audience possesses vital knowledge hidden from characters onstage.' },
              { term: 'iambic pentameter', definition: 'Ten-syllable poetic rhythm of five unstressed-stressed beats (da-DUM) used in Shakespearean blank verse.' },
            ],
            diagram: 'narrative-dramatic-arc',
            memoryAid: 'Every Drama Paragraph = Quote + Dramatic Method (Soliloquy/Irony/Stagecraft) + Live Audience Impact!',
          },
          {
            title: 'Foils, Imagery Motifs & Live Performance Choices',
            summary: 'Recurring visual motifs and contrasting character foils sharpen Shakespeare’s central moral debates.',
            bullets: [
              '**Character foils**: loyal, cautious **Banquo** contrasts Macbeth’s ruthless impatience; compassionate **Macduff** (*"I must also feel it as a man"*) challenges Lady Macbeth’s toxic definition of manhood.',
              '**Recurring imagery chains**: blood (shifting from heroic battle honour to indelible guilt), ill-fitting borrowed robes (usurped kingship), sleep/insomnia, and light vs thick night unify the play emotionally.',
              '**Directorial interpretation**: ask how an actor’s volume, pause, physical distance, or eye contact shifts meaning on stage.',
            ],
            subHeading: 'Avoiding Character-as-Real-Person Errors',
            subBullets: [
              'Write *"Shakespeare constructs Banquo as a moral foil to expose Macbeth’s ambition"* rather than *"Banquo was a nice guy who didn’t trust Macbeth."*',
            ],
            exampleHeading: 'Stagecraft Detail: The Banquet Ghost',
            examples: [
              'Whether a director stages Banquo’s ghost physically or leaves an empty chair staring back at a panicked Macbeth transforms the scene between supernatural horror and guilty hallucination.',
            ],
            glossaryPills: [
              { term: 'character foil', definition: 'Secondary figure whose contrasting choices and values spotlight key traits or flaws in the protagonist.' },
              { term: 'blank verse', definition: 'Unrhymed iambic pentameter forming the rhythmic backbone of noble Shakespearean dialogue.' },
            ],
            commonMistake: 'Writing "the reader" throughout a drama essay — Cambridge 0475 Paper 3 examiners specifically reward awareness of "the audience" experiencing live theatre.',
          },
        ],
        checklistPoints: [
          'Analyse soliloquies, asides, dramatic irony, and verse-to-prose shifts as live theatrical techniques.',
          'Trace recurring imagery chains (blood, light/dark, clothing) and character foils across the tragic arc.',
          'Keep "the audience" and staging choices active inside every drama paragraph.',
        ],
        mcqs: [
          {
            prompt: 'Why is King Duncan’s praise of Macbeth’s castle ("This castle hath a pleasant seat") right after Lady Macbeth plans his murder so dramatically effective?',
            options: [
              'Piercing dramatic irony contrasts Duncan’s trusting warmth with the audience’s foreknowledge of looming regicide, intensifying dread',
              'It proves Lady Macbeth abandoned the murder plot',
              'It introduces lighthearted comedy to lower tension',
              'It shows Duncan knew Macbeth intended to betray him',
            ],
            correctIndex: 0,
            explanation: 'Audience foreknowledge makes every warm welcoming word echo with chilling double meaning.',
          },
          {
            prompt: 'What does a noble Shakespearean character abruptly dropping from blank verse into fragmented prose typically signal onstage?',
            options: [
              'Loss of emotional composure, madness, overwhelming guilt, or deceptive disguise',
              'Promotion to royal sovereignty',
              'Return to peaceful moral certainty',
              'A printing error by Elizabethan typesetters',
            ],
            correctIndex: 0,
            explanation: 'Breaking the heartbeat rhythm of iambic pentameter makes mental breakdown immediately audible in the theatre.',
          },
          {
            prompt: 'How does Macduff’s reply ("I must also feel it as a man") function structurally as a character foil to Macbeth?',
            options: [
              'It redefines true manhood around grief, empathy, and moral courage rather than ruthless violence',
              'It agrees with Lady Macbeth that cruelty proves masculinity',
              'It proves Macduff is afraid to fight tyranny',
              'It removes all gender themes from the tragedy',
            ],
            correctIndex: 0,
            explanation: 'Macduff’s tender integrity directly critiques the toxic warrior masculinity that drove Macbeth’s tyranny.',
          },
        ],
        multiSelect: {
          prompt: 'Select TWO strong performance-focused insights worthy of top bands in Cambridge 0475 Paper 3.',
          options: [
            'Exploring how staging Banquo’s ghost physically versus as an empty chair shifts audience interpretation between supernatural threat and guilty hallucination',
            'Analysing how shared split verse lines force actors to jump cues rapidly, conveying panic right after Duncan’s murder',
            'Summarising Act 1 through Act 5 chronologically without quoting dialogue',
            'Treating the play as a private diary read silently with no actors or spectators',
          ],
          correctIndices: [0, 1],
          explanation: 'Stage-conscious close reading treats the playscript as living theatre rather than flat prose.',
        },
        fillBlank: {
          prompt: 'Complete the Shakespearean drama terms.',
          segments: ['A solo speech revealing private torment directly to the audience is a ', ', whereas a contrasting figure like Banquo illuminating the protagonist’s flaws serves as a ', '.'],
          wordBank: ['soliloquy', 'character foil', 'strapline', 'pathetic fallacy'],
          answers: ['soliloquy', 'character foil'],
          explanation: 'Soliloquies open inner psychology while character foils sharpen thematic contrast across scenes.',
        },
        flashcards: [
          { front: 'How does an aside differ from a soliloquy?', backBullets: ['Soliloquy: character speaks alone onstage.', 'Aside: brief private remark directed to the audience while other characters remain onstage unheard.'] },
          { front: 'What does recurring "borrowed robes" clothing imagery symbolise in *Macbeth*?', backBullets: ['Titles won by murder never fit Macbeth naturally ("like a giant’s robe upon a dwarfish thief").', 'Signals illegitimate usurped kingship.'] },
          { front: 'Why did Shakespeare contrast Lady Macbeth’s Act 2 pragmatism with Act 5 sleepwalking?', backBullets: ['Dramatic reversal proves repressed guilt ultimately destroys callous willpower.'] },
          { front: 'What is *hamartia* in tragedy?', backBullets: ['Fatal error of judgement or tragic flaw (e.g., Macbeth’s "vaulting ambition") precipitating catastrophic downfall.'] },
          { front: 'Why should essays use "Shakespeare constructs..." instead of treating characters as real people?', backBullets: ['Reminds examiners you understand characters are crafted literary instruments serving theme, irony, and dramatic structure.'] },
        ],
        examStimulus: 'In *Macbeth* Act 1 Scene 7, Macbeth reflects alone: "I have no spur / To prick the sides of my intent, but only / Vaulting ambition, which o’erleaps itself / And falls on the other."',
        examParts: [
          {
            label: '(a)',
            prompt: 'Analyse how Shakespeare uses soliloquy and extended metaphor here to shape the audience’s view of Macbeth. [4 marks]',
            marks: 4,
            modelAnswer: 'Delivered as a private soliloquy, Macbeth’s candid self-diagnosis immediately builds complex audience sympathy alongside dread: he recognises he has zero moral justification ("no spur") to murder Duncan beyond naked greed. Shakespeare’s equestrian metaphor ("vaulting ambition, which o’erleaps itself / And falls") compares ambition to a reckless rider leaping straight over the saddle, foreshadowing Macbeth’s catastrophic hamartia and showing that he knowingly chooses ruin despite acute moral awareness.',
            markPoints: [
              { description: 'Role of soliloquy building intimate audience insight / moral conflict', keywords: ['soliloquy', 'audience', 'moral', 'sympathy'] },
              { description: 'Analysis of equestrian/horse-riding extended metaphor ("spur", "vaulting ambition", "falls")', keywords: ['metaphor', 'rider', 'saddle', 'falls'] },
              { description: 'Recognition of tragic foreshadowing / hamartia', keywords: ['foreshadowing', 'hamartia', 'ruin', 'catastrophic'] },
              { description: 'Embedded concise quotation from the stimulus', keywords: ['no spur', 'vaulting ambition', 'o’erleaps'] },
            ],
          },
        ],
      },
      {
        id: 'iglit-5-2',
        code: '5.2',
        slug: '5.2-context-without-bolt-on-jacobean-victorian-postcolonial',
        title: 'Integrating Context Naturally: Jacobean, Victorian & Postcolonial Worlds',
        readingMinutes: 11,
        videoTitle: 'Using Historical Context Effectively Without Bolt-On Paragraphs',
        youtubeId: 'CCCULqCkh_k',
        videoChannel: 'Mr Bruff',
        videoDuration: '09:12',
        courseMatchSummary: '3 of 3 sections match Cambridge IGCSE Literature in English (0475 Papers 1–3)',
        cards: [
          {
            title: 'Text-First Context: Illuminating Meaning Rather Than Reciting History',
            summary: 'Cambridge IGCSE 0475 rewards context ONLY when it directly sharpens understanding of a writer’s choices, attitudes, and audience impact.',
            bullets: [
              '**Golden Rule**: start with the **quote and authorial craft FIRST**, then weave 1–2 concise contextual phrases showing *why* that moment resonated powerfully when written — NEVER begin a paragraph with *"In 1606, King James I..."*!',
              '**Jacobean lens (*Macbeth*)**: King James VI & I’s fear of witchcraft (*Daemonologie*) and the 1605 Gunpowder Plot made regicide and witches’ **equivocation** terrifyingly topical — not quaint fairytale props.',
              '**Victorian & Post-War lenses**: strict gender double standards, class stratification (*An Inspector Calls* set in 1912 yet staged in 1945 after two world wars!), and colonial power dynamics sharpen irony for original and modern audiences alike.',
            ],
            subHeading: 'Dual-Timeframe Dramatic Irony (e.g., *An Inspector Calls*)',
            subBullets: [
              'Setting a play in 1912 while writing for a war-weary 1945 audience lets Priestley make Arthur Birling boast that the *Titanic* is "unsinkable" and war is "impossible" — immediately discrediting selfish capitalism!',
            ],
            exampleHeading: 'Weak Bolt-On vs Integrated Band 8 Context',
            examples: [
              'Bolt-on: "In Victorian times women could not vote so they had less power." Integrated: "Trapping Nora inside Torvald’s diminutive pet-names (\'little skylark\') exposes the infantilising Victorian legal dependency that stripped wives of financial selfhood."',
            ],
            glossaryPills: [
              { term: 'Great Chain of Being', definition: 'Elizabethan and Jacobean hierarchical worldview placing God, monarchs, nobles, and nature in divinely ordained order disrupted by regicide.' },
              { term: 'dual-timeframe irony', definition: 'Dramatic technique setting a play in an earlier era (e.g., 1912) so a later audience (1945) sees characters’ blind confidence shattered by history.' },
              { term: 'contextual integration', definition: 'Weaving concise historical, social, or cultural insight organically into close textual analysis rather than bolting on standalone history paragraphs.' },
            ],
          },
          {
            title: 'Shifting Audiences: Contemporary vs Modern Reception',
            summary: 'Noticing how an original audience and a 21st-century audience respond differently demonstrates genuine critical maturity.',
            bullets: [
              '**Original vs modern response**: Jacobean spectators feared eternal damnation for regicide and viewed witches as real demonic agents; modern audiences often focus more heavily on psychological ambition, political tyranny, and gender pressure.',
              '**Postcolonial & Global English contexts**: in IGCSE prose/poetry from Africa, South Asia, or the Caribbean (e.g., Achebe, Walcott, Sujata Bhatt), linguistic blending and resistance to colonial education carry deep cultural pride and historical memory.',
              '**Avoiding anachronistic generalisations**: replace sweeping clichés (*"everyone in 1900 was sexist"*) with nuanced phrasing (*"prevailing patriarchal norms — increasingly challenged by suffragettes — framed..."*).',
            ],
            subHeading: 'Context as Question, Not Answer',
            subBullets: [
              'Great writers rarely just echo their era’s beliefs blindly — ask whether the text *challenges*, *satirises*, or *exposes cracks* in contemporary assumptions!',
            ],
            exampleHeading: 'Subversive Writer Stance',
            examples: [
              'Shakespeare’s Shylock or Othello forces Elizabethan spectators to confront uncomfortable prejudice inside their own society rather than simply validating stereotypes.',
            ],
            glossaryPills: [
              { term: 'anachronism', definition: 'Projecting modern attitudes or historical assumptions inaccurately onto an earlier period without nuance.' },
              { term: 'cultural reception', definition: 'How distinct historical or cultural audiences interpret a literary text differently across eras.' },
            ],
            memoryAid: 'Context Rule = Quote → Craft → Concise Context Link (15 words max!) → Deeper Meaning!',
            commonMistake: 'Writing a half-page biography of Shakespeare or Charles Dickens in your introduction — biographical trivia unrelated to the question earns zero marks.',
          },
        ],
        checklistPoints: [
          'Embed historical and cultural context concisely inside textual analysis rather than bolting on standalone history paragraphs.',
          'Analyse dual-timeframe dramatic irony and how writers actively question contemporary norms.',
          'Contrast original historical audience reactions with modern cultural reception without sweeping clichés.',
        ],
        mcqs: [
          {
            prompt: 'Why did J.B. Priestley deliberately set *An Inspector Calls* in 1912 while premiering it in 1945?',
            options: [
              'So post-WWII audiences would instantly recognise Arthur Birling’s complacent boasts ("Titanic unsinkable", "no war") as dangerously blind, discrediting selfish individualism',
              'Because Priestley forgot what year World War II ended',
              'To prove capitalist optimism was 100% accurate',
              'To eliminate dramatic irony from Act 1',
            ],
            correctIndex: 0,
            explanation: 'Dual-timeframe irony lets historical hindsight dismantle Birling’s authority before the Inspector even rings the doorbell.',
          },
          {
            prompt: 'Which sentence demonstrates Band 8 "integrated context" rather than weak "bolted-on history"?',
            options: [
              'The tempestuous storm shaking Scotland right after Duncan’s murder embodies the shattered Great Chain of Being, horrifying Jacobean spectators who viewed regicide as cosmic sacrilege.',
              'Shakespeare lived during King James I’s reign from 1603 to 1625 and King James wrote a book about witches.',
              'Everyone in the past was very religious and believed in ghosts.',
              'Macbeth was written a long time ago when people had swords.',
            ],
            correctIndex: 0,
            explanation: 'Anchoring the Jacobean worldview directly to the text’s storm imagery shows *why* the craft gripped audiences.',
          },
          {
            prompt: 'Why should literature essays avoid sweeping statements like "All Victorians believed women should obey silently"?',
            options: [
              'Generalising an entire era erases active contemporary resistance (such as suffragettes and bold novelists like Brontë) and weakens critical nuance',
              'Context should never be mentioned in literature exams',
              'Victorian society had total gender equality',
              'Examiners prefer vague clichés over precise phrasing',
            ],
            correctIndex: 0,
            explanation: 'Nuanced phrasing ("dominant patriarchal expectations, increasingly contested by reformers...") proves mature historical judgement.',
          },
        ],
        multiSelect: {
          prompt: 'Select TWO valid ways historical context enriches close reading in Cambridge IGCSE 0475 essays.',
          options: [
            'Explaining why a specific metaphor, superstition, or social title carried acute tension for original audiences',
            'Comparing how original spectators versus contemporary audiences might respond differently to a character’s defiance',
            'Inserting a full biographical summary of the author’s parents and birthplace',
            'Replacing close quotation analysis with historical timeline dates',
          ],
          correctIndices: [0, 1],
          explanation: 'Context is a spotlight aimed at the text — never a substitute for close reading.',
        },
        fillBlank: {
          prompt: 'Complete the context-integration terminology.',
          segments: ['Setting a play decades earlier so audiences see a character’s arrogance shattered by history uses ', ', while projecting modern values clumsily onto the past risks ', '.'],
          wordBank: ['dual-timeframe irony', 'anachronism', 'soliloquy', 'blank verse'],
          answers: ['dual-timeframe irony', 'anachronism'],
          explanation: 'Historical precision paired with sharp textual focus keeps context tight and impactful.',
        },
        flashcards: [
          { front: 'How does the Gunpowder Plot (1605) illuminate *Macbeth*’s Porter scene?', backBullets: ['The Porter jokes darkly about an "equivocator" committing treason — echoing Jesuit Henry Garnet’s 1606 treason trial fresh in Jacobean audiences’ minds.'] },
          { front: 'Why is authorial biography usually weak as context?', backBullets: ['Knowing an author’s childhood dates rarely explains *how* a metaphor or stage direction works.', 'Focus on ideological, social, and literary conventions shaping the text instead.'] },
          { front: 'How do postcolonial poets use bilingual vocabulary contextually?', backBullets: ['Weaving mother-tongue words into English asserts cultural sovereignty and resists colonial erasure (e.g., Sujata Bhatt’s *Search for My Tongue*).'] },
          { front: 'What quick ratio keeps context balanced in a 0475 essay?', backBullets: ['~85–90% close reading of language, structure, and personal response; ~10–15% seamlessly woven contextual lighting.'] },
          { front: 'What question prevents passive contextual description?', backBullets: ['Ask: "Does this writer *endorse*, *satirise*, or *complicate* their era’s values through this exact quote?"'] },
        ],
        examStimulus: 'In *An Inspector Calls* (written 1945, set 1912), wealthy factory owner Arthur Birling dismisses warnings of European war as "fiddlesticks" and mocks collective responsibility as "community and all that nonsense".',
        examParts: [
          {
            label: '(a)',
            prompt: 'Analyse how Priestley combines colloquial diction and dual-timeframe context here to undermine Birling for his 1945 audience. [4 marks]',
            marks: 4,
            modelAnswer: 'Priestley deploys dismissive, patronising diction ("fiddlesticks", "all that nonsense") to characterise Birling’s arrogant capitalist complacency before the Inspector arrives. Crucially, by setting these boasts in 1912 for a 1945 audience who had just survived two devastating world wars and the Great Depression, Priestley weaponises dual-timeframe dramatic irony — immediately exposing Birling’s judgement as catastrophically foolish and priming spectators to embrace the Inspector’s socialist call for shared responsibility.',
            markPoints: [
              { description: 'Close lexical analysis of Birling’s dismissive diction ("fiddlesticks" / "nonsense")', keywords: ['fiddlesticks', 'nonsense', 'dismissive', 'arrogant'] },
              { description: 'Integrated 1912 vs 1945 dual-timeframe dramatic irony (World Wars / hindsight)', keywords: ['1912', '1945', 'dramatic irony', 'world wars'] },
              { description: 'Audience effect undermining Birling’s authority early', keywords: ['audience', 'foolish', 'undermining', 'exposing'] },
              { description: 'Link to Priestley’s wider thematic message (collective responsibility)', keywords: ['priestley', 'responsibility', 'capitalist', 'socialist'] },
            ],
          },
        ],
      },
      {
        id: 'iglit-5-3',
        code: '5.3',
        slug: '5.3-modern-drama-subtext-stage-directions-and-tension',
        title: 'Modern Drama Craft: Dialogue, Subtext, Stage Directions & Tension',
        readingMinutes: 11,
        videoTitle: 'Mastering Drama & Literature Exam Technique (Paper 1 & 3)',
        youtubeId: 'PhA4a_jHiMg',
        videoChannel: 'Mr Bruff',
        videoDuration: '08:45',
        courseMatchSummary: '3 of 3 sections match Cambridge IGCSE Literature in English (0475 Paper 3)',
        cards: [
          {
            title: 'Reading Stage Directions, Lighting & Sound Cues Like Poetry',
            summary: 'Modern playwrights embed symbolic meaning inside lighting shifts, domestic props, pauses, and doorbells.',
            bullets: [
              '**Lighting & atmosphere**: in *An Inspector Calls*, lighting changes explicitly from *"pink and intimate"* (cosy bourgeois self-deception) to *"brighter and harder"* (harsh courtroom interrogation) the instant Inspector Goole enters!',
              '**Sound & offstage disruption**: a sharp front doorbell cutting off Birling’s speech mid-sentence (*"a man has to mind his own business — [Sharp ring]"*) acts as a theatrical moral verdict.',
              '**Domestic props & proxemics**: props (engagement ring, photograph, torn letter) and physical distance between characters (**proxemics**) visualise shifting power and guilt.',
            ],
            subHeading: 'Dialogue Subtext & Interruptions',
            subBullets: [
              'Track *who interrupts whom*, *who falls abruptly silent*, and *who hides behind polite small talk* — dramatic tension often peaks in what characters refuse to say aloud.',
            ],
            exampleHeading: 'Close Reading an Italicised Cue',
            examples: [
              'Notice the stage direction *"(uneasily)"* or *"(cutting in massively)"* — adverbs chosen by the playwright dictate actor physicality and reveal crumbling confidence.',
            ],
            glossaryPills: [
              { term: 'proxemics', definition: 'Meaningful use of physical spacing, closeness, or separation between actors onstage to dramatise intimacy, dominance, or alienation.' },
              { term: 'stage business', definition: 'Small purposeful physical actions (pouring tea, pacing, fidgeting with a ring) revealing inner character tension alongside dialogue.' },
              { term: 'subtext', definition: 'Underlying unspoken emotions, guilt, or power struggles hidden beneath characters’ surface words.' },
            ],
          },
          {
            title: 'Building Dramatic Climax, Entrances & Cliffhanger Curtains',
            summary: 'Structural timing of entrances, exits, and Act endings keeps audiences gripped.',
            bullets: [
              '**Strategic entrances & exits**: removing a character right before a devastating revelation (e.g., Eric’s uneasy exits; Sheila confronting Gerald alone) isolates guilt onstage.',
              '**Act-end cliffhangers**: closing Act 1 on the Inspector’s calm *"Well?"* or closing the play with the ringing telephone leaves spectators suspended in moral shock.',
              '**Contrasting generations or classes**: pitting rigid older characters against guilt-stricken younger characters dramatises whether society can change.',
            ],
            subHeading: 'Exam Pay-Off: Linking Moment to Whole Play',
            subBullets: [
              'In extract-based drama questions, analyse the printed scene’s live stagecraft deeply first, then show how its tension echoes or reverses earlier/later turning points.',
            ],
            exampleHeading: 'Theatrical Climax: The Final Phone Ring',
            examples: [
              'Just as the older Birlings laugh off the Inspector as a hoax, the final phone call announcing a real inspector is on his way shatters their smug relief in one electrifying second.',
            ],
            glossaryPills: [
              { term: 'dramatic tension', definition: 'Heightened audience anticipation, dread, or suspense engineered through pacing, concealed secrets, interruptions, and staged conflict.' },
              { term: 'coup de théâtre', definition: 'Sudden startling theatrical twist or revelation (such as the final phone call in *An Inspector Calls*) overturning character assumptions.' },
            ],
            memoryAid: 'Modern Drama S.P.L.I.T.: Subtext, Props/Proxemics, Lighting/Sound, Interruptions, Timing of Entrances/Exits!',
            commonMistake: 'Skipping italicised stage directions when quoting from a drama passage — those italicized instructions are deliberate artistic choices by the playwright!',
          },
        ],
        checklistPoints: [
          'Quote and close-read italicised stage directions (lighting, sound cues, props, proxemics) alongside spoken dialogue.',
          'Analyse interruptions, pauses, and unspoken subtext as engines of dramatic tension.',
          'Evaluate how entrances, exits, and Act-end twists structure audience engagement across the whole play.',
        ],
        mcqs: [
          {
            prompt: 'Why does J.B. Priestley instruct stage lighting to shift from "pink and intimate" to "brighter and harder" upon Inspector Goole’s arrival?',
            options: [
              'To symbolise visually the shattering of the Birlings’ rose-tinted bourgeois complacency under harsh moral interrogation',
              'Because the dining room bulb accidentally burned out',
              'To make the audience feel relaxed and sleepy',
              'To signal that the play is shifting into a lighthearted romance',
            ],
            correctIndex: 0,
            explanation: 'Visual lighting transformation immediately tells spectators that comfortable illusion has ended and judgement has begun.',
          },
          {
            prompt: 'What does the theatrical term "proxemics" refer to when analysing a drama scene?',
            options: [
              'The deliberate physical distance, positioning, and movement between actors onstage communicating power, intimacy, or hostility',
              'The rhyme scheme of a Shakespearean sonnet',
              'The publication date of the first edition',
              'The total word count of Act 1',
            ],
            correctIndex: 0,
            explanation: 'Proxemics turns physical space onstage into silent emotional storytelling.',
          },
          {
            prompt: 'Why is a sudden offstage doorbell interrupting a boasting character mid-sentence such an effective stagecraft device?',
            options: [
              'The sharp acoustic interruption acts as dramatic irony cutting through arrogance right as accountability arrives',
              'It shows the actor forgot the rest of the speech',
              'It eliminates tension by pausing the plot',
              'It replaces the need for character dialogue',
            ],
            correctIndex: 0,
            explanation: 'Timed sound cues create instant theatrical impact without needing an explanatory narrator.',
          },
        ],
        multiSelect: {
          prompt: 'Select TWO stagecraft details candidates should actively close-read in modern drama extracts.',
          options: [
            'Italicised adverbs, lighting changes, sound cues, and props revealing hidden character anxiety',
            'Dialogue interruptions, dashes, silences, and physical spacing (proxemics) shifting power onstage',
            'Page numbers printed in the top margin of the exam booklet',
            'Ignoring stage directions completely because only spoken nouns count',
          ],
          correctIndices: [0, 1],
          explanation: 'Integrating visual, auditory, and verbal cues shows true command of drama as a live art form.',
        },
        fillBlank: {
          prompt: 'Complete the modern drama craft vocabulary.',
          segments: ['Physical spacing between actors onstage communicating power or alienation is ', ', while a shocking closing theatrical twist overturning assumptions is a ', '.'],
          wordBank: ['proxemics', 'coup de théâtre', 'anachronism', 'blank verse'],
          answers: ['proxemics', 'coup de théâtre'],
          explanation: 'Using precise theatrical vocabulary elevates Paper 3 drama analysis effortlessly.',
        },
        flashcards: [
          { front: 'How does stage business reveal subtext?', backBullets: ['Small fidgets (twisting a ring, avoiding eye contact, refilling a glass) betray nerves or guilt even when words claim calm innocence.'] },
          { front: 'What effect do dashes and ellipses create in modern dramatic dialogue?', backBullets: ['Dashes signal abrupt cutting-in or dominance; ellipses mark uneasy hesitation, trail-off, or unspoken dread.'] },
          { front: 'Why are Act-end cliffhangers (like Sheila’s gasp or the Inspector’s "Well?") vital structurally?', backBullets: ['Suspend the audience on peak tension during intervals, forcing reflection on moral culpability.'] },
          { front: 'How does a claustrophobic single-room set intensify modern drama?', backBullets: ['Traps conflicting family members inside one pressure cooker with nowhere to hide from escalating truth.'] },
          { front: 'What is the difference between a tragic hero and a mouthpiece character like Inspector Goole?', backBullets: ['Tragic heroes evolve and fall via hamartia; mouthpiece figures embody the playwright’s moral conscience catalyysing others’ self-exposure.'] },
        ],
        examStimulus: 'Stage direction: "(The warm chandelier dims to stark white overhead light. He grips the table edge, refusing to meet his daughter’s eyes.) \'I did what any sensible businessman would do.\'"',
        examParts: [
          {
            label: '(a)',
            prompt: 'Analyse how lighting, stage business, and subtext interact here to expose the speaker’s guilt to an audience. [4 marks]',
            marks: 4,
            modelAnswer: 'The abrupt shift from warm chandelier glow to "stark white overhead light" transforms the domestic room into an unforgiving interrogation space, stripping away cosy self-deception visually. Simultaneously, the defensive corporate euphemism ("any sensible businessman") is betrayed by telling stage business — gripping the table edge and avoiding his daughter’s gaze — exposing intense unspoken subtext of shame and crumbling moral authority directly to the audience.',
            markPoints: [
              { description: 'Lighting contrast ("warm" → "stark white") creating courtroom/exposure mood', keywords: ['lighting', 'stark white', 'interrogation', 'stripping'] },
              { description: 'Stage business / physical avoidance (gripping table, refusing eye contact)', keywords: ['stage business', 'gripping', 'eye contact', 'gaze'] },
              { description: 'Contrast between defensive spoken words and unspoken subtext of guilt/shame', keywords: ['subtext', 'shame', 'defensive', 'businessman'] },
              { description: 'Clear engagement with live audience response', keywords: ['audience', 'visually', 'authority'] },
            ],
          },
        ],
      },
    ],
  },
  {
    number: 6,
    title: 'Comparative Craft, Micro-Quotation Mastery & Band 8 Exam Technique',
    accentColor: '#4F46E5',
    cheatSummary: 'Embedding surgical micro-quotations, zooming into connotations and alternative readings, comparing poetry & prose structures, and managing timed Cambridge 0475 passage and discursive essays.',
    cheatHeading: 'Cambridge 0475 Band 8 Essay Craft Checklist',
    cheatPoints: [
      '4 Cambridge 0475 Assessment Objectives: AO1 (detailed textual knowledge & well-chosen quotes), AO2 (deeper themes & attitudes), AO3 (language, structure, form — HOW writers create effects), AO4 (sensitive, informed personal response!).',
      'Micro-quotation rule: embed 2–6 word phrases fluidly into your own sentence syntax, then zoom into ONE key verb/noun/metaphor AND explore a subtle alternative nuance.',
      'Comparative essays: compare BOTH texts in EVERY body paragraph around shared conceptual links ("While Poet A conveys grief through..., Poet B destabilises mourning via...") — never split into two isolated mini-essays!',
      'Timed 45-minute essay pacing: 5 min plan (Thesis + 4 conceptual points + embedded quotes), 37 min focused writing, 3 min check on precision verbs and question keywords.',
    ],
    cheatPitfalls: [
      'Avoid mechanical "P.E.E." signposting ("My point is... A quote that proves this is... This shows...") — fluent embedded prose sounds naturally analytical and hits Band 8.',
      'Never paraphrase a poem or extract line-by-line from start to finish without evaluating HOW imagery, structure, and voice shape emotional impact.',
      'Keep your personal response grounded in TEXTUAL EVIDENCE ("Movingly, the fragile cadence evokes...") — not vague personal diary remarks ("This reminds me of my dog").',
    ],
    subtopics: [
      {
        id: 'iglit-6-1',
        code: '6.1',
        slug: '6.1-embedding-micro-quotations-and-alternative-readings',
        title: 'Embedding Micro-Quotations, Connotations & Alternative Interpretations',
        readingMinutes: 11,
        videoTitle: 'How to Analyse Quotes Like a Top-Band Student (Alternative Interpretations)',
        youtubeId: 'zV7WypyLy2g',
        videoChannel: 'First Rate Tutors',
        videoDuration: '10:15',
        courseMatchSummary: '3 of 3 sections match Cambridge IGCSE Literature in English (0475 Papers 1–4)',
        cards: [
          {
            title: 'Surgical Micro-Quotation Embedding & Word-Level Zoom',
            summary: 'Short quotes stitched smoothly inside your own grammar double your analytical sharpness and speed.',
            bullets: [
              '**Embed, never drop**: fold 2–5 exact words directly into your sentence (*"Describing winter as a \'starved wolf\' animates cold into predatory malice..."*) rather than clunky standalone quote blocks.',
              '**Multi-layered word zoom**: unpack first the primary image, then probe a specific grammatical choice (active verb, harsh plosive, modal "must", diminutive suffix) to show intense engagement.',
              '**Exploring alternative readings**: top-band scripts test secondary shades of meaning (*"Yet simultaneously, \'starved\' invites unexpected pity for a creature driven by desperation..."*) — demonstrating Band 8 sophistication!',
            ],
            subHeading: 'Replacing Weak "Shows" With Precision Verbs',
            subBullets: [
              'Swap *"shows/makes"* for *evokes, crystallises, exposes, destabilises, intensifies, undercuts, dramatises* to signal mature critical voice.',
            ],
            exampleHeading: 'Band 5 vs Band 8 Micro-Analysis',
            examples: [
              'Band 5: "The quote \'iron sky\' shows the weather was grey and depressing." Band 8: "Forging the heavens into an \'iron sky\' compresses open air into unyielding metallic imprisonment, hinting that the speaker feels trapped beneath industrial indifference."',
            ],
            glossaryPills: [
              { term: 'embedded quotation', definition: 'Brief textual phrase integrated grammatically inside an analytical sentence to maintain fluent critical argument.' },
              { term: 'alternative interpretation', definition: 'Exploring a second plausible nuance or contrasting shade of meaning grounded directly in the text’s language.' },
              { term: 'lexical zoom', definition: 'Focusing tightly on one high-impact verb, noun, or modifier to unpack its connotations, tone, and thematic resonance.' },
            ],
          },
          {
            title: 'Sustaining an Informed Personal Response (AO4)',
            summary: 'Cambridge 0475 places special value on AO4 — genuine, perceptive personal engagement with how a text moves or challenges you.',
            bullets: [
              '**Evaluative adverbs**: weave crisp evaluative judgement naturally (*"poignantly", "chillingly", "ironically", "uncomfortably"*) without ever writing *"I think that..."* repeatedly.',
              '**Tracking reader shifting sympathy**: trace how a writer purposefully lures us into admiring or judging a character before flipping our sympathy later in the text.',
              '**Respecting complexity**: resist flattening rich characters or poems into simple "good vs evil" morals.',
            ],
            subHeading: 'Testing Every Paragraph for AO3 + AO4',
            subBullets: [
              'Check: Did I explain HOW the language/form works (AO3) AND WHY it impacts the reader/audience emotionally or intellectually (AO4)?',
            ],
            exampleHeading: 'AO4 Evaluative Phrasing',
            examples: [
              '"Most unsettlingly, the speaker’s polite composure throughout the confession forces the reader into uneasy complicity with his cruelty."',
            ],
            glossaryPills: [
              { term: 'personal response (AO4)', definition: 'Sensitive, independent critical judgement explaining how and why a writer’s craft moves, provokes, or unsettles a reader.' },
              { term: 'tone shift', definition: 'Deliberate pivot in emotional temperature or speaker attitude across a poem or prose passage.' },
            ],
            memoryAid: 'Band 8 Quote Drill: Embed 3 Words → Lexical Zoom → Second Alternative Shade → Reader Impact (AO4)!',
            commonMistake: 'Writing "Another interpretation is..." and then offering a random guess unsupported by the text — every secondary reading must stay anchored directly to connotations of the quoted word!',
          },
        ],
        checklistPoints: [
          'Embed concise 2–6 word quotations grammatically without clunky "A quote that shows this is..." framing.',
          'Perform word-level lexical zoom paired with textually grounded alternative interpretations.',
          'Convey perceptive personal response (AO4) through evaluative precision rather than casual opinion.',
        ],
        mcqs: [
          {
            prompt: 'Why does offering a textually grounded "alternative interpretation" of a key word or image boost Cambridge 0475 scores into Band 8?',
            options: [
              'It proves perceptive independent engagement with literary richness and ambiguity rather than mechanical one-note translation',
              'It shows the student cannot decide what the poem is literally about',
              'It allows students to avoid quoting exact textual words',
              'It replaces structural analysis completely',
            ],
            correctIndex: 0,
            explanation: 'Great literature deliberately layers competing shades of meaning; recognising that tension demonstrates mature reading.',
          },
          {
            prompt: 'Which sentence demonstrates seamless grammatical embedding of a micro-quotation?',
            options: [
              'By picturing memory as "rusted wire", the speaker hints that recollection both binds the past tightly and wounds anyone who touches it.',
              'A quote that proves this is "rusted wire". This shows memory hurts.',
              'The poet writes "My memory is like rusted wire stretching across the dark field of my mind forever" which means sadness.',
              'Memory is compared to wire in stanza three.',
            ],
            correctIndex: 0,
            explanation: 'Grammatically seamless embedding plus dual connotative zoom ("binds" + "wounds") exemplifies Band 8 prose.',
          },
          {
            prompt: 'How is Cambridge AO4 ("informed personal response") BEST demonstrated in an exam essay?',
            options: [
              'Through sharp evaluative adverbs and nuanced analysis of how the writer shifts reader sympathy, tension, and moral reflection',
              'By writing "I really liked this poem because it reminded me of last summer"',
              'By repeating "I personally feel" at the beginning of every sentence',
              'By summarising the entire plot without judgement',
            ],
            correctIndex: 0,
            explanation: 'AO4 rewards refined critical sensitivity rooted in the writer’s craft, never informal diary chat.',
          },
        ],
        multiSelect: {
          prompt: 'Select TWO habits that turn an average literary paragraph into a Band 8 analytical paragraph.',
          options: [
            'Replacing weak verbs ("shows") with precision verbs ("crystallises", "destabilises", "ironises") linked to embedded micro-quotes',
            'Probing both primary connotations and a secondary ironic or empathetic nuance within the same image',
            'Copying four-line block quotes followed by a one-line plot translation',
            'Using robotic P.E.E. labels ("My Point is... My Evidence is...") in every paragraph',
          ],
          correctIndices: [0, 1],
          explanation: 'Surgical lexical zoom, elevated analytical verbs, and layered nuance immediately signal top-band mastery.',
        },
        fillBlank: {
          prompt: 'Complete the top-band essay craft terms.',
          segments: ['Weaving a 2–5 word textual phrase seamlessly into your own syntax uses an ', ', while probing a second valid shade of meaning adds an ', '.'],
          wordBank: ['embedded quotation', 'alternative interpretation', 'proxemics', 'anachronism'],
          answers: ['embedded quotation', 'alternative interpretation'],
          explanation: 'Together these two techniques form the engine of Band 8 close reading.',
        },
        flashcards: [
          { front: 'Why should you zoom into single verbs as well as metaphors?', backBullets: ['Verbs drive energy, agency, and tone (e.g., "creeps" vs "marches" vs "shatters").', 'Often overlooked by mid-band students who only hunt similes!'] },
          { front: 'Give five evaluative adverbs that boost AO4 subtly.', backBullets: ['Poignantly, chillingly, ironically, unsettlingly, tenderly (also: starkly, defiantly, bitterly).'] },
          { front: 'How can you introduce an alternative nuance cleanly?', backBullets: ['"Yet simultaneously...", "On a darker level...", "Conversely, a more sympathetic reader might hear...".'] },
          { front: 'Why does "P.E.E." scaffolding hold back A* writers?', backBullets: ['Produces rigid, repetitive sentence rhythms; weaving embedded quotes, craft, and evaluation organically reads far more fluently.'] },
          { front: 'What is the maximum length a typical embedded quote should be?', backBullets: ['Usually 2–6 words — long enough to anchor analysis, short enough to zoom tightly into every word quoted.'] },
        ],
        examStimulus: 'Line of poetry: "Her laughter tinkled like cracked porcelain across the silent table."',
        examParts: [
          {
            label: '(a)',
            prompt: 'Write a concise Band 8 close-reading response embedding micro-quotations, zooming into lexical connotations, and offering an alternative nuance. [4 marks]',
            marks: 4,
            modelAnswer: 'Through the delicate yet unsettling simile "like cracked porcelain", the poet contrasts social elegance with hidden fragility: the light auditory verb "tinkled" evokes polite, brittle performance trying to fill the "silent table". Yet simultaneously, "cracked" carries poignant connotations of an old emotional fracture threatening to shatter completely — leaving the reader unsure whether her laughter masks forced bravery or quiet despair.',
            markPoints: [
              { description: 'Seamless embedded micro-quotations ("cracked porcelain", "tinkled", "silent table")', keywords: ['cracked porcelain', 'tinkled', 'silent table'] },
              { description: 'Lexical zoom unpacking delicacy/elegance vs fragility/fracture', keywords: ['fragility', 'brittle', 'fracture', 'shatter'] },
              { description: 'Alternative interpretation weighing competing motives (forced bravery vs despair)', keywords: ['simultaneously', 'bravery', 'despair', 'unsure'] },
              { description: 'Evaluative AO4 personal response phrasing ("unsettling", "poignant")', keywords: ['unsettling', 'poignant', 'reader'] },
            ],
          },
        ],
      },
      {
        id: 'iglit-6-2',
        code: '6.2',
        slug: '6.2-comparing-poetry-and-prose-structure-and-form',
        title: 'Comparing Poetry & Prose: Structure, Form & Shifting Perspectives',
        readingMinutes: 11,
        videoTitle: 'Comparative Poetry Analysis: Structure, Form & Genius Essay Moves',
        youtubeId: 'bFuRt5YrmE0',
        videoChannel: 'First Rate Tutors',
        videoDuration: '10:40',
        courseMatchSummary: '3 of 3 sections match Cambridge IGCSE Literature in English (0475 Papers 1 & 4)',
        cards: [
          {
            title: 'Integrated Point-by-Point Comparative Architecture',
            summary: 'Whenever comparing two poems or characters, weaving both texts together inside every paragraph creates sharp analytical synergy.',
            bullets: [
              '**Integrated comparison (Band 8)** vs **"Ping-pong / Block" essays (Band 4)**: never write half an essay on Text A then tack Text B onto the back! Build each paragraph around a **conceptual lens** (e.g., *Opening voice*, *Structural turning point*, *Closing ambiguity*) comparing Text A and Text B side-by-side.',
              '**Comparing FORM & STRUCTURE, not just themes**: move beyond *"Both poems are about memory"* to *"Whereas Poem A traps memory inside rigid rhyming quatrains, Poem B’s jagged free verse mirrors trauma resisting tidy control."*',
              '**Comparative connectives**: *Whereas, By contrast, Similarly, Yet more subversively, While both writers explore X, [Author B] pushes further by...*.',
            ],
            subHeading: 'Comparing Openings & Endings',
            subBullets: [
              'Placing two poems’ opening and closing lines directly alongside each other instantly reveals whether each writer moves toward consolation, bitterness, or unresolved irony.',
            ],
            exampleHeading: 'Conceptual Comparative Topic Sentence',
            examples: [
              '"While both poets harness natural imagery to convey loss, Poet A’s soothing autumnal cadence seeks gentle acceptance, whereas Poet B’s violent storm verbs refuse comfort entirely."',
            ],
            glossaryPills: [
              { term: 'integrated comparison', definition: 'Structuring comparative essays conceptually so both texts are analysed and contrasted together inside every body paragraph.' },
              { term: 'formal contrast', definition: 'Comparing how two writers’ choices of poetic form, metre, narrative perspective, or structure produce divergent emotional effects.' },
              { term: 'volta', definition: 'Structural turning point in a poem where tone, perspective, or argument shifts decisively.' },
            ],
          },
          {
            title: 'Analysing Prose & Poetry Structure Beyond Imagery',
            summary: 'Candidates routinely forget structure — yet noticing pacing, shifts, and architectural framing immediately elevates AO3.',
            bullets: [
              '**Poetic structural levers**: stanza length shifts, rhyme tightening or breaking, enjambment vs end-stopping, refrain altered on its final return, and circular closures.',
              '**Prose structural levers**: chapter/paragraph pacing, flashbacks (*analepsis*), foreshadowing (*prolepsis*), shifting narrative distance, and climactic silence.',
              '**Link structure to theme**: structure is never decorative — a shrinking final stanza mimics fading voice; a sudden flashback reveals how the past hijacks the present.',
            ],
            subHeading: 'Checking Form-Content Synergy',
            subBullets: [
              'Always ask: *"Does the form HARMONISE with the speaker’s feelings (chaotic free verse for grief), or CREATE IRONIC TENSION against them (cheerful nursery rhythm for war horror)?"*',
            ],
            exampleHeading: 'Form-Content Irony',
            examples: [
              'Wrapping dark social satire inside bouncy ballad metre sharpens discomfort precisely because the jaunty rhythm jars against grim subject matter.',
            ],
            glossaryPills: [
              { term: 'analepsis', definition: 'Narrative flashback interrupting present chronology to illuminate a character’s haunting past.' },
              { term: 'form-content tension', definition: 'Deliberate ironic clash between a text’s orderly or lighthearted poetic form and its troubling, painful subject matter.' },
            ],
            memoryAid: 'Compare HOW, Not Just WHAT: Voice + Form/Structure + Turning Point + Closing Cadence!',
            commonMistake: 'Writing "Both poems use metaphors and enjambment" as a surface similarity — always specify *how* the two writers deploy similar techniques toward contrasting emotional effects.',
          },
        ],
        checklistPoints: [
          'Organise comparative responses conceptually with both texts woven inside every body paragraph.',
          'Compare poetic form, stanza architecture, prose pacing, and narrative shifts alongside imagery.',
          'Diagnose whether form harmonises with content or creates deliberate ironic tension.',
        ],
        mcqs: [
          {
            prompt: 'Why is an "integrated conceptual comparison" far stronger than writing two separate mini-essays on Text A followed by Text B?',
            options: [
              'Comparing both writers’ craft side-by-side inside every paragraph reveals sharp contrasts in form, tone, and effect continuously',
              'It avoids mentioning either poem’s structure',
              'It requires quoting only one of the two poems',
              'It guarantees shorter essays with less analysis',
            ],
            correctIndex: 0,
            explanation: 'Integrated comparison foregrounds active critical dialogue between texts from introduction to conclusion.',
          },
          {
            prompt: 'What creates "form-content tension" in a poem?',
            options: [
              'A deliberate ironic clash between an orderly, upbeat, or traditional poetic form and disturbing, tragic subject matter',
              'Using free verse with zero punctuation for a chaotic storm',
              'Writing an essay without paragraphs',
              'Forgetting to identify the poem’s narrator',
            ],
            correctIndex: 0,
            explanation: 'Contrasting jaunty rhythm or polite sonnet symmetry against trauma or cruelty generates piercing irony.',
          },
          {
            prompt: 'Which prose structural term describes an abrupt flashback pulling past trauma into present narration?',
            options: [
              'Analepsis',
              'Volta',
              'Proxemics',
              'Blank verse',
            ],
            correctIndex: 0,
            explanation: 'Analepsis (flashback) and prolepsis (flash-forward/foreshadowing) control chronological tension in prose fiction.',
          },
        ],
        multiSelect: {
          prompt: 'Select TWO strong structural features worth analysing in poetry or prose essays.',
          options: [
            'How a recurring refrain changes slightly on its final appearance to signal emotional transformation',
            'How shifting from long flowing sentences into a stark one-line paragraph isolates a moment of shock',
            'Counting the exact total number of letters in stanza one',
            'Noting that both texts are printed in black ink',
          ],
          correctIndices: [0, 1],
          explanation: 'Meaningful architectural shifts directly express shifting psychology and thematic development.',
        },
        fillBlank: {
          prompt: 'Complete the comparative and structural literature terms.',
          segments: ['Comparing both texts side-by-side inside every conceptual paragraph uses ', ', while inserting an abrupt flashback into present prose narration uses ', '.'],
          wordBank: ['integrated comparison', 'analepsis', 'coup de théâtre', 'lexicon'],
          answers: ['integrated comparison', 'analepsis'],
          explanation: 'Structural awareness separates insightful literary critics from surface plot summarisers.',
        },
        flashcards: [
          { front: 'How can you upgrade "Both poems use rhyme" into a Band 8 comparative sentence?', backBullets: ['"Whereas Poem A’s tight heroic couplets enforce icy emotional restraint, Poem B’s jarring half-rhymes enact unresolved grief."'] },
          { front: 'What is *prolepsis* in prose structure?', backBullets: ['Flash-forward or explicit narrative foreshadowing hinting at future doom ("Little did she know...").', 'Charges ordinary present moments with poignant dramatic irony.'] },
          { front: 'Why compare two texts’ closing lines directly?', backBullets: ['Endings crystallise each writer’s final philosophical stance — e.g., comforting closure vs haunting open ambiguity.'] },
          { front: 'What happens when a poet alters a refrain slightly at the end of a poem?', backBullets: ['Breaks expected repetition to register irreversible emotional change, irony, or awakening.'] },
          { front: 'Give three high-impact comparative connectors.', backBullets: ['"Whereas...", "More subversively, [Author B]...", "While both writers interrogate X, [Author A] contrasts sharply by...".'] },
        ],
        examStimulus: 'Poem A explores childhood loss through four strict ABAB rhyming quatrains ending in peaceful acceptance; Poem B explores loss through jagged unrhymed free verse ending mid-question.',
        examParts: [
          {
            label: '(a)',
            prompt: 'Write a concise integrated comparative paragraph analysing how each poet’s structural and formal choices shape contrasting portrayals of grief. [4 marks]',
            marks: 4,
            modelAnswer: 'While both poets confront childhood loss, their contrasting formal architecture produces sharply divergent portrayals of grief. Poet A contains sorrow inside four regular ABAB quatrains, whose predictable cadence mirrors deliberate emotional order and gently guides the speaker toward peaceful acceptance. By contrast, Poet B rejects rhyming containment altogether: jagged free verse physically enacts fractured memory, while ending abruptly mid-question denies comforting closure — suggesting that for this speaker, grief remains raw, unanswerable, and ongoing.',
            markPoints: [
              { description: 'Integrated comparison weaving both poets inside one cohesive paragraph', keywords: ['while both', 'by contrast', 'divergent', 'poet a', 'poet b'] },
              { description: 'Analyses Poem A’s regular ABAB quatrains enacting containment/order/acceptance', keywords: ['quatrains', 'order', 'cadence', 'acceptance'] },
              { description: 'Analyses Poem B’s jagged free verse and mid-question ending refusing closure', keywords: ['free verse', 'fractured', 'closure', 'mid-question'] },
              { description: 'Links structural craft directly to contrasting emotional meanings of grief', keywords: ['grief', 'raw', 'unanswerable', 'ongoing'] },
            ],
          },
        ],
      },
      {
        id: 'iglit-6-3',
        code: '6.3',
        slug: '6.3-timed-exam-mastery-passage-and-discursive-essays',
        title: 'Timed Exam Mastery: Planning Passage & Discursive Essays (0475 Papers 1–4)',
        readingMinutes: 10,
        videoTitle: 'Final Strategy & Timing Mastery for Literature Exams (Papers 1–4)',
        youtubeId: 'pRnj-paJA2g',
        videoChannel: 'Mr Bruff',
        videoDuration: '08:50',
        courseMatchSummary: '3 of 3 sections match Cambridge IGCSE Literature in English (0475 Papers 1–4)',
        cards: [
          {
            title: 'Passage-Based vs Discursive Essay Strategy (45 Minutes Each)',
            summary: 'Cambridge 0475 gives you a choice on set texts: knowing how to execute both passage and whole-text essays maximises your score.',
            bullets: [
              '**Passage-Based Question (b) — Extract First!**: keep **~75–80%** tightly anchored in microscopic close reading of the printed extract (beginning → middle → turning point → close), reserving **~20–25%** for crisp structural links to how this moment pivots or echoes the wider text.',
              '**Discursive Whole-Text Question (a)**: pick 4–5 pivotal moments spanning the whole text (early, midpoint, climax, resolution) organised by **conceptual idea**, NOT chronological plot retelling, with memorised 2–5 word micro-quotes for closed-book exams.',
              '**Unseen Paper 4 (1 hr 15 min)**: spend a full **12–15 minutes** annotating before writing; answer the guiding bullet prompts organically inside a flowing thesis-driven essay (never write bulleted lists!).',
            ],
            subHeading: 'Deconstructing Command Words',
            subBullets: [
              '"How does the writer vividly convey..." → focus heavily on **methods & emotional impact**; "To what extent do you sympathise with..." → construct a **balanced evaluative debate** weighing flaws against pathos!',
            ],
            exampleHeading: '5-Minute Closed-Book Plan',
            examples: [
              'Thesis (1 sentence) + 4 Conceptual Paragraphs [Topic idea + 2 micro-quotes + 1 craft/structural method + 1 nuanced shift] → eliminates writer’s block and keeps timing bulletproof.',
            ],
            glossaryPills: [
              { term: 'passage-based essay', definition: 'Literature exam response anchoring 75–80% in intensive close reading of a printed extract while linking concisely to whole-text architecture.' },
              { term: 'discursive essay', definition: 'Whole-text analytical argument addressing a thematic or character prompt conceptually across pivotal moments of the work.' },
              { term: 'conceptual topic sentence', definition: 'Paragraph opener asserting an arguable literary idea about the writer’s craft rather than announcing the next plot event.' },
            ],
          },
          {
            title: 'Memorising Smart Quotes & Bulletproofing Your Conclusion',
            summary: 'You do NOT need to memorise 100 long quotes — 12–15 versatile micro-quotes per text cover almost every possible exam question!',
            bullets: [
              '**Multi-purpose micro-quotes**: select 12–15 short, imagery-rich quotes per set text that simultaneously illuminate **character, theme, conflict, AND language/form** (e.g., Macbeth’s *"full of scorpions is my mind"* works for guilt, masculinity, marriage breakdown, and animal imagery!).',
              '**Opening thesis without fluff**: skip *"In this essay I will discuss..."* — answer the prompt directly in 2 crisp sentences stating your overarching line of argument.',
              '**Resonant conclusion**: weigh your competing strands into a decisive 3-sentence final judgement illuminating the writer’s lasting emotional or thematic impact.',
            ],
            subHeading: 'Time Allocation Audit (45-Min Essay)',
            subBullets: [
              'Minutes 0–5: Plan thesis + 4 conceptual points; Minutes 5–42: Intro + 4 rich body paragraphs + sharp conclusion; Minutes 42–45: Verify spellings of author/characters, quotation marks, and clear topic links.',
            ],
            exampleHeading: 'Versatile Quote Audit',
            examples: [
              'One crisp quote like *"We are members of one body"* (*An Inspector Calls*) unlocks themes of socialism, Christian biblical echo, collective responsibility, and structural contrast against Birling.',
            ],
            glossaryPills: [
              { term: 'versatile micro-quote', definition: 'Short, high-imagery memorised phrase flexible enough to illuminate multiple themes, characters, and linguistic methods across varied prompts.' },
              { term: 'evaluative verdict', definition: 'Decisive, nuanced closing judgement weighing competing sides of a prompt ("To what extent...") rather than repeating earlier points.' },
            ],
            memoryAid: '45-Min Exam Split = 5 Plan + 37 Write (Intro + 4 Conceptual Paragraphs + Verdict) + 3 Proofread!',
            commonMistake: 'Writing a whole-text essay on a Passage Question while barely quoting the printed extract — in passage questions, examiners expect forensic engagement with the exact passage printed on the paper!',
          },
        ],
        checklistPoints: [
          'Allocate ~75–80% of passage essays to intense close reading of the printed extract plus crisp whole-text links.',
          'Plan 4–5 conceptual paragraphs with versatile micro-quotes within 5 minutes before drafting.',
          'Answer evaluative prompts ("To what extent...") with balanced debate culminating in a sharp final verdict.',
        ],
        mcqs: [
          {
            prompt: 'In a Cambridge IGCSE 0475 passage-based question, what balance between printed extract and wider text earns top marks?',
            options: [
              'Roughly 75–80% forensic close reading of the printed passage paired with concise, purposeful links to the rest of the text',
              '10% on the printed extract and 90% retelling other chapters from memory',
              'Ignoring the printed passage entirely to recite memorised notes',
              'Retelling the printed extract line by line with zero language analysis',
            ],
            correctIndex: 0,
            explanation: 'Passage questions specifically test close reading of the printed moment alongside awareness of its place in the whole work.',
          },
          {
            prompt: 'Why is memorising 12–15 "versatile micro-quotes" smarter than trying to memorise 60 long sentences for closed-book exams?',
            options: [
              'Short imagery-rich phrases flex across multiple themes, characters, and craft points while embedding naturally for deep lexical zoom',
              'Cambridge examiners deduct marks for quoting more than five words',
              'Short quotes eliminate the need to understand the plot',
              'Long quotes are never permitted in literature essays',
            ],
            correctIndex: 0,
            explanation: 'High-yield micro-quotes maximise recall accuracy under timed pressure while driving deeper word-level analysis.',
          },
          {
            prompt: 'How should a candidate approach the guiding bullet prompts on Cambridge 0475 Paper 4 (Unseen Poetry/Prose)?',
            options: [
              'Use them as supportive scaffolding woven seamlessly into a flowing thesis-driven analytical essay',
              'Write three disconnected bullet-point fragments instead of paragraphs',
              'Ignore the poem’s title and closing stanza completely',
              'Spend 40 minutes annotating and only 15 minutes writing',
            ],
            correctIndex: 0,
            explanation: 'Paper 4 guiding bullets help orient reading, yet top marks require a cohesive, continuous personal argument.',
          },
        ],
        multiSelect: {
          prompt: 'Select TWO disciplined exam habits that protect top marks across timed 45-minute Literature essays.',
          options: [
            'Spending 5 focused minutes planning a conceptual thesis and 4–5 structured paragraphs before writing',
            'Checking exact spellings of author/character names and ensuring every paragraph answers the prompt’s exact command words',
            'Starting with "In this essay I am going to write about..." followed by Act 1 plot summary',
            'Spending 35 minutes on paragraph 1 and rushing the conclusion in one incomplete phrase',
          ],
          correctIndices: [0, 1],
          explanation: 'Brief planning and clean time pacing guarantee every essay finishes with balanced depth and a decisive verdict.',
        },
        fillBlank: {
          prompt: 'Complete the timed Literature exam strategies.',
          segments: ['Opening every body paragraph with an arguable claim about the writer’s craft uses a ', ', while closing an evaluative prompt with a nuanced final judgement delivers an ', '.'],
          wordBank: ['conceptual topic sentence', 'evaluative verdict', 'analepsis', 'proxemics'],
          answers: ['conceptual topic sentence', 'evaluative verdict'],
          explanation: 'Sharp conceptual signposts plus an authoritative closing verdict keep essays disciplined from start to finish.',
        },
        flashcards: [
          { front: 'How much time should you spend annotating on Unseen Paper 4 (75 mins)?', backBullets: ['12–15 thorough minutes reading twice, tracking title, volta, tone shifts, and circling 8–10 rich micro-quotes.', 'Leaves a full 60 minutes to craft a polished Band 8 essay.'] },
          { front: 'How do you handle a "To what extent do you sympathise with..." prompt?', backBullets: ['Weigh BOTH reasons the writer provokes moral condemnation AND moments generating tragic pathos or vulnerability, concluding with a clear weighed stance.'] },
          { front: 'What should you cut out of essay introductions immediately?', backBullets: ['Cut bland filler ("In this essay I will explore...", "Shakespeare was born in 1564...").', 'Open directly with a crisp conceptual thesis answering the exact prompt.'] },
          { front: 'What is the danger of running out of time before the ending of a passage?', backBullets: ['Missing the passage’s closing turning point or final line loses rich structural AO3 marks — pace 4 paragraphs evenly across the extract!'] },
          { front: 'Give an example of a versatile micro-quote and 3 themes it unlocks.', backBullets: ['Macbeth: "full of scorpions is my mind" → psychological guilt, inner torment/insomnia, alienation from Lady Macbeth, and venomous animal imagery.'] },
        ],
        examStimulus: 'Prompt: "To what extent does the writer make you feel sympathy for this flawed protagonist?"',
        examParts: [
          {
            label: '(a)',
            prompt: 'Outline a 4-point Band 8 essay plan explaining how you would structure a balanced, evaluative response without sliding into plot summary. [4 marks]',
            marks: 4,
            modelAnswer: 'First, open with a nuanced conceptual thesis arguing the writer balances sharp moral critique of the protagonist’s pride against poignant glimpses of inner vulnerability. Second, dedicate two conceptual body paragraphs to moments alienating the reader (using harsh diction, dramatic irony, or selfish dialogue) and two contrasting paragraphs to craft choices generating pathos (intimate soliloquy/first-person grief, hostile social pressures, or tragic self-recognition). Third, weave versatile embedded micro-quotations and structural shifts throughout rather than narrating chronologically, closing with an evaluative verdict weighing moral culpability against human tragedy.',
            markPoints: [
              { description: 'Nuanced opening conceptual thesis balancing critique and sympathy', keywords: ['thesis', 'nuanced', 'balances', 'vulnerability'] },
              { description: 'Conceptual body balance weighing alienating flaws against pathos-inducing craft', keywords: ['alienating', 'pathos', 'dramatic irony', 'soliloquy'] },
              { description: 'Emphasis on embedded micro-quotations & structural shifts over chronological plot summary', keywords: ['micro-quotations', 'structural', 'chronologically'] },
              { description: 'Decisive closing evaluative verdict answering "to what extent"', keywords: ['verdict', 'evaluative', 'culpability', 'tragedy'] },
            ],
          },
        ],
      },
    ],
  },
];

const EXTRA_BUILT = buildAuthoredModule('iglit-ext', IGCSE_LIT_EXTRA_SPEC, {
  startingExamNumber: 9,
});

export const IGCSE_LIT_EXTRA_TOPICS = EXTRA_BUILT.topics;
export const IGCSE_LIT_EXTRA_NOTES = EXTRA_BUILT.notes;
export const IGCSE_LIT_EXTRA_QUIZZES = EXTRA_BUILT.quizzes;
export const IGCSE_LIT_EXTRA_FLASHCARDS = EXTRA_BUILT.flashcards;
export const IGCSE_LIT_EXTRA_EXAMS = EXTRA_BUILT.examPractice;
export const IGCSE_LIT_EXTRA_CHEAT_SHEETS = EXTRA_BUILT.cheatSheets;
export const IGCSE_LIT_EXTRA_KEY_TERMS = EXTRA_BUILT.keyTerms;
