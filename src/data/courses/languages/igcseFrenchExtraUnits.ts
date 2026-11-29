import { AuthoredTopicSpec, buildAuthoredModule } from '../shared/cieCourseBuilder';

const IGCSE_FRENCH_EXTRA_SPEC: AuthoredTopicSpec[] = [
  {
    number: 5,
    title: 'Advanced Grammar, Pronouns & High-Band Idioms (CIE 0520 Mastery)',
    accentColor: '#2563EB',
    cheatSummary: 'Mastering the full French tense timeline (plus-que-parfait, futur simple, conditionnel, subjonctif), object/adverbial pronouns (le/la/les, lui/leur, y, en), negatives, and authentic idiomatic expressions.',
    cheatHeading: 'A* French Grammar & Complex Structures Toolkit (0520)',
    cheatPoints: [
      '5-Tense A* Timeline: **Plus-que-parfait** (*j’avais visité* — had done) → **Imparfait** (*il pleuvait* — description/habit) → **Passé composé** (*je suis allé(e)* — completed event) → **Présent** (*je fais*) → **Futur simple / Conditionnel** (*j’irai / j’irais*).',
      'Pronoun power: **direct object** (*le/la/les* — *je le regarde*), **indirect object** (*lui/leur* — *je lui parle*), **y** (replaces *à + place/thing*: *j’y vais*), and **en** (replaces *de + quantity*: *j’en bois beaucoup*) — always placed BEFORE the conjugated verb (or before the infinitive!).',
      'Complex negative frames beyond *ne...pas*: *ne...jamais* (never), *ne...plus* (no longer), *ne...rien* (nothing), *ne...personne* (nobody), *ne...que* (only), *ne...ni...ni* (neither...nor).',
      'Instant A* Grade-9/A* boosters: **après avoir + past participle** (*après avoir fini*), **avant de + infinitive**, **depuis + présent** (*j’habite ici depuis cinq ans*), **venir de + infinitive**, and **il faut que + subjonctif** (*il faut que je fasse*).',
    ],
    cheatPitfalls: [
      'Never use *depuis* with the passé composé for an ongoing action ("I have lived here for 5 years") — French MUST use **présent + depuis** (*"J’habite ici depuis cinq ans"*)!',
      'Watch **y** vs **en** carefully: *y* replaces **à** (*Je vais à Paris → J’y vais*); *en* replaces **de / partitive** (*Je mange du pain → J’en mange*).',
      'Never forget **être agreement** in both passé composé AND plus-que-parfait (*elle est allée*, *nous nous sommes amusés*)!',
    ],
    subtopics: [
      {
        id: 'igfr-5-1',
        code: '5.1',
        slug: '5.1-french-tense-timeline-pluperfect-future-conditional',
        title: 'The Complete French Tense Timeline: Pluperfect, Future, Conditional & Subjunctive',
        readingMinutes: 12,
        videoTitle: 'Mastering Intermediate French Reading & Tense Shifts (B1 Level)',
        youtubeId: 'QrwHv056Mio',
        videoChannel: 'Learn French With Alexa',
        videoDuration: '11:10',
        courseMatchSummary: '3 of 3 sections match Cambridge IGCSE French (0520 Papers 1–4)',
        cards: [
          {
            title: 'Navigating Past, Present & Future Timeframes Seamlessly',
            summary: 'Cambridge 0520 top bands require confident control across at least three distinct timeframes plus complex clauses.',
            bullets: [
              '**Plus-que-parfait (Pluperfect — "had done")**: imperfect of *avoir/être* + past participle (*"J’avais déjà réservé les billets quand le train est arrivé"* / *"Elle était partie"*). Ideal for giving deep narrative backstory in Paper 4 Q3!',
              '**Futur simple ("will do") vs Futur proche ("going to do")**: *futur proche* (*je vais étudier*) is easy, yet adding irregular **futur simple** stems (*j’irai, je ferai, j’aurai, je serai, je pourrai, je voudrai*) immediately unlocks Grade A* Language marks!',
              '**Conditionnel ("would do") & Si-Clauses**: uses the EXACT same stem as *futur simple* + *imparfait* endings (*-ais, -ais, -ait, -ions, -iez, -aient*): **"Si j’avais plus de temps, j’apprendrais une troisième langue."**',
            ],
            subHeading: 'Using the Subjunctive Safely (3 Guaranteed Triggers)',
            subBullets: [
              'Memorise three effortless A* subjunctive triggers: **Il faut que je fasse...** (I must do), **Bien que ce soit...** (Although it is), and **Je veux qu’il vienne / aille...** (I want him to come/go).',
            ],
            exampleHeading: 'High-Band Multi-Tense Paragraph Move',
            examples: [
              '"L’année dernière, après avoir terminé mes examens, je suis allé en Bretagne où il faisait beau; si j’avais le choix, j’y retournerais cet été car il faut que je me repose."',
            ],
            glossaryPills: [
              { term: 'plus-que-parfait', definition: 'French pluperfect tense ("had done") formed with imperfect avoir/être plus past participle to express an earlier past action.' },
              { term: 'futur simple', definition: 'French true future tense ("will do") formed with future stem plus endings -ai, -as, -a, -ons, -ez, -ont.' },
              { term: 'subjonctif présent', definition: 'French subjunctive mood expressing necessity, doubt, or concession after triggers like *il faut que* and *bien que*.' },
            ],
            diagram: 'language-tense-timeline',
            memoryAid: 'Conditionnel Formula = Futur Simple Stem + Imparfait Endings (ir- + -ais = j’irais, "I would go")!',
          },
          {
            title: 'Time-Frame Traps: Depuis, Venir de & Après Avoir',
            summary: 'Three short idiomatic structures instantly raise Paper 3 Speaking and Paper 4 Writing complexity.',
            bullets: [
              '**Depuis + Présent**: *"J’étudie le français depuis quatre ans"* = "I have been studying French for four years" (still true NOW!). Pair **depuis + imparfait** for past ongoing (*"J’habitais là depuis deux ans"*).',
              '**Venir de + Infinitif (Passé récent)**: *"Je viens de rentrer du lycée"* = "I have just returned from school."',
              '**Après avoir / être + Past Participle**: *"Après avoir dîné, nous sommes sortis"* / *"Après être arrivée, elle a téléphoné"* — concise, natural, and loved by Cambridge examiners!',
            ],
            subHeading: 'Matching Si-Clause Tenses Accurately',
            subBullets: [
              'Real future: **Si + présent → futur simple** (*"S’il fait beau, nous irons à la plage"*). Hypothetical: **Si + imparfait → conditionnel** (*"Si j’étais riche, j’achèterais une maison"*). NEVER put *futur* or *conditionnel* straight after *si*!',
            ],
            exampleHeading: 'Common Mistake Fixed',
            examples: [
              'Wrong: "Si j’irais à Paris, je verrais la Tour Eiffel." Correct: **"Si j’allais à Paris, je verrais la Tour Eiffel."**',
            ],
            glossaryPills: [
              { term: 'depuis + présent', definition: 'French idiom using present tense + *depuis* to translate English "have been doing for/since" when the action continues now.' },
              { term: 'venir de + infinitif', definition: 'Recent past structure meaning "to have just done something" (e.g., *je viens de manger*).' },
              { term: 'après avoir + participe passé', definition: 'High-band infinitive past structure meaning "after having done..." (*après avoir visité*).' },
            ],
            commonMistake: 'Putting the conditional directly after *si* ("Si j’aurais...") — remember the golden rule: *Si* NEVER loves *-rais*! Always pair *Si + imparfait → conditionnel*.',
          },
        ],
        checklistPoints: [
          'Form and deploy pluperfect, imperfect, passé composé, present, futur simple, and conditional accurately.',
          'Apply *si + imparfait → conditionnel* and safe subjunctive triggers (*bien que ce soit*, *il faut que je fasse*).',
          'Avoid English interference traps with *depuis + présent*, *venir de*, and *après avoir*.',
        ],
        mcqs: [
          {
            prompt: 'Which French sentence accurately translates "If I had more money, I would travel to Canada"?',
            options: [
              'Si j’avais plus d’argent, je voyagerais au Canada.',
              'Si j’aurais plus d’argent, je voyagerais au Canada.',
              'Si j’ai plus d’argent, je voyagerais au Canada.',
              'Si j’avais plus d’argent, je voyage au Canada.',
            ],
            correctIndex: 0,
            explanation: 'Hypothetical conditional sentences ALWAYS follow *Si + imparfait (avais) → conditionnel (voyagerais)*.',
          },
          {
            prompt: 'How do you accurately express "I have been playing tennis for six years" (and still play today) in French?',
            options: [
              'Je joue au tennis depuis six ans.',
              'J’ai joué au tennis depuis six ans.',
              'Je jouerai au tennis depuis six ans.',
              'Je viens de jouer au tennis depuis six ans.',
            ],
            correctIndex: 0,
            explanation: 'For actions begun in the past that continue in the present, French requires *présent + depuis*.',
          },
          {
            prompt: 'Which high-band phrase correctly means "After having finished my homework, I went out"?',
            options: [
              'Après avoir fini mes devoirs, je suis sorti(e).',
              'Après finir mes devoirs, j’ai sorti.',
              'Avant avoir fini mes devoirs, je vais sortir.',
              'Après ayant fini mes devoirs, je sortais.',
            ],
            correctIndex: 0,
            explanation: '*Après* takes the past infinitive (*avoir/être + past participle*), and *sortir* uses *être* in the passé composé.',
          },
        ],
        multiSelect: {
          prompt: 'Select TWO French triggers that reliably require the SUBJUNCTIVE mood (*subjonctif présent*).',
          options: [
            'Il faut que... (e.g., Il faut que nous protégions l’environnement)',
            'Bien que... (e.g., Bien que ce soit difficile)',
            'Parce que... (e.g., Parce que j’aime la musique)',
            'Quand... (e.g., Quand je vais au collège)',
          ],
          correctIndices: [0, 1],
          explanation: '*Il faut que* (necessity) and *bien que* (concession) are two of the cleanest, most versatile A* subjunctive frames.',
        },
        fillBlank: {
          prompt: 'Complete the French A* grammatical structures.',
          segments: ['To express "had done" earlier in the past, use the ', ', whereas to express "have been doing for 5 years" (still ongoing), combine ', ' with the present tense.'],
          wordBank: ['plus-que-parfait', 'depuis', 'subjonctif', 'venir de'],
          answers: ['plus-que-parfait', 'depuis'],
          explanation: 'Accurate tense sequencing separates A* writers from literal word-for-word translators.',
        },
        flashcards: [
          { front: 'How do you form the *futur simple* of *aller, faire, être, avoir*?', backBullets: ['aller → j’irai; faire → je ferai; être → je serai; avoir → j’aurai.', 'Add imparfait endings (-ais, -ait...) to those exact stems for the conditional!'] },
          { front: 'Translate "Although it is tiring, I love sport" using the subjunctive.', backBullets: ['Bien que ce soit fatigant, j’adore le sport.', '(*soit* = subjunctive of *être*).'] },
          { front: 'Translate "She had already left before the storm" using *plus-que-parfait*.', backBullets: ['Elle était déjà partie avant l’orage.', 'Remember *partir* takes *être* + feminine *-e* agreement!'] },
          { front: 'What does *venir de + infinitif* mean? Give an example.', backBullets: ['"To have just done..." → *Nous venons de visiter le musée* ("We have just visited the museum").'] },
          { front: 'What is the golden rule for *si* clauses?', backBullets: ['Si + présent → futur simple (real); Si + imparfait → conditionnel (hypothetical). NEVER put *-rais* directly after *si*!'] },
        ],
        examStimulus: 'Paper 4 Writing bullet: Explain what you had expected before your trip, what you actually did, and what you would do if you returned.',
        examParts: [
          {
            label: '(a)',
            prompt: 'Write two connected French sentences combining *plus-que-parfait*, *passé composé*, and a *si + imparfait → conditionnel* clause cleanly. [4 marks]',
            marks: 4,
            modelAnswer: 'Avant le voyage, j’avais pensé que la ville serait ennuyeuse, mais nous avons découvert des musées fascinants et j’ai adoré l’ambiance. Si j’avais assez d’argent l’année prochaine, j’y retournerais avec mes amis.',
            markPoints: [
              { description: 'Accurate plus-que-parfait verb (*j’avais pensé* / *j’avais cru*)', keywords: ['avais pensé', 'avais pense', 'avais cru', 'avais'] },
              { description: 'Accurate passé composé event (*nous avons découvert* / *j’ai adoré*)', keywords: ['avons découvert', 'avons decouvert', 'ai adoré', 'ai adore'] },
              { description: 'Accurate hypothetical *si + imparfait* (*si j’avais*)', keywords: ['si j’avais', 'si javais', 'si j avais'] },
              { description: 'Accurate conditionnel verb (*j’y retournerais* / *j’irais*)', keywords: ['retournerais', 'irais', 'voyagerais'] },
            ],
          },
        ],
      },
      {
        id: 'igfr-5-2',
        code: '5.2',
        slug: '5.2-pronouns-negatives-and-authentic-french-idioms',
        title: 'Object & Adverbial Pronouns (y, en), Negatives & Authentic Idioms',
        readingMinutes: 11,
        videoTitle: 'Essential French Vocabulary, Antonyms & Expressive Connectors',
        youtubeId: 'JRRBa-6cots',
        videoChannel: 'Learn French With Alexa',
        videoDuration: '15:50',
        courseMatchSummary: '3 of 3 sections match Cambridge IGCSE French (0520 Papers 2 & 4)',
        cards: [
          {
            title: 'Mastering Pronouns: Direct, Indirect, Y & En',
            summary: 'Replacing repetitive nouns with sleek pronouns instantly makes your French read fluently like a native speaker.',
            bullets: [
              '**Direct objects (*le, la, l’, les*)** replace a noun with NO preposition (*"Je regarde le film → Je **le** regarde"*); **Indirect objects (*lui, leur*)** replace *à + person* (*"Je parle à ma sœur → Je **lui** parle"*).',
              '**Adverbial pronoun *y* ("there / about it")**: replaces *à / en / dans / chez + place or thing* — *"Tu vas au cinéma ? Oui, j’**y** vais souvent !"*',
              '**Adverbial pronoun *en* ("some / of it / of them")**: replaces *de / du / de la / des* or numbers — *"Tu manges des légumes ? Oui, j’**en** mange tous les jours !"* / *"J’**en** ai deux."*',
            ],
            subHeading: 'Relative Pronouns (*qui, que, dont, où*)',
            subBullets: [
              '**qui** = subject (*le livre qui est intéressant*); **que/qu’** = object (*le film que j’ai vu*); **où** = where/when (*la ville où j’habite*); **dont** = of which/whose (*le sport dont je parle*).',
            ],
            exampleHeading: 'Pronoun Position Rule',
            examples: [
              'Before the conjugated verb (*Je l’aime*; *Je n’y vais jamais*), EXCEPT with two verbs (modal/futur proche) where it sits right before the infinitive (*Je vais **le** voir demain*).',
            ],
            glossaryPills: [
              { term: 'pronom y', definition: 'French adverbial pronoun replacing a place or *à + thing* ("there / to it"), placed directly before the verb (*j’y vais*).' },
              { term: 'pronom en', definition: 'French pronoun replacing *de* or partitive quantities ("some / of them"), e.g., *j’en bois beaucoup*.' },
              { term: 'pronom relatif dont', definition: 'High-band French relative pronoun meaning "of which / about whom / whose", replacing *de + noun*.' },
            ],
          },
          {
            title: 'Complex Negatives, Comparatives & Authentic Idioms',
            summary: 'Going beyond basic *ne...pas* and *très bien* pushes Paper 3 and Paper 4 vocabulary scores to full marks.',
            bullets: [
              '**Advanced negatives**: *ne...jamais* (never), *ne...plus* (no longer), *ne...rien* (nothing), *ne...personne* (nobody), *ne...que* (only — *"Je ne bois que de l’eau"*), *ne...ni...ni* (*"Il ne fume ni ne boit"*). Watch *personne* going AFTER the past participle (*"Je n’ai vu personne"*!).',
              '**Comparatives & Superlatives**: *plus...que* (more than), *moins...que* (less than), *aussi...que* (as...as); irregular **meilleur(e)** (better adjective) vs **mieux** (better adverb) — *"Ce restaurant est meilleur, on y mange mieux !"*',
              '**A* Idioms & Opinion Boosters**: *À mon avis / Quant à moi* (As for me), *Cela vaut la peine de...* (It’s worth...), *Avoir l’intention de...* (To intend to), *Malgré + noun* (Despite), *En revanche / Par contre* (On the other hand), *C’est dommage que + subjunctive*.',
            ],
            subHeading: 'Antonyms & Distractor Traps in Reading/Listening',
            subBullets: [
              'Cambridge loves testing opposites (*gratuit/payant*, *bruyant/calme*, *tôt/tard*, *ouvert/fermé*) and negative flips (*je ne fais plus de natation* = used to swim, NOT anymore!).',
            ],
            exampleHeading: 'Adjective vs Adverb Comparison Trap',
            examples: [
              'Never write "plus bon"! Use **meilleur(e)** for nouns (*une meilleure idée*) and **mieux** for verbs (*elle chante mieux*).',
            ],
            glossaryPills: [
              { term: 'meilleur vs mieux', definition: 'Irregular French comparatives: *meilleur(e)* modifies nouns ("better book"), whereas *mieux* modifies verbs ("works better").' },
              { term: 'ne...que', definition: 'Restrictive negative structure meaning "only" (*Je n’ai que dix euros* = I only have ten euros).' },
              { term: 'cela vaut la peine', definition: 'High-grade French idiom meaning "it is worth the effort" (*Cela vaut la peine de visiter Lyon*).' },
            ],
            memoryAid: 'Pronoun Quick Key: y = à/place ("there"); en = de/quantity ("some"); lui/leur = à + person ("to him/them")!',
            commonMistake: 'Writing "plus bon" or "plus bien" — ALWAYS replace with **meilleur(e)** (for nouns) and **mieux** (for verbs)!',
          },
        ],
        checklistPoints: [
          'Use direct (*le/la/les*), indirect (*lui/leur*), *y*, *en*, and relative pronouns (*qui, que, où, dont*) in accurate word order.',
          'Form advanced negatives (*ne...plus, ne...jamais, ne...que, ne...personne*) and irregular comparatives (*meilleur/mieux*).',
          'Weave high-band opinion idioms (*quant à moi, en revanche, cela vaut la peine*) naturally into speaking and writing.',
        ],
        mcqs: [
          {
            prompt: 'Which pronoun correctly replaces "aux États-Unis" in "Je vais aux États-Unis cet été → Je ___ vais cet été"?',
            options: [
              'y (J’y vais cet été)',
              'en (J’en vais cet été)',
              'lui (Je lui vais cet été)',
              'le (Je le vais cet été)',
            ],
            correctIndex: 0,
            explanation: '*y* replaces places introduced by *à / au / aux / en / dans* ("there").',
          },
          {
            prompt: 'What does the sentence "Je n’ai que quinze minutes avant le bus" mean accurately?',
            options: [
              'I only have fifteen minutes before the bus',
              'I have more than fifteen minutes before the bus',
              'I never take the bus',
              'I have no bus left today',
            ],
            correctIndex: 0,
            explanation: '*ne...que* is a classic Paper 1/2 listening/reading trap meaning "only", NOT "not".',
          },
          {
            prompt: 'Which sentence correctly uses the irregular comparative *meilleur* vs *mieux*?',
            options: [
              'Cette pizza est meilleure que l’autre, et le chef cuisine mieux ici.',
              'Cette pizza est plus bonne que l’autre, et le chef cuisine plus bien.',
              'Cette pizza est mieux que l’autre, et le chef cuisine meilleur.',
              'Cette pizza est meilleure que l’autre, et le chef cuisine meilleur.',
            ],
            correctIndex: 0,
            explanation: '*meilleure* agrees as an adjective with feminine *pizza*; *mieux* acts as an invariable adverb modifying the verb *cuisine*.',
          },
        ],
        multiSelect: {
          prompt: 'Select TWO sentences that accurately use French pronouns (*en*, *lui*, *dont*).',
          options: [
            'Tu veux du fromage ? Oui, j’en voudrais un peu, merci.',
            'C’est le roman passionnant dont notre professeur nous a parlé.',
            'Je parle à mes parents → Je les parle tous les soirs.',
            'Je vais à la piscine → J’en vais chaque samedi.',
          ],
          correctIndices: [0, 1],
          explanation: '*en* replaces partitive *du fromage*, and *dont* replaces *de + noun* (*parler de un roman*). Note: *parler à* needs indirect *leur*, and *aller à* needs *y*!',
        },
        fillBlank: {
          prompt: 'Complete the French pronoun and comparative rules.',
          segments: ['To replace a place phrase like *à Lyon* ("there"), use the pronoun ', ', while to compare how well someone performs a verb ("sings better"), use the adverb ', '.'],
          wordBank: ['y', 'mieux', 'en', 'meilleur'],
          answers: ['y', 'mieux'],
          explanation: 'Sharp accuracy with *y/en* and *meilleur/mieux* instantly signals top-tier French mastery.',
        },
        flashcards: [
          { front: 'Translate "I never eat meat anymore" using complex French negatives.', backBullets: ['Je ne mange plus de viande (no longer) / Je ne mange jamais de viande (never).', 'Notice partitive *de la* shrinks to plain **de** after negatives!'] },
          { front: 'Where does *personne* go in the passé composé?', backBullets: ['AFTER the past participle: *Je n’ai vu personne* ("I saw nobody").', 'Unlike *rien/jamais/plus* which go between auxiliary and participle (*Je n’ai rien vu*).'] },
          { front: 'Explain *qui* vs *que* cleanly.', backBullets: ['*qui* is followed directly by a VERB (*un ami qui habite à Nice*).', '*que* is followed by a SUBJECT + VERB (*le film que j’ai adoré*).'] },
          { front: 'Give three high-band contrast connectors replacing *mais*.', backBullets: ['Cependant (however), En revanche (on the other hand), Pourtant (yet/nevertheless), Malgré + noun (despite).'] },
          { front: 'Translate "I only have two brothers" using *ne...que*.', backBullets: ['Je n’ai que deux frères.'] },
        ],
        examStimulus: 'Draft French sentence: "J’aime le sport. Le sport est plus bon que la télé. Je vais à la salle de sport trois fois par semaine."',
        examParts: [
          {
            label: '(a)',
            prompt: 'Upgrade this basic French draft into one/two fluent A* sentences fixing "plus bon", replacing repetition with *y*, and adding a contrast connector (*en revanche / cependant*). [4 marks]',
            marks: 4,
            modelAnswer: 'À mon avis, le sport est bien meilleur pour la santé que la télévision ; cependant, beaucoup de jeunes préfèrent les écrans. Quant à moi, j’adore la salle de sport et j’y vais trois fois par semaine car cela vaut la peine.',
            markPoints: [
              { description: 'Replaces erroneous "plus bon" with accurate *meilleur*', keywords: ['meilleur', 'meilleure'] },
              { description: 'Replaces repeated place with accurate adverbial pronoun *y* (*j’y vais*)', keywords: ['j’y vais', 'jy vais', 'j y vais'] },
              { description: 'Uses advanced contrast or opinion connector (*cependant / en revanche / à mon avis*)', keywords: ['cependant', 'en revanche', 'mon avis', 'quant'] },
              { description: 'Maintains accurate French syntax and gender agreement throughout', keywords: ['sport', 'semaine', 'santé', 'sante'] },
            ],
          },
        ],
      },
      {
        id: 'igfr-5-3',
        code: '5.3',
        slug: '5.3-francophone-culture-work-and-global-issues',
        title: 'Francophone World, Festivals, Careers & Global Challenges (Areas D & E)',
        readingMinutes: 11,
        videoTitle: '100+ High-Frequency French Expressions & Core Cultural Vocabulary',
        youtubeId: 'o2sePCvNAA4',
        videoChannel: 'Learn French With Alexa',
        videoDuration: '16:36',
        courseMatchSummary: '3 of 3 sections match Cambridge IGCSE French (0520 Topic Areas D & E)',
        cards: [
          {
            title: 'World of Work, University Plans & Part-Time Jobs (Topic Area D)',
            summary: 'Cambridge Topic Area D tests your ability to discuss future ambitions, work experience (*un stage*), and advantages/disadvantages of jobs in past, present, and future tenses.',
            bullets: [
              '**Future ambitions**: *À l’avenir, j’aimerais devenir...* (engineer *ingénieur*, doctor *médecin*, lawyer *avocat*, teacher *professeur* — NO article *un/une* directly after *être/devenir* + profession: *"Je veux devenir médecin"*!).',
              '**Work experience & jobs**: *faire un stage* (do work experience), *un petit boulot* (part-time job), *gagner de l’argent de poche* (earn pocket money), *un salaire bien payé* (well-paid salary), *travailler en équipe* (work in a team), *le chômage* (unemployment).',
              '**Higher education**: *passer le baccalauréat*, *aller à l’université / à la fac*, *faire une année sabbatique* (take a gap year), *étudier à l’étranger* (study abroad).',
            ],
            subHeading: 'Professions Zero-Article Rule',
            subBullets: [
              'Say *"Ma mère est comptable"* (NOT *est une comptable*), UNLESS adding an adjective (*"C’est une comptable très douée"*).',
            ],
            exampleHeading: 'High-Band Career Answer',
            examples: [
              '"L’été dernier, j’ai fait un stage dans un hôpital où j’ai beaucoup appris ; à l’avenir, j’ai l’intention d’étudier la biologie à l’université pour devenir médecin."',
            ],
            glossaryPills: [
              { term: 'faire un stage', definition: 'Essential Area D French phrase meaning "to do a work-experience placement or internship".' },
              { term: 'année sabbatique', definition: 'Gap year taken between secondary school and university to travel, volunteer, or gain work experience.' },
              { term: 'le chômage', definition: 'Unemployment — key social and economic issue across Topic Areas D and E.' },
            ],
          },
          {
            title: 'La Francophonie, Festivals & Global Environmental Issues (Topic Area E)',
            summary: 'Demonstrating awareness of French-speaking cultures beyond France plus urgent environmental vocabulary unlocks top marks in Conversation & Extended Writing.',
            bullets: [
              '**La Francophonie & Festivals**: French is spoken across **Québec (Canada)**, **Belgium, Switzerland, Senegal, Morocco, Ivory Coast, and Mauritius**; key cultural celebrations include **le 14 juillet (Bastille Day)**, **la Fête de la Musique (21 juin)**, **Mardi Gras**, and **la Chandeleur** (crêpes).',
              '**Environment & climate vocabulary**: *le réchauffement climatique* (global warming), *la pollution de l’air*, *les énergies renouvelables* (renewables), *trier les déchets* (sort waste), *économiser l’eau / l’électricité*, *les transports en commun* (public transport), *les espèces en voie de disparition* (endangered species).',
              '**Social solidarity & charity**: *faire du bénévolat* (volunteering), *aider les sans-abri* (help the homeless), *la pauvreté* (poverty), *recueillir des fonds* (raise funds).',
            ],
            subHeading: 'Expressing Moral Obligation (Environment)',
            subBullets: [
              'Pair **Il faut + infinitif** (*Il faut recycler*), **On devrait + infinitif** (*On devrait prendre le train*), and **Il est essentiel que nous protégions...** (subjunctive!) for maximum variety.',
            ],
            exampleHeading: 'Francophone Cultural Mention',
            examples: [
              '"J’aimerais visiter le Sénégal ou le Québec pour découvrir la culture francophone et améliorer mon français."',
            ],
            glossaryPills: [
              { term: 'trier les déchets', definition: 'Core Area E environmental action meaning "to sort rubbish/waste for recycling".' },
              { term: 'faire du bénévolat', definition: 'High-value Topic Area E expression meaning "to do voluntary charity work".' },
              { term: 'les transports en commun', definition: 'Public transport (buses, trams, metro, trains) recommended to cut urban carbon emissions.' },
            ],
            memoryAid: 'No Article After Être + Job ("Il est professeur")! Area E Eco-Trio: Trier les déchets + Économiser l’eau + Prendre les transports en commun!',
            commonMistake: 'Writing *"Je veux devenir un médecin"* — drop *un/une* after *être* or *devenir* with unmodified professions (*"Je veux devenir médecin"*).',
          },
        ],
        checklistPoints: [
          'Discuss work experience (*stage*), part-time jobs, gap years, and career ambitions without the English article trap.',
          'Deploy accurate environmental and charity vocabulary (*trier les déchets, bénévolat, réchauffement climatique*) with varied obligation structures.',
          'Reference authentic Francophone festivals and French-speaking regions beyond France.',
        ],
        mcqs: [
          {
            prompt: 'Which French sentence is 100% grammatically accurate for "My sister wants to become an engineer"?',
            options: [
              'Ma sœur veut devenir ingénieure.',
              'Ma sœur veut devenir une ingénieure.',
              'Ma sœur veut devenir un ingénieur avec.',
              'Ma sœur devenir ingénieure.',
            ],
            correctIndex: 0,
            explanation: 'French omits the indefinite article (*un/une*) directly before unmodified professions after *être* or *devenir*.',
          },
          {
            prompt: 'Which French phrase accurately translates "to do volunteer charity work"?',
            options: [
              'Faire du bénévolat',
              'Faire du chômage',
              'Trier les devoirs',
              'Passer un billet',
            ],
            correctIndex: 0,
            explanation: '*faire du bénévolat* is a key Topic Area E social-issues phrase frequently tested across Papers 1–4.',
          },
          {
            prompt: 'Which set of regions belongs to *La Francophonie* (the global French-speaking world)?',
            options: [
              'Québec, Senegal, Belgium, Switzerland, and Morocco',
              'Brazil, Mexico, Portugal, and Argentina',
              'Japan, Iceland, Poland, and Norway',
              'Only Paris and Marseille',
            ],
            correctIndex: 0,
            explanation: 'French is an official or widely spoken language across five continents.',
          },
        ],
        multiSelect: {
          prompt: 'Select TWO practical environmental solutions accurately phrased in French for Topic Area E.',
          options: [
            'On devrait prendre les transports en commun et trier les déchets à la maison.',
            'Il est essentiel d’économiser l’eau et d’utiliser les énergies renouvelables.',
            'Il faut jeter les déchets plastiques dans la rivière chaque matin.',
            'On doit augmenter le réchauffement climatique pour sauver les forêts.',
          ],
          correctIndices: [0, 1],
          explanation: 'Using modal *on devrait* and *il est essentiel de* alongside exact eco-verbs scores highly in both Speaking and Writing.',
        },
        fillBlank: {
          prompt: 'Complete the Topic Area D & E French vocabulary.',
          segments: ['Doing a work-experience placement is ', ', while sorting household rubbish for recycling is ', '.'],
          wordBank: ['faire un stage', 'trier les déchets', 'faire du bénévolat', 'le chômage'],
          answers: ['faire un stage', 'trier les déchets'],
          explanation: 'Concrete idiomatic verb phrases make career and environment paragraphs sound authentically French.',
        },
        flashcards: [
          { front: 'Translate "I want to take a gap year to volunteer abroad."', backBullets: ['Je voudrais faire une année sabbatique pour faire du bénévolat à l’étranger.'] },
          { front: 'What is celebrated on *le 21 juin* across France?', backBullets: ['*La Fête de la Musique* — free outdoor live concerts in streets and squares celebrating the summer solstice.'] },
          { front: 'Translate "Despite unemployment, I hope to find a well-paid job."', backBullets: ['Malgré le chômage, j’espère trouver un emploi bien payé.'] },
          { front: 'Name three things we should do for the planet in French.', backBullets: ['1. Trier les déchets (sort waste); 2. Économiser l’électricité (save electricity); 3. Prendre les transports en commun / faire du vélo.'] },
          { front: 'What does *les sans-abri* mean?', backBullets: ['Homeless people (*aider les sans-abri* = to help homeless people).'] },
        ],
        examStimulus: 'Paper 3 General Conversation prompt: "Que fais-tu pour protéger l’environnement et que devrait-on faire à l’avenir ?"',
        examParts: [
          {
            label: '(a)',
            prompt: 'Write a 2–3 sentence French model response combining present habits, a conditional/modal recommendation (*on devrait*), and Topic Area E vocabulary. [4 marks]',
            marks: 4,
            modelAnswer: 'À la maison, je trie les déchets tous les jours et je vais au collège à vélo au lieu de prendre la voiture. À l’avenir, on devrait investir davantage dans les énergies renouvelables et les transports en commun afin de lutter contre le réchauffement climatique.',
            markPoints: [
              { description: 'Accurate present habit using Area E eco-verb (*je trie les déchets* / *à vélo*)', keywords: ['trie', 'déchets', 'dechets', 'vélo', 'velo'] },
              { description: 'Accurate recommendation frame (*on devrait* / *il faudrait* + infinitive)', keywords: ['on devrait', 'il faudrait', 'investir'] },
              { description: 'Advanced Area E vocabulary (*énergies renouvelables*, *transports en commun*, *réchauffement climatique*)', keywords: ['renouvelables', 'transports en commun', 'réchauffement', 'rechauffement'] },
              { description: 'Clear two-timeframe structure (present + future/conditional)', keywords: ['avenir', 'maison', 'lutter'] },
            ],
          },
        ],
      },
    ],
  },
  {
    number: 6,
    title: 'Papers 1–4 Exam Mastery: Listening, Reading, Role-Play & Extended Writing',
    accentColor: '#0D9488',
    cheatSummary: 'Cracking CIE 0520 Paper 1 Listening distractors, Paper 2 Reading inference & synonyms, Paper 3 Role-Play & Topic Conversation spontaneity, and Paper 4 Extended Writing (130–140 word checklist).',
    cheatHeading: 'CIE 0520 Four-Paper Exam Playbook',
    cheatPoints: [
      'Paper 1 Listening: watch for **distractors** (speaker mentions Option A first, then flips with *mais / cependant / finalement / en fait / ne...plus*!), numbers/times (24-hour clock: *19h30*), and register cues.',
      'Paper 2 Reading: never blindly match identical keywords! Cambridge paraphrases the text using **synonyms** (*cher* ↔ *coûteux*, *gratuit* ↔ *sans payer*, *rarement* ↔ *presque jamais*); answer French-language questions concisely without lifting unadapted slabs.',
      'Paper 3 Speaking: **Role-Play** (5 prompts — stay strictly concise, answer EVERY detail, use **vous** for strangers/officials & ask accurate questions *Combien coûte...? / À quelle heure...?*); **2 Topic Conversations** (~4 min each — develop every reply with Opinion + Reason + Past/Future Example!).',
      'Paper 4 Writing: Q1 Form-filling (single words/numbers), Q2 Short task (80–90 words, cover all bullets), Q3 Extended Letter/Article/Blog (130–140 words — **3 timeframes + justified opinions + idioms + spotless verb endings**!).',
    ],
    cheatPitfalls: [
      'In Paper 1 Listening, NEVER tick the very first word you hear and tune out — the speaker frequently rejects the first option two seconds later (*"Je voulais aller au cinéma, mais il pleuvait, donc je suis resté chez moi"*)!',
      'In Paper 3 Role-Play, forgetting to address a **two-part bullet** (e.g., "Say what you ate AND give your opinion") instantly loses half the prompt’s marks!',
      'In Paper 4 Writing Q3, writing 280 rushed words full of tense errors scores LOWER than 140 crisp, accurate, idiom-rich words hitting every single bullet cleanly!',
    ],
    subtopics: [
      {
        id: 'igfr-6-1',
        code: '6.1',
        slug: '6.1-paper-1-listening-distractors-and-paper-2-reading',
        title: 'Paper 1 Listening Distractors & Paper 2 Reading Inference Strategies',
        readingMinutes: 11,
        videoTitle: 'Authentic French Listening Comprehension Practice & Decoding Detail',
        youtubeId: 'zfEn6WfX2XU',
        videoChannel: 'Learn French With Alexa',
        videoDuration: '09:15',
        courseMatchSummary: '3 of 3 sections match Cambridge IGCSE French (0520 Papers 1 & 2)',
        cards: [
          {
            title: 'Outsmarting Paper 1 Listening Distractors & Time Traps',
            summary: 'Cambridge 0520 recordings play TWICE — using reading time wisely and tracking pivot words turns tricky multi-choice items into guaranteed marks.',
            bullets: [
              '**Pivot words signalling a distractor**: listen like a hawk for **mais** (but), **pourtant / cependant** (however), **en fait / finalement** (actually/in the end), **au lieu de** (instead of), **ne...plus** (no longer), and **je pensais que..., mais...** — the TRUE answer almost always follows the pivot!',
              '**High-risk numbers & times**: distinguish *soixante (60)* vs *soixante-dix (70)* vs *quatre-vingts (80)* vs *quatre-vingt-dix (90)*; decode 24-hour announcements (*quinze heures quarante-cinq* = 15:45 / 3:45 pm; *midi* = 12:00; *minuit* = 00:00).',
              '**Two-listening strategy**: on Play 1, annotate keywords and eliminate impossible options; on Play 2, verify tense (*passé vs futur!*), negative switches, and exact speaker identity in dialogues.',
            ],
            subHeading: 'Spotting Tense Shifts in Listening',
            subBullets: [
              'Hear the crisp audio contrast between *je fais* (now), *j’ai fait* (past), *je faisais* (used to), and *je vais faire / je ferai* (future) — questions frequently ask "What does she do NOW?" vs "What did she use to do?".',
            ],
            exampleHeading: 'Classic Distractor Trap',
            examples: [
              'Audio: *"Avant, j’adorais le foot, mais depuis ma blessure je ne fais plus de sport ; maintenant je préfère la photographie."* → Answer for current hobby: **Photography** (football is a past distractor!).',
            ],
            glossaryPills: [
              { term: 'distractor', definition: 'Deliberately planted incorrect detail mentioned by a speaker (often before *mais / finalement / ne...plus*) to test deep comprehension.' },
              { term: 'synonym paraphrase', definition: 'Cambridge Reading technique rewording a passage concept using different French synonyms in the question rather than repeating identical words.' },
              { term: 'pivot connector', definition: 'Signpost word (*mais, en fait, finalement, au lieu de*) indicating a speaker is changing plan, rejecting an option, or revealing the true answer.' },
            ],
          },
          {
            title: 'Cracking Paper 2 Reading: Synonyms, Pronouns & Concise French Answers',
            summary: 'Paper 2 progresses from simple signs to full literary/journalistic comprehension testing nuanced inference.',
            bullets: [
              '**Decode synonym pairs**: *coûteux ↔ cher* (expensive), *bénévole ↔ sans salaire* (volunteer), *interdit ↔ on ne peut pas* (forbidden), *tous les jours ↔ quotidiennement* (daily), *déçu ↔ pas content* (disappointed), *à pied ↔ marcher*.',
              '**Answer concisely in French (Sections 3 & 5)**: NEVER copy three unedited lines hoping the mark is inside! Lift ONLY the exact clause answering the question and adjust pronouns (**je → il/elle**, **mon → son**) when writing about a first-person narrator!',
              '**Watch "who" & pronoun references**: track what *il/elle/ils/celui-ci* refers back to across sentences so you never mix up two interviewees’ opinions.',
            ],
            subHeading: 'Handling Unknown Vocabulary Calmly',
            subBullets: [
              'Use **cognates** (*améliorer*, *protéger*), **prefixes/suffixes** (*in-/mal-/re-*), and surrounding sentence tone to infer unfamiliar words without panicking — while staying alert for *faux amis* (*actuellement* = currently, *assister à* = attend, *rester* = stay, *librairie* = bookshop!).',
            ],
            exampleHeading: 'Pronoun Adaptation in Paper 2 Answers',
            examples: [
              'Text: *"J’ai quitté mon village parce qu’il n’y avait pas d’emplois."* Question: *Pourquoi Lucas a-t-il quitté son village ?* → Answer: **Parce qu’il n’y avait pas d’emplois (dans son village).**',
            ],
            glossaryPills: [
              { term: 'faux ami', definition: 'French word closely resembling an English word with a completely different meaning (e.g., *librairie* = bookshop, *journée* = day, *rester* = stay).' },
              { term: 'pronoun adaptation', definition: 'Adjusting first-person pronouns (*je/mon*) to third-person (*il/elle/son*) when answering Paper 2 Reading questions about a narrator.' },
              { term: 'inference', definition: 'Deducing an author’s implicit attitude or conclusion from context clues when not stated with identical words.' },
            ],
            memoryAid: 'Listening = Wait Past the Pivot (*mais / finalement*)! Reading = Hunt Synonyms & Adapt *je → il/elle*!',
            commonMistake: 'Copying a whole 25-word sentence from a Paper 2 text containing extra contradictory material — Cambridge penalises indiscriminate copying when it shows you failed to locate the precise answer!',
          },
        ],
        checklistPoints: [
          'Wait past pivot words (*mais, finalement, ne...plus*) during both Listening plays to beat distractors.',
          'Match Paper 2 Reading questions using synonym paraphrases and guard against *faux amis*.',
          'Answer French Reading questions concisely while adapting pronouns (*je → il/elle*) accurately.',
        ],
        mcqs: [
          {
            prompt: 'In a Paper 1 Listening clip, a speaker says: "Normalement je prends le bus à 8h15, mais aujourd’hui il y a une grève, donc mon père m’emmène en voiture." How is she travelling TODAY?',
            options: [
              'By car with her father',
              'By bus at 8:15',
              'On foot because of rain',
              'By train at 8:15',
            ],
            correctIndex: 0,
            explanation: '"le bus à 8h15" is a classic habit distractor cancelled by the pivot *mais aujourd’hui* (strike → dad’s car).',
          },
          {
            prompt: 'Which French *faux ami* pair is translated with 100% accuracy?',
            options: [
              '*la librairie* = bookshop (NOT library); *assister à* = to attend (NOT assist)',
              '*actuellement* = actually; *rester* = to rest',
              '*la bibliothèque* = bookshop; *journée* = journey',
              '*sensible* = sensible; *blesser* = to bless',
            ],
            correctIndex: 0,
            explanation: 'Remember: *bibliothèque* = library, *librairie* = bookshop, *actuellement* = currently, *blesser* = to injure!',
          },
          {
            prompt: 'Why should you avoid copying an entire three-line paragraph when answering a 1-mark Paper 2 Reading question in French?',
            options: [
              'Including extra irrelevant or contradictory details fails to prove you identified the precise answer and can lose the mark',
              'Cambridge requires every Reading answer to be at least 50 words long',
              'Reading answers must always be written in English',
              'Quoting exact nouns from the passage is strictly forbidden',
            ],
            correctIndex: 0,
            explanation: 'Pinpoint, adapted, concise answers directly prove exact comprehension.',
          },
        ],
        multiSelect: {
          prompt: 'Select TWO French synonym pairs frequently used as Paper 2 Reading paraphrases.',
          options: [
            '*gratuit* (free) ↔ *sans payer* / *ne coûte rien*',
            '*quotidiennement* (daily) ↔ *tous les jours* / *chaque jour*',
            '*bruyant* (noisy) ↔ *silencieux* (silent)',
            '*rarement* (rarely) ↔ *toujours* (always)',
          ],
          correctIndices: [0, 1],
          explanation: 'Recognising everyday synonym paraphrases unlocks sections 3–5 of Paper 2 smoothly.',
        },
        fillBlank: {
          prompt: 'Complete the Paper 1 & 2 comprehension concepts.',
          segments: ['An incorrect detail planted before *mais* or *finalement* in Listening is a ', ', while a deceptive look-alike word such as *librairie* ("bookshop") is a ', '.'],
          wordBank: ['distractor', 'faux ami', 'plus-que-parfait', 'pronom y'],
          answers: ['distractor', 'faux ami'],
          explanation: 'Spotting distractors and false friends eliminates the biggest avoidable mark losses on Papers 1 & 2.',
        },
        flashcards: [
          { front: 'Translate 5 top French *faux amis*: *actuellement, assister à, blesser, librairie, rester*.', backBullets: ['actuellement = currently; assister à = attend; blesser = injure; librairie = bookshop; rester = stay.'] },
          { front: 'What numbers do *soixante-quinze (75)*, *quatre-vingts (80)*, and *quatre-vingt-douze (92)* represent?', backBullets: ['75 (60+15), 80 (4×20), 92 (4×20+12) — prime Listening number traps!'] },
          { front: 'How does *au lieu de* act as a Listening distractor?', backBullets: ['Means "instead of" → the option AFTER *au lieu de* is the rejected distractor! (*"Je vais nager au lieu de courir"* = swimming, NOT running).'] },
          { front: 'What does *ne...plus* tell you in a Listening track?', backBullets: ['"No longer / not anymore" → confirms the person USED TO do it in the past, NOT now!'] },
          { front: 'What should you do during the 5-second pauses before each Paper 1 Listening clip?', backBullets: ['Underline question words (*Quand? Pourquoi? Qui?*), tense clues, and predict French synonyms for printed options.'] },
        ],
        examStimulus: 'Paper 2 Text excerpt (first-person narrator Claire): "Actuellement je travaille dans une librairie à Lyon, mais avant je faisais des études de droit. J’ai changé de voie car le droit m’ennuyait."',
        examParts: [
          {
            label: '(a)',
            prompt: 'Answer concisely in accurate third-person French (2 marks each): (i) Où travaille Claire maintenant ? (ii) Pourquoi a-t-elle arrêté ses études de droit ? [4 marks]',
            marks: 4,
            modelAnswer: '(i) Claire travaille actuellement dans une librairie à Lyon. (ii) Elle a arrêté ses études de droit parce que le droit l’ennuyait (elle trouvait le droit ennuyeux).',
            markPoints: [
              { description: 'Correctly decodes *actuellement* + *librairie* (bookshop in Lyon, NOT library)', keywords: ['librairie', 'lyon'] },
              { description: 'Adapts first-person verb accurately to third-person (*elle travaille* / *Claire travaille*)', keywords: ['claire travaille', 'elle travaille', 'travaille'] },
              { description: 'Pinpoints exact reason for quitting law studies (*le droit l’ennuyait*)', keywords: ['ennuyait', 'ennuyeux', 'droit'] },
              { description: 'Adapts reflexive/object pronoun accurately (*m’ennuyait → l’ennuyait*)', keywords: ['l’ennuyait', 'lennuyait', 'l ennuyait', 'trouvait'] },
            ],
          },
        ],
      },
      {
        id: 'igfr-6-2',
        code: '6.2',
        slug: '6.2-paper-3-speaking-role-play-and-topic-conversation',
        title: 'Paper 3 Speaking Mastery: Role-Play & Topic Conversations',
        readingMinutes: 11,
        videoTitle: 'Natural Spoken French Past-Tense Conversation Practice',
        youtubeId: 'w39p0obJaEU',
        videoChannel: 'Learn French With Alexa',
        videoDuration: '08:50',
        courseMatchSummary: '3 of 3 sections match Cambridge IGCSE French (0520 Paper 3)',
        cards: [
          {
            title: 'Acing the Paper 3 Role-Play (10 Minutes Prep, 5 Sharp Prompts)',
            summary: 'The Role-Play rewards crisp, accurate, socially appropriate communication across 5 transactional tasks — no rambling essays needed!',
            bullets: [
              '**Golden Prep Rule**: use your 10-minute supervised preparation time (no dictionary!) to script crisp, complete answers for all 5 prompts — checking for **two-part tasks** (e.g., *"Say what time you arrived AND why you are late"*).',
              '**Tu vs Vous Register**: use **vous** (*Excusez-moi, pouvez-vous... / Je voudrais...*) with shopkeepers, hotel receptionists, doctors, or strangers; use **tu** (*Salut ! Tu veux...?*) strictly with friends or family!',
              '**Mastering Question Formation (`?` prompt)**: every Role-Play requires asking a question — lock down 5 rock-solid question stems: **Combien coûte... ?** (How much?), **À quelle heure... ?** (What time?), **Où se trouve... ?** (Where is?), **Est-ce qu’il y a... ?** (Is there?), **Puis-je / Est-ce que je peux... ?** (May I?).',
            ],
            subHeading: 'Handling the Unexpected / Unprepared Twist',
            subBullets: [
              'If you miss an examiner’s spoken line, stay calm and ask politely in French: **"Pardon, pouvez-vous répéter, s’il vous plaît ?"** — asking clearly NEVER ruins your mark and shows authentic communication!',
            ],
            exampleHeading: 'Role-Play Precision Example (Hotel Reception)',
            examples: [
              'Task: "Complain about ONE problem in your room and ask for a solution." → *"Excusez-moi, la douche dans ma chambre ne marche pas. Est-ce que je peux changer de chambre, s’il vous plaît ?"*',
            ],
            glossaryPills: [
              { term: 'voussoiement', definition: 'Polite formal address using *vous* required in French Role-Plays when speaking with strangers, receptionists, or authority figures.' },
              { term: 'est-ce que', definition: 'Clean, foolproof French question opener turning any statement directly into a grammatically accurate question.' },
              { term: 'spontaneity filler', definition: 'Natural French thinking phrase (*Eh bien, franchement, c’est une bonne question...*) buying thinking seconds while sounding fluent.' },
            ],
          },
          {
            title: 'Excelling in the Two Topic Conversations (~4 Minutes Each)',
            summary: 'Topic Conversations assess your ability to develop extended, spontaneous replies spanning past, present, and future tenses with justified opinions.',
            bullets: [
              '**The O.R.E. Answer Formula**: NEVER stop at one-word answers (*"Oui, j’aime ça"*)! Expand EVERY question into **3–4 sentences**: **O**pinion (*Franchement, j’adore...*) + **R**eason (*parce que cela me permet de...*) + **E**xample in Past or Future (*L’été dernier, j’ai... / L’année prochaine, je voudrais...*).',
              '**Pronunciation & Liaison polish**: silent final consonants (**CaReFuL** letters *c, r, f, l* are usually pronounced; final *-s, -t, -d, -x, -ent* on verbs stay SILENT!), nasal vowels (*on, an, in*), and smooth liaisons (*les amis, nous avons, très intéressant*).',
              '**Natural French fillers**: avoid English "umm / like" — substitute authentic French hesitation cues (**eh bien..., voyons..., franchement..., à vrai dire...**) to sound genuinely idiomatic!',
            ],
            subHeading: 'Listening for Examiner Tense Triggers',
            subBullets: [
              'Examiners deliberately ask past (*Qu’est-ce que tu as fait...?*) and future/conditional (*Qu’est-ce que tu ferais / aimerais faire...?*) questions — mirror the examiner’s tense right back immediately!',
            ],
            exampleHeading: 'Extended Conversation Reply (O.R.E.)',
            examples: [
              'Q: *"Aimes-tu voyager ?"* → *"Franchement, oui, j’adore voyager parce que c’est passionnant de découvrir de nouvelles cultures. Par exemple, l’année dernière je suis allé(e) à Nice où il faisait super beau, et à l’avenir j’aimerais beaucoup visiter le Québec."*',
            ],
            glossaryPills: [
              { term: 'O.R.E. formula', definition: 'Speaking development strategy expanding every conversation answer with Opinion + Reason + Past/Future Example.' },
              { term: 'liaison', definition: 'Linking a normally silent final consonant (*-s, -t, -n*) smoothly onto a following vowel (*nous avons, les enfants*) for authentic French pronunciation.' },
              { term: 'silent verb ending -ent', definition: 'Critical pronunciation rule: third-person plural *-ent* (*ils parlent, ils mangent*) is ALWAYS completely silent!' },
            ],
            memoryAid: 'Paper 3 Speaking = Role-Play (Concise + Vous + `?` Stem) + Conversations (O.R.E.: Opinion + Reason + Past/Future Example)!',
            commonMistake: 'Pronouncing the plural verb ending **-ent** (*"ils parl-ENT"*) or giving tiny 3-word conversation answers — remember *-ent* is ALWAYS silent and stretch every conversation answer to 3+ developed clauses!',
          },
        ],
        checklistPoints: [
          'Prepare all 5 Role-Play prompts thoroughly with accurate *tu/vous* register and rock-solid question stems.',
          'Expand every Topic Conversation reply using O.R.E. (Opinion + Reason + Past/Future Example) mirroring examiner tense prompts.',
          'Apply authentic French pronunciation (silent *-ent*, liaisons) and natural fillers (*eh bien, franchement*).',
        ],
        mcqs: [
          {
            prompt: 'Which pronunciation rule is ESSENTIAL for top pronunciation marks in Cambridge IGCSE 0520 Paper 3 Speaking?',
            options: [
              'The third-person plural verb ending *-ent* (as in *ils mangent* or *elles habitent*) is ALWAYS completely silent',
              'Every final *-s*, *-t*, and *-ent* in French must be pronounced loudly',
              'You should speak with English "umm" fillers between every clause',
              'Liaisons such as *nous avons* are grammatically incorrect',
            ],
            correctIndex: 0,
            explanation: '*ils parlent* sounds identical to *il parle* — keeping *-ent* silent instantly elevates spoken authenticity.',
          },
          {
            prompt: 'In a Paper 3 Role-Play at a railway ticket office, which question is most polite and accurate for asking the ticket price?',
            options: [
              'Excusez-moi, combien coûte un billet aller-retour pour Marseille, s’il vous plaît ?',
              'Hé toi, quel argent pour train ?',
              'Combien tu coûtes le billet ?',
              'Où est-ce que coûte le billet ?',
            ],
            correctIndex: 0,
            explanation: 'Combines polite *voussoiement* (*Excusez-moi, s’il vous plaît*) with the accurate transactional stem *Combien coûte...?*.',
          },
          {
            prompt: 'What does the O.R.E. strategy ensure during the Paper 3 Topic Conversations?',
            options: [
              'Every answer develops beyond one brief phrase by combining a clear Opinion, a justified Reason, and a Past or Future Example',
              'Every answer stays strictly under four words long',
              'You speak exclusively in the present tense for eight minutes',
              'You memorise one rigid speech ignoring what the examiner asks',
            ],
            correctIndex: 0,
            explanation: 'Spontaneous multi-tense expansion directly answers Cambridge’s Communication and Quality of Language criteria.',
          },
        ],
        multiSelect: {
          prompt: 'Select TWO effective habits for succeeding in the 10-minute Paper 3 Role-Play preparation window.',
          options: [
            'Checking every bullet carefully for two-part requirements (e.g., detail + opinion) and verifying whether *tu* or *vous* fits the scenario',
            'Rehearsing clean question stems (*Combien coûte...?, À quelle heure...?, Est-ce qu’il y a...?*) for prompts marked with `?`',
            'Ignoring the printed bullet points to prepare an unrelated story about holidays',
            'Looking up words inside a bilingual dictionary during the exam',
          ],
          correctIndices: [0, 1],
          explanation: 'No dictionaries are permitted in prep — concise checking of register, two-part bullets, and question stems guarantees full Role-Play marks.',
        },
        fillBlank: {
          prompt: 'Complete the Paper 3 Speaking craft terms.',
          segments: ['Addressing a stranger politely as *vous* in a French Role-Play demonstrates ', ', while smoothly linking a silent final *-s* onto a following vowel (*les amis*) produces natural ', '.'],
          wordBank: ['voussoiement', 'liaison', 'distractor', 'faux ami'],
          answers: ['voussoiement', 'liaison'],
          explanation: 'Social register accuracy plus crisp pronunciation unlock top Speaking grades effortlessly.',
        },
        flashcards: [
          { front: 'How do you politely ask the examiner to repeat a question in French?', backBullets: ['"Pardon, pouvez-vous répéter la question, s’il vous plaît ?" — calm, polite, and keeps communication flowing!'] },
          { front: 'Give 4 natural French fillers replacing English "umm / like".', backBullets: ['Eh bien... (well...), Franchement... (frankly...), À vrai dire... (to tell the truth...), C’est une bonne question...'] },
          { front: 'How do you say "single ticket" vs "return ticket" in a French Role-Play?', backBullets: ['Single = *un aller simple*; Return = *un aller-retour*.'] },
          { front: 'Why should you mirror the examiner’s verb tense in Topic Conversations?', backBullets: ['If asked *"Qu’as-tu fait le week-end dernier ?"* replying in the present misses past-tense credit — echo straight back *"Le week-end dernier, j’ai..."*!'] },
          { front: 'What is the "CaReFuL" pronunciation tip for final French consonants?', backBullets: ['Final **C, R, F, L** are usually pronounced (*sac, mer, chef, hôtel*); most other final consonants (*-s, -t, -d, -p, -x*) are silent!'] },
        ],
        examStimulus: 'Paper 3 Role-Play (Tourist Office in Paris): Prompt 3 — Ask if there is a student discount for the museum. Prompt 4 — Say which museum you visited yesterday and give your opinion.',
        examParts: [
          {
            label: '(a)',
            prompt: 'Write crisp, polite French responses for BOTH Prompt 3 (using *vous* and a clean question stem) and Prompt 4 (using *passé composé* + justified opinion). [4 marks]',
            marks: 4,
            modelAnswer: 'Prompt 3: Excusez-moi, est-ce qu’il y a une réduction pour les étudiants au musée, s’il vous plaît ? Prompt 4: Hier, j’ai visité le Louvre et je l’ai trouvé passionnant parce que les tableaux étaient magnifiques.',
            markPoints: [
              { description: 'Accurate polite question asking about student discount (*est-ce qu’il y a une réduction...*)', keywords: ['réduction', 'reduction', 'étudiants', 'etudiants', 'est-ce'] },
              { description: 'Polite *vous* register appropriate to a tourist office', keywords: ['excusez-moi', 's’il vous plaît', 'sil vous plait', 'vous'] },
              { description: 'Accurate past-tense visit (*hier, j’ai visité*)', keywords: ['visité', 'visite', 'hier'] },
              { description: 'Developed opinion with clear justification (*passionnant parce que...*)', keywords: ['passionnant', 'parce que', 'magnifiques', 'trouvé'] },
            ],
          },
        ],
      },
      {
        id: 'igfr-6-3',
        code: '6.3',
        slug: '6.3-paper-4-extended-writing-mastery-and-checklist',
        title: 'Paper 4 Extended Writing: Structuring 140-Word Essays, Emails & Articles',
        readingMinutes: 11,
        videoTitle: 'Extended Authentic French Personal Narrative & Cultural Detail',
        youtubeId: 'JgBpRkyD_lg',
        videoChannel: 'Learn French With Alexa',
        videoDuration: '08:40',
        courseMatchSummary: '3 of 3 sections match Cambridge IGCSE French (0520 Paper 4)',
        cards: [
          {
            title: 'Mastering CIE 0520 Paper 4 Structure (Q1, Q2 & Q3)',
            summary: 'Paper 4 rewards disciplined task completion, accurate multi-tense control, and authentic idiom within tight word targets.',
            bullets: [
              '**Question 1 (Form-filling — 5 marks)**: single exact French nouns/items with ZERO full sentences needed — check gender/spelling quickly and move on in 3 minutes!',
              '**Question 2 (Short Writing — 80–90 words, 12 marks)**: crisp paragraphing covering **every bullet point equally** (usually present + opinion + 1 past/future bullet) — verify word count so you never write 40 words or ramble to 200!',
              '**Question 3 (Extended Writing — 130–140 words, 28 marks = 10 Task Completion + 10 Range + 8 Accuracy!)**: choose either Option (a) Email/Letter or Option (b) Article/Blog — usually **5 bullets spanning Past, Present, and Future/Conditional**! Allocate **1 clear mini-paragraph (~25–30 words) per bullet** so zero bullets are missed!',
            ],
            subHeading: 'Checking Task Completion (10/10 Guaranteed)',
            subBullets: [
              'Tick off every single bullet physically on the question paper as you write it, AND double-check **two-part bullets** (e.g., *"what happened AND how you felt"*).',
            ],
            exampleHeading: 'Email vs Article Framing in Q3',
            examples: [
              'Email to friend: *"Salut Camille ! Merci pour ton message..."* + *"À bientôt, Amitiés,"*. Magazine Article: catchy title (*"Faut-il protéger notre planète ?"*) + engaging rhetorical question to readers.',
            ],
            glossaryPills: [
              { term: 'Task Completion (10 marks)', definition: 'Paper 4 Q3 rubric band rewarding thorough, relevant, well-developed coverage of every single printed bullet point.' },
              { term: 'Range (10 marks)', definition: 'Paper 4 Q3 rubric band rewarding varied vocabulary, idioms, complex connectives, pronouns, and confident multi-tense control.' },
              { term: 'Accuracy (8 marks)', definition: 'Paper 4 Q3 rubric band rewarding reliable verb conjugation, gender/adjective agreement, accents, and spelling.' },
            ],
          },
          {
            title: 'The Final 5-Minute French Accuracy Proofread (V.A.G.A.S.)',
            summary: 'Eliminating five tiny recurring French errors turns good 21/28 essays into spotless 27–28/28 A* scripts!',
            bullets: [
              '**V — Verb endings & auxiliaries**: check *je/tu/il/nous/vous/ils* endings, **DR & MRS VANDERTRAMP** *être* verbs (*je suis allé*, NEVER *j’ai allé*!), and reflexive *être* (*je me suis levé*).',
              '**A — Agreements**: past participles with *être* (*elle est partie, nous sommes arrivés*), adjectives matching gender/plural (*une ville intéressant**e***, *des gens sympatiqu**es***), and possessive *mon/ma/mes* (*mon amie* before feminine vowel!).',
              '**G — Gender & articles**: check *le/la/les*, *du/de la/des*, *au/à la/aux* (NEVER *à le* → **au**, NEVER *de le* → **du**!).',
              '**A — Accents**: *é* on *-er* past participles (*j’ai mang**é*** vs *je mange*), *à* (preposition) vs *a* (has), *où* (where) vs *ou* (or).',
              '**S — Structures**: verify at least 3 distinct tenses + 1 pronoun (*y/en*) + 1 complex negative (*ne...plus/jamais*) + 1 A* idiom (*après avoir*, *si + imparfait → conditionnel*, *bien que ce soit*).',
            ],
            subHeading: 'Precision Over Length',
            subBullets: [
              'Stay cleanly around **140–160 words** on Q3 — concise, polished, idiom-rich French beats 300 careless words every single time.',
            ],
            exampleHeading: 'High-Impact Accent Check',
            examples: [
              'Compare *a* ("has": *il a*) vs *à* ("to/at": *à Paris*); *ou* ("or") vs *où* ("where": *la ville où j’habite*) — tiny accents change word meaning completely!',
            ],
            glossaryPills: [
              { term: 'V.A.G.A.S. audit', definition: 'Five-point French proofreading checklist checking Verbs, Agreements, Gender/contractions, Accents, and A* Structures.' },
              { term: 'contraction au / du', definition: 'Mandatory French contractions replacing *à + le* with *au* and *de + le* with *du* (*je vais au cinéma, je viens du parc*).' },
              { term: 'past participle accent -é', definition: 'Essential acute accent distinguishing regular -er passé composé (*j’ai visité*) from present tense (*je visite*).' },
            ],
            memoryAid: 'Proofread Paper 4 with V.A.G.A.S.: Verbs (être/avoir), Agreements, Gender (au/du), Accents (é/à/où), Structures (3+ Tenses & Idioms)!',
            commonMistake: 'Writing *"à le collège"* or *"j’ai allé"* or dropping the accent on *"j’ai visite"* — a focused 5-minute V.A.G.A.S. pass catches every single one of these!',
          },
        ],
        checklistPoints: [
          'Match exact word targets and genre conventions across Paper 4 Q1, Q2 (80–90 words), and Q3 (130–140 words).',
          'Address every bullet point (including two-part bullets) cleanly across 3+ timeframes with justified opinions.',
          'Run the 5-minute V.A.G.A.S. proofread checking verbs, agreements, *au/du* contractions, accents, and A* structures.',
        ],
        mcqs: [
          {
            prompt: 'Which French phrase avoids the mandatory contraction error (*à + le* / *de + le*)?',
            options: [
              'Je vais au stade après être revenu du collège.',
              'Je vais à le stade après être revenu de le collège.',
              'Je vais au stade après être revenu de le collège.',
              'Je vais à le stade après être revenu du collège.',
            ],
            correctIndex: 0,
            explanation: '*à + le* MUST contract to **au**, and *de + le* MUST contract to **du**.',
          },
          {
            prompt: 'Why is writing 145 crisp, varied, carefully proofread words on Paper 4 Question 3 far smarter than writing 300 rushed words?',
            options: [
              'Cambridge awards marks for quality of Task Completion, Range, and Accuracy (~130–140 words) — over-writing invites careless verb and agreement mistakes that lower Accuracy',
              'Examiners award bonus marks strictly per 100 extra words',
              'Short essays are exempt from covering all bullet points',
              'Q3 does not test grammatical accuracy at all',
            ],
            correctIndex: 0,
            explanation: 'Quality, structural range, complete bullet coverage, and V.A.G.A.S. accuracy easily unlock 26–28/28.',
          },
          {
            prompt: 'Which sentence correctly applies the French accent rules distinguishing *à/a*, *où/ou*, and *-é* past participles?',
            options: [
              'Claire a visité la ville où elle va aller à l’université ou trouver un stage.',
              'Claire à visite la ville ou elle va aller a l’université où trouver un stage.',
              'Claire a visite la ville où elle va aller a l’université ou trouver un stage.',
              'Claire à visité la ville ou elle va aller à l’université où trouver un stage.',
            ],
            correctIndex: 0,
            explanation: '*a* = has, *visité* = past participle, *où* = where, *à* = to/at, *ou* = or.',
          },
        ],
        multiSelect: {
          prompt: 'Select TWO critical checks included in the V.A.G.A.S. Paper 4 proofreading routine.',
          options: [
            'Verifying *être* verbs (DR & MRS VANDERTRAMP + reflexives) have accurate past-participle gender/plural agreements',
            'Checking mandatory contractions (*au, aux, du, des*) and distinguishing *à/a*, *où/ou*, and *-é* accents',
            'Deleting all past and future tenses so the essay uses only the present tense',
            'Leaving two bullet points blank to keep the essay shorter',
          ],
          correctIndices: [0, 1],
          explanation: 'Fixing auxiliary verbs, agreements, contractions, and accents protects top-band Accuracy marks.',
        },
        fillBlank: {
          prompt: 'Complete the Paper 4 Writing rules.',
          segments: ['In French, *à + le* must always contract to ', ', while the rubric criterion assessing varied idioms, connectives, and multiple timeframes is ', '.'],
          wordBank: ['au', 'Range', 'faux ami', 'voussoiement'],
          answers: ['au', 'Range'],
          explanation: 'Combining spotless basics (*au/du*, agreements) with rich Range structures secures A* on Paper 4.',
        },
        flashcards: [
          { front: 'How are the 28 marks split on CIE 0520 Paper 4 Question 3?', backBullets: ['10 marks Task Completion (all bullets developed), 10 marks Range (vocab/idioms/tenses/complex syntax), 8 marks Accuracy (verbs/agreements/accents/spelling).'] },
          { front: 'Why do you write *mon amie* (feminine friend) instead of *ma amie*?', backBullets: ['Before ANY singular feminine noun starting with a vowel or silent *h*, *ma/ta/sa* switch to **mon/ton/son** for smooth pronunciation (*mon école, son histoire*).'] },
          { front: 'Give a clean informal email opening and closing for Q3 Option (a).', backBullets: ['Opening: *Salut [Prénom] ! Merci pour ton dernier e-mail, ça m’a fait super plaisir !*', 'Closing: *Écris-moi vite ! Grosses bises / Amitiés, [Nom].*'] },
          { front: 'What is the difference between *j’ai mangé* and *je mange* in spelling?', backBullets: ['The acute accent (`é`) marks the past participle; omitting it leaves a present-tense verb and loses Accuracy credit!'] },
          { front: 'Check this common error: "Je suis excité pour le concert" — why avoid *excité*?', backBullets: ['*Excité* can sound inappropriate in French — use **J’ai vraiment hâte d’aller au concert** or **Je suis ravi(e) / enthousiaste**!'] },
        ],
        examStimulus: 'Draft French Q3 sentence with 4 classic errors: "Hier j’ai allé a le parc avec ma amie où nous avons mange des glaces délicieux."',
        examParts: [
          {
            label: '(a)',
            prompt: 'Apply the V.A.G.A.S. audit to rewrite this sentence in 100% accurate French (fixing auxiliary verb, contraction, possessive before vowel, accent, and adjective agreement). [4 marks]',
            marks: 4,
            modelAnswer: 'Hier, je suis allé(e) au parc avec mon amie où nous avons mangé des glaces délicieuses.',
            markPoints: [
              { description: 'Fixes auxiliary *j’ai allé* → *je suis allé(e)*', keywords: ['suis allé', 'suis alle'] },
              { description: 'Fixes contraction *a le* → *au* and possessive *ma amie* → *mon amie*', keywords: ['au parc', 'mon amie'] },
              { description: 'Fixes past participle accent *mange* → *mangé*', keywords: ['mangé', 'mange'] },
              { description: 'Fixes feminine plural adjective agreement *délicieux* → *délicieuses*', keywords: ['délicieuses', 'delicieuses'] },
            ],
          },
        ],
      },
    ],
  },
];

const EXTRA_BUILT = buildAuthoredModule('igfr-ext', IGCSE_FRENCH_EXTRA_SPEC, {
  startingExamNumber: 9,
});

export const IGCSE_FRENCH_EXTRA_TOPICS = EXTRA_BUILT.topics;
export const IGCSE_FRENCH_EXTRA_NOTES = EXTRA_BUILT.notes;
export const IGCSE_FRENCH_EXTRA_QUIZZES = EXTRA_BUILT.quizzes;
export const IGCSE_FRENCH_EXTRA_FLASHCARDS = EXTRA_BUILT.flashcards;
export const IGCSE_FRENCH_EXTRA_EXAMS = EXTRA_BUILT.examPractice;
export const IGCSE_FRENCH_EXTRA_CHEAT_SHEETS = EXTRA_BUILT.cheatSheets;
export const IGCSE_FRENCH_EXTRA_KEY_TERMS = EXTRA_BUILT.keyTerms;
