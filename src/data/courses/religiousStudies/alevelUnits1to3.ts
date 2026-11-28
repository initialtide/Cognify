import { AuthoredTopicSpec } from '../shared/cieCourseBuilder';

export const ALEVEL_RS_UNITS_1_TO_3: AuthoredTopicSpec[] = [
  {
    number: 1,
    title: 'AS Paper 1 — The Four Gospels: Synoptic Problem, Kingdom & Christology',
    accentColor: '#7C3AED',
    cheatSummary: 'Synoptic Problem (Two-Source/Four-Source Hypothesis: Markan priority, Q, M, L), redaction criticism, Mark’s Messianic Secret and suffering Messiah, Matthew’s Torah fulfilment, Luke’s inclusion of outcasts, and John’s High Christology.',
    cheatHeading: 'Paper 1 The Four Gospels Core Synthesis (CIE 9484)',
    cheatPoints: [
      'Synoptic Problem: Matthew, Mark, and Luke share striking verbatim phrasing ("triple tradition"); mainstream **Four-Source Hypothesis** (Streeter) proposes Markan priority (~65–70 CE) + hypothetical sayings source **Q** + unique Matthew (**M**) and Luke (**L**) material.',
      'Mark’s urgent portrait: suffering Son of Man, **Messianic Secret** (Wrede — silencing demons/disciples so Jesus isn’t mistaken for a political Zealot), bewildered disciples, and the abrupt original ending at 16:8.',
      'Matthew (Jewish-Christian audience): New Moses (5 teaching blocks including Sermon on the Mount), OT fulfilment quotations, and Peter’s authority; Luke (Gentile audience): Holy Spirit, prayer, women, Samaritans, and economic reversal (Magnificat, Good Samaritan, Prodigal Son).',
      'John’s Gospel (~90–100 CE): 90% unique material, **High Christology** (Pre-existent *Logos* in 1:1, seven **Signs** + seven **"I Am"** sayings echoing Exodus 3:14, realised eschatology, and the Cross as glorious "lifting up").',
    ],
    cheatPitfalls: [
      'Never treat all four Gospels as identical newspaper transcripts — Cambridge 9484 top bands credit **redaction criticism**, showing how EACH evangelist edited stories for a specific community and theological aim!',
      'Always cite alternative hypotheses when discussing the Synoptic Problem (e.g., **Farrer-Goulder theory** keeping Markan priority WITHOUT needing hypothetical Q, or the **Griesbach/Two-Gospel theory** placing Matthew first).',
      'Quote exact chapter/concept references cleanly (e.g., Mark 8:27–33 Caesarea Philippi; Luke 15 lost parables; John 1:1–14 Prologue) rather than vague summaries.',
    ],
    subtopics: [
      {
        id: 'al-rs-1-1',
        code: '1.1',
        slug: '1.1-synoptic-problem-sources-and-redaction-criticism',
        title: 'The Synoptic Problem, Sources (Markan Priority & Q) & Redaction Criticism',
        readingMinutes: 13,
        videoTitle: 'New Testament Gospels & Literary Origins Overview',
        youtubeId: 'Q0BrP8bqj0c',
        videoChannel: 'BibleProject',
        videoDuration: '07:45',
        courseMatchSummary: '3 of 3 sections match Cambridge International A-Level Biblical Studies (9484 Paper 1)',
        cards: [
          {
            title: 'The Synoptic Problem & Four-Source Hypothesis (Markan Priority + Q)',
            summary: 'Matthew, Mark, and Luke ("seen together") share extensive verbal wording and narrative order, raising the scholarly question of who copied whom.',
            bullets: [
              '**Evidence for Markan Priority**: ~90% of Mark’s 661 verses reappear in Matthew and ~50% in Luke; Matthew and Luke frequently polish Mark’s rough Greek grammar, soften awkward theological details (Mark 6:5 "could do no mighty work" → Matt 13:58 "did not do many"), and follow Mark’s narrative order closely.',
              '**The Q Source (*Quelle*, "source")**: explains ~235 verses shared closely by Matthew and Luke but absent from Mark (**Double Tradition** — e.g., Beatitudes, Lord’s Prayer, Temptation dialogues).',
              '**Streeter’s Four-Source Hypothesis (1924)**: adds **M** (unique Matthean material: Magi, Sheep and Goats) and **L** (unique Lukan material: Good Samaritan, Prodigal Son, Emmaus road) to Mark and Q.',
            ],
            subHeading: 'Scholarly Alternatives to Q',
            subBullets: [
              '**Farrer-Goulder Hypothesis**: accepts Markan priority yet rejects hypothetical Q (never found archaeologically!), arguing Luke simply read BOTH Mark and Matthew directly.',
              '**Griesbach (Two-Gospel) Hypothesis**: revives early church tradition that Matthew was written first, Luke used Matthew, and Mark condensed both.',
            ],
            exampleHeading: 'Textual Fingerprint: Editing Mark 10:18',
            examples: [
              'Mark’s Jesus asks "Why do you call me good? No one is good but God alone"; Matthew 19:17 smooths potential theological embarrassment into "Why do you ask me about what is good?" — strong evidence Matthew edited Mark.',
            ],
            glossaryPills: [
              { term: 'Markan priority', definition: 'Mainstream scholarly conclusion that Mark was the earliest Synoptic Gospel written and served as a primary literary source for Matthew and Luke.' },
              { term: 'Q source', definition: 'Hypothetical lost collection of Jesus’s sayings posited to explain Double Tradition material shared by Matthew and Luke but absent from Mark.' },
            ],
          },
          {
            title: 'Form Criticism & Redaction Criticism',
            summary: 'Biblical scholars examine both how stories circulated orally before writing and how each Gospel writer purposefully shaped them.',
            bullets: [
              '**Form Criticism (Bultmann, Dibelius)**: investigates the pre-literary oral phase (30–65 CE), classifying units (*pericopes*) by genre (parables, miracle stories, pronouncement stories) and tracing their *Sitz im Leben* ("setting in life" — preaching, worship, debate in early churches).',
              '**Redaction Criticism (Bornkamm, Conzelmann, Marxsen)**: views the evangelists NOT as passive scissors-and-paste compilers, but as creative **theologians** who selected, omitted, rearranged, and adapted traditions for their communities’ pastoral crises.',
              '**Literary & Narrative Criticism**: complements historical criticism by reading each Gospel as a unified story with plot, irony, and characterisation.',
            ],
            subHeading: 'Limits of Purely Historical-Critical Methods',
            subBullets: [
              'Critics note Form Criticism’s *Sitz im Leben* reconstructions can become speculative, while eyewitness memory scholars (Richard Bauckham) argue living apostolic witnesses constrained free invention.',
            ],
            exampleHeading: 'Redaction in Action: Healing of the Paralytic',
            examples: [
              'Comparing how Mark, Matthew, and Luke slightly shift crowd reaction and Christological emphasis reveals each writer’s distinct theological lens.',
            ],
            glossaryPills: [
              { term: 'redaction criticism', definition: 'Biblical method analysing how each Gospel author edited, arranged, and modified sources to express distinct theological priorities.' },
              { term: 'Sitz im Leben', definition: 'German form-critical term meaning "setting in life" — the specific pastoral or liturgical community context preserving an oral tradition.' },
            ],
            memoryAid: 'Three Biblical Criticisms: Source (Who copied whom?) → Form (Oral Sitz im Leben) → Redaction (Evangelist’s theological editing)!',
            commonMistake: 'Describing Q as an actual archaeological manuscript discovered in Egypt — Q is strictly a *hypothetical* literary reconstruction deduced from textual overlaps.',
          },
          {
            title: 'Historical Context of First-Century Palestine',
            summary: 'Understanding Roman occupation and diverse Second Temple Judaism illuminates every Gospel clash.',
            bullets: [
              '**Political tension**: Roman rule under Prefect Pontius Pilate and client rulers (Herod Antipas), heavy double taxation, and simmering messianic liberation hopes culminating in the **Jewish War (66–70 CE)** and destruction of the Jerusalem Temple (70 CE).',
              '**Jewish groups**: **Pharisees** (lay experts in Written & Oral Torah, resurrection belief, synagogue focus), **Sadducees** (aristocratic Temple priesthood accepting only Pentateuch, rejecting resurrection), **Essenes** (Qumran Dead Sea Scrolls separatists), and **Zealots** (armed anti-Roman revolutionaries).',
              '**Apocalyptic expectation**: widespread hope that God would decisively intervene to establish the **Kingdom of God**, vindicating faithful Israel.',
            ],
            subHeading: 'Impact of 70 CE Temple Destruction',
            subBullets: [
              'The Roman razing of Jerusalem forced Jewish and early Christian communities to redefine identity around scripture and Christ rather than Temple sacrifice (reflected vividly in Mark 13, Matthew, and Luke).',
            ],
            exampleHeading: 'Why Jesus Clashed Most Often With Pharisees',
            examples: [
              'Paradoxically, Jesus debated Pharisees fiercely precisely because he stood *closest* to them on resurrection, synagogue piety, and active care for everyday Torah faithfulness — disagreeing over purity boundaries and mercy.',
            ],
            glossaryPills: [
              { term: 'Synoptic Gospels', definition: 'Matthew, Mark, and Luke — named "seen together" because they share substantial parallel structure, narratives, and wording.' },
            ],
          },
        ],
        checklistPoints: [
          'Evaluate the Four-Source Hypothesis (Markan priority, Q, M, L) against the Farrer-Goulder and Griesbach alternatives.',
          'Distinguish Source, Form, and Redaction Criticism and demonstrate how evangelists edited traditions theologically.',
          'Apply first-century Palestinian political and religious context (Pharisees, Sadducees, Zealots, 70 CE) to Gospel interpretation.',
        ],
        mcqs: [
          {
            prompt: 'Which textual pattern provides the STRONGEST scholarly argument for Markan priority?',
            options: [
              'Matthew and Luke repeatedly smooth out Mark’s rougher Greek grammar and potentially embarrassing theological details while preserving ~90% of Mark’s content',
              'Mark contains long Nativity narratives that Matthew and Luke omitted',
              'Archaeologists discovered a signed manuscript of Q dated to 40 CE',
              'John’s Gospel copies Mark word-for-word throughout all twenty-one chapters',
            ],
            correctIndex: 0,
            explanation: 'It makes far more sense that Matthew and Luke polished Mark’s rough Greek and softened details like Mark 6:5 than that Mark deliberately degraded clearer texts.',
          },
          {
            prompt: 'How does the Farrer-Goulder Hypothesis differ from Streeter’s mainstream Four-Source Hypothesis?',
            options: [
              'It retains Markan priority but eliminates the hypothetical Q source by arguing Luke directly used both Mark and Matthew',
              'It claims John was written before all three Synoptic Gospels',
              'It denies any literary relationship exists among Matthew, Mark, and Luke',
              'It argues Mark was written last strictly to summarise Luke',
            ],
            correctIndex: 0,
            explanation: 'Farrer-Goulder applies Occam’s Razor — dispensing with unattested Q — though critics ask why Luke broke up Matthew’s Sermon on the Mount.',
          },
          {
            prompt: 'What is the central focus of Redaction Criticism in Gospel scholarship?',
            options: [
              'Analysing how each Gospel writer deliberately edited, structured, and adapted sources to convey distinct theological messages to their community',
              'Speculating solely on the earliest oral stages before writing began',
              'Proving all four Gospels carry identical historical order without variation',
              'Rejecting historical context completely',
            ],
            correctIndex: 0,
            explanation: 'Redaction criticism recognises evangelists as skilled theological authors rather than passive copyists.',
          },
        ],
        multiSelect: {
          prompt: 'Select TWO accurate characteristics of major religious groups in first-century Palestine.',
          options: [
            'Sadducees controlled the Jerusalem Temple aristocracy, accepted only the Torah (Pentateuch), and rejected belief in bodily resurrection',
            'Pharisees emphasised faithful everyday observance of Written and Oral Torah and believed in resurrection of the dead',
            'Essenes collaborated closely with Roman tax collectors in Jerusalem',
            'Zealots advocated peaceful total submission to Roman imperial taxation',
          ],
          correctIndices: [0, 1],
          explanation: 'Distinguishing Sadducees, Pharisees, Essenes, and Zealots explains specific Gospel controversies (e.g., Sadducees’ riddle about resurrection in Mark 12).',
        },
        fillBlank: {
          prompt: 'Complete the key Gospel criticism concepts.',
          segments: ['The mainstream solution to the Synoptic Problem pairs ', ' with a hypothetical sayings collection called the ', ' to account for Double Tradition overlaps.'],
          wordBank: ['Markan priority', 'Q source', 'High Christology', 'teleological'],
          answers: ['Markan priority', 'Q source'],
          explanation: 'Mark + Q (plus unique M and L streams) remains the leading scholarly explanation of Synoptic overlaps.',
        },
        flashcards: [
          { front: 'Define Triple Tradition vs Double Tradition.', backBullets: ['Triple Tradition: material appearing in Mark, Matthew, and Luke.', 'Double Tradition: ~235 verses (mostly sayings) shared by Matthew and Luke but absent from Mark (attributed to Q or Luke using Matthew).'] },
          { front: 'What is the "Minor Agreements" objection to the Two-Source Hypothesis?', backBullets: ['Places where Matthew and Luke agree *against* Mark in tiny wording edits (e.g., "Who is it that struck you?").', 'Used by Farrer-Goulder supporters to argue Luke knew Matthew directly.'] },
          { front: 'What did Rudolf Bultmann contribute via Form Criticism?', backBullets: ['Classified oral gospel traditions into literary forms (apophthegms, miracle tales, parables) preserved by early churches for preaching and worship.', 'Critiqued for excessive scepticism about historical memory.'] },
          { front: 'Why was the destruction of the Jerusalem Temple in 70 CE pivotal for Gospel writing?', backBullets: ['Ended animal sacrifice and Sadducean power; raised urgent questions about God’s judgement and Israel’s future.', 'Mark, Matthew, and Luke all reflect the shadow of the Jewish-Roman War.'] },
          { front: 'What is the Griesbach (Two-Gospel) Hypothesis?', backBullets: ['Claims Matthew wrote first, Luke used Matthew, and Mark abridged both where they agreed.', 'Struggles to explain why Mark would omit iconic material like the Sermon on the Mount and Birth narratives.'] },
        ],
        examStimulus: 'Scholars debate whether Streeter’s Four-Source Hypothesis (Mark, Q, M, L) offers the most convincing explanation of the Synoptic Problem.',
        examParts: [
          {
            label: '(a)',
            prompt: 'Explain two pieces of evidence supporting Markan priority over Matthew and Luke. [4 marks]',
            marks: 4,
            modelAnswer: 'First, approximately 90% of Mark’s verses appear in Matthew and half in Luke, and whenever Mark differs in order from one, the other almost always agrees with Mark, indicating Mark served as their shared narrative framework. Second, Matthew and Luke consistently polish Mark’s rougher Greek grammar and soften theologically awkward details — such as editing Mark 6:5 ("he could do no mighty work") into Matthew 13:58 ("he did not do many") — which makes sense if they revised Mark rather than Mark worsening their clearer prose.',
            markPoints: [
              { description: 'Shared content (~90% of Mark in Matthew) and narrative order agreement', keywords: ['90%', 'order', 'framework', 'matthew'] },
              { description: 'Editorial polishing of Mark’s rougher Greek and hard theological passages', keywords: ['polish', 'grammar', 'soften', 'awkward'] },
              { description: 'Specific textual example (e.g., Mark 6:5 / Matt 13:58 or Mark 10:18)', keywords: ['mark 6:5', 'mighty work', 'matthew 13:58'] },
              { description: 'Clear logical inference supporting priority of Mark', keywords: ['revised', 'shared', 'indicates'] },
            ],
          },
          {
            label: '(b)',
            prompt: 'Evaluate how convincing the Four-Source Hypothesis is as a complete solution to the Synoptic Problem. [6 marks]',
            marks: 6,
            modelAnswer: 'Streeter’s Four-Source Hypothesis (Mark, Q, M, and L) remains the dominant scholarly consensus because Markan priority cleanly explains Triple Tradition order and editorial smoothing, while Q accounts neatly for why Matthew and Luke share ~235 sayings (Double Tradition) in completely different narrative locations — Matthew clustering them into five discourses while Luke scatters them across his Travel Narrative. However, the theory faces serious challenges: no physical copy of Q has ever been found, and the "Minor Agreements" where Matthew and Luke match word-for-word against Mark are awkward if they worked independently. Consequently, advocates of the Farrer-Goulder Hypothesis argue it is simpler to keep Markan priority while proposing Luke directly read Matthew, eliminating hypothetical Q altogether. Overall, while no theory resolves every textual anomaly without friction, the Four-Source Hypothesis explains the broadest range of Synoptic data more plausibly than its rivals, provided Q is treated cautiously as a probable written or oral sayings stream rather than a proven single document.',
            markPoints: [
              { description: 'Strengths of Four-Source Hypothesis (Markan priority + Q explaining Double Tradition scattering)', keywords: ['markan priority', 'double tradition', 'sayings', 'narrative'] },
              { description: 'Objections: Q is purely hypothetical (no manuscript) and Minor Agreements against Mark', keywords: ['hypothetical', 'minor agreements', 'manuscript', 'independently'] },
              { description: 'Alternative model evaluated (Farrer-Goulder / Griesbach)', keywords: ['farrer-goulder', 'luke', 'matthew', 'simpler'] },
              { description: 'Balanced concluding judgement weighing explanatory power against caveats', keywords: ['however', 'overall', 'plausibly', 'cautiously'] },
            ],
          },
        ],
      },
      {
        id: 'al-rs-1-2',
        code: '1.2',
        slug: '1.2-mark-and-matthew-messianic-secret-and-kingdom',
        title: 'Mark’s & Matthew’s Gospels: Messianic Secret, Parables, Miracles & Discipleship',
        readingMinutes: 13,
        videoTitle: 'Mark’s Gospel: Messianic Secret, Suffering Messiah & Discipleship',
        youtubeId: 'OVRixfameGY',
        videoChannel: 'BibleProject',
        videoDuration: '09:18',
        courseMatchSummary: '3 of 3 sections match Cambridge International A-Level Biblical Studies (9484 Paper 1)',
        cards: [
          {
            title: 'Mark’s Portrait: Suffering Messiah, Messianic Secret & Fallible Disciples',
            summary: 'Written likely for a persecuted Roman Christian audience (~65–70 CE), Mark presents an urgent, dramatic narrative centred on the Cross.',
            bullets: [
              '**The Messianic Secret (William Wrede, 1901)**: Jesus repeatedly commands demons, healed individuals, and disciples (after Peter’s confession at Caesarea Philippi, Mark 8:30) NOT to tell anyone he is Messiah; Wrede argued Mark invented this motif to explain why contemporaries didn’t recognise Jesus as Messiah, while **historical/theological scholars** argue Jesus genuinely avoided triumphalist political-Zealot expectations until redefining Messiahship through suffering and crucifixion!',
              '**Three Passion Predictions & Failed Disciples**: Mark structures his central section (8:27–10:52) around three predictions of suffering followed each time by disciple incomprehension (Peter rebuking Jesus, James & John craving seats of glory) and costly teaching on servant discipleship ("take up their cross").',
              '**Abrupt Original Ending (Mark 16:8)**: earliest manuscripts stop starkly at *"for they were afraid"* — compelling readers themselves to step into the story and proclaim the risen Jesus courageously despite fear.',
            ],
            subHeading: 'Markan "Sandwich" Technique (Intercalation)',
            subBullets: [
              'Mark nests one story inside another so they interpret each other — e.g., cursing the barren **Fig Tree** frames the **Cleansing of the Temple** (Mark 11), symbolising judgement on fruitless Temple worship.',
            ],
            exampleHeading: 'Climax of Mark’s Christology: The Roman Centurion (15:39)',
            examples: [
              'Only when Jesus dies abandoned on the Cross does a Gentile Roman soldier finally proclaim what disciples missed: *"Truly this man was God’s Son!"*',
            ],
            glossaryPills: [
              { term: 'Messianic Secret', definition: 'Recurring motif in Mark’s Gospel where Jesus commands silence about his messianic identity until his true meaning is unveiled on the Cross.' },
              { term: 'intercalation', definition: 'Mark’s signature "sandwich" literary structure inserting one narrative inside another so both mutually illuminate theological meaning.' },
            ],
          },
          {
            title: 'Matthew’s Portrait: New Moses, Fulfilment of Torah & Church Authority',
            summary: 'Addressing a Jewish-Christian community navigating post-70 CE tensions with formative rabbinic Judaism, Matthew proves Jesus fulfils — not abolishes — Israel’s Scripture.',
            bullets: [
              '**Five Great Discourses & New Moses**: Matthew organises Jesus’s teaching into five structured blocks mirroring the five books of the Torah (Pentateuch), opening with the **Sermon on the Mount** (Matt 5–7: Beatitudes, radicalised antitheses *"You have heard... but I say to you"*, exceeding scribal righteousness).',
              '**Fulfilment Quotations & Royal Davidic Lineage**: genealogy begins with Abraham and King David (including four unexpected Gentile/marginalised women — Tamar, Rahab, Ruth, Bathsheba — foreshadowing universal mission), punctuated by *"This took place to fulfil what was spoken by the prophet..."*.',
              '**Ecclesiology & Mixed Church**: Matthew is the ONLY Gospel using the Greek word *ekklesia* ("church", Matt 16:18 granting Peter the keys; Matt 18 discipline), portraying the church as a "mixed field" of wheat and weeds awaiting final judgement (Sheep and Goats, Matt 25).',
            ],
            subHeading: 'Matthew’s Softening of Mark’s Disciples',
            subBullets: [
              'Whereas Mark’s disciples remain obtuse, Matthew regularly adds *"then they understood"* — balancing human frailty with their authoritative apostolic role.',
            ],
            exampleHeading: 'Universal Climax: The Great Commission (Matt 28:18–20)',
            examples: [
              'Though earlier limited to "lost sheep of Israel" (10:6), Matthew’s risen Jesus sends disciples to "make disciples of ALL nations", bridging Jewish roots with global mission.',
            ],
            glossaryPills: [
              { term: 'Kingdom of God', definition: 'Central theme of Jesus’s preaching proclaiming God’s active, liberating reign breaking into the present ("already") yet awaiting future consummation ("not yet").' },
              { term: 'Christology', definition: 'Theological understanding of the identity, titles, nature, and saving role of Jesus Christ (Messiah, Son of Man, Son of God, Logos).' },
            ],
            memoryAid: 'Mark = Urgent Suffering Messiah (Cross + Secret + Sandwich); Matthew = New Moses (5 Discourses + Fulfilment + Ekklesia)!',
            commonMistake: 'Describing the Kingdom of God as a physical place up in heaven — in first-century Jewish and Synoptic usage (*basileia tou theou*), it means God’s active *reign/rule*, both inaugurated now in Jesus’s healings/parables and consummated eschatologically.',
          },
          {
            title: 'Parables & Miracles as Enacted Signs of the Kingdom',
            summary: 'Jesus’s parables and miracles are never mere moral fables or magic tricks — they are dramatic revelations of God’s upside-down reign.',
            bullets: [
              '**Parables (C.H. Dodd, Joachim Jeremias)**: vivid everyday analogies (Sower, Mustard Seed, Workers in the Vineyard) challenging smug expectations with **surprise reversals**; **inaugurated eschatology** blends "already" present growth with "not yet" future harvest.',
              '**Miracles**: exorcisms, healings, nature miracles (Stilling the Storm echoing Yahweh mastering chaos in Psalm 107), and raisings act as **enacted parables** proving Satan’s grip is broken and God’s compassionate reign has arrived.',
              '**Interpreting parables critically**: avoid heavy medieval **allegorising** (forcing every minor prop to symbolise a hidden church doctrine) — look first for the primary striking theological punchline in Jesus’s original context.',
            ],
            subHeading: 'Christological Titles Compared',
            subBullets: [
              '**Son of Man** (Jesus’s preferred self-designation blending earthly humility, suffering, and Daniel 7 vindication); **Messiah/Christ** (anointed king redefined via suffering); **Son of God** (intimate obedient sonship and divine authority).',
            ],
            exampleHeading: 'Parable Shock Value: Workers in the Vineyard (Matt 20)',
            examples: [
              'Paying eleventh-hour day labourers the same full wage as dawn workers outraged conventional ideas of earned merit, dramatising God’s scandalous, lavish grace.',
            ],
            glossaryPills: [
              { term: 'inaugurated eschatology', definition: 'Theological view that God’s Kingdom has genuinely begun ("already") in Jesus’s ministry while awaiting final future completion ("not yet").' },
            ],
          },
        ],
        checklistPoints: [
          'Evaluate William Wrede’s thesis against historical/theological explanations of Mark’s Messianic Secret.',
          'Compare Mark’s suffering Messiah and abrupt ending (16:8) with Matthew’s New Moses, 5 discourses, and ecclesiology.',
          'Analyse parables, miracles, and Christological titles as expressions of inaugurated eschatology.',
        ],
        mcqs: [
          {
            prompt: 'How do theological/historical scholars commonly counter William Wrede’s claim that Mark simply invented the Messianic Secret?',
            options: [
              'Jesus genuinely discouraged premature "Messiah" headlines to avoid revolutionary political Zealot expectations until redefining Messiahship through the Cross',
              'Mark never mentions Jesus asking anyone to remain silent',
              'Roman authorities had already crowned Jesus king in Galilee',
              'Peter immediately understood Jesus must suffer and die in Mark 8',
            ],
            correctIndex: 0,
            explanation: 'In volatile occupied Judea, public messianic acclamation invited instant Roman military suppression and misunderstood Jesus’s servant mission.',
          },
          {
            prompt: 'Why did Matthew structure Jesus’s teaching into five major discourse blocks (beginning with the Sermon on the Mount)?',
            options: [
              'To present Jesus intentionally as the "New Moses" whose authoritative teaching fulfils rather than abolishes the five books of the Torah',
              'To reject the Hebrew Bible completely as irrelevant',
              'Because Matthew copied five chapters directly from John’s Gospel',
              'To keep his Gospel shorter than Mark’s Gospel',
            ],
            correctIndex: 0,
            explanation: 'Five blocks echoing the Pentateuch spoke powerfully to Matthew’s Jewish-Christian community affirming continuity with Israel’s covenant.',
          },
          {
            prompt: 'What is the theological effect of Mark’s "sandwich" (intercalation) placing the Cleansing of the Temple inside the cursing of the barren fig tree (Mark 11)?',
            options: [
              'The withered, fruitless fig tree interprets the Temple cleansing as prophetic judgement against a religious system failing to produce spiritual fruit for all nations',
              'It shows Mark accidentally mixed up loose parchment pages',
              'It praises the Jerusalem Temple’s commercial money-changers',
              'It proves miracles have no symbolic meaning in Mark',
            ],
            correctIndex: 0,
            explanation: 'Mark’s intercalations make outer and inner episodes interpret each other symbolically.',
          },
        ],
        multiSelect: {
          prompt: 'Select TWO hallmark features of Matthew’s Gospel that distinguish it from Mark’s Gospel.',
          options: [
            'Explicit Old Testament fulfilment quotations and a Davidic/Abrahamic genealogy',
            'Explicit references to *ekklesia* ("church") alongside softened portrayals of the disciples’ understanding',
            'An abrupt ending at the empty tomb where the women flee saying nothing in fear',
            'Complete omission of any Nativity story or Resurrection appearances',
          ],
          correctIndices: [0, 1],
          explanation: 'Matthew frames Jesus deeply within Israel’s scriptures and equips a post-70 CE church community for global mission.',
        },
        fillBlank: {
          prompt: 'Complete the Synoptic Christology and literary concepts.',
          segments: ['Mark’s signature "sandwich" technique pairing two mutually illuminating episodes is ', ', while the tension between the Kingdom being both present now and future is ', '.'],
          wordBank: ['intercalation', 'inaugurated eschatology', 'redaction criticism', 'Sitz im Leben'],
          answers: ['intercalation', 'inaugurated eschatology'],
          explanation: 'Mastering both literary structure (intercalation) and theological framework (inaugurated eschatology) lifts Paper 1 essays into top bands.',
        },
        flashcards: [
          { front: 'Why do scholars value the abrupt original ending of Mark (16:8)?', backBullets: ['Earliest Greek manuscripts (Sinaiticus, Vaticanus) end at "for they were afraid".', 'Creates striking literary irony challenging persecuted readers to succeed in proclamation where fearful followers faltered.'] },
          { front: 'What is the significance of Caesarea Philippi (Mark 8:27–33)?', backBullets: ['Structural midpoint of Mark: Peter confesses "You are the Messiah", then immediately rebukes Jesus for predicting suffering.', 'Pivots the whole Gospel toward Jerusalem and the Cross.'] },
          { front: 'How does Jesus’s Sermon on the Mount intensify Torah ethics (Matt 5)?', backBullets: ['Moves beyond external legal compliance to inner heart intention (anger equated with murder, loving enemies).', 'Fulfils the deeper compassionate spirit of the Law.'] },
          { front: 'Why is the "Son of Man" title so important in the Synoptics?', backBullets: ['Jesus’s favourite self-title, avoiding militant Zealot baggage.', 'Fuses humble humanity, necessary suffering (Mark 10:45), and apocalyptic vindication from Daniel 7.'] },
          { front: 'Why did Joachim Jeremias warn against allegorising Jesus’s parables?', backBullets: ['Medieval allegories turned every minor prop (e.g., donkey = church, innkeeper = Paul) into forced doctrine.', 'Parables originally delivered one sharp, surprising Kingdom reversal to first-century listeners.'] },
        ],
        examStimulus: 'Throughout Mark’s Gospel, Jesus repeatedly silences demons, healed crowds, and his own disciples after Peter’s confession at Caesarea Philippi.',
        examParts: [
          {
            label: '(a)',
            prompt: 'Explain two contrasting scholarly explanations for the Messianic Secret in Mark’s Gospel. [4 marks]',
            marks: 4,
            modelAnswer: 'First, William Wrede (1901) proposed a redactional-theological explanation: Jesus never claimed to be Messiah during his earthly life, so Mark invented the secrecy commands later to explain why contemporaries had not recognised Jesus as Messiah before the Resurrection. Second, historical and literary scholars counter that Jesus genuinely avoided premature messianic titles during his ministry to prevent political Zealot misunderstandings and premature Roman arrest until his true identity as a suffering Messiah could be revealed on the Cross.',
            markPoints: [
              { description: 'William Wrede’s sceptical/redactional thesis (Mark invented secrecy post-Resurrection)', keywords: ['wrede', 'invented', 'resurrection', 'redactional'] },
              { description: 'Historical/theological counter-explanation (avoiding Zealot political expectations until the Cross)', keywords: ['zealot', 'political', 'suffering', 'cross'] },
              { description: 'Recognition of Caesarea Philippi / Markan Christological purpose', keywords: ['messiah', 'identity', 'commands'] },
              { description: 'Clear structured contrast between two scholarly views', keywords: ['first', 'second', 'counter'] },
            ],
          },
        ],
      },
      {
        id: 'al-rs-1-3',
        code: '1.3',
        slug: '1.3-luke-social-inclusion-and-john-high-christology',
        title: 'Luke’s Social Inclusion & John’s High Christology ("I Am" Sayings & Signs)',
        readingMinutes: 14,
        videoTitle: 'Luke’s Gospel & Johannine Christology Overview',
        youtubeId: 'E65KV3M8RZE',
        videoChannel: 'BibleProject',
        videoDuration: '08:40',
        courseMatchSummary: '3 of 3 sections match Cambridge International A-Level Biblical Studies (9484 Paper 1)',
        cards: [
          {
            title: 'Luke’s Gospel: Universal Salvation, Outcasts, Women & The Holy Spirit',
            summary: 'Part One of Luke–Acts, addressed to Gentile patron Theophilus, celebrates God’s overturning mercy for the poor, marginalised, women, and Gentiles.',
            bullets: [
              '**Radical social reversal**: Mary’s *Magnificat* (Luke 1:52–53) and Jesus’s Nazareth Manifesto quoting Isaiah 61 (Luke 4:18 — *"good news to the poor... release to the captives"*) announce economic and social liberation; Beatitudes address *"you who are poor"* directly (paired with Woes to the rich, Luke 6:20–26).',
              '**Inclusion of outsiders & women**: unique Lukan parables champion despised figures — the **Good Samaritan** (Luke 10), **Prodigal Son** (Luke 15), **Zacchaeus** the tax collector (Luke 19), and the penitent thief; women play central roles as disciples, financiers (Joanna, Susanna — Luke 8:1–3), and Mary sitting at Jesus’s feet as a theological student (Luke 10:38–42).',
              '**Holy Spirit, Prayer & Salvation History**: Conzelmann showed Luke frames salvation across three epochs (Israel → Jesus’s ministry → Church empowered by the Holy Spirit in Acts), explaining the *delay of the Parousia* (Second Coming).',
            ],
            subHeading: 'Gentile Universalism & Roman Apologetic',
            subBullets: [
              'Luke traces Jesus’s genealogy all the way back to **Adam** (humanity, not merely Abraham), and repeatedly depicts Roman officials (Centurion, Pilate declaring Jesus innocent thrice) positively to reassure Rome that Christianity is non-seditious.',
            ],
            exampleHeading: 'Iconic Contrast: Matthew 5:3 vs Luke 6:20',
            examples: [
              'Matthew spiritualises *"poor in spirit"*, whereas Luke preserves stark socio-economic challenge: *"Blessed are you who are poor... Woe to you who are rich"* — echoing the Rich Man and Lazarus (Luke 16).',
            ],
            glossaryPills: [
              { term: 'High Christology', definition: 'Emphasis on Jesus’s pre-existent divine nature, cosmic unity with God the Father, and explicit self-revelation, epitomised by John’s Gospel.' },
              { term: 'Logos', definition: 'Greek term ("Word" / divine creative reason) used in John 1:1–14 to proclaim the eternal pre-existence and Incarnation of Jesus Christ.' },
            ],
          },
          {
            title: 'John’s Gospel: Prologue (*Logos*), Seven Signs & "I Am" Sayings',
            summary: 'Clement of Alexandria called John the "spiritual Gospel": ~90% distinct from the Synoptics, it unfolds as a profound theological meditation on Christ’s divine glory.',
            bullets: [
              '**The Prologue (John 1:1–18)**: *"In the beginning was the Word (Logos), and the Word was with God, and the Word was God... And the Word became flesh (Incarnation)."* Bridges Jewish *Wisdom/Torah* (Genesis 1) and Greek philosophical *Logos* (divine ordering principle).',
              '**Book of Signs (Ch. 1–12) & Book of Glory (Ch. 13–21)**: John calls miracles **Signs** (*semeia* — e.g., water into wine at Cana, healing the man born blind, **raising Lazarus** in Ch. 11) revealing divine identity; seven metaphorical **"I Am" (*Ego Eimi*)** statements (*Bread of Life, Light of the World, Good Shepherd, Resurrection and Life, Way/Truth/Life*) alongside absolute *"Before Abraham was, I AM"* (8:58) explicitly echo God’s Sinai name (Exodus 3:14).',
              '**Realised Eschatology & Cross as Exaltation**: eternal life begins *now* through believing (John 5:24), and Jesus stays sovereign throughout his Passion — carrying his own cross, declaring *"It is finished"* (accomplished!), rather than Mark’s anguished cry of dereliction.',
            ],
            subHeading: 'Johannine Irony, Dualism & Misunderstanding',
            subBullets: [
              'John deploys light/darkness and above/below dualism alongside literary misunderstanding (Nicodemus thinking "born again" means re-entering the womb; Samaritan woman mistaking "living water" for well water) to draw readers deeper into spiritual truth.',
            ],
            exampleHeading: 'Evaluating Historical Value of John (C.H. Dodd / Raymond Brown)',
            examples: [
              'While John’s long theological discourses clearly reflect post-Resurrection meditation by the Johannine community, scholars recognize authentic historical details too (e.g., Pool of Bethesda’s five porticoes confirmed archaeologically, multi-year ministry, Passover chronology).',
            ],
            glossaryPills: [
              { term: 'realised eschatology', definition: 'Theological perspective prominent in John’s Gospel that eternal life and judgement are already experienced in the present through faith in Christ.' },
              { term: 'Book of Signs', definition: 'First major half of John’s Gospel (Chapters 1–12) featuring seven miraculous signs revealing Jesus’s divine glory.' },
            ],
            memoryAid: 'Synoptics vs John: Synoptics = Kingdom of God + Parables + Low-to-High Christology; John = Eternal Life + Signs + "I Am" High Christology!',
            commonMistake: 'Claiming John’s Gospel has ZERO historical value because it differs from the Synoptics — cite C.H. Dodd and archaeological confirmations (Bethesda, Siloam, Caiaphas’s chronology) for nuanced evaluation.',
          },
          {
            title: 'Comparing Synoptic & Johannine Portraits of Jesus’s Passion',
            summary: 'Comparing the same climactic event across Mark, Luke, and John demonstrates redaction criticism at its finest.',
            bullets: [
              '**Mark 15**: stark forsaken agony (*"My God, my God, why have you forsaken me?"*), emphasising real human suffering and costly faith.',
              '**Luke 23**: calm compassionate martyr praying *"Father, forgive them"*, promising Paradise to the repentant criminal, and dying peacefully (*"Father, into your hands I commit my spirit"*).',
              '**John 19**: majestic sovereign King crowned in ironic royal glory, handing his mother to the Beloved Disciple, and proclaiming victory (*"It is finished"*) as the true Passover Lamb slain at the exact hour lambs were sacrificed in the Temple.',
            ],
            subHeading: 'Why the Early Church Kept All Four Gospels',
            subBullets: [
              'Rather than merging them into one harmonised text (rejecting Tatian’s *Diatessaron*), early Christians treasured four distinct portraits because no single angle exhausts Jesus’s theological significance.',
            ],
            exampleHeading: 'Exam Pay-Off: Direct Comparative Analysis',
            examples: [
              'Notice the Cleansing of the Temple appears at the *end* of Jesus’s ministry in Mark/Matthew/Luke (triggering arrest) yet in *Chapter 2* of John (acting as programmatic sign of Jesus replacing the Temple with his own body)!',
            ],
            glossaryPills: [
              { term: 'Incarnation', definition: 'Core Christian doctrine articulated in John 1:14 that the eternal divine Logos took on genuine human flesh in Jesus of Nazareth.' },
            ],
          },
        ],
        checklistPoints: [
          'Analyse Luke’s distinct themes of social reversal, outreach to outcasts/women/Gentiles, prayer, and the Holy Spirit.',
          'Explain John’s Prologue (*Logos*), seven Signs, "I Am" sayings, irony, and realised eschatology.',
          'Compare Synoptic and Johannine depictions of miracles, chronology, and Jesus’s Passion with critical nuance.',
        ],
        mcqs: [
          {
            prompt: 'Why is Jesus’s absolute statement in John 8:58 ("Before Abraham was, I AM") such a dramatic expression of High Christology?',
            options: [
              'The Greek *Ego Eimi* intentionally echoes God’s sacred covenant name revealed to Moses in Exodus 3:14, asserting Jesus’s eternal divine identity',
              'It claims Jesus was merely an ordinary human prophet born after Abraham',
              'It shows John copied the wording directly from Mark’s Messianic Secret',
              'It denies Jesus’s genuine human Incarnation',
            ],
            correctIndex: 0,
            explanation: 'Listeners immediately pick up stones for blasphemy because they grasp the explicit claim to divine pre-existence.',
          },
          {
            prompt: 'Which set of unique features MOST clearly identifies Luke’s theological priorities?',
            options: [
              'Compassion for the poor and marginalised (Good Samaritan, Zacchaeus, Prodigal Son), prominence of women, prayer, and empowerment by the Holy Spirit',
              'Five formal Torah discourse blocks aimed strictly at Jewish scribes',
              'Seven symbolic Signs and long "I Am" discourses with zero narrative parables',
              'An abrupt ending at 16:8 leaving disciples paralysed by fear',
            ],
            correctIndex: 0,
            explanation: 'Luke portrays universal salvation overturning wealth, ethnic, and gender hierarchies under the Spirit’s guidance.',
          },
          {
            prompt: 'How does John’s portrayal of Jesus’s crucifixion in Chapter 19 differ strikingly from Mark’s account in Chapter 15?',
            options: [
              'John presents Jesus as sovereignly in control, carrying his own cross and declaring triumphant completion ("It is finished"), whereas Mark highlights stark human abandonment ("Why have you forsaken me?")',
              'John omits the crucifixion altogether to avoid scandal',
              'Mark portrays Jesus speaking long calm farewell sermons from the Cross',
              'Both Gospels place the Cleansing of the Temple in Chapter 2',
            ],
            correctIndex: 0,
            explanation: 'Each evangelist shapes Passion details to foreground complementary theological facets — Mark’s suffering solidarity vs John’s exalted royal victory.',
          },
        ],
        multiSelect: {
          prompt: 'Select TWO literary or theological traits characteristic of John’s Gospel compared with the Synoptics.',
          options: [
            'Framing miracles as theological "Signs" (*semeia*) paired with dialogues using misunderstanding and light/darkness dualism',
            'Emphasising realised eschatology — eternal life experienced already in the present through faith',
            'Extensive reliance on short rustic parables about the Kingdom of God',
            'Strict adherence to Mark’s Messianic Secret motif concealing Jesus’s identity',
          ],
          correctIndices: [0, 1],
          explanation: 'John replaces Synoptic secrecy and parables with open self-revelation, symbolic Signs, and present eternal life.',
        },
        fillBlank: {
          prompt: 'Complete the theological vocabulary of John’s Gospel.',
          segments: ['John 1:1 identifies Jesus as the eternal divine ', ' who took on human flesh in the ', ', inaugurating eternal life already in the present (realised eschatology).'],
          wordBank: ['Logos', 'Incarnation', 'intercalation', 'Q source'],
          answers: ['Logos', 'Incarnation'],
          explanation: 'The Prologue’s *Logos* Christology and *Incarnation* anchor the entire Fourth Gospel.',
        },
        flashcards: [
          { front: 'How does Luke highlight women differently from typical first-century norms?', backBullets: ['Prominent roles for Mary, Elizabeth, Anna, financial patrons (Luke 8:1–3), and Mary of Bethany learning like a rabbinic disciple (Luke 10).', 'Yet feminist critics note Luke still portrays male apostles leading public preaching in Acts.'] },
          { front: 'Why does John place the Cleansing of the Temple in Chapter 2 instead of Holy Week?', backBullets: ['Theological redaction: programmatically announces from the start that Jesus’s crucified/risen body replaces the Jerusalem Temple as God’s true dwelling.', 'In John, raising Lazarus (Ch. 11) serves as the immediate trigger for the Sanhedrin’s plot.'] },
          { front: 'Explain Hans Conzelmann’s view of Luke’s "Salvation History".', backBullets: ['Divided history into three phases: Age of Israel → Centre of Time (Jesus) → Age of the Church (Spirit).', 'Helped Christians adjust pastorally to the delay of Jesus’s immediate return (*Parousia*).'] },
          { front: 'What is "Johannine misunderstanding" (give one example)?', backBullets: ['Jesus speaks on a spiritual plane; his interlocutor takes it literally, prompting deeper revelation.', 'Examples: Nicodemus ("born again"), Samaritan woman ("living water"), Jews ("destroy this temple").'] },
          { front: 'Why did John call miracles "Signs" (*semeia*) rather than "mighty deeds" (*dynameis*)?', backBullets: ['A signpost points beyond itself to a deeper reality.', 'Each miracle reveals who Jesus is (e.g., feeding 5,000 → "I am the Bread of Life"; raising Lazarus → "I am the Resurrection").'] },
        ],
        examStimulus: 'Compare John’s high Christology and Luke’s emphasis on universal inclusion as distinct yet complementary ways of presenting Jesus to first-century audiences.',
        examParts: [
          {
            label: '(a)',
            prompt: 'Explain two ways in which John’s Gospel presents a distinctively "High Christology" compared with the Synoptic Gospels. [4 marks]',
            marks: 4,
            modelAnswer: 'First, John’s Prologue (1:1–14) explicitly proclaims Jesus as the eternal pre-existent Logos who "was with God, and was God" before becoming flesh in the Incarnation, moving far beyond the Synoptic focus on Jesus’s earthly baptism or Nativity. Second, instead of Mark’s Messianic Secret, John’s Jesus openly proclaims divine identity through seven metaphorical and absolute "I Am" (*Ego Eimi*) sayings — such as "Before Abraham was, I AM" (8:58) echoing Exodus 3:14 — alongside seven Signs revealing his glory.',
            markPoints: [
              { description: 'Prologue: pre-existent divine Logos and Incarnation (John 1:1–14)', keywords: ['logos', 'pre-existent', 'incarnation', 'prologue'] },
              { description: 'Explicit "I Am" (Ego Eimi) sayings echoing Exodus 3:14 vs Synoptic secrecy', keywords: ['i am', 'ego eimi', 'exodus', 'messianic secret'] },
              { description: 'Miracles reframed as seven Signs revealing divine glory / sovereign Cross', keywords: ['signs', 'glory', 'divine'] },
              { description: 'Direct contrast against Synoptic portraits', keywords: ['synoptic', 'baptism', 'explicitly'] },
            ],
          },
        ],
      },
    ],
  },
  {
    number: 2,
    title: 'AS Paper 2 — Development of Christianity: Acts, Paul & The Early Church',
    accentColor: '#0369A1',
    cheatSummary: 'Pentecost & Gentile inclusion in Acts (Stephen, Cornelius, Council of Jerusalem), Paul’s theology (Justification by Faith, Law vs Grace, Body of Christ, ethics), Roman persecution, Constantine, and Nicaea.',
    cheatHeading: 'Paper 2 Early Church & Pauline Theology Core (CIE 9484)',
    cheatPoints: [
      'Acts of the Apostles: geographical expansion powered by the Holy Spirit (*"Jerusalem → Judea & Samaria → ends of the earth"*, Acts 1:8), pivoting from Peter/Jerusalem to Paul’s three missionary journeys and arrival in Rome.',
      'Gentile Crisis & Council of Jerusalem (Acts 15 / Galatians 2): settled that Gentile converts did NOT need circumcision or full Mosaic Torah to join God’s people — turning a Jewish messianic sect into a universal world religion.',
      'Pauline Theology (Romans, Galatians, 1 Corinthians): **Justification by Faith** (grace, not works of the Law — cf. Traditional Lutheran vs E.P. Sanders/N.T. Wright "New Perspective on Paul"), Spirit-transformed life, **Body of Christ** unity across Jew/Gentile, slave/free, male/female (Gal 3:28).',
      'Imperial transformation: sporadic Roman persecution (Nero, Decius, Diocletian) → **Constantine’s Edict of Milan (313 CE)** → **Council of Nicaea (325 CE)** affirming Christ *homoousios* ("of one substance" with the Father) against Arianism.',
    ],
    cheatPitfalls: [
      'Always compare **Acts** with **Paul’s own letters** (e.g., Galatians 1–2 vs Acts 9 & 15) — scholars prioritise Paul’s primary first-hand epistles when small chronological or tonal differences arise!',
      'Do not caricature first-century Judaism as crude "works-righteousness" earning salvation — explain E.P. Sanders’s **Covenantal Nomism** ("New Perspective on Paul") to score top A-Level marks!',
      'Evaluate Constantine’s conversion with nuance: ended lethal persecution and built global unity, yet also entangled Christianity with imperial politics, wealth, and state coercion.',
    ],
    subtopics: [
      {
        id: 'al-rs-2-1',
        code: '2.1',
        slug: '2.1-pentecost-jerusalem-church-and-gentile-mission',
        title: 'Pentecost, The Jerusalem Church & Gentile Mission in the Book of Acts',
        readingMinutes: 13,
        videoTitle: 'Book of Acts: Pentecost, Early Church & Gentile Expansion',
        youtubeId: 'CGbNw855ksw',
        videoChannel: 'BibleProject',
        videoDuration: '08:25',
        courseMatchSummary: '3 of 3 sections match Cambridge International A-Level Biblical Studies (9484 Paper 2)',
        cards: [
          {
            title: 'Pentecost & The Earliest Jerusalem Community (Acts 1–7)',
            summary: 'Luke’s sequel shows how a traumatised handful of Galilean disciples became a Spirit-empowered international movement.',
            bullets: [
              '**Pentecost (Acts 2)**: wind, tongues of fire, and intelligible speech across diaspora languages reverse the Tower of Babel division; Peter’s inaugural **kerygma** (proclamation speech) interprets Jesus’s death and Resurrection through Joel 2 and Psalm 16.',
              '**Communal ethos (Acts 2:42–47)**: devoted to apostolic teaching, fellowship (*koinonia*), breaking bread, prayer, and voluntary sharing of possessions (challenged sharply by Ananias and Sapphira’s deceit in Ch. 5).',
              '**Stephen & Hellenistic catalyst (Acts 6–8)**: dispute over food distribution between Hebrew-speaking and Greek-speaking (*Hellenist*) Jewish widows led to appointing seven deacons; **Stephen’s martyrdom** (Acts 7, critiquing Temple confinement) sparked persecution that scattered believers across Judea, Samaria, and Antioch — where followers were first called **"Christians"** (Acts 11:26).',
            ],
            subHeading: 'Speeches in Acts (Thucydidean Convention)',
            subBullets: [
              'Like ancient historian Thucydides, Luke crafted speeches capturing the theological essence appropriate to each speaker and audience (e.g., scripture-heavy Peter in Jerusalem vs Stoic philosophy-citing Paul on Athens’s Areopagus, Acts 17).',
            ],
            exampleHeading: 'Structural Roadmap: Acts 1:8',
            examples: [
              'Acts 1–7 = Jerusalem; Acts 8–12 = Judea & Samaria (Philip, Ethiopian eunuch, Cornelius); Acts 13–28 = Ends of the Earth (Paul’s journeys to Asia Minor, Greece, and Rome).',
            ],
            glossaryPills: [
              { term: 'kerygma', definition: 'Core early Christian apostolic proclamation centred on Jesus’s life, crucifixion, Resurrection, exaltation, and call to repentance.' },
              { term: 'koinonia', definition: 'Deep Christian fellowship, shared spiritual life, and mutual economic care practised in the earliest Jerusalem church.' },
            ],
          },
          {
            title: 'The Gentile Breakthrough: Cornelius & The Council of Jerusalem (Acts 10–15)',
            summary: 'The single biggest theological crisis of early Christianity was whether non-Jews had to become Jews first to enter God’s family.',
            bullets: [
              '**Peter & Cornelius (Acts 10–11)**: Peter’s rooftop vision of clean/unclean animals shattered food-purity barriers; when the Holy Spirit fell directly on uncircumcised Roman centurion **Cornelius**’s household ("Gentile Pentecost"), Peter realised *"God shows no partiality"*.',
              '**Council of Jerusalem (Acts 15, ~49 CE)**: "Judaisers" insisted Gentile converts accept circumcision and Mosaic Law; Peter, Paul, Barnabas, and James (Jesus’s brother, leader of Jerusalem church) reached a historic compromise — **no circumcision required**, only four basic table-fellowship guidelines (abstain from idol-food, blood, strangled meat, sexual immorality).',
              '**Comparing Acts 15 & Galatians 2**: Luke portrays smooth apostolic harmony, whereas Paul’s raw first-hand letter in Galatians 2 exposes fierce continuing clash (even confronting Peter publicly at Antioch over withdrawing from Gentile meals!) — showing Luke’s harmonising apologetic aim.',
            ],
            subHeading: 'Historical Significance of Acts 15',
            subBullets: [
              'Secured Christianity’s break from ethnic boundary markers without severing its theological roots in Israel’s God and Scriptures.',
            ],
            exampleHeading: 'Critical Comparison: Luke vs Paul on the Jerusalem Decree',
            examples: [
              'Paul never mentions the four food restrictions in Galatians 2 or 1 Corinthians 8, focusing purely on "remembering the poor" — suggesting Luke simplified complex negotiations into one tidy decree.',
            ],
            glossaryPills: [
              { term: 'Council of Jerusalem', definition: 'Landmark ~49 CE apostolic assembly (Acts 15) confirming Gentile converts need not undergo circumcision to belong to the Christian community.' },
            ],
            memoryAid: 'Acts Turning Points: Ch. 2 Pentecost → Ch. 7 Stephen Scattered → Ch. 10 Cornelius → Ch. 15 Jerusalem Council → Ch. 28 Paul in Rome!',
            commonMistake: 'Reading Acts as an uncritical chronological diary without noting Luke’s overarching apologetic motives (showing Roman tolerance and apostolic harmony between Peter and Paul).',
          },
          {
            title: 'Paul’s Missionary Strategy & Luke’s Apologetic Ending',
            summary: 'Paul leveraged Roman roads, Pax Romana peace, Greek lingua franca, and urban diaspora synagogues to plant churches across the Mediterranean.',
            bullets: [
              '**Urban synagogue-to-Gentile pattern**: entering major trade hubs (Antioch, Philippi, Thessalonica, Corinth, Ephesus), Paul preached first in Jewish synagogues to reach Jews and sympathetic **"God-fearers"** (Gentiles attracted to Jewish monotheism), then turned to wider Gentile audiences when opposed.',
              '**Cultural adaptation (Areopagus, Acts 17)**: quoting Greek poets and the altar *"To an unknown god"*, Paul bridged pagan philosophy and biblical creation — modelling contextual mission.',
              '**Open ending in Rome (Acts 28:30–31)**: Luke ends with Paul preaching *"boldly and without hindrance"* under house arrest rather than narrating his execution — underscoring that Rome’s empire cannot halt the Gospel.',
            ],
            subHeading: 'Evaluating Luke as a Historian (Ramsay vs Haenchen)',
            subBullets: [
              'Archaeologists (William Ramsay) praise Luke’s pinpoint accuracy on local Roman titles (*politarchs*, *proconsuls*), while redaction critics (Ernst Haenchen) highlight Luke’s selective theological streamlining.',
            ],
            exampleHeading: 'Why Christianity Spread So Fast Under Pax Romana',
            examples: [
              'Paved Roman roads, Koine Greek common language, diaspora synagogue networks, and radical care for the sick and poor during plagues accelerated urban growth.',
            ],
            glossaryPills: [
              { term: 'God-fearers', definition: 'Non-Jewish Gentiles in the Greco-Roman diaspora who admired Jewish monotheism and attended synagogues without undergoing circumcision.' },
            ],
          },
        ],
        checklistPoints: [
          'Trace the expansion of the early church in Acts from Pentecost and Stephen through Cornelius to Rome.',
          'Compare Luke’s harmonising account of the Council of Jerusalem (Acts 15) with Paul’s candid account in Galatians 2.',
          'Evaluate Luke’s reliability as a historian versus his apologetic and theological purposes.',
        ],
        mcqs: [
          {
            prompt: 'Why was Peter’s encounter with Roman centurion Cornelius in Acts 10 a monumental turning point for early Christianity?',
            options: [
              'The Holy Spirit fell visibly on uncircumcised Gentiles, proving God welcomed non-Jews into the church without first converting to full Mosaic Law',
              'Cornelius ordered the Roman army to destroy the Jerusalem church',
              'Peter declared all Gentiles must undergo circumcision before baptism',
              'It ended Christian preaching in Rome permanently',
            ],
            correctIndex: 0,
            explanation: 'Known as the "Gentile Pentecost", Cornelius’s conversion broke down ritual purity barriers and paved the way for the Council of Jerusalem.',
          },
          {
            prompt: 'What key difference emerges when historians compare Paul’s own account in Galatians 2 with Luke’s account of the Council of Jerusalem in Acts 15?',
            options: [
              'Paul’s letter reveals sharp continuing conflict (including rebuking Peter at Antioch) and omits the four food rules, whereas Luke smooths the story to highlight apostolic unity',
              'Galatians claims Paul never visited Jerusalem at all',
              'Acts 15 claims circumcision was mandated for all Gentiles',
              'Both accounts are word-for-word identical down to every sentence',
            ],
            correctIndex: 0,
            explanation: 'Comparing Acts with Paul’s primary epistles illuminates Luke’s editorial strategy of presenting harmonious continuity.',
          },
          {
            prompt: 'Why did Luke choose to end Acts 28 with Paul preaching "without hindrance" in Rome rather than describing Paul’s martyrdom?',
            options: [
              'To fulfil Acts 1:8’s triumphant geographical arc to the heart of the Empire and show Roman officials repeatedly found the Gospel non-seditious',
              'Because Paul never actually went to Rome',
              'Because Acts was written before Jesus’s crucifixion',
              'To prove Christianity failed outside Jerusalem',
            ],
            correctIndex: 0,
            explanation: 'Ending on unimpeded proclamation in the imperial capital serves both Luke’s theological climax and his political apologetic.',
          },
        ],
        multiSelect: {
          prompt: 'Select TWO practical historical factors that helped Paul’s urban missionary journeys succeed across the Mediterranean.',
          options: [
            'Roman Pax Romana infrastructure (safe roads, sea lanes) and widespread use of Koine Greek as a shared trade language',
            'Existing diaspora synagogues attended by receptive Gentile "God-fearers" already familiar with Jewish monotheism',
            'Official Roman imperial funding paid directly to Paul’s churches in 50 CE',
            'Total absence of opposing philosophical schools or mystery religions in Greek cities',
          ],
          correctIndices: [0, 1],
          explanation: 'Greco-Roman mobility, Greek language, and synagogue God-fearers offered ready-made bridges for Paul’s mission.',
        },
        fillBlank: {
          prompt: 'Complete the early church concepts from Acts.',
          segments: ['Peter’s Pentecost speech summarises the core apostolic proclamation called the ', ', while the historic ~49 CE meeting resolving Gentile membership was the ', '.'],
          wordBank: ['kerygma', 'Council of Jerusalem', 'Logos', 'Edict of Milan'],
          answers: ['kerygma', 'Council of Jerusalem'],
          explanation: 'Apostolic kerygma defined the message; the Council of Jerusalem opened the movement universally.',
        },
        flashcards: [
          { front: 'How does Pentecost (Acts 2) reverse the Old Testament Tower of Babel?', backBullets: ['Babel scattered humanity into mutually incomprehensible tongues through pride.', 'Pentecost unites diverse diaspora nations hearing God’s deeds in their own native languages via the Spirit.'] },
          { front: 'Why was Stephen’s martyrdom (Acts 7) a strategic catalyst for mission?', backBullets: ['Persecution forced Greek-speaking Christian Hellenists out of Jerusalem into Samaria, Phoenicia, and Antioch.', 'There they began preaching directly to non-Jews, launching the Gentile mission.'] },
          { front: 'What was Paul’s Areopagus speech strategy in Athens (Acts 17)?', backBullets: ['Engaged Stoic and Epicurean philosophers respectfully via their altar "to an unknown god" and Greek poets.', 'Only faced mockery when introducing bodily Resurrection — showing both cultural bridge-building and core theological friction.'] },
          { front: 'How do historians evaluate Luke’s accuracy in Acts?', backBullets: ['Strong external corroboration of local titles (politarchs in Thessalonica, Gallio in Corinth ~51 CE).', 'Yet selective redaction harmonises Peter–Paul friction to promote church unity and Roman tolerance.'] },
          { front: 'Who were the "Judaisers" opposed by Paul?', backBullets: ['Conservative Jewish-Christians arguing Gentile converts must keep circumcision and Mosaic Torah to share full covenant membership.', 'Challenged sharply by Paul in Galatians and resolved at Acts 15.'] },
        ],
        examStimulus: 'In Acts 15 Luke presents the Council of Jerusalem achieving swift consensus, whereas Paul’s Letter to the Galatians reveals fierce ongoing controversy over table fellowship with Gentiles.',
        examParts: [
          {
            label: '(a)',
            prompt: 'Explain two reasons why historians treat Paul’s letters as a vital complement to Luke’s account in Acts. [4 marks]',
            marks: 4,
            modelAnswer: 'First, Paul’s epistles (such as Galatians, ~49–55 CE) are primary first-hand documents written decades earlier directly amid live church controversies, whereas Luke wrote later (~80s CE) as a secondary historian reconstructing past events. Second, Luke pursues clear theological and apologetic aims — smoothing over apostolic friction to portray Peter and Paul in harmonious unity — whereas Paul’s raw letters reveal real conflicts such as his public confrontation with Peter at Antioch and omit Luke’s four food restrictions.',
            markPoints: [
              { description: 'Primary first-hand earlier date of Paul’s epistles vs later secondary Acts', keywords: ['primary', 'first-hand', 'earlier', 'secondary'] },
              { description: 'Luke’s harmonising apologetic bias smoothing Peter–Paul conflict', keywords: ['harmonising', 'apologetic', 'unity', 'friction'] },
              { description: 'Specific textual discrepancy (Antioch confrontation / omission of food rules)', keywords: ['antioch', 'peter', 'food', 'galatians'] },
              { description: 'Clear critical historical judgement', keywords: ['controversies', 'luke', 'letters'] },
            ],
          },
        ],
      },
      {
        id: 'al-rs-2-2',
        code: '2.2',
        slug: '2.2-paul-epistles-justification-grace-and-community',
        title: 'Paul’s Epistles: Justification by Faith, Law vs Grace & Christian Community',
        readingMinutes: 14,
        videoTitle: 'New Testament Letters: Paul’s Context, Justification & Ethics',
        youtubeId: 'GZuceW7eh5M',
        videoChannel: 'BibleProject',
        videoDuration: '06:45',
        courseMatchSummary: '3 of 3 sections match Cambridge International A-Level Biblical Studies (9484 Paper 2)',
        cards: [
          {
            title: 'Justification by Faith: Traditional Lutheran vs New Perspective on Paul',
            summary: 'Paul’s letters to Galatia and Rome forged the intellectual backbone of Christian theology — yet scholars debate what Paul actually meant by "works of the Law".',
            bullets: [
              '**Traditional / Reformation Reading (Augustine, Martin Luther)**: humans are universally sinful (Romans 3:23); trying to earn salvation through moral "works of the Law" breeds pride or despair; God freely declares sinners righteous (**Justification**) solely by **grace through faith** in Christ’s atoning death (*sola fide*).',
              '**The "New Perspective on Paul" (E.P. Sanders, James Dunn, N.T. Wright)**: Sanders proved first-century Judaism was NOT legalistic "earning salvation" — it practised **Covenantal Nomism** (Israel was saved by God’s gracious election first, and obeyed Torah in grateful response!). Therefore, when Paul rejected *"works of the Law"*, he primarily rejected **ethnic boundary markers** (circumcision, Sabbath, kosher food laws) that excluded Gentiles from God’s single covenant family!',
              '**Critical synthesis**: both perspectives illuminate Paul — Justification simultaneously liberates burdened consciences through divine grace AND dismantles ethnic barriers between Jew and Gentile.',
            ],
            subHeading: 'Paul’s View of the Mosaic Law (Romans 7–8)',
            subBullets: [
              'Paul insists the Law itself is *"holy, righteous and good"* (Rom 7:12), yet powerless to overcome indwelling Sin — fulfilled instead by life in the **Holy Spirit** producing the "fruit of the Spirit" (love, joy, peace, patience — Gal 5:22).',
            ],
            exampleHeading: 'Landmark Verse: Galatians 3:28',
            examples: [
              '*"There is neither Jew nor Greek, neither slave nor free, nor is there male and female, for you are all one in Christ Jesus"* — a revolutionary spiritual charter of radical egalitarianism inside the Greco-Roman hierarchy.',
            ],
            glossaryPills: [
              { term: 'Justification by Faith', definition: 'Pauline doctrine that humanity is put right with God freely through trust in Christ’s saving grace rather than Mosaic legal observance.' },
              { term: 'Covenantal Nomism', definition: 'E.P. Sanders’s scholarship showing first-century Judaism viewed salvation as initiated by God’s grace, with Torah obedience as grateful covenant response.' },
            ],
          },
          {
            title: 'Church Ethics, Agape Love & Tensions Over Women and Slavery',
            summary: 'Paul’s pastoral letters (especially 1 Corinthians and Philemon) apply radical Resurrection theology to messy urban church disputes.',
            bullets: [
              '**The Body of Christ & *Agape* (1 Cor 12–13)**: facing snobbish factions over spiritual gifts (*glossolalia*) and rich believers humiliating the poor at the Lord’s Supper (1 Cor 11), Paul insists every member is indispensable and crowns **agape** (self-giving love) above every gift.',
              '**Resurrection Anchor (1 Cor 15)**: *"If Christ has not been raised, our preaching is useless"* — Paul defends bodily spiritual transformation (*soma pneumatikon*) against Greek dualists who despised physical bodies.',
              '**Contested social ethics — Women & Slavery**: Paul commends female ministry leaders (Phoebe the deacon, Junia the apostle — Rom 16; Priscilla teaching Apollos) and urges Philemon to welcome runaway slave Onesimus *"no longer as a slave, but as a dear brother"*, YET elsewhere instructs women to veil/keep silent (1 Cor 14) and slaves to obey (Household Codes) — sparking major feminist and historical debate over egalitarian principle vs tactical Greco-Roman accommodation.',
            ],
            subHeading: 'Authentic vs Disputed Pauline Epistles',
            subBullets: [
              'Scholars universally accept **7 undisputed letters** (Romans, 1–2 Corinthians, Galatians, Philippians, 1 Thessalonians, Philemon), while many consider the Pastoral Epistles (1–2 Timothy, Titus — containing stricter patriarchal rules like 1 Tim 2:12) later pseudepigraphal writings by Paul’s followers.',
            ],
            exampleHeading: 'Feminist Reassessment: Elizabeth Schüssler Fiorenza',
            examples: [
              'Shows early Pauline house churches exhibited remarkable female leadership (Gal 3:28, Rom 16), which later second-generation patriarchal institutionalisation progressively restricted.',
            ],
            glossaryPills: [
              { term: 'agape', definition: 'Unconditional, self-sacrificial Christian love placed by Paul (1 Corinthians 13) as the supreme ethic governing community life.' },
              { term: 'New Perspective on Paul', definition: 'Modern scholarly movement (Sanders, Dunn, Wright) reinterpreting Paul’s critique of "works of the Law" as opposing ethnic exclusion of Gentiles rather than Jewish legalism.' },
            ],
            memoryAid: 'Paul’s 3 Core Pillars: Grace/Justification (Rom/Gal) + Body of Christ/Agape (1 Cor) + Egalitarian Tension (Gal 3:28 vs Household Codes)!',
            commonMistake: 'Calling Paul a simple misogynist without distinguishing the 7 undisputed epistles (praising female co-workers Phoebe, Junia, Chloe, Priscilla) from disputed later Pastoral letters (1 Timothy).',
          },
          {
            title: 'Paul’s Influence: "Founder of Christianity" or Faithful Interpreter of Jesus?',
            summary: 'One of Cambridge 9484’s favourite evaluation essays asks whether Paul invented a new religion centred *about* Jesus rather than preserving Jesus’s own message.',
            bullets: [
              '**Discontinuity thesis (Wrede, Hyam Maccoby)**: Jesus preached the Kingdom of God to Jews in Galilee using parables; Paul rarely quotes Jesus’s parables, focuses heavily on the cosmic Cross and Resurrection, and drops Torah observance for Gentiles — allegedly turning the *preacher* into the *preached*.',
              '**Continuity thesis (James Dunn, N.T. Wright, F.F. Bruce)**: Paul explicitly echoes Jesus’s core teachings (Abba Father, enemy-love, divorce, Lord’s Supper in 1 Cor 11, humble servant ethic), translates Jesus’s Aramaic Kingdom message faithfully into urban Greek idiom, and explains *why* Jesus’s death and Resurrection changed history.',
              '**Balanced judgement**: Paul did not invent Christianity from scratch, yet as its first great missionary theologian he decisively translated a Palestinian Jewish renewal movement into a universal faith.',
            ],
            subHeading: 'Occasional Nature of Paul’s Letters',
            subBullets: [
              'Paul wrote *pastoral crisis responses* to specific congregations — never systematic textbooks — explaining why emphases shift sharply between fierce Galatians and diplomatic Romans.',
            ],
            exampleHeading: 'Textual Echoes of Jesus in Paul',
            examples: [
              'Romans 12:14 ("bless those who persecute you") and Galatians 5:14 (whole Law summed in loving neighbour) faithfully mirror Jesus’s Sermon on the Mount even without verbatim citation.',
            ],
            glossaryPills: [
              { term: 'eschatology', definition: 'Theological reflection on God’s ultimate purpose, resurrection, final judgement, and renewal of creation.' },
            ],
          },
        ],
        checklistPoints: [
          'Contrast the Traditional Reformation reading of Justification by Faith with E.P. Sanders’s and N.T. Wright’s New Perspective on Paul.',
          'Evaluate Paul’s community ethics (Body of Christ, agape, Resurrection) and contested passages on women and slavery.',
          'Assess the scholarly debate over whether Paul was the "second founder" of Christianity or Jesus’s faithful interpreter.',
        ],
        mcqs: [
          {
            prompt: 'How did E.P. Sanders’s concept of "Covenantal Nomism" revolutionise modern interpretation of Paul’s letters?',
            options: [
              'It showed first-century Jews obeyed Torah in grateful response to God’s prior grace rather than trying to earn salvation, reframing Paul’s target as ethnic boundary markers excluding Gentiles',
              'It proved Paul rejected belief in Jesus’s Resurrection',
              'It argued Judaism lacked any concept of divine grace',
              'It denied Paul wrote the Letter to the Romans',
            ],
            correctIndex: 0,
            explanation: 'By correcting caricatures of Judaism, the New Perspective illuminated Paul’s passion for Jew-Gentile unity in one covenant family.',
          },
          {
            prompt: 'Why is distinguishing Paul’s seven undisputed epistles from later disputed Pastoral Epistles (1–2 Timothy, Titus) essential when evaluating Paul’s attitude toward women?',
            options: [
              'In undisputed letters like Romans 16 and Galatians 3:28 Paul affirms female co-workers like Phoebe and Junia, whereas the strictest bans on women teaching appear in disputed later Pastoral texts',
              'All ancient letters were written on identical dates by the same scribe',
              'Undisputed Pauline letters never mention any women by name',
              'Galatians 3:28 strictly forbids women from joining churches',
            ],
            correctIndex: 0,
            explanation: 'Recognising authorship debates prevents oversimplified judgements and shows how early egalitarianism tightened in later generations.',
          },
          {
            prompt: 'What central argument do scholars like William Wrede raise when suggesting Paul was the "true founder" of Christianity?',
            options: [
              'Jesus preached the Kingdom of God through Jewish parables, whereas Paul shifted focus to faith in Christ’s cosmic atoning death and dropped Torah markers for Gentiles',
              'Paul lived a full century before Jesus of Nazareth',
              'Jesus never taught about forgiveness or love of enemies',
              'Paul forbade churches from celebrating the Lord’s Supper',
            ],
            correctIndex: 0,
            explanation: 'Yet continuity scholars counter that Paul faithfully translated the meaning of Jesus’s life, death, and Resurrection into Greco-Roman urban contexts.',
          },
        ],
        multiSelect: {
          prompt: 'Select TWO major pastoral problems inside the Corinthian church addressed by Paul in 1 Corinthians.',
          options: [
            'Class divisions at the Lord’s Supper where wealthy hosts ate lavishly while poorer members went hungry',
            'Rivalries over flashy spiritual gifts (such as speaking in tongues) without unifying self-giving agape love',
            'Refusal by Corinthian believers to live inside Greek cities',
            'Unanimous agreement among all factions under a single bishop',
          ],
          correctIndices: [0, 1],
          explanation: 'Paul deployed Body-of-Christ interdependence (Ch. 12) and the hymn to agape (Ch. 13) directly to heal Corinthian snobbery and factionalism.',
        },
        fillBlank: {
          prompt: 'Complete the Pauline theological concepts.',
          segments: ['Paul’s core teaching that humans are reconciled to God by grace through trust in Christ is ', ', while E.P. Sanders characterised first-century Jewish grace-plus-Torah piety as ', '.'],
          wordBank: ['Justification by Faith', 'Covenantal Nomism', 'realised eschatology', 'Messianic Secret'],
          answers: ['Justification by Faith', 'Covenantal Nomism'],
          explanation: 'Pairing traditional Reformation insight with Sanders’s New Perspective unlocks A* analysis of Romans and Galatians.',
        },
        flashcards: [
          { front: 'How does Paul address slavery in his brief Letter to Philemon?', backBullets: ['Does not denounce the Roman institution of slavery politically.', 'Yet subverts its foundation by pleading with Philemon to welcome runaway slave Onesimus "no longer as a slave, but as a dear brother" in Christ.'] },
          { front: 'What does Paul mean by "spiritual body" (*soma pneumatikon*) in 1 Corinthians 15?', backBullets: ['Resurrection is neither a disembodied Greek ghost nor a mere resuscitated corpse.', 'It is a real, transformed, imperishable bodily existence animated by God’s Spirit.'] },
          { front: 'Why did Paul call the Cross "a stumbling block to Jews and foolishness to Gentiles" (1 Cor 1:23)?', backBullets: ['To Jews, a crucified Messiah seemed cursed (Deut 21:23); to Greeks, a tortured god seemed absurd.', 'Paul embraces this paradox as God’s upside-down wisdom shaming human power.'] },
          { front: 'Give three examples of continuity between Jesus and Paul.', backBullets: ['Intimate address to God as *Abba* (Rom 8:15), love of neighbour/enemies fulfilling the Law (Rom 12–13), and care for the poor/humble service (Phil 2).'] },
          { front: 'Why do scholars emphasise the "occasional" nature of Paul’s epistles?', backBullets: ['Each letter tackles urgent local crises (Judaisers in Galatia, factionalism in Corinth).', 'We hear "one end of a telephone conversation", so context is vital to avoid misreading.'] },
        ],
        examStimulus: 'Critics have long debated whether Paul distorted Jesus’s simple ethical message or faithfully interpreted its universal meaning.',
        examParts: [
          {
            label: '(a)',
            prompt: 'Evaluate the view that Paul, rather than Jesus, was the true founder of Christianity. [6 marks]',
            marks: 6,
            modelAnswer: 'Scholars such as William Wrede argue Paul substantially transformed Jesus’s movement: whereas the Synoptic Jesus preached the Kingdom of God in Galilee using parables within Jewish Torah observance, Paul rarely quotes Jesus’s parables, shifts the centre to faith in Christ’s cosmic atoning death and Resurrection (Justification by Faith), and abolishes ethnic Torah markers like circumcision for Gentile converts. However, continuity scholars such as James Dunn and N.T. Wright persuasively counter that Paul did not invent a rival religion: he faithfully preserves core traditions (such as the Lord’s Supper in 1 Corinthians 11 and Resurrection creeds in 1 Corinthians 15), echoes Jesus’s ethic of Abba prayer, enemy-love, and sacrificial service (agape), and translated Jesus’s Kingdom message into Greco-Roman cities precisely because the Resurrection transformed the preacher into the proclaimed Lord. Overall, Jesus remains the indispensable historical and spiritual source of Christianity, yet Paul was its pivotal missionary theologian who articulated its universal theology for the Gentile world.',
            markPoints: [
              { description: 'Arguments for discontinuity (Wrede: Kingdom parables vs cosmic Cross/Justification/Gentile Law shift)', keywords: ['wrede', 'parables', 'justification', 'circumcision'] },
              { description: 'Arguments for continuity (Dunn/Wright: Lord’s Supper/creeds, Abba/agape ethic, Resurrection translation)', keywords: ['dunn', 'wright', 'agape', 'resurrection'] },
              { description: 'Recognition of occasional pastoral letters adapting to Greco-Roman urban contexts', keywords: ['greco-roman', 'gentile', 'translated'] },
              { description: 'Balanced concluding judgement distinguishing historical source (Jesus) from universal theologian (Paul)', keywords: ['however', 'overall', 'source', 'theologian'] },
            ],
          },
        ],
      },
      {
        id: 'al-rs-2-3',
        code: '2.3',
        slug: '2.3-persecution-constantine-and-early-creeds',
        title: 'Persecution, Imperial Rome, Constantine & Early Ecumenical Creeds',
        readingMinutes: 12,
        videoTitle: 'Christianity from Judaism to Constantine — Crash Course World History #11',
        youtubeId: 'TG55ErfdaeY',
        videoChannel: 'CrashCourse',
        videoDuration: '11:37',
        courseMatchSummary: '3 of 3 sections match Cambridge International A-Level Biblical Studies (9484 Paper 2)',
        cards: [
          {
            title: 'Roman Persecution, Martyrdom & Early Christian Apologists',
            summary: 'Before 313 CE, Christians shifted from a tolerated Jewish subgroup to an illegal sect suspected of civic disloyalty.',
            bullets: [
              '**Why Rome persecuted Christians**: refusal to burn incense to imperial gods (seen as *"atheism"* threatening *pax deorum* — divine favour over Rome), secret love-feasts triggering wild rumours, and Christian allegiance to Christ as *Kyrios* ("Lord") clashing with Caesar’s absolute claim.',
              '**Pattern of persecution**: mostly sporadic and local (Nero scapegoating Christians after the 64 CE Fire of Rome; Pliny–Trajan correspondence ~112 CE — "do not hunt them out, punish if unrepentant"), escalating into empire-wide systematic purges only under **Decius (250 CE)** and **Diocletian’s Great Persecution (303–311 CE)**.',
              '**Martyrdom & Apologists**: courageous witness (*martys* = "witness", e.g., Perpetua, Polycarp) famously moved Tertullian to declare **"the blood of the martyrs is the seed of the Church"**, while intellectual **Apologists** (Justin Martyr, Origen) defended Christianity’s rationality and civic morality.',
            ],
            subHeading: 'Internal Challenges: Gnosticism & Formation of the Canon',
            subBullets: [
              'Facing **Gnosticism** (viewing physical matter as evil and claiming secret salvation knowledge) and **Marcion** (rejecting the Old Testament!), church bishops like Irenaeus clarified the **fourfold Gospel canon**, apostolic succession, and the **Apostles’ Creed** affirming God as good Creator.',
            ],
            exampleHeading: 'Primary Source: Pliny the Younger to Emperor Trajan (~112 CE)',
            examples: [
              'Roman governor Pliny investigated Christians in Bithynia and found no crimes — only early-morning hymns to "Christ as to a god" and moral pledges against theft and fraud.',
            ],
            glossaryPills: [
              { term: 'Gnosticism', definition: 'Second-century dualistic movement viewing the material universe as evil and teaching salvation through secret spiritual knowledge (*gnosis*).' },
              { term: 'canon', definition: 'Authoritative list of sacred scriptural books recognised by the early church as normative for Christian faith and teaching.' },
            ],
          },
          {
            title: 'Constantine, Edict of Milan (313 CE) & Council of Nicaea (325 CE)',
            summary: 'Within a single generation, Christianity vaulted from Diocletian’s persecutions to the favoured faith of the Roman Empire.',
            bullets: [
              '**Constantine’s conversion & Edict of Milan (313 CE)**: attributing victory at the **Milvian Bridge (312 CE)** to the Christian Chi-Rho sign, Constantine and Licinius issued the **Edict of Milan**, legalising Christianity and restoring confiscated churches; later **Theodosius I (380 CE)** made Nicene Christianity the official state religion.',
              '**Arian Controversy & Council of Nicaea (325 CE)**: Alexandrian priest **Arius** taught *"there was a time when the Son was not"* (making Christ a created, lesser being); **Athanasius** countered that only fully divine God can save humanity; Nicaea enshrined **homoousios** ("of the same substance/being" with the Father) in the **Nicene Creed**.',
              '**Council of Chalcedon (451 CE)**: later defined Christ as **one person in two natures** — fully divine and fully human, "without confusion, change, division, or separation".',
            ],
            subHeading: 'Was Constantine’s Patronage a Blessing or a Fall?',
            subBullets: [
              '**Blessing**: ended brutal martyrdoms, funded charity/hospitals, enabled global ecumenical councils, and shaped humane legal reforms. **Critique**: diluted radical pacifism/poverty with nominal political converts, imperial wealth, and state coercion against heretics and pagans.',
            ],
            exampleHeading: 'Theological Precision at Nicaea: One Greek Letter (*Iota*)',
            examples: [
              'The massive Christological battle hung on one Greek letter — *homoousios* ("same substance", orthodox) vs *homoiousios* ("similar substance", semi-Arian) — proving early theology cared passionately about how God truly meets humanity in Christ.',
            ],
            glossaryPills: [
              { term: 'Edict of Milan (313 CE)', definition: 'Imperial decree by Emperors Constantine and Licinius granting religious toleration across Rome and ending Christian persecution.' },
              { term: 'homoousios', definition: 'Key Greek term adopted at the Council of Nicaea (325 CE) affirming that God the Son is "of one substance/being" with God the Father.' },
            ],
            memoryAid: 'Early Church Milestones: 64 Nero → 112 Pliny → 313 Edict of Milan → 325 Nicaea (Homoousios) → 380 State Religion → 451 Chalcedon!',
            commonMistake: 'Writing that Constantine made Christianity the official Roman state religion in 313 CE — the Edict of Milan only *legalised* tolerance; **Emperor Theodosius I** made it the official state religion in **380 CE**!',
          },
          {
            title: 'Monasticism & Preserving Radical Christian Witness',
            summary: 'When martyrdom ended and worldly imperial privilege rose, thousands fled to Egyptian and Syrian deserts seeking radical spiritual authenticity.',
            bullets: [
              '**Desert Fathers & Mothers (Antony of Egypt, Pachomius)**: pursued ascetic solitude, scripture, fasting, and humility as "white martyrdom" contrasting with wealthy urban bishops.',
              '**Benedictine Monasticism (St Benedict, ~530 CE)**: balanced prayer (*ora*) and manual work (*labora*), later preserving literacy, agriculture, hospitality, and ancient manuscripts across early medieval Europe.',
              '**Historical continuity**: monastic reform movements repeatedly recalled the institutional church back toward the communal simplicity of Acts 2.',
            ],
            subHeading: 'Evaluating Early Church Institutionalisation',
            subBullets: [
              'Transition from charismatic house churches to structured episcopacy (bishops), canon, and creeds sacrificed some spontaneity yet preserved core theological identity across centuries and empires.',
            ],
            exampleHeading: 'Sociological Parallel: Rodney Stark’s *The Rise of Christianity*',
            examples: [
              'Stark noted Christianity’s steady growth owed heavily to radical charity during urban plagues, elevated status of women (forbidding female infanticide), and tight urban support networks long before Constantine.',
            ],
            glossaryPills: [
              { term: 'Arianism', definition: 'Fourth-century theological view taught by Arius holding that Jesus Christ was created by God the Father and therefore subordinate rather than co-eternal.' },
            ],
          },
        ],
        checklistPoints: [
          'Explain the political and religious causes of Roman persecution and how martyrdom and apologists shaped early identity.',
          'Trace how Gnosticism, Marcion, and Arianism drove the formation of the New Testament canon and the Nicene/Chalcedonian Creeds.',
          'Evaluate the profound positive and negative consequences of Constantine’s Edict of Milan (313 CE) for Christianity.',
        ],
        mcqs: [
          {
            prompt: 'Why did Roman authorities primarily distrust and sporadically persecute Christians before 313 CE?',
            options: [
              'Refusal to offer sacrifice to imperial gods looked like civic disloyalty ("atheism") endangering the Empire’s divine favour (*pax deorum*)',
              'Christians launched armed military rebellions to overthrow every emperor',
              'Christians refused to speak Greek or Latin',
              'Emperor Constantine banned all monotheistic religions in 112 CE',
            ],
            correctIndex: 0,
            explanation: 'In Rome, state religion was civic patriotism — refusing emperor-cult sacrifice struck officials as stubborn political treason.',
          },
          {
            prompt: 'What key Christological doctrine did the Council of Nicaea (325 CE) affirm against Arius?',
            options: [
              'That God the Son is *homoousios* ("of one substance/being") and co-eternal with God the Father rather than a created subordinate being',
              'That Jesus was purely an ordinary human teacher adopted at baptism',
              'That physical matter was created by an evil demiurge',
              'That the Old Testament must be removed from the Christian Bible',
            ],
            correctIndex: 0,
            explanation: 'Athanasius argued that if Christ were merely a created creature, he could not truly unite fallen humanity with the eternal God.',
          },
          {
            prompt: 'Which common historical misconception about Emperor Constantine must A-Level essays avoid?',
            options: [
              'Claiming Constantine made Christianity the mandatory official state religion in 313 CE — the Edict of Milan granted legal toleration, while Theodosius I made it the state religion in 380 CE',
              'Stating Constantine convened the Council of Nicaea in 325 CE',
              'Noting that Constantine attributed his Milvian Bridge victory to Christ',
              'Observing that Constantinian patronage ended imperial persecution of Christians',
            ],
            correctIndex: 0,
            explanation: 'Distinguishing 313 CE legalisation (Constantine) from 380 CE state establishment (Theodosius I) shows rigorous historical precision.',
          },
        ],
        multiSelect: {
          prompt: 'Select TWO major forces that motivated the early church to define a formal New Testament canon and creeds during the 2nd–4th centuries.',
          options: [
            'Countering Gnostic dualism and Marcion’s attempt to cut the Old Testament and most Gospels out of Christian scripture',
            'Resolving bitter internal Christological splits like the Arian controversy to preserve unified apostolic teaching across empires',
            'Fulfilling a demand from Emperor Nero in 64 CE',
            'Eliminating all four Gospels in favour of a single merged narrative',
          ],
          correctIndices: [0, 1],
          explanation: 'Defining scripture (canon) and core faith summaries (creeds) emerged directly in response to theological crises and heresy debates.',
        },
        fillBlank: {
          prompt: 'Complete the early church turning points.',
          segments: ['Constantine ended imperial persecution through the 313 CE ', ', and in 325 CE the Council of Nicaea rejected Arianism by affirming Christ as ', ' ("of one substance") with the Father.'],
          wordBank: ['Edict of Milan', 'homoousios', 'Council of Jerusalem', 'Covenantal Nomism'],
          answers: ['Edict of Milan', 'homoousios'],
          explanation: 'Legal freedom in 313 CE immediately enabled empire-wide theological councils like Nicaea in 325 CE.',
        },
        flashcards: [
          { front: 'What did Pliny’s ~112 CE letter to Emperor Trajan reveal about early Christians?', backBullets: ['Met before dawn to sing hymns "to Christ as to a god", share ordinary meals, and pledge ethical honesty.', 'Trajan ruled Christians should not be hunted down, yet executed if formally accused and refusing to recant.'] },
          { front: 'Who was Marcion (~144 CE) and why did he force canon formation?', backBullets: ['Taught the harsh Old Testament Creator was a different god from Jesus’s loving Father.', 'Compiled a stripped-down Bible (edited Luke + 10 Paul letters), prompting orthodox bishops to affirm all four Gospels and the Old Testament.'] },
          { front: 'What did the Council of Chalcedon (451 CE) establish?', backBullets: ['Balanced Christology: Jesus is one unified person possessing two complete natures — fully God and fully human, without confusion or division.'] },
          { front: 'Why did desert monasticism surge right AFTER Constantine legalised Christianity?', backBullets: ['With martyrdom gone and worldly comfort pouring into state-backed churches, ascetics like Antony sought radical poverty and prayer ("white martyrdom").'] },
          { front: 'Give two arguments why Constantine’s conversion was BOTH a gain and a risk for Christianity.', backBullets: ['Gain: halted slaughter, enabled charity, universal councils, and cultural growth.', 'Risk: compromised prophetic critique of empire, brought nominal political converts, and led to state coercion of dissenters.'] },
        ],
        examStimulus: 'Emperor Constantine’s Edict of Milan (313 CE) transformed Christianity from a persecuted underground movement into a favoured imperial institution.',
        examParts: [
          {
            label: '(a)',
            prompt: 'Evaluate whether Constantine’s patronage was ultimately beneficial or harmful for the early Christian church. [6 marks]',
            marks: 6,
            modelAnswer: 'Constantine’s conversion brought undeniable institutional benefits: the 313 CE Edict of Milan ended brutal state persecutions such as Diocletian’s, restored property, funded charitable hospitals and churches, and enabled bishops across the Empire to gather freely at the Council of Nicaea (325 CE) to resolve the Arian controversy and affirm unified orthodox Christology (*homoousios*). However, critics from early desert monastics to modern theologians argue imperial privilege gravely compromised the Gospel’s counter-cultural witness: mass nominal conversions diluted moral commitment, bishops gained political wealth and court entanglement, and alliance with imperial power gradually eroded early Christian pacifism and led after Theodosius I (380 CE) to coercive suppression of pagans and heretics. Overall, while Constantine safeguarded the church’s physical survival and global institutional unity, imperial establishment came at a serious spiritual cost that prompted monasticism and later reform movements to reclaim the radical simplicity of Acts.',
            markPoints: [
              { description: 'Benefits (ending persecution via Edict of Milan 313, charity/churches, Nicaea 325/homoousios unity)', keywords: ['edict of milan', 'persecutions', 'nicaea', 'homoousios'] },
              { description: 'Harms (nominal converts, political wealth/entanglement, loss of pacifism, coercion)', keywords: ['nominal', 'wealth', 'pacifism', 'coercion'] },
              { description: 'Monastic counter-reaction seeking authentic simplicity', keywords: ['monastic', 'simplicity', 'compromised'] },
              { description: 'Balanced concluding judgement weighing institutional survival against spiritual cost', keywords: ['however', 'overall', 'survival', 'cost'] },
            ],
          },
        ],
      },
    ],
  },
  {
    number: 3,
    title: 'A-Level Paper 3 — Prophets of the Old Testament: Covenant & Social Justice',
    accentColor: '#B45309',
    cheatSummary: 'Nature of Hebrew prophecy (navi, covenant prosecutor, call narratives, symbolic actions), Isaiah’s holiness and messianic hope, Amos’s fierce social justice, Hosea’s covenant marriage metaphor, and Jeremiah’s Exile and New Covenant.',
    cheatHeading: 'Paper 3 Old Testament Prophecy Core (CIE 9484)',
    cheatPoints: [
      'A biblical prophet (*navi* — "spokesperson") is primarily a **forth-teller** (covenant conscience speaking God’s justice into present crises) rather than merely a crystal-ball fortune-teller!',
      'Prophetic forms: call narratives (Isaiah 6 "Here am I, send me"; Jeremiah 1), **covenant lawsuit** (*rib*), **symbolic actions** (Hosea’s marriage to Gomer, Jeremiah’s smashed clay jar/yoke), and judgment-plus-hope oracles.',
      'Amos (8th c. BCE Northern Kingdom): shepherd from Tekoa condemning empty temple ritual divorced from economic justice (*"Let justice roll down like waters"*, Amos 5:24) and exploitation of the poor ("cows of Bashan").',
      'Isaiah (holiness of God, Immanuel sign, Suffering Servant in Deutero-Isaiah 40–55) & Jeremiah (weeping prophet during Babylon’s 587 BCE Exile, false vs true prophets, and the **New Covenant** written on human hearts — Jer 31:31–34).',
    ],
    cheatPitfalls: [
      'Never define biblical prophecy solely as "predicting the distant future" — emphasise covenant fidelity, political critique, and social ethics in the prophet’s own Assyrian/Babylonian historical crisis!',
      'In Isaiah, distinguish scholarly divisions cleanly: **First Isaiah (Ch. 1–39, 8th c. Jerusalem)**, **Deutero-Isaiah (Ch. 40–55, Babylonian Exile — Servant Songs)**, and **Trito-Isaiah (Ch. 56–66, post-exilic return)**.',
      'Explain *why* Hosea and Amos attack temple sacrifices: not because worship itself is evil, but because lavish sacrifice paired with oppressing widows and bribing judges violates the Sinai Covenant.',
    ],
    subtopics: [
      {
        id: 'al-rs-3-1',
        code: '3.1',
        slug: '3.1-nature-of-biblical-prophecy-covenant-and-isaiah',
        title: 'Nature of Biblical Prophecy: Covenant, Call Narratives & Isaiah',
        readingMinutes: 13,
        videoTitle: 'Introduction to Old Testament Prophets & Book of Isaiah',
        youtubeId: 'CGxWniJzy4U',
        videoChannel: 'BibleProject',
        videoDuration: '09:10',
        courseMatchSummary: '3 of 3 sections match Cambridge International A-Level Biblical Studies (9484 Paper 3)',
        cards: [
          {
            title: 'What Is a Hebrew Prophet? Call Narratives & Covenant Conscience',
            summary: 'Classical Hebrew prophets acted as fearless covenant spokespeople holding kings, priests, and wealthy elites accountable to Yahweh’s Torah.',
            bullets: [
              '**Forth-telling vs Fore-telling**: Hebrew *navi* means one called to speak God’s word (*"Thus says the LORD"*); prophets confronted immediate idolatry, political alliances, and corruption — foretelling imminent Assyrian or Babylonian judgement only as covenant consequence if Israel refused repentance (*teshuvah*).',
              '**Classical Call Narrative Pattern (Norman Habel)**: (1) Divine confrontation, (2) Introductory word, (3) Commission, (4) Objection/inadequacy (Moses’s speech, Isaiah’s unclean lips, Jeremiah’s youth), (5) Divine reassurance & purifying sign (burning coal in **Isaiah 6**).',
              '**True vs False Prophets (e.g., Jeremiah vs Hananiah, Jer 28)**: false "court prophets" sold comforting nationalist slogans (*"Peace, peace"*) for royal wages, whereas true prophets spoke costly unpopular truth tested by moral fidelity to covenant justice and historical fulfilment.',
            ],
            subHeading: 'Evolution from Ecstatic Seers to Classical Writing Prophets',
            subBullets: [
              'Early prophetic bands (*nabi’im*, 1 Samuel) and lone champions like Elijah/Elisha paved the way for 8th–6th century classical writing prophets (Amos, Hosea, Isaiah, Micah, Jeremiah) whose poetic oracles addressed whole nations.',
            ],
            exampleHeading: 'Iconic Vision: Isaiah’s Temple Call (Isaiah 6:1–8)',
            examples: [
              'Confronted by the transcendent *"Holy, holy, holy"* King in the year King Uzziah died (740 BCE), Isaiah experiences acute moral awe before burning coal purifies his lips to volunteer: *"Here am I! Send me."*',
            ],
            glossaryPills: [
              { term: 'navi', definition: 'Hebrew word for a prophet — an authorised covenant spokesperson called to speak God’s message of justice and hope to their generation.' },
              { term: 'covenant lawsuit', definition: 'Prophetic literary form (*rib*) casting God as plaintiff calling heaven and earth as witnesses against Israel’s breach of the Sinai Covenant.' },
            ],
          },
          {
            title: 'Isaiah of Jerusalem: Holiness, Politics & The Song of the Vineyard',
            summary: 'Ministering across forty turbulent years of Assyrian expansion, Isaiah anchored political survival solely in radical trust in the "Holy One of Israel".',
            bullets: [
              '**Song of the Vineyard (Isaiah 5:1–7)**: a masterwork of prophetic trap-rhetoric — singing a love ballad about a lovingly tended vineyard yielding only wild sour grapes before pivoting with Hebrew wordplay: God looked for *mishpat* (justice) and saw *mispah* (bloodshed); looked for *tsedaqah* (righteousness) and heard *tse’aqah* (outcry of the oppressed)!',
              '**Faith vs Foreign Alliances (Syro-Ephraimite Crisis, Isaiah 7)**: when panicked King Ahaz sought military rescue from Assyria instead of trusting God (*"If you do not stand firm in faith, you will not stand at all"*), Isaiah delivered the **Immanuel sign** (*"God with us"*, 7:14) — originally signalling deliverance within a child’s early years, later re-read messianically in Matthew 1.',
              '**Remnant Theology**: though judgement would prune proud Judah like a felled oak, a faithful purified **remnant** (*Shear-jashub*) would survive to carry God’s covenant mission forward.',
            ],
            subHeading: 'Structure of the Book of Isaiah (Three Historical Horizons)',
            subBullets: [
              'Most scholars recognise **First Isaiah (1–39)** in 8th-century Jerusalem, **Second/Deutero-Isaiah (40–55)** comforting exiles in 6th-century Babylon, and **Third/Trito-Isaiah (56–66)** addressing rebuilding in post-exilic Yehud — unified by Isaiah’s disciples and shared themes of holiness and global redemption.',
            ],
            exampleHeading: 'Social Critique: Isaiah 1:11–17',
            examples: [
              'God declares festival incense detestable while hands are "full of blood" — commanding *"Seek justice, rescue the oppressed, defend the orphan, plead for the widow."*',
            ],
            glossaryPills: [
              { term: 'Deutero-Isaiah', definition: 'Scholarly designation for Isaiah chapters 40–55, composed during the 6th-century BCE Babylonian Exile proclaiming comfort, monotheism, and the Suffering Servant.' },
              { term: 'remnant theology', definition: 'Prophetic assurance that despite devastating national judgement, a faithful purified minority will survive to renew God’s covenant purpose.' },
            ],
            memoryAid: 'Isaiah’s 3 Sections: 1–39 (Assyrian Crisis/Holiness) → 40–55 (Babylonian Exile/Comfort/Servant) → 56–66 (Return & Universal Vision)!',
            commonMistake: 'Reading Isaiah 7:14 (Immanuel) or Isaiah 53 (Suffering Servant) ONLY as Christian predictions — Cambridge 9484 requires evaluating their *original 8th/6th-century Jewish context* FIRST alongside later Christian reinterpretation!',
          },
          {
            title: 'Deutero-Isaiah (Ch. 40–55): Monotheism & The Suffering Servant',
            summary: 'In the dark despair of Babylonian Exile, Second Isaiah proclaimed radical universal monotheism and redemptive suffering.',
            bullets: [
              '**Uncompromising Monotheism**: mocking carved Babylonian idols (Isaiah 44), Deutero-Isaiah declares Yahweh is not merely Israel’s tribal deity, but the sole cosmic Creator who even calls Persian Emperor **Cyrus** his anointed instrument (*mashiach*, 45:1) to free the exiles!',
              '**The Four Servant Songs (42, 49, 50, 52:13–53:12)**: culminates in the **Suffering Servant** (*"despised and rejected... pierced for our transgressions"*), sparking rich interpretive debate — originally referring to **faithful Israel** (suffering in exile to become *"a light to the nations"*), an **anonymous exilic prophet**, or an **ideal messianic figure** later embraced by early Christians to interpret Jesus’s crucifixion.',
              '**New Exodus imagery**: promises highways through the wilderness returning exiles home to renewed Zion.',
            ],
            subHeading: 'Why the Suffering Servant Matters in Both Judaism & Christianity',
            subBullets: [
              'Demonstrates how profound prophetic poetry outlives its original moment, speaking to both Jewish reflections on innocent national suffering and Christian Passion Christology.',
            ],
            exampleHeading: 'Universal Horizon: Isaiah 49:6',
            examples: [
              '*"It is too light a thing that you should be my servant to raise up the tribes of Jacob... I will give you as a light to the nations, that my salvation may reach to the end of the earth."*',
            ],
            glossaryPills: [
              { term: 'Suffering Servant', definition: 'Enigmatic figure in Deutero-Isaiah’s four Servant Songs (especially Isaiah 53) whose vicarious endurance brings healing and light to the nations.' },
            ],
          },
        ],
        checklistPoints: [
          'Explain the role of the Hebrew *navi*, call narrative patterns, and criteria distinguishing true from false prophets.',
          'Analyse First Isaiah’s holiness theology, Song of the Vineyard, Immanuel sign, and remnant hope in 8th-century context.',
          'Evaluate Deutero-Isaiah’s radical monotheism and competing Jewish/Christian interpretations of the Suffering Servant (Isaiah 53).',
        ],
        mcqs: [
          {
            prompt: 'Why do biblical scholars emphasise that a Hebrew prophet (*navi*) was primarily a "forth-teller" rather than a fortune-teller?',
            options: [
              'Prophets chiefly confronted present idolatry, political folly, and economic oppression in light of the Sinai Covenant, announcing future judgement only as moral consequence',
              'Old Testament prophets never mentioned future historical events',
              'Prophets served strictly as paid royal court flatterers',
              'Prophecy dealt exclusively with private mystical meditation detached from politics',
            ],
            correctIndex: 0,
            explanation: 'Covenant accountability in the present crisis — calling Israel back to justice and faithfulness — was the heart of classical prophecy.',
          },
          {
            prompt: 'Why do most modern biblical scholars attribute Isaiah Chapters 40–55 (Deutero-Isaiah) to the 6th-century BCE Babylonian Exile rather than 8th-century Jerusalem?',
            options: [
              'It assumes Jerusalem is already destroyed, addresses discouraged exiles in Babylon, names Persian King Cyrus (539 BCE), and shifts sharply in vocabulary and hopeful tone',
              'It explicitly mentions Julius Caesar and the Roman Empire',
              'It contradicts Isaiah’s belief in one Creator God',
              'It omits all poetic language completely',
            ],
            correctIndex: 0,
            explanation: 'Historical background, Cyrus’s naming, and comforting exilic theology match the ~540 BCE collapse of Babylon precisely.',
          },
          {
            prompt: 'What striking rhetorical wordplay drives Isaiah 5’s Song of the Vineyard?',
            options: [
              'Contrasting the *mishpat* (justice) and *tsedaqah* (righteousness) God expected against the *mispah* (bloodshed) and *tse’aqah* (cries of the oppressed) Judah produced',
              'Praising wealthy landlords for buying up peasants’ ancestral smallholdings',
              'Arguing animal sacrifices erase social exploitation automatically',
              'Celebrating King Ahaz’s military pact with Assyria',
            ],
            correctIndex: 0,
            explanation: 'Isaiah lures listeners into judging a careless vineyard before springing the moral trap ("the vineyard of the LORD is the house of Israel").',
          },
        ],
        multiSelect: {
          prompt: 'Select TWO major scholarly interpretations of the identity of the "Suffering Servant" in Isaiah 53.',
          options: [
            'Collective faithful Israel (or the righteous exilic remnant) enduring unjust suffering to bring God’s light to the nations',
            'An individual prophetic or messianic figure whose vicarious suffering heals others — later adopted by early Christians to understand Jesus’s Cross',
            'King Nebuchadnezzar of Babylon rewarded for destroying Jerusalem',
            'Roman Emperor Constantine legalising Christianity',
          ],
          correctIndices: [0, 1],
          explanation: 'Both collective Israelite and individual prophetic/messianic readings sit strongly within the text of Deutero-Isaiah.',
        },
        fillBlank: {
          prompt: 'Complete the Old Testament prophetic concepts.',
          segments: ['An authorised covenant spokesperson is a Hebrew ', ', while the exilic chapters 40–55 proclaiming universal monotheism and the Suffering Servant are attributed to ', '.'],
          wordBank: ['navi', 'Deutero-Isaiah', 'Logos', 'kerygma'],
          answers: ['navi', 'Deutero-Isaiah'],
          explanation: 'Understanding both prophetic vocation and historical composition layers unlocks top A-Level Paper 3 essays.',
        },
        flashcards: [
          { front: 'List Norman Habel’s five typical elements of a prophetic call narrative.', backBullets: ['Divine confrontation → Introductory word → Commission → Prophet’s objection → Reassurance & sign (e.g., Isaiah 6 burning coal).'] },
          { front: 'How does Isaiah 1 challenge empty temple worship?', backBullets: ['God rejects lavish sacrifices and festivals offered by elites whose hands are stained with bloodshed and oppression.', 'Demands concrete protection for orphans, widows, and the poor.'] },
          { front: 'What was the historical meaning of the Immanuel sign (Isaiah 7:14) in 734 BCE?', backBullets: ['Promised frightened King Ahaz that before a young woman’s (*almah*) newborn child reached moral discernment, attacking northern kings would collapse.', 'Later Greek Septuagint translated *almah* as *parthenos* ("virgin"), which Matthew applied to Jesus’s birth.'] },
          { front: 'Why is calling Persian King Cyrus Yahweh’s "anointed" (*mashiach*, Isa 45:1) so radical?', backBullets: ['Applies Israel’s sacred messianic title to a pagan Gentile emperor.', 'Demonstrates Deutero-Isaiah’s sweeping claim that Yahweh rules ALL world history and empires.'] },
          { front: 'How did true prophets differ from false court prophets?', backBullets: ['Court prophets told kings comforting slogans of guaranteed peace for payment.', 'True prophets stood independently in Yahweh’s council, announcing unpopular repentance grounded in Sinai covenant ethics.'] },
        ],
        examStimulus: 'In Isaiah 53, the Servant is described as "wounded for our transgressions" and "led like a lamb to the slaughter".',
        examParts: [
          {
            label: '(a)',
            prompt: 'Evaluate two different interpretations of the Suffering Servant in Isaiah 53. [6 marks]',
            marks: 6,
            modelAnswer: 'Within its 6th-century BCE exilic context in Deutero-Isaiah, strong textual evidence supports a collective Jewish interpretation: earlier in chapters 41, 44, and 49, God explicitly declares "You are my servant, Israel", suggesting the Servant represents faithful Israel (or its righteous remnant) enduring brutal Babylonian exile innocently yet emerging as a "light to the nations" whose survival reveals God’s justice. However, other verses — especially Isaiah 49:5–6 where the Servant has a mission *to* bring Israel back to God, and Isaiah 53’s vivid personal death and burial — point many scholars toward an individual figure such as an anonymous martyred exilic prophet or future ideal messianic king. Early Christians (Acts 8, 1 Peter 2) saw this individual vicarious suffering dramatically fulfilled in Jesus’s crucifixion. Overall, the Servant’s deliberate poetic openness probably originally bridged faithful Israel and an individual prophetic exemplar in exile, making later Christian messianic application a profound theological re-reading rather than the sole literal sixth-century meaning.',
            markPoints: [
              { description: 'Collective Israel / faithful remnant reading supported by Isa 41/44/49 ("You are my servant, Israel")', keywords: ['israel', 'collective', 'exile', 'remnant'] },
              { description: 'Individual reading (martyred prophet or messianic figure supported by 49:5–6 / 53 personal death)', keywords: ['individual', 'prophet', 'messianic', 'death'] },
              { description: 'Early Christian typological/Christological application to Jesus’s Cross', keywords: ['christian', 'jesus', 'crucifixion', 'vicarious'] },
              { description: 'Balanced concluding judgement respecting original 6th-century context alongside later theological richness', keywords: ['however', 'overall', 'context', 're-reading'] },
            ],
          },
        ],
      },
      {
        id: 'al-rs-3-2',
        code: '3.2',
        slug: '3.2-amos-hosea-and-jeremiah-justice-exile-new-covenant',
        title: 'Amos, Hosea & Jeremiah: Social Justice, Idolatry, Exile & New Covenant',
        readingMinutes: 14,
        videoTitle: 'Book of Amos & Prophetic Social Justice Overview',
        youtubeId: 'mGgWaPGpGz4',
        videoChannel: 'BibleProject',
        videoDuration: '07:12',
        courseMatchSummary: '3 of 3 sections match Cambridge International A-Level Biblical Studies (9484 Paper 3)',
        cards: [
          {
            title: 'Amos: Economic Justice, Hypocrisy & The Day of the LORD',
            summary: 'An ordinary Judean herdsman sent north to wealthy Bethel (~760 BCE), Amos unleashed the Old Testament’s fiercest indictment of economic greed masked by lavish worship.',
            bullets: [
              '**Rhetorical ambush (Amos 1–2)**: first condemns war crimes of surrounding enemy nations (Damascus, Gaza, Edom — winning smug Northern cheers!) before turning abruptly on Israel itself for *"selling the righteous for silver and the needy for a pair of sandals"* (2:6).',
              '**Indictment of elite luxury & empty ritual**: blasts rigged market scales, debt slavery, bribed courts, and ivory-couch opulence ("cows of Bashan", 4:1); God flatly rejects noisy temple hymns: *"Take away from me the noise of your songs... But let justice roll down like waters, and righteousness like an ever-flowing stream"* (5:23–24).',
              '**Inverting the "Day of the LORD" (Amos 5:18–20)**: Israelites assumed God’s coming Day meant triumph over enemies — Amos shocks them: *"It is darkness, not light!"* Election brings **greater accountability**, not immunity (*"You only have I known... therefore I will punish you"*, 3:2).',
            ],
            subHeading: 'Visions of Judgement (Amos 7–9)',
            subBullets: [
              'Amos intercedes successfully to halt locusts and fire, yet the **Plumb Line** (measuring crooked walls) and **Basket of Ripe Summer Fruit** (*qayits* punning on *qets*, "the end") signal Israel’s fall is irreversible — fulfilled by Assyria in 722 BCE.',
            ],
            exampleHeading: 'Confrontation at Bethel: Amos vs Priest Amaziah (Amos 7:10–17)',
            examples: [
              'Royal priest Amaziah orders Amos out of the "King’s sanctuary", proving institutional religion had become a state mouthpiece; Amos retorts: *"I am no professional prophet... the LORD took me from following the flock."*',
            ],
            glossaryPills: [
              { term: 'Day of the LORD', definition: 'Prophetic expectation of God’s decisive intervention in history, inverted by Amos from nationalist victory into moral judgement against corrupt Israel.' },
              { term: 'hesed', definition: 'Rich Hebrew covenant term meaning steadfast love, loyal mercy, and faithful devotion central to Hosea’s theology.' },
            ],
          },
          {
            title: 'Hosea: Enacted Parable, Covenant Love (*Hesed*) & Idolatry',
            summary: 'Complementing Amos’s thunderous justice, northern prophet Hosea revealed God’s heartbroken, persistent covenant love through his own painful marriage.',
            bullets: [
              '**Symbolic marriage to Gomer (Hosea 1–3)**: God commands Hosea to marry unfaithful Gomer and name their children stark prophetic warnings (*Jezreel*, *Lo-Ruhamah* "Not Pitied", *Lo-Ammi* "Not My People") — dramatising Israel’s spiritual adultery chasing Canaanite fertility god **Baal**.',
              '**Divine pathos & *Hesed* (Hosea 11:1–9)**: shifting metaphor from betrayed husband to heartbroken parent who taught toddler Ephraim to walk, God cries: *"How can I give you up, O Ephraim?... My compassion grows warm and tender"* — proving divine mercy triumphs over pure wrath.',
              '**Knowledge of God over ritual (Hosea 6:6)**: *"For I desire steadfast love (hesed) and not sacrifice, the knowledge of God rather than burnt offerings"* — later quoted twice directly by Jesus in Matthew’s Gospel!',
            ],
            subHeading: 'Comparing Amos & Hosea',
            subBullets: [
              'Amos (Southern outsider) focuses chiefly on **social/economic ethics** and righteousness; Hosea (Northern insider) focuses chiefly on **religious fidelity, idolatry, and emotional covenant intimacy** — both warn of looming Assyrian exile.',
            ],
            exampleHeading: 'Iconic Enacted Action: Redeeming Gomer (Hosea 3)',
            examples: [
              'Hosea buys back his estranged wife for fifteen shekels of silver and barley, enacting God’s costly grace reclaiming faithless Israel.',
            ],
            glossaryPills: [
              { term: 'symbolic action', definition: 'Dramatic physical performance enacted by a prophet (Hosea’s marriage, Jeremiah’s yoke or smashed jar) embodying God’s word visibly.' },
            ],
            memoryAid: 'Prophetic Trio: Amos = Justice like Waters (Social); Hosea = Hesed/Marriage (Intimacy); Jeremiah = Confessions & New Covenant on the Heart!',
            commonMistake: 'Saying Amos and Hosea demanded the permanent abolition of temple worship — both attacked *hypocritical* worship divorced from justice and covenant fidelity, not sincere devotion.',
          },
          {
            title: 'Jeremiah: The Weeping Prophet, Temple Sermon & The New Covenant',
            summary: 'Prophesying during Judah’s agonising collapse to Babylon (627–587 BCE), Jeremiah endured beatings, stocks, and betrayal while forging hope beyond the Exile.',
            bullets: [
              '**Temple Sermon (Jeremiah 7)**: shattered Judah’s superstitious mantra (*"The temple of the LORD, the temple of the LORD"*) — warning that Zion enjoys zero magical protection while oppressing aliens, orphans, and widows, and predicting Jerusalem’s Temple would share Shiloh’s ruins.',
              '**Symbolic Actions & Confessions**: wore an iron/wooden **ox yoke** signalling surrender to Babylon, smashed a potter’s jar (Ch. 19), and bought a field in Anathoth *during Babylon’s siege* (Ch. 32) as a defiant investment in future restoration; his raw **Confessions** (*"O LORD, you have enticed me... cursed be the day I was born"*, Ch. 20) reveal deep human agony inside prophetic obedience.',
              '**The New Covenant (Jeremiah 31:31–34)**: looking beyond broken Sinai stone tablets and exile, Jeremiah announces a coming **New Covenant** written internally **on human hearts**, bringing direct personal knowledge of God and full forgiveness — foundational for both Judaism’s moral renewal and Jesus’s Last Supper (*"This cup is the new covenant in my blood"*).',
            ],
            subHeading: 'Individual Moral Responsibility (Jeremiah 31:29–30 & Ezekiel 18)',
            subBullets: [
              'Rejecting fatalistic proverbs (*"The parents ate sour grapes, and the children’s teeth are set on edge"*), exilic prophets taught each generation and individual bears personal ethical responsibility before God.',
            ],
            exampleHeading: 'Letter to the Exiles (Jeremiah 29:4–7)',
            examples: [
              'Urged deported Jews in Babylon to build houses, plant gardens, and *"seek the welfare (shalom) of the city where I have sent you"* — laying the spiritual foundation for resilient diaspora Judaism.',
            ],
            glossaryPills: [
              { term: 'New Covenant', definition: 'Jeremiah 31’s prophetic promise of a renewed relationship in which God writes Torah directly onto human hearts with complete forgiveness.' },
            ],
          },
        ],
        checklistPoints: [
          'Analyse Amos’s critique of economic injustice, hollow worship, and inversion of the Day of the LORD.',
          'Evaluate Hosea’s enacted marriage parable and *hesed* covenant intimacy alongside Amos’s social focus.',
          'Explain Jeremiah’s Temple Sermon, symbolic actions, personal Confessions, and theological breakthrough of the New Covenant (Jer 31).',
        ],
        mcqs: [
          {
            prompt: 'How did Amos shock his wealthy 8th-century Israelite listeners regarding the "Day of the LORD" (Amos 5:18–20)?',
            options: [
              'By reversing expectations of easy nationalist victory into a terrifying day of moral judgement ("darkness, not light") against Israel’s own social injustice',
              'By promising God would automatically shield Israel regardless of how they treated the poor',
              'By declaring Israel was never chosen by Yahweh',
              'By instructing merchants to raise grain prices further',
            ],
            correctIndex: 0,
            explanation: 'Amos insisted covenant privilege entails stricter moral responsibility (Amos 3:2), not unconditional immunity.',
          },
          {
            prompt: 'What is the core theological breakthrough of Jeremiah’s "New Covenant" prophecy (Jeremiah 31:31–34)?',
            options: [
              'God’s Law will be written internally onto human hearts rather than only on external stone tablets, paired with personal knowledge of God and radical forgiveness',
              'All moral ethics and Torah principles will be abolished permanently',
              'Salvation will depend strictly on rebuilding Solomon’s golden walls',
              'Future generations will be punished solely for their ancestors’ sins',
            ],
            correctIndex: 0,
            explanation: 'Internalising covenant loyalty offered profound hope when Temple, monarchy, and homeland lay in ruins after 587 BCE.',
          },
          {
            prompt: 'Why did Jeremiah purchase his cousin’s land in Anathoth while Babylonian armies were actively besieging Jerusalem (Jeremiah 32)?',
            options: [
              'As a dramatic symbolic action expressing unshakable faith that God would eventually restore exiled Judah to its homeland',
              'Because he hoped to profit quickly from wartime real estate',
              'To endorse King Zedekiah’s military rebellion against Babylon',
              'Because he believed the siege would end the very next morning',
            ],
            correctIndex: 0,
            explanation: 'Prophetic symbolic actions visibly enacted hope right inside catastrophe ("Houses and fields and vineyards shall again be bought in this land").',
          },
        ],
        multiSelect: {
          prompt: 'Select TWO accurate comparisons between the eighth-century prophets Amos and Hosea.',
          options: [
            'Amos primarily confronts economic exploitation and corrupted courts, whereas Hosea centres on spiritual infidelity (Baal worship) and God’s compassionate *hesed*',
            'Both condemn hypocritical temple sacrifices disconnected from genuine covenant faithfulness and warn of looming Assyrian disaster',
            'Amos preached exclusively in Babylonian exile after 587 BCE while Hosea lived during the Roman Empire',
            'Both praised Israel’s wealthy kings for spotless devotion',
          ],
          correctIndices: [0, 1],
          explanation: 'Pairing Amos’s ethical justice with Hosea’s covenant love yields a rich, complementary picture of 8th-century prophecy.',
        },
        fillBlank: {
          prompt: 'Complete the Old Testament prophetic vocabulary.',
          segments: ['Hosea’s marriage to Gomer functioned as a dramatic ', ' portraying God’s unfailing covenant love (', ') despite Israel’s idolatry.'],
          wordBank: ['symbolic action', 'hesed', 'kerygma', 'homoousios'],
          answers: ['symbolic action', 'hesed'],
          explanation: 'Through lived symbolic suffering, Hosea embodied God’s steadfast *hesed* far more vividly than abstract sermons could.',
        },
        flashcards: [
          { front: 'Why did Amos open his book condemning Damascus, Gaza, Tyre, and Edom first (Amos 1–2)?', backBullets: ['Rhetorical ambush: Israelite listeners applauded hearing foreign enemies judged.', 'Amos then turned the exact same moral standard onto Judah and Israel’s own domestic oppression.'] },
          { front: 'What did Hosea’s three children’s names symbolise?', backBullets: ['Jezreel (dynastic bloodshed), Lo-Ruhamah ("Not Pitied"), Lo-Ammi ("Not My People") — reversing the Sinai covenant formula before later promised restoration.'] },
          { front: 'Why was Jeremiah arrested and nearly executed after his Temple Sermon (Jer 7 & 26)?', backBullets: ['Challenging the popular dogma that Zion’s Temple was inviolable sounded like treason and blasphemy to priests and royal officials.', 'Only elders citing prophet Micah’s precedent saved Jeremiah’s life.'] },
          { front: 'What are Jeremiah’s "Confessions" (Jer 11–20)?', backBullets: ['Intimate laments pouring out anger, loneliness, and despair at God for making him a mocked target.', 'Show biblical prophets were NOT mindless mouthpieces, but deeply human wrestlers with vocation.'] },
          { front: 'Why was Jeremiah 29’s Letter to the Exiles vital for Jewish survival?', backBullets: ['Rejected false prophets promising instant return; taught Jews they could worship Yahweh and seek *shalom* even outside Jerusalem’s Temple.'] },
        ],
        examStimulus: 'Amos declared "Let justice roll down like waters" (5:24), while Jeremiah exposed superstitious reliance on "the temple of the LORD" (7:4).',
        examParts: [
          {
            label: '(a)',
            prompt: 'Explain two ways in which Old Testament prophets criticised contemporary religious worship. [4 marks]',
            marks: 4,
            modelAnswer: 'First, Amos condemned wealthy northern elites who offered lavish sacrifices and loud hymns at Bethel while simultaneously trampling the poor, rigging market scales, and bribing judges — declaring God despised ritual divorced from justice and righteousness (Amos 5:21–24). Second, Jeremiah’s Temple Sermon (Jer 7) denounced superstitious reliance on Jerusalem’s Temple as a magical charm protecting Judah from judgement while people oppressed orphans, widows, and foreigners and worshipped Baal.',
            markPoints: [
              { description: 'Amos’s attack on lavish ritual paired with economic oppression/injustice (Amos 5:21–24)', keywords: ['amos', 'sacrifices', 'poor', 'justice'] },
              { description: 'Jeremiah’s Temple Sermon attacking superstitious trust in Temple while violating ethics/monotheism', keywords: ['jeremiah', 'temple', 'superstitious', 'widows'] },
              { description: 'Clarification that prophets targeted hypocrisy rather than sincere covenant devotion', keywords: ['divorced', 'righteousness', 'bethel'] },
              { description: 'Accurate biblical references and thematic connection', keywords: ['5:21', 'jer 7', 'baal'] },
            ],
          },
        ],
      },
    ],
  },
];
