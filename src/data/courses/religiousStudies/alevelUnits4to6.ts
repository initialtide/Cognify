import { AuthoredTopicSpec } from '../shared/cieCourseBuilder';

export const ALEVEL_RS_UNITS_4_TO_6: AuthoredTopicSpec[] = [
  {
    number: 4,
    title: 'A-Level Paper 4 — Philosophy of Religion: Nature & Existence of God',
    accentColor: '#4F46E5',
    cheatSummary: 'Classical divine attributes (omnipotence, omniscience, omnibenevolence, Boethius’s timeless eternity vs everlastingness, free will), Cosmological Arguments (Aquinas’s Five Ways, Kalam), and Teleological Design Arguments (Aquinas, Paley, Hume, Swinburne).',
    cheatHeading: 'Paper 4 Philosophy of God & Arguments Core (CIE 9484)',
    cheatPoints: [
      'Divine Attributes: Omnipotence (Aquinas: doing all that is *logically possible*, solving the Paradox of the Stone; Swinburne), Omniscience & Free Will (**Boethius’s** timeless eternal "simultaneous present" vs Swinburne’s everlasting God limiting future knowledge of free choices).',
      'Cosmological Argument (A Posteriori): **Aquinas’s First Three Ways** (Unmoved Mover, Uncaused Cause, Contingency vs Necessary Being) + **Kalam Cosmological Argument** (Al-Ghazali / William Lane Craig: universe began to exist → personal transcendent cause).',
      'Critiques of Cosmological: **David Hume** (Fallacy of Composition; why assume everything needs a cause?), **Bertrand Russell** ("the universe is just there, a brute fact"), and **Immanuel Kant** (cannot step from First Cause to the loving Christian God).',
      'Teleological / Design Argument: **William Paley’s** Watchmaker analogy (spatial complexity) & **Richard Swinburne’s** temporal regularity / **Fine-Tuning Anthropic Principle** vs **David Hume’s** *Dialogues* (weak analogy, evil/flawed universe, Epicurean chance) and **Darwinian natural selection**.',
    ],
    cheatPitfalls: [
      'Never confuse **a priori** (pure reason before experience, e.g., Anselm’s Ontological Argument) with **a posteriori** (empirical observation of the universe, e.g., Aquinas’s Cosmological & Paley’s Design Arguments)!',
      'Explain Aquinas’s Third Way carefully: Aquinas is NOT merely arguing backwards in *time* (horizontal infinite regress), he argues a *vertical* sustaining hierarchy — contingent things need a **Necessary Being** sustaining their existence *right now*!',
      'Always evaluate BOTH sides cleanly: e.g., note that Darwinian evolution dismantles Paley’s biological eye analogy, YET does NOT directly refute Swinburne’s cosmic **Fine-Tuning** of physical laws (which multiverse theory tries to counter).',
    ],
    subtopics: [
      {
        id: 'al-rs-4-1',
        code: '4.1',
        slug: '4.1-classical-attributes-of-god-eternity-and-free-will',
        title: 'Classical Attributes of God: Omnipotence, Omniscience, Eternity & Free Will',
        readingMinutes: 13,
        videoTitle: 'What Is God Like? Divine Attributes & Free Will — Crash Course Philosophy #12',
        youtubeId: 'gs_gY1K1AMU',
        videoChannel: 'CrashCourse',
        videoDuration: '10:08',
        courseMatchSummary: '3 of 3 sections match Cambridge International A-Level Biblical Studies / RS (9484 Paper 4)',
        cards: [
          {
            title: 'Omnipotence, Omnibenevolence & Logical Coherence',
            summary: 'Classical theism affirms a supreme God who is all-powerful, all-knowing, and wholly good — raising sharp philosophical puzzles about logical limits.',
            bullets: [
              '**Omnipotence & The Paradox of the Stone**: *"Can God create a stone so heavy God cannot lift it?"* **Descartes** defended absolute voluntarist omnipotence (God can even override logic), whereas **Thomas Aquinas** and **C.S. Lewis** defined omnipotence as power to do **anything logically possible** — a "square circle" or "unliftable stone for an all-powerful being" is meaningless nonsense, NOT a real task limiting God.',
              '**Moral Omnipotence & Euthyphro Tension**: if God is **omnibenevolent** (perfectly good), can God lie or commit evil? **Anselm** argued sinning is a *weakness/defect*, not a power — so God’s inability to do evil actually *strengthens* divine perfection.',
              '**Self-Limiting Power (Kenosis / Process Theology)**: some modern theologians (John Polkinghorne, Process thinkers like Whitehead) argue God voluntarily limits coercive power to create space for authentic human love and moral freedom.',
            ],
            subHeading: 'Immutability & Impassibility Debate',
            subBullets: [
              'Classical Greek-influenced theism held God is **immutable** (unchanging) and **impassible** (untouched by suffering), yet biblical prophets (Hosea 11) and modern theologians (Jürgen Moltmann’s *The Crucified God*) insist a loving God genuinely suffers *with* creation.',
            ],
            exampleHeading: 'C.S. Lewis’s Crisp Clarification',
            examples: [
              '"Nonsense remains nonsense even when we talk it about God" — clarifying why Aquinas’s logical-possibility definition defeats crude omnipotence riddles.',
            ],
            glossaryPills: [
              { term: 'omnipotence', definition: 'Divine attribute of supreme power, standardly defined by Aquinas as the ability to accomplish anything logically possible and consistent with God’s good nature.' },
              { term: 'impassibility', definition: 'Classical philosophical view that God cannot suffer pain or emotional upheaval — widely challenged by modern relational and biblical theology.' },
            ],
            diagram: 'ethical-philosophical-framework',
            memoryAid: 'Omniscience + Free Will Solutions: Boethius (Timeless Atemporal Watchtower) vs Swinburne (Everlasting God Voluntarily Limits Future Knowledge)!',
          },
          {
            title: 'Omniscience, Eternity & Human Free Will (Boethius vs Swinburne)',
            summary: 'If God already knows with 100% certainty what you will choose tomorrow, are your choices genuinely free?',
            bullets: [
              '**The Foreknowledge Dilemma (Anthony Kenny)**: if God infallibly knew yesterday that you would study tonight, you cannot choose otherwise without proving God wrong — seemingly destroying **libertarian free will** and moral responsibility.',
              '**Boethius’s Atemporal Solution (*Consolation of Philosophy*, ~524 CE)**: God exists **outside time** (*eternal / timeless*), viewing past, present, and future simultaneously like a watcher atop a high mountain viewing a winding road; God does not "fore-know" before we act — God simply *sees* our free present action timelessly (**conditional necessity**, NOT coerced causal necessity).',
              '**Richard Swinburne & Open Theism (Everlasting God)**: rejects timelessness (arguing a timeless God cannot act responsively in history or answer prayer!), proposing instead God is **everlasting within time** and knows everything *logically possible* to know — since genuinely free future choices do not yet exist as fixed facts, not knowing them does not diminish omniscience!',
            ],
            subHeading: 'Critiquing Both Solutions',
            subBullets: [
              '**Critique of Boethius**: how can an unchanging timeless being *interact* personally with temporal history (Incarnation, prayer)? **Critique of Open Theism**: seems to weaken traditional biblical prophecy and divine sovereignty.',
            ],
            exampleHeading: 'Boethius’s Analogy: Watching a Charioteer',
            examples: [
              'Seeing a charioteer steer left right now makes it conditionally true that they steer left, yet your watching does NOT *force* their hands — preserving genuine human freedom.',
            ],
            glossaryPills: [
              { term: 'atemporal eternity', definition: 'Boethius’s and Anselm’s concept that God exists wholly outside time, experiencing all moments simultaneously in an "eternal present".' },
              { term: 'Open Theism', definition: 'Theological view (related to Swinburne’s everlasting God) holding that the future remains genuinely open so human free choices are not pre-fixed facts.' },
            ],
            commonMistake: 'Confusing **eternal (timeless/atemporal — Boethius/Aquinas)** with **everlasting (endless inside time — Swinburne/Wolterstorff)** — keeping this distinction razor-sharp earns instant A* marks!',
          },
          {
            title: 'Religious Language & Knowing a Transcendent God',
            summary: 'How can finite human words like "wise", "loving", or "Father" truthfully describe an infinite God?',
            bullets: [
              '**Via Negativa (Apophatic Way — Maimonides, Pseudo-Dionysius)**: safer to say what God is *not* (not finite, not cruel, not corporeal) to avoid shrinking God into an oversized human.',
              '**Aquinas’s Doctrine of Analogy**: rejects **univocal** speech (words mean the exact same thing — anthropomorphism) and **equivocal** speech (totally unrelated — leaves us speechless), proposing **analogy of attribution and proportion** (human goodness dimly mirrors infinite divine goodness).',
              '**Verification & Falsification Challenge (A.J. Ayer, Antony Flew)**: Logical Positivists claimed unfalsifiable God-talk is cognitively meaningless (Flew’s Invisible Gardener parable), countered by R.M. Hare’s **"bliks"** (worldview frames), Basil Mitchell’s **Partisan parable** (trust tested by evidence), and John Hick’s **eschatological verification**.',
            ],
            subHeading: 'Symbol & Myth (Paul Tillich)',
            subBullets: [
              'Paul Tillich distinguished mere signs from living religious **symbols** that participate in the Ultimate Reality they point toward.',
            ],
            exampleHeading: 'Basil Mitchell’s Parable of the Stranger',
            examples: [
              'A Resistance partisan trusts a mysterious Stranger even amid ambiguous evidence — proving religious faith *counts* suffering as counter-evidence without abandoning rational trust lightly.',
            ],
            glossaryPills: [
              { term: 'analogy of attribution', definition: 'Thomas Aquinas’s theory that human language (e.g., "good", "wise") applies meaningfully yet non-identically to God as the supreme source of those qualities.' },
            ],
          },
        ],
        checklistPoints: [
          'Evaluate Aquinas’s logical-possibility definition of omnipotence against Descartes and the Paradox of the Stone.',
          'Contrast Boethius’s atemporal eternity with Swinburne’s everlasting God in resolving omniscience and human free will.',
          'Assess Aquinas’s analogy, via negativa, and responses (Mitchell, Hick) to Flew’s falsification critique of religious language.',
        ],
        mcqs: [
          {
            prompt: 'How did Thomas Aquinas and C.S. Lewis resolve the "Paradox of the Stone" challenge to divine omnipotence?',
            options: [
              'By defining omnipotence as the power to accomplish everything logically possible — a logically self-contradictory task is meaningless nonsense rather than a genuine limit on power',
              'By conceding that God is not actually powerful',
              'By arguing God can create square circles and unliftable stones simultaneously',
              'By denying that logic exists in mathematics',
            ],
            correctIndex: 0,
            explanation: 'Logical contradictions ("an unliftable stone for an infinitely strong lifter") do not describe coherent objects or real tasks.',
          },
          {
            prompt: 'What is the core difference between Boethius’s solution and Richard Swinburne’s solution to the dilemma of divine omniscience and human free will?',
            options: [
              'Boethius places God timelessly outside time viewing all choices simultaneously, whereas Swinburne views God as everlasting inside time who cannot know genuinely open future free choices before they occur',
              'Boethius denies humans possess free will while Swinburne denies God exists',
              'Both argue God causes every human choice deterministically in advance',
              'Swinburne places God strictly outside time while Boethius denies divine omniscience',
            ],
            correctIndex: 0,
            explanation: 'Timeless eternity (Boethius) vs temporal everlastingness with an open future (Swinburne) represent the two premier philosophical solutions.',
          },
          {
            prompt: 'How did Basil Mitchell’s Parable of the Partisan and the Stranger respond to Antony Flew’s falsification challenge?',
            options: [
              'By showing believers genuinely recognise suffering as counter-evidence rather than blindly ignoring it, while maintaining reasonable trust grounded in prior encounter',
              'By agreeing that religious statements are totally meaningless noise',
              'By claiming believers never notice pain or evil in the world',
              'By proving God exists exclusively through laboratory chemistry',
            ],
            correctIndex: 0,
            explanation: 'Mitchell showed religious belief is neither stubbornly closed to evidence nor discarded hastily at the first difficulty.',
          },
        ],
        multiSelect: {
          prompt: 'Select TWO reasons why some modern theologians challenge the classical Greek attribute of divine "impassibility" (inability to suffer).',
          options: [
            'Biblical portraits such as Hosea 11 and Jesus’s Cross depict a deeply compassionate God who enters into solidarity with human pain',
            'An emotionally untouched deity seems incompatible with genuine relational love and responsiveness to prayer',
            'Impassibility directly contradicts Aquinas’s belief in omnipotence',
            'Classical Greek philosophers never discussed divine immutability',
          ],
          correctIndices: [0, 1],
          explanation: 'Thinkers like Jürgen Moltmann argue true love inherently involves vulnerability and compassionate empathy.',
        },
        fillBlank: {
          prompt: 'Complete the philosophy of religion definitions.',
          segments: ['Boethius proposed that God observes all human choices simultaneously outside time via ', ', whereas Aquinas explained meaningful talk about God’s goodness through the ', '.'],
          wordBank: ['atemporal eternity', 'analogy of attribution', 'Covenantal Nomism', 'realised eschatology'],
          answers: ['atemporal eternity', 'analogy of attribution'],
          explanation: 'Boethius’s timelessness and Aquinas’s analogical language remain foundational cornerstones of classical theism.',
        },
        flashcards: [
          { front: 'What is the difference between "eternal" and "everlasting" in philosophy of religion?', backBullets: ['Eternal (atemporal): wholly outside time, no past/future sequence (Boethius, Anselm, Aquinas).', 'Everlasting (sempiternal): exists infinitely *within* time, experiencing history dynamically (Swinburne, Process/Open theists).'] },
          { front: 'How does Anselm resolve the clash between omnipotence and inability to sin?', backBullets: ['Doing evil is a failure/weakness, not a true capability.', 'Therefore being incapable of sin expresses maximum perfection rather than reduced power.'] },
          { front: 'Explain Antony Flew’s "Invisible Gardener" falsification critique.', backBullets: ['Believers qualify claims ("invisible, intangible, scentless gardener") until nothing could ever count against God’s existence — "death by a thousand qualifications".'] },
          { front: 'How does John Hick’s "eschatological verification" answer A.J. Ayer?', backBullets: ['Uses the Celestial City parable: two travellers walk one road — if life continues after death, the theist’s expectation IS empirically verifiable in principle.'] },
          { front: 'Why did Aquinas reject both univocal and equivocal religious language?', backBullets: ['Univocal shrinks God down to human scale (anthropomorphism).', 'Equivocal makes words totally unrelated, leaving human speech about God empty.'] },
        ],
        examStimulus: 'Boethius argued that divine knowledge of future free actions no more coerces those choices than watching a charioteer steer compels the driver’s hands.',
        examParts: [
          {
            label: '(a)',
            prompt: 'Evaluate how effectively Boethius’s concept of timeless eternity resolves the tension between divine omniscience and human free will. [6 marks]',
            marks: 6,
            modelAnswer: 'Boethius offers an ingenious defence of libertarian free will: by placing God in atemporal eternity wholly outside time, God does not strictly "foreknow" choices beforehand; instead, God views past, present, and future simultaneously in an eternal present, exercising only conditional necessity (like watching a charioteer steer) rather than causal compulsion. However, philosophers raise sharp objections: first, Anthony Kenny notes that if all moments are simultaneous to God, then ancient Rome and today appear simultaneous with each other, straining logical coherence; second, critics like Richard Swinburne argue an unchanging timeless being cannot respond dynamically to prayers, act in biblical history, or enter real personal relationship. Swinburne’s alternative of an everlasting God inside time who leaves future free choices genuinely open avoids timelessness paradoxes, though at the cost of restricting classical divine foreknowledge. Overall, Boethius preserves traditional omniscience and freedom ingeniously, yet faces persistent difficulties reconciling atemporality with the dynamic, responsive God of biblical scripture.',
            markPoints: [
              { description: 'Accurate exposition of Boethius (atemporal eternity, simultaneous present, conditional vs causal necessity)', keywords: ['atemporal', 'simultaneous', 'conditional', 'charioteer'] },
              { description: 'Critique of Boethius (Kenny simultaneity paradox / inability of timeless God to respond in history or prayer)', keywords: ['kenny', 'simultaneity', 'prayer', 'history'] },
              { description: 'Comparison with Swinburne / Open Theism everlasting alternative & its trade-off', keywords: ['swinburne', 'everlasting', 'open', 'foreknowledge'] },
              { description: 'Balanced concluding judgement weighing philosophical elegance vs biblical dynamism', keywords: ['however', 'overall', 'responsive', 'paradoxes'] },
            ],
          },
        ],
      },
      {
        id: 'al-rs-4-2',
        code: '4.2',
        slug: '4.2-cosmological-and-teleological-arguments',
        title: 'Cosmological & Teleological Arguments for the Existence of God (Aquinas, Paley, Hume)',
        readingMinutes: 14,
        videoTitle: 'Aquinas & The Cosmological Arguments — Crash Course Philosophy #10',
        youtubeId: 'TgisehuGOyY',
        videoChannel: 'CrashCourse',
        videoDuration: '09:50',
        courseMatchSummary: '3 of 3 sections match Cambridge International A-Level Biblical Studies / RS (9484 Paper 4)',
        cards: [
          {
            title: 'Cosmological Arguments: Aquinas’s First Three Ways & Kalam',
            summary: 'Why does *anything* exist at all rather than nothing? A posteriori cosmological arguments infer an ultimate necessary cause from the existence of the cosmos.',
            bullets: [
              '**Aquinas’s First Three Ways (*Summa Theologiae*)**: (1) **Motion/Change** — everything changing is actualised by another → requires an **Unmoved Mover**; (2) **Efficient Causation** — sustained causal chains cannot regress infinitely → requires an **Uncaused First Cause**; (3) **Contingency vs Necessity** — contingent objects come into and pass out of being; if everything were contingent, nothing would exist now → requires a self-existent **Necessary Being** sustaining all contingent existence right now.',
              '**Kalam Cosmological Argument (Al-Ghazali, William Lane Craig)**: (1) Whatever begins to exist has a cause; (2) The universe began to exist (supported by Big Bang cosmology & impossibility of traversing an actual infinite past); (3) Therefore the universe has a timeless, spaceless, enormously powerful personal cause.',
              '**Key Critiques (Hume, Russell, Kant)**: **David Hume** charged the **Fallacy of Composition** (just because every part *inside* the universe has a cause doesn’t mean the universe *as a whole* does — like arguing a wall is small because every brick is small!); **Bertrand Russell** (1948 Copleston debate) called the universe simply a **"brute fact"** needing no further explanation; **Kant** pointed out even a valid First Cause doesn’t prove the loving triune Christian God.',
            ],
            subHeading: 'Copleston’s Response to Russell (Principle of Sufficient Reason)',
            subBullets: [
              'Frederick **Copleston** countered Russell by appealing to Leibniz’s **Principle of Sufficient Reason**: abandoning explanation right at the biggest question ("why does the universe exist?") is an arbitrary scientific cop-out ("the taxi-cab fallacy").',
            ],
            exampleHeading: 'Clarifying Aquinas’s Infinite Regress',
            examples: [
              'Imagine a chandelier hanging from an infinitely long chain with NO ceiling hook — even an infinite chain cannot hold the chandelier up unless anchored to a non-hanging ceiling (Necessary Being)!',
            ],
            glossaryPills: [
              { term: 'contingent vs necessary being', definition: 'A contingent being depends on external causes to exist and could fail to exist; a necessary being exists intrinsically by its own nature and cannot fail to exist.' },
              { term: 'Fallacy of Composition', definition: 'David Hume’s logical critique warning against assuming that a property belonging to individual parts (every event has a cause) must apply to the whole universe.' },
            ],
          },
          {
            title: 'Teleological (Design) Arguments: Aquinas, Paley & Cosmic Fine-Tuning',
            summary: 'Design arguments infer an intelligent cosmic architect from apparent order, intricate complexity, and mathematical precision across nature.',
            bullets: [
              '**Aquinas’s Fifth Way (Design qua Regularity)**: unintelligent natural bodies (planets, arrows) consistently act toward orderly goals — just as an arrow needs an archer, cosmic regularity requires a directing Intelligence.',
              '**William Paley’s Watchmaker Analogy (1802 — Design qua Purpose)**: finding a complex watch on a heath immediately implies an intelligent watchmaker; biological organs like the **human eye** surpass watches in intricate adapted complexity, implying a Divine Designer.',
              '**Modern Fine-Tuning & Anthropic Principle (Swinburne, Tennant)**: even after Darwin explained biological adaptation, fundamental physical constants (gravitational constant, strong nuclear force, cosmological constant) appear razor-tuned to within astonishing precision for carbon-based conscious life to exist at all — leading Swinburne to argue cumulative inductive probability strongly favours theism.',
            ],
            subHeading: 'David Hume’s Devastating *Dialogues* Critique (1779)',
            subBullets: [
              'Even *before* Paley published, **Hume** dismantled analogical design: (1) a universe is more like an organic vegetable than a mechanical watch (weak analogy); (2) finite flawed worlds full of pain imply a clumsy, apprentice, or committee of gods — NOT an omnipotent loving God; (3) **Epicurean Hypothesis**: finite matter colliding across infinite time could stumble into stable order by pure chance.',
            ],
            exampleHeading: 'Darwin vs Fine-Tuning Distinction',
            examples: [
              'Charles Darwin’s **natural selection** (1859) dismantled Paley’s biological watchmaker convincingly without needing direct miraculous engineering — YET does NOT explain *why* the universe’s underlying physics permits stars, chemistry, and evolution in the first place!',
            ],
            glossaryPills: [
              { term: 'teleological argument', definition: 'A posteriori argument inferring an intelligent Divine Designer from apparent purpose, intricate order, or fine-tuned regularity in the universe.' },
              { term: 'Anthropic Principle', definition: 'Observation that the universe’s fundamental physical constants appear extraordinarily fine-tuned within narrow limits permitting conscious life.' },
            ],
            memoryAid: 'Cosmological Critics = H.R.K. (Hume Composition, Russell Brute Fact, Kant Gap to God); Design Critics = H.D.M. (Hume Weak Analogy/Evil, Darwin Natural Selection, Multiverse)!',
            commonMistake: 'Writing that Charles Darwin completely refuted EVERY form of the Design Argument — show top-level precision by separating Paley’s biological complexity (refuted by Darwin) from Swinburne’s cosmic regularity and Fine-Tuning (debated via Multiverse vs Theism).',
          },
          {
            title: 'Brief Contrast: Anselm’s A Priori Ontological Argument & Cumulative Case',
            summary: 'Unlike empirical cosmological and design proofs, Anselm deduced God’s existence from pure definition alone — prompting modern thinkers to prefer cumulative probability.',
            bullets: [
              '**Anselm’s Ontological Argument (1078)**: defines God as *"that than which nothing greater can be conceived"*; since existing in reality is greater than existing only in the mind, the greatest conceivable being MUST exist in reality.',
              '**Critiques**: **Gaunilo’s Perfect Island** parody (reductio ad absurdum); **Immanuel Kant’s** classic rebuttal that **"existence is not a real predicate"** — saying a 100-thaler coin *exists* adds nothing new to its conceptual list of traits.',
              '**Richard Swinburne’s Cumulative Case**: rather than claiming a single watertight deductive proof, Swinburne combines cosmological existence, cosmic fine-tuning, consciousness, and religious experience via Bayesian probability to argue theism is the simplest overall explanation (*"more probable than not"*).',
            ],
            subHeading: 'Evaluating Proofs vs Faith',
            subBullets: [
              'Even Kierkegaard and Karl Barth warned that trying to "prove" God mathematically turns living personal faith into detached academic trivia — philosophical arguments clarify rationality rather than compelling belief.',
            ],
            exampleHeading: 'Countering Fine-Tuning: The Multiverse Hypothesis',
            examples: [
              'Naturalist physicists propose infinitely many universes with varied constants (making one life-friendly universe statistically guaranteed), though theists note unobservable multiverses violate Occam’s Razor just as boldly as God!',
            ],
            glossaryPills: [
              { term: 'brute fact', definition: 'Bertrand Russell’s assertion that the universe simply exists without requiring any external supernatural cause or ultimate explanation.' },
            ],
          },
        ],
        checklistPoints: [
          'Evaluate Aquinas’s First Three Ways and the Kalam Cosmological Argument against Hume, Russell, and Kant.',
          'Contrast Aquinas’s Fifth Way, Paley’s Watchmaker, and Swinburne’s Fine-Tuning against Hume’s Dialogues, Darwin, and the Multiverse.',
          'Compare a posteriori empirical arguments with Anselm’s a priori Ontological Argument and Swinburne’s cumulative case.',
        ],
        mcqs: [
          {
            prompt: 'What is the essence of David Hume’s "Fallacy of Composition" objection to the Cosmological Argument?',
            options: [
              'Assuming that because every individual event *within* the universe requires a cause, the entire universe *as a whole* must also require an external cause',
              'Claiming the universe began with the Big Bang',
              'Proving that God exists by pure a priori definition',
              'Arguing that mechanical watches resemble living organisms closely',
            ],
            correctIndex: 0,
            explanation: 'Properties of parts (e.g., every human has a mother) do not automatically transfer to the collective totality (the human species has no single mother).',
          },
          {
            prompt: 'Why did Immanuel Kant famously reject Anselm’s and Descartes’s Ontological Arguments?',
            options: [
              'He argued "existence is not a real predicate" — adding existence does not add a new defining property to a concept, so you cannot define God into reality',
              'He claimed a posteriori empirical science proves God with 100% certainty',
              'He agreed with Gaunilo that a Perfect Island actually exists in the Pacific',
              'He argued the Big Bang disproved Anselm’s Latin grammar',
            ],
            correctIndex: 0,
            explanation: 'An imaginary £100 note and a real £100 note share identical descriptive predicates — existence only states whether an instance occurs in reality.',
          },
          {
            prompt: 'How does Richard Swinburne’s modern teleological argument survive Charles Darwin’s theory of evolution by natural selection?',
            options: [
              'Rather than pointing to individual biological organs like Paley’s eye, Swinburne highlights the overarching mathematical regularity and cosmic fine-tuning of physical laws that make evolution possible at all',
              'Swinburne denies biological evolution occurred on Earth',
              'Swinburne relies exclusively on Anselm’s a priori definition',
              'Darwin proved Paley’s watchmaker analogy was literally accurate',
            ],
            correctIndex: 0,
            explanation: 'Shifting from biological adaptation (Paley) to cosmic lawfulness and fine-tuning sidesteps Darwin — moving the modern debate to Theism vs Multiverse.',
          },
        ],
        multiSelect: {
          prompt: 'Select TWO major criticisms David Hume raised against William Paley-style Design Arguments in his *Dialogues Concerning Natural Religion*.',
          options: [
            'Comparing the vast organic universe to a human-made mechanical watch is a weak, stretched analogy',
            'Even if design were inferred, the presence of suffering, flaws, and cruelty in nature would not prove a single omnipotent, wholly loving God',
            'Biological natural selection proves a watchmaker assembled every eye directly',
            'A priori deductive proofs are superior to empirical observation',
          ],
          correctIndices: [0, 1],
          explanation: 'Hume showed analogical inference from imperfect nature falls far short of proving classical monotheism.',
        },
        fillBlank: {
          prompt: 'Complete the philosophical arguments for God’s existence.',
          segments: ['Aquinas’s Third Way argues dependent objects require a self-existent ', ', whereas Bertrand Russell dismissed ultimate explanation by calling the universe simply a ', '.'],
          wordBank: ['Necessary Being', 'brute fact', 'atemporal eternity', 'suffering servant'],
          answers: ['Necessary Being', 'brute fact'],
          explanation: 'The classic 1948 Copleston–Russell BBC debate centred squarely on Necessary Being vs Brute Fact.',
        },
        flashcards: [
          { front: 'Explain Aquinas’s Third Way (Contingency vs Necessity) cleanly.', backBullets: ['Contingent things depend on others and could fail to exist; if everything were contingent, nothing could sustain itself in existence.', 'Therefore a self-existent Necessary Being (God) must sustain all contingent reality right now.'] },
          { front: 'What is the Kalam Cosmological Argument (Al-Ghazali / Craig)?', backBullets: ['1. Everything that begins to exist has a cause; 2. The universe began to exist (Big Bang / no actual infinite past); 3. Therefore the universe has a transcendent personal cause.'] },
          { front: 'How does Frederick Copleston challenge Bertrand Russell’s "brute fact" position?', backBullets: ['Appeals to the Principle of Sufficient Reason: scientists seek explanations for everything inside the cosmos, so refusing to ask why the cosmos itself exists is arbitrary.'] },
          { front: 'What was Hume’s "Epicurean Hypothesis"?', backBullets: ['Given finite material particles moving randomly over infinite time, stable orderly configurations would inevitably emerge by blind chance — anticipating modern multiverse/chance models.'] },
          { front: 'What is Kant’s "gap" critique applying to BOTH Cosmological and Teleological arguments?', backBullets: ['Even if one successfully proved a First Cause or Cosmic Architect, neither step deductively proves that being is omnibenevolent, personal, or still interested in humanity.'] },
        ],
        examStimulus: 'Both the Cosmological and Teleological arguments appeal to empirical observation of the universe (*a posteriori*) to argue for God’s existence.',
        examParts: [
          {
            label: '(a)',
            prompt: 'Evaluate whether the Teleological (Design) Argument remains persuasive in the modern scientific age. [6 marks]',
            marks: 6,
            modelAnswer: 'Traditional biological versions of the Design Argument such as William Paley’s Watchmaker analogy have been severely undermined: David Hume already exposed the weakness of comparing an organic, flawed universe with a human machine and highlighted how pain undermines inference to a loving designer, while Charles Darwin’s theory of evolution by natural selection later explained apparent biological purpose (like the human eye) without requiring direct supernatural craftsmanship. However, contemporary teleological arguments grounded in Aquinas’s Fifth Way (regularity) and cosmic Fine-Tuning — championed by Richard Swinburne and the Anthropic Principle — remain genuinely formidable because Darwin explains biological adaptation only *after* finely balanced physical constants and mathematical laws already permit stars and chemistry to exist. Atheist scientists counter with the Multiverse Hypothesis and brute chance, yet invoking infinitely many unobservable universes arguably lacks the simplicity of Swinburne’s single personal Creator. Overall, while Paley’s biological watchmaker no longer persuades, modern fine-tuning versions still provide compelling probabilistic support within a wider cumulative case, even if they stop short of deductive proof.',
            markPoints: [
              { description: 'Failure of Paley’s biological Watchmaker against Hume’s weak analogy/evil & Darwin’s natural selection', keywords: ['paley', 'hume', 'darwin', 'natural selection'] },
              { description: 'Resilience of cosmic regularity & Fine-Tuning / Anthropic Principle (Swinburne)', keywords: ['fine-tuning', 'swinburne', 'anthropic', 'laws'] },
              { description: 'Modern scientific counter (Multiverse Hypothesis) & Occam’s Razor simplicity debate', keywords: ['multiverse', 'simplicity', 'unobservable'] },
              { description: 'Balanced concluding judgement distinguishing Paley from probabilistic Fine-Tuning', keywords: ['however', 'overall', 'probabilistic', 'proof'] },
            ],
          },
        ],
      },
    ],
  },
  {
    number: 5,
    title: 'A-Level Paper 4 — Evil, Suffering, Science & Miracles',
    accentColor: '#DC2626',
    cheatSummary: 'Epicurus & Mackie’s Logical Problem of Evil vs Rowe’s Evidential Problem, Augustinian (Free Will/Fall) and Irenaean/Hick (Soul-Making) theodicies, Process Theology, Darwinian evolution vs Creationism, and Hume on Miracles.',
    cheatHeading: 'Paper 4 Problem of Evil & Science-Religion Core (CIE 9484)',
    cheatPoints: [
      'Problem of Evil: **Inconsistent Triad** (Epicurus / J.L. Mackie — omnipotent + omnibenevolent + evil = logical contradiction!) vs **William Rowe’s Evidential Problem** (gratuitous animal suffering like a fawn burned slowly in a forest fire makes classical theism improbable).',
      'Augustinian Theodicy (soul-deciding): God created a perfect world; evil is *privatio boni* (absence of good) introduced by angelic & human misuse of free will (the Fall — Gen 3); heavily critiqued by Schleiermacher (logical flaw: how did perfect beings choose evil?) and modern evolutionary geology (predation existed millions of years before humans!).',
      'Irenaean / John Hick Theodicy (**Soul-Making**): humans created immature at an **epistemic distance** inside a challenging world to grow freely into genuine moral love, culminating in universal salvation — critiqued by Dostoevsky’s Ivan Karamazov & D.Z. Phillips (does ANY future heaven justify horrific child torture?).',
      'Science & Religion: Ian Barbour’s 4 models (Conflict, Independence, Dialogue, Integration); Dawkins vs Polkinghorne/McGrath; David Hume’s sceptic critique of **Miracles** ("violation of a law of nature" always outweighed by uniform experience) vs Swinburne’s counter.',
    ],
    cheatPitfalls: [
      'Distinguish **moral evil** (cruelty, war, murder caused by free agents) from **natural evil** (tsunamis, childhood leukaemia, earthquakes) — a Free Will Defence alone struggles to explain natural disasters and prehistoric animal pain!',
      'Explain clearly why **Alvin Plantinga’s Free Will Defence** defeated Mackie’s *Logical* Problem of Evil (showing God + Evil is logically *possible*), shifting modern philosophical battle firmly onto **Rowe’s Evidential Problem** (is God *probable* given horrific gratuitous suffering?).',
      'Do NOT reduce Science vs Religion to caricature "Atheist scientists vs Creationist literalists" — highlight **Theistic Evolutionists** (Polkinghorne, Collins, McGrath) reading Genesis 1–2 symbolically alongside mainstream cosmology.',
    ],
    subtopics: [
      {
        id: 'al-rs-5-1',
        code: '5.1',
        slug: '5.1-problem-of-evil-and-theodicies',
        title: 'The Problem of Evil & Theodicies: Augustine, Irenaeus, Hick & Process Thought',
        readingMinutes: 14,
        videoTitle: 'The Problem of Evil & Classical Theodicies — Crash Course Philosophy #13',
        youtubeId: '9AzNEG1GB-k',
        videoChannel: 'CrashCourse',
        videoDuration: '09:57',
        courseMatchSummary: '3 of 3 sections match Cambridge International A-Level Biblical Studies / RS (9484 Paper 4)',
        cards: [
          {
            title: 'The Logical & Evidential Problems of Evil (Mackie & Rowe)',
            summary: 'Widely regarded as the toughest intellectual and existential challenge to classical monotheism: why does a wholly loving, all-powerful God permit horrific suffering?',
            bullets: [
              '**The Inconsistent Triad (Epicurus; J.L. Mackie, 1955)**: (1) God is omnipotent; (2) God is omnibenevolent; (3) Evil exists — Mackie argued holding all three is a **logical contradiction**, asking why an all-powerful God could not create free beings who always *freely* choose the good.',
              '**Alvin Plantinga’s Free Will Defence**: countered Mackie logically — genuine libertarian freedom means God cannot causally *make* you freely choose good (that is a contradiction in terms!), so a world with real moral love requires the genuine possibility of evil — widely acknowledged as solving the strict *Logical* Problem.',
              '**William Rowe’s Evidential Problem (1979)**: even if God + Evil is *logically possible*, the sheer scale of **gratuitous (pointless) suffering** — illustrated by **Rowe’s Fawn** burned slowly alone in an unseen forest fire, or the Holocaust — makes an omnibenevolent, omnipotent God overwhelmingly *improbable*.',
            ],
            subHeading: 'Moral Evil vs Natural Evil',
            subBullets: [
              '**Moral evil** flows from conscious agent choices; **natural evil** arises from plate tectonics, viruses, and genetic mutation — proving Free Will Defences must also address why God built a physically hazardous universe.',
            ],
            exampleHeading: 'Existential Protest: Fyodor Dostoevsky (*The Brothers Karamazov*)',
            examples: [
              'Ivan Karamazov declares that even if eternal cosmic harmony required the torture of one innocent child, he respectfully "hands back his ticket" — challenging all utilitarian "greater good" theodicies morally.',
            ],
            glossaryPills: [
              { term: 'theodicy', definition: 'Philosophical and theological attempt to justify God’s goodness and omnipotence despite the undeniable presence of evil and suffering.' },
              { term: 'privatio boni', definition: 'Augustine’s concept that evil is not a created substance itself, but a corruption or absence ("privation") of originally good creation.' },
            ],
          },
          {
            title: 'Augustinian vs Irenaean / John Hick Theodicies',
            summary: 'Western Christianity developed two classic competing theodicies — one looking backward to a lost Edenic Fall, the other forward to spiritual maturation.',
            bullets: [
              '**Augustinian Theodicy (St Augustine, 4th–5th c.)**: God created a flawless world (*Genesis 1:31*); evil is *privatio boni* caused solely by angelic and human misuse of free will (**the Fall**), which disrupted natural harmony; God’s justice is satisfied in judgement and mercy in Christ’s salvation. **Fatal critiques**: Friedrich **Schleiermacher** asked how a flawless creation could go wrong without an innate flaw; **Darwinian biology** proves predation, disease, and extinction existed hundreds of millions of years before humans appeared; also attributes eternal hell to a loving God.',
              '**Irenaean / Soul-Making Theodicy (Irenaeus; John Hick, 1966)**: humans are NOT created finished perfection — created immature in God’s *image* to grow freely into God’s *likeness* (**"vale of soul-making"**); God maintains **epistemic distance** (so faith isn’t coerced by overwhelming divine glare) inside an unpredictable world of real hardship where genuine courage, compassion, and love develop, culminating in **universal salvation** after death.',
              '**Critiques of Hick**: **D.Z. Phillips** condemns treating children’s agony as an instrumental "gymnasium" for building virtue; much extreme suffering crushes and dehumanises victims rather than building noble souls (dysteleological evil); universalism seems to override ultimate free refusal.',
            ],
            subHeading: 'Process Theodicy & Suffering God Alternatives',
            subBullets: [
              '**Process Theology (David Ray Griffin)** modifies classical omnipotence — God lures creation persuasively toward love rather than coercing every atom, explaining why horrific evils occur against God’s will; **Jürgen Moltmann** finds comfort in the Cross where God refuses to stand aloof and shares human agony directly.',
            ],
            exampleHeading: 'Exam Comparison: Augustine vs Hick',
            examples: [
              'Augustine shifts ALL blame away from God onto human Fall (clashing with evolutionary science); Hick fits Darwinian emergence smoothly, yet makes God indirectly responsible for designing a perilous soul-making environment.',
            ],
            glossaryPills: [
              { term: 'soul-making theodicy', definition: 'Irenaean-Hickian model arguing God allows hardship and epistemic distance so immature humans can freely mature into genuine moral and spiritual love.' },
              { term: 'epistemic distance', definition: 'John Hick’s concept of a deliberate cognitive gap between God and humans so people can freely choose faith and virtue without being coerced by undeniable divine presence.' },
            ],
            memoryAid: 'Augustine = Backward (Perfect Eden → Fall → Privatio Boni; Clashes w/ Darwin); Irenaeus/Hick = Forward (Immature → Soul-Making + Epistemic Distance → Universalism; Clashes w/ Dysteleological Evil)!',
            commonMistake: 'Writing that Hick’s Soul-Making Theodicy works purely inside earthly life — Hick explicitly insisted earthly suffering is too uneven and cruel to make sense WITHOUT **post-mortem eschatological continuation** toward universal fulfilment!',
          },
          {
            title: 'Biblical Perspectives on Suffering: Job & The Crucified God',
            summary: 'Scripture itself rejects simplistic answers ("you suffered because you sinned"), wrestling honestly with innocent pain.',
            bullets: [
              '**Book of Job**: Job’s friends preach rigid retribution theology; God rebukes the friends and answers Job from the whirlwind (Job 38–41) not with a tidy formula, but by unveiling the vast untamed mystery of creation beyond human ego.',
              '**Theology of the Cross (Moltmann, Bonhoeffer)**: rather than offering a detached philosophical lecture, Christianity points to Christ weeping at Lazarus’s tomb and crying *"My God, why have you forsaken me?"* — affirming practical solidarity with victims over abstract justification.',
              '**Anti-theodicy (Kenneth Surin, D.Z. Phillips)**: urges theologians to stop excusing horrors theoretically and instead focus on resisting and alleviating suffering.',
            ],
            subHeading: 'Structuring Top-Band Theodicy Essays',
            subBullets: [
              'Distinguish Logical vs Evidential evil, Moral vs Natural evil, and test BOTH Augustine and Hick rigorously before offering a nuanced verdict (including Process/Cross alternatives).',
            ],
            exampleHeading: 'Skeptical Theism Response to Rowe',
            examples: [
              'Stephen Wykstra responds to Rowe’s Fawn: just as a human toddler cannot see why a surgeon’s painful injection saves their life, finite human minds cannot safely assume no transcendent morally sufficient reason exists — though critics argue this weakens trust in moral intuition itself.',
            ],
            glossaryPills: [
              { term: 'dysteleological evil', definition: 'Horrific, excessive suffering (e.g., severe trauma or infant tragedy) that appears to crush victims rather than producing any redeeming spiritual growth.' },
            ],
          },
        ],
        checklistPoints: [
          'Distinguish Mackie’s Logical Problem (and Plantinga’s Free Will Defence) from Rowe’s Evidential Problem of gratuitous evil.',
          'Compare and rigorously critique Augustinian (Fall / privatio boni) and Irenaean/Hick (Soul-Making / epistemic distance) theodicies.',
          'Evaluate Process Theology, Moltmann’s suffering God, and the Book of Job as alternatives to classical omnipotence theodicies.',
        ],
        mcqs: [
          {
            prompt: 'Why is the Augustinian Theodicy widely considered severely challenged by modern evolutionary biology and geology?',
            options: [
              'Fossil evidence proves predation, disease, natural disasters, and animal suffering existed hundreds of millions of years before humans appeared to commit a "Fall"',
              'Darwin proved Augustine never wrote about free will',
              'Evolution shows suffering never occurs among wild animals',
              'Augustine taught humans evolved progressively from immature beginnings',
            ],
            correctIndex: 0,
            explanation: 'Attributing natural evil retroactively to a historical human Fall in Eden conflicts directly with deep evolutionary history.',
          },
          {
            prompt: 'What vital role does "epistemic distance" play in John Hick’s Irenaean Soul-Making Theodicy?',
            options: [
              'It prevents God’s overwhelming glory from coercing human obedience, preserving genuine moral freedom to choose love and faith voluntarily',
              'It proves humans already achieved spiritual perfection in Eden',
              'It eliminates natural evil from the physical universe',
              'It denies any life after death exists',
            ],
            correctIndex: 0,
            explanation: 'If God’s infinite presence were glaringly unavoidable, humans would obey out of automatic fear rather than freely choosing authentic goodness.',
          },
          {
            prompt: 'What is the core difference between J.L. Mackie’s Logical Problem of Evil and William Rowe’s Evidential Problem of Evil?',
            options: [
              'Mackie claimed God and evil are strictly logically contradictory, whereas Rowe argued gratuitous suffering like a burned forest fawn makes God’s existence overwhelmingly improbable',
              'Rowe proved God exists whereas Mackie proved evolution is false',
              'Mackie focused exclusively on wild animals while Rowe ignored natural evil',
              'Both philosophers defended Augustine’s Fall literally',
            ],
            correctIndex: 0,
            explanation: 'Plantinga answered Mackie’s logical contradiction challenge, leaving Rowe’s probabilistic evidential challenge at the forefront of modern debate.',
          },
        ],
        multiSelect: {
          prompt: 'Select TWO sharp philosophical criticisms commonly directed against John Hick’s Soul-Making Theodicy.',
          options: [
            'Extreme dysteleological suffering (such as child torture or genocide) often destroys victims emotionally rather than nurturing noble virtue',
            'Treating innocent victims’ agony as an instrumental means to spiritual growth strikes critics like Dostoevsky and D.Z. Phillips as morally offensive',
            'It relies strictly on a literal historical Adam and Eve causing earthquakes',
            'It completely denies human free will',
          ],
          correctIndices: [0, 1],
          explanation: 'Even with Hick’s universalist afterlife, the staggering intensity and uneven distribution of suffering remain deeply troubling.',
        },
        fillBlank: {
          prompt: 'Complete the key terms in the Problem of Evil.',
          segments: ['Augustine defined evil not as a created substance but as ', ' (an absence of good), whereas John Hick argued God preserves an ', ' so humans can mature freely in love.'],
          wordBank: ['privatio boni', 'epistemic distance', 'atemporal eternity', 'brute fact'],
          answers: ['privatio boni', 'epistemic distance'],
          explanation: 'Both concepts sit at the heart of the two classical Western responses to evil and suffering.',
        },
        flashcards: [
          { front: 'How did Friedrich Schleiermacher expose a logical contradiction inside Augustine’s theodicy?', backBullets: ['If God created angels and humans genuinely *perfect* in a flawless universe, they could not spontaneously generate evil out of nothing.', 'Suggests either God created a subtle flaw or evil existed before the Fall.'] },
          { front: 'What is Rowe’s "Fawn in the Forest" thought experiment?', backBullets: ['A young deer trapped and burned in a lightning-struck forest suffers slowly alone for days with zero human witness or soul-making gain.', 'Powerfully illustrates gratuitous natural evil challenging theism’s probability.'] },
          { front: 'How does Process Theology (Whitehead / Griffin) solve the Problem of Evil?', backBullets: ['Redefines omnipotence: God works through persuasive love rather than unilateral coercive power over every event.', 'Absolves God of causing horrors — though critics argue a non-omnipotent God cannot guarantee final victory over evil.'] },
          { front: 'Why did D.Z. Phillips condemn "instrumental" theodicies?', backBullets: ['Argued justifying a child’s cancer as a "character-building tool" trivialises real horror and turns God into a callous utilitarian calculator.'] },
          { front: 'How does Alvin Plantinga’s Free Will Defence counter J.L. Mackie?', backBullets: ['Even an omnipotent being cannot force someone to choose freely — that is logically impossible.', 'Therefore a world containing genuine moral love must allow the real possibility of choosing evil.'] },
        ],
        examStimulus: 'Compare St Augustine’s Fall-based theodicy with John Hick’s Irenaean Soul-Making theodicy as responses to both moral and natural evil.',
        examParts: [
          {
            label: '(a)',
            prompt: 'Assess whether John Hick’s Irenaean theodicy is more convincing than Augustine’s theodicy in responding to the Problem of Evil. [6 marks]',
            marks: 6,
            modelAnswer: 'John Hick’s Irenaean soul-making theodicy holds decisive modern advantages over Augustine’s model: whereas Augustine relies on a literal pristine Eden corrupted by a historical human Fall — clashing sharply with evolutionary evidence of prehistoric animal suffering and Schleiermacher’s logical critique that a flawless creation could not spontaneously turn evil — Hick embraces evolutionary development smoothly, arguing humans begin immature at an epistemic distance inside a hazardous world to grow freely into authentic love, crowned by universal salvation rather than Augustine’s harsh eternal hell. Nevertheless, Hick’s theodicy still faces formidable objections: Rowe’s Evidential Problem and Dostoevsky’s moral protest expose horrifying dysteleological evil (like child torture or unseen animal pain) that crushes human dignity rather than building souls, while D.Z. Phillips warns that using suffering instrumentally risks making God callous. Overall, Hick’s Irenaean approach is significantly more coherent scientifically and morally than Augustine’s, yet neither classical theodicy fully dispels the agonising weight of gratuitous suffering.',
            markPoints: [
              { description: 'Weaknesses of Augustine (literal Fall clashing with Darwinian evolution, Schleiermacher flaw, eternal hell)', keywords: ['augustine', 'evolution', 'schleiermacher', 'fall'] },
              { description: 'Strengths of Hick (compatible with evolution, soul-making, epistemic distance, universal salvation)', keywords: ['hick', 'soul-making', 'epistemic distance', 'universal'] },
              { description: 'Persistent critiques of Hick (Rowe/Dostoevsky dysteleological evil, D.Z. Phillips instrumental critique)', keywords: ['dysteleological', 'rowe', 'phillips', 'crushes'] },
              { description: 'Nuanced verdict favouring Hick over Augustine while recognising unresolved weight of gratuitous evil', keywords: ['however', 'nevertheless', 'overall', 'coherent'] },
            ],
          },
        ],
      },
      {
        id: 'al-rs-5-2',
        code: '5.2',
        slug: '5.2-creation-evolution-and-miracles',
        title: 'Creation, Evolution, Science-Religion Dialogue & Miracles (Darwin, Polkinghorne, Hume)',
        readingMinutes: 13,
        videoTitle: 'Intelligent Design, Evolution & Science-Faith Dialogue — Crash Course Philosophy #11',
        youtubeId: '7e9v_fsZB6A',
        videoChannel: 'CrashCourse',
        videoDuration: '09:38',
        courseMatchSummary: '3 of 3 sections match Cambridge International A-Level Biblical Studies / RS (9484 Paper 4)',
        cards: [
          {
            title: 'Science & Religion: Barbour’s Four Models & Creation vs Evolution',
            summary: 'Are modern cosmology and Darwinian biology at war with religious faith, or asking complementary questions at different levels?',
            bullets: [
              '**Ian Barbour’s Four Models**: (1) **Conflict** — Young Earth Creationists (Ken Ham reading Genesis 1 literally as six 24-hour days ~6,000 years ago) AND New Atheist Scientism (**Richard Dawkins**’s *The God Delusion*: evolution renders God an unnecessary "blind watchmaker"); (2) **Independence** — Stephen Jay Gould’s **NOMA** (*Non-Overlapping Magisteria*: science asks *how* physical mechanisms work, religion asks *why* meaning and morality exist); (3) **Dialogue** & (4) **Integration** — **John Polkinghorne** (physicist-priest), **Alister McGrath**, and **Francis Collins** see Big Bang cosmology and evolutionary emergence as the creative methods of a faithful God (**Theistic Evolution**).',
              '**Reading Genesis 1–2 Responsibly**: even 4th-century **St Augustine** warned Christians NOT to read Genesis 1 as a crude science textbook! Biblical scholars note Genesis 1 is a liturgical poem celebrating God’s sovereign order against violent Babylonian creation myths (*Enuma Elish*), while Genesis 2 is a relational narrative about human stewardship.',
              '**Intelligent Design (Michael Behe — "Irreducible Complexity")**: claims structures like the bacterial flagellum are too complex to evolve stepwise; mainstream biologists (Kenneth Miller) refute this by showing component parts evolved earlier via **co-option (exaptation)**, while theologians warn against **"God of the Gaps"** theology that shrinks every time science advances!',
            ],
            subHeading: 'Polkinghorne’s "Kettle Boiling" Analogy',
            subBullets: [
              'Why is the kettle boiling? Level 1 (Science): electric element transferring kinetic energy to water molecules. Level 2 (Purpose/Theology): *"Because I want to make a cup of tea!"* — both explanations are 100% true without contradicting each other.',
            ],
            exampleHeading: 'Historical Corrective: Father Georges Lemaître (1927)',
            examples: [
              'The physicist who first proposed the **Big Bang** expanding-universe theory was a Belgian Catholic priest — shattering crude "science vs religion warfare" stereotypes.',
            ],
            glossaryPills: [
              { term: 'NOMA (Non-Overlapping Magisteria)', definition: 'Stephen Jay Gould’s model viewing science (empirical facts/mechanisms) and religion (meaning/values) as distinct, non-competing domains of truth.' },
              { term: 'God of the Gaps', definition: 'Flawed theological tactic inserting God solely to plug current gaps in scientific knowledge, causing faith to retreat whenever science finds natural mechanisms.' },
            ],
          },
          {
            title: 'The Philosophical Debate on Miracles: David Hume vs Richard Swinburne',
            summary: 'Can a rational, scientifically informed person ever believe that miracles occur — or does uniform natural experience rule them out?',
            bullets: [
              '**David Hume’s Sceptical Critique (*An Enquiry Concerning Human Understanding*, 1748)**: defines a miracle as a **"transgression of a law of nature by a particular volition of the Deity"**; argues a wise person proportions belief to evidence — since uniform human experience overwhelmingly backs natural laws, it is *always* far more probable that human witnesses were mistaken, gullible, or lying than that a natural law was broken!',
              '**Hume’s Four Practical Objections**: (1) no miracle has been attested by enough educated, impartial witnesses; (2) humans love sensational wonder; (3) miracles cluster among "ignorant and barbarous nations"; (4) rival religions’ miracles cancel one another out.',
              '**Theistic & Philosophical Counters (Swinburne, Holland, Maurice Wiles)**: **Richard Swinburne** notes Hume’s circularity — if uniform experience assumes miracles NEVER happen, you beg the question against well-attested rare anomalies! **R.F. Holland** adds the **contingency/coincidence definition** (a child saved by a train driver fainting right on the brakes — deeply meaningful *without* violating physics); meanwhile **Maurice Wiles** raises a sharp **moral objection**: if God miraculously cures one person’s tumour while ignoring millions starving or murdered in Auschwitz, God looks arbitrary and unfair!',
            ],
            subHeading: 'Biblical Meaning of Miracles (*Semeia*)',
            subBullets: [
              'Note that biblical writers did NOT think in 18th-century Newtonian "laws of nature" — they viewed miracles as revelatory *signs* pointing to God’s Kingdom rather than arbitrary magic tricks.',
            ],
            exampleHeading: 'Maurice Wiles’s Moral Dilemma (1986)',
            examples: [
              'Wiles concludes God performs ONE continuous overarching miracle — creating and sustaining the entire cosmos — rather than intervening selectively to break natural laws.',
            ],
            glossaryPills: [
              { term: 'Theistic Evolution', definition: 'View combining full acceptance of Darwinian evolutionary biology with religious faith that God creates and guides life through natural evolutionary processes.' },
              { term: 'scientism', definition: 'Philosophical stance claiming empirical natural science is the sole legitimate path to knowledge, dismissing ethics, metaphysics, and theology as illusory.' },
            ],
            memoryAid: 'Barbour’s 4 Science-Religion Models: C.I.D.I. (Conflict, Independence/NOMA, Dialogue, Integration)! Miracles: Hume (Violates Law) vs Swinburne (Evidence Open) vs Wiles (Moral Arbitrariness)!',
            commonMistake: 'Accepting Dawkins’s Conflict thesis OR Creationist literalism as the only two positions — top A-Level answers showcase Polkinghorne’s complementary levels of explanation and Augustine’s non-literal Genesis reading.',
          },
          {
            title: 'Evaluating Complementarity, Mystery & Limits of Scientism',
            summary: 'Both science and theology flourish best when respecting their genuine scope and intellectual humility.',
            bullets: [
              '**Critique of Scientism**: the claim *"only statements scientifically verifiable are true"* is **self-refuting** because that statement cannot itself be proved in a laboratory! Science brilliantly explains physical mechanisms (*how*), yet cannot adjudicate aesthetic beauty, human rights, or ultimate existential meaning (*why*).',
              '**Critique of NOMA’s rigid wall**: theologians like Polkinghorne and Dawkins BOTH argue Gould separates science and religion too neatly — religious claims about creation, historical events (Resurrection), and human consciousness DO intersect with empirical reality, favouring critical **Dialogue** over sealed isolation.',
              '**Constructive dialogue**: modern physics (quantum indeterminacy, Big Bang fine-tuning) and ecological stewardship offer fertile meeting grounds between scientific wonder and religious reverence.',
            ],
            subHeading: 'Exam Synthesis',
            subBullets: [
              'Link Creation/Evolution seamlessly back to Theodicy (evolutionary pain → Hick) and Design (Darwin vs Fine-Tuning) to show synoptic A-Level mastery!',
            ],
            exampleHeading: 'Alister McGrath’s Critique of Dawkins',
            examples: [
              'Biophysicist-theologian McGrath argues Dawkins confuses scientific method with atheist metaphysics, caricaturing theology as blind faith against evidence.',
            ],
            glossaryPills: [
              { term: 'miracle', definition: 'Extraordinary, religiously significant event interpreted either as a divine suspension of natural laws (Hume/Swinburne) or a providential sign revealing God’s purpose (Holland/Bible).' },
            ],
          },
        ],
        checklistPoints: [
          'Compare Ian Barbour’s four science-religion models (Conflict, NOMA Independence, Dialogue, Integration) with named scholars.',
          'Evaluate Creationism, Intelligent Design ("God of the Gaps"), Dawkins’s scientism, and Polkinghorne’s Theistic Evolution.',
          'Assess David Hume’s critique of miracles alongside Swinburne’s counter-arguments, Holland’s coincidence model, and Maurice Wiles’s moral critique.',
        ],
        mcqs: [
          {
            prompt: 'Why do theologians such as John Polkinghorne and Alister McGrath strongly warn against "Intelligent Design" and "God of the Gaps" arguments?',
            options: [
              'Tying belief in God to unexplained scientific gaps forces faith to shrink every time science uncovers a natural mechanism, whereas classical theism sees God sustaining ALL natural laws',
              'They reject the existence of a Creator God completely',
              'They endorse literal six-day Young Earth Creationism',
              'They claim biology and physics have discovered every fact in the universe',
            ],
            correctIndex: 0,
            explanation: 'Mainstream theology views God as the ground of natural lawfulness itself, not a stopgap plumber patching unexplained biological steps.',
          },
          {
            prompt: 'What is the heart of David Hume’s probabilistic argument against believing reports of miracles?',
            options: [
              'Because uniform human experience overwhelmingly confirms natural laws, it is always far more probable that miracle witnesses were mistaken or deceitful than that a law of nature was broken',
              'Hume proved mathematically that God cannot exist',
              'Hume accepted miracles only when reported in ancient texts',
              'Hume defined miracles strictly as ordinary coincidences without breaking laws',
            ],
            correctIndex: 0,
            explanation: 'Hume’s criterion sets the evidential bar so high that testimony must be even *more* miraculous to be false than the reported miracle itself.',
          },
          {
            prompt: 'What moral objection did theologian Maurice Wiles raise against classical interventionist miracles?',
            options: [
              'If God intervenes selectively to cure one individual while leaving millions to suffer famines, plagues, and atrocities, God appears morally arbitrary and partial',
              'Miracles prove science is completely unreliable',
              'Biblical Gospels contain no reports of healings',
              'Miracles eliminate the Problem of Evil completely',
            ],
            correctIndex: 0,
            explanation: 'Wiles argued a consistent, non-arbitrary God acts through the single continuous creative upholding of natural law rather than selective ad-hoc interventions.',
          },
        ],
        multiSelect: {
          prompt: 'Select TWO valid critiques directed against extreme "scientism" (claiming only natural science produces genuine truth).',
          options: [
            'The premise "only scientifically verifiable claims are true" is self-refuting because it is a philosophical claim that cannot be proved by laboratory experiment',
            'Scientific mechanisms explain *how* physical processes work (Polkinghorne’s boiling kettle), yet cannot settle moral values, human rights, or existential *why* questions',
            'Empirical science has failed to explain gravity, genetics, or astronomy',
            'Scientific theories never rely on evidence or peer review',
          ],
          correctIndices: [0, 1],
          explanation: 'Honouring empirical science’s astonishing explanatory power does not require collapsing ethics, philosophy, and meaning into physics alone.',
        },
        fillBlank: {
          prompt: 'Complete the science-and-religion concepts.',
          segments: ['Stephen Jay Gould proposed keeping science and faith in separate non-competing spheres via ', ', whereas physicist-theologian John Polkinghorne championed constructive Dialogue and ', '.'],
          wordBank: ['NOMA (Non-Overlapping Magisteria)', 'Theistic Evolution', 'privatio boni', 'scientism'],
          answers: ['NOMA (Non-Overlapping Magisteria)', 'Theistic Evolution'],
          explanation: 'Moving beyond binary conflict reveals rich constructive models linking empirical discovery with spiritual meaning.',
        },
        flashcards: [
          { front: 'Explain Polkinghorne’s "Boiling Kettle" analogy.', backBullets: ['Science explains *how* the kettle boils (heating element, kinetic energy).', 'Personal purpose explains *why* ("I want tea") — illustrating complementary levels of truth rather than conflict.'] },
          { front: 'How did St Augustine (4th century) advise Christians to read Genesis 1?', backBullets: ['Warned against wooden literalism contradicting observable astronomy/nature, which brings faith into ridicule.', 'Read creation days symbolically as theological affirmation of God’s good order.'] },
          { front: 'How does Richard Swinburne criticise David Hume on miracles?', backBullets: ['Accuses Hume of circular reasoning — assuming miracles never happen begs the question against credible testimony.', 'Notes scientific laws are statistical summaries that can accommodate rare well-documented exceptions if a transcendent God exists.'] },
          { front: 'What is R.F. Holland’s "contingency/coincidence" definition of a miracle?', backBullets: ['A striking timely event (e.g., driver fainting onto brake pedal right before a stalled child) carrying profound religious meaning WITHOUT violating physical laws.', 'Avoids Hume’s objection — yet critics ask if mere coincidence deserves the label "miracle".'] },
          { front: 'How did Kenneth Miller refute Michael Behe’s "Irreducible Complexity" (bacterial flagellum)?', backBullets: ['Showed constituent proteins of the flagellum already performed useful simpler functions (a Type III secretory syringe) before evolutionary co-option.', 'Undermined Intelligent Design’s central biological claim.'] },
        ],
        examStimulus: 'David Hume declared that "no testimony is sufficient to establish a miracle, unless the testimony be of such a kind, that its falsehood would be more miraculous, than the fact, which it endeavours to establish."',
        examParts: [
          {
            label: '(a)',
            prompt: 'Evaluate how convincing David Hume’s critique of miracles is for contemporary thinkers. [6 marks]',
            marks: 6,
            modelAnswer: 'David Hume presents a formidable sceptical challenge: defining a miracle as a divine violation of a law of nature, he rightly warns that uniform scientific observation overwhelmingly supports natural regularity while human witnesses are notoriously prone to error, wishful thinking, and conflicting religious rivalries — making false testimony almost always more probable than suspended physics. Furthermore, theologian Maurice Wiles reinforces scepticism morally by arguing selective miraculous interventions render God arbitrary amid vast global suffering. However, philosophers like Richard Swinburne identify serious flaws in Hume’s logic: assuming uniform experience excludes exceptions risks circular question-begging, and dismissing testimony from non-European or ancient cultures ("barbarous nations") reflects dated 18th-century prejudice. Moreover, R.F. Holland and biblical scholars note Hume’s rigid Newtonian definition ignores providential "sign" miracles that reveal divine meaning without necessarily shattering physical laws. Overall, Hume establishes an indispensable high standard of critical scrutiny against gullibility, yet does not logically prove miracles impossible for someone with independent rational grounds to believe in a personal Creator.',
            markPoints: [
              { description: 'Strengths of Hume (uniform natural laws vs fallible/conflicting testimony) + Wiles moral reinforcement', keywords: ['uniform', 'testimony', 'wiles', 'arbitrary'] },
              { description: 'Critiques of Hume (Swinburne circularity / dated prejudice against ancient cultures)', keywords: ['swinburne', 'circular', 'prejudice', 'exceptions'] },
              { description: 'Alternative non-violation definitions (Holland coincidence / biblical signs)', keywords: ['holland', 'signs', 'newtonian', 'meaning'] },
              { description: 'Balanced concluding judgement distinguishing wise scepticism from absolute disproof', keywords: ['however', 'overall', 'scrutiny', 'impossible'] },
            ],
          },
        ],
      },
    ],
  },
  {
    number: 6,
    title: 'A-Level Paper 4 — Christian & Philosophical Ethics in the Modern World',
    accentColor: '#0D9488',
    cheatSummary: 'Divine Command Theory & Euthyphro Dilemma, Aquinas’s Natural Moral Law, Joseph Fletcher’s Situation Ethics (agape), Bentham/Mill Utilitarianism, Kantian Deontology, and applied ethical debates (bioethics, euthanasia, war, justice).',
    cheatHeading: 'Paper 4 Normative & Applied Ethics Core (CIE 9484)',
    cheatPoints: [
      'Divine Command Theory vs **Plato’s Euthyphro Dilemma**: "Is X good because God commands it (arbitrary morality!), or does God command X because it is good (morality independent of God!)?" — Solved by Aquinas/Adams via **God’s eternal good nature**.',
      'Natural Moral Law (**Thomas Aquinas**): rational teleological absolutism (*synderesis* — do good, avoid evil) with **5 Primary Precepts** (Preserve life, Reproduce, Educate, Ordered society, Worship God), Secondary Precepts, and **Doctrine of Double Effect**.',
      'Situation Ethics (**Joseph Fletcher**, 1966): teleological relativism with ONE absolute rule — **agape** (the most loving thing in every concrete situation!), supported by 4 Working Principles (Pragmatism, Relativism, Positivism, Personalism).',
      'Secular normative frameworks: **Utilitarianism** (Bentham’s quantitative Hedonic Calculus vs J.S. Mill’s higher/lower qualitative pleasures & Rule Utilitarianism) vs **Immanuel Kant’s Deontology** (Good Will, **Categorical Imperative** — Universalisability & Formula of Humanity: never treat persons merely as means!).',
    ],
    cheatPitfalls: [
      'Always distinguish **Deontological (duty/rule-based, absolutist: Kant, Natural Law)** from **Teleological / Consequentialist (outcome-based, relativist: Utilitarianism, Situation Ethics)** right at the start of ethics essays!',
      'Do NOT confuse Aquinas’s **Doctrine of Double Effect** with crude "ends justify the means" — an evil act may NEVER be the *intended means*, only a foreseen unintended side-effect (e.g., high-dose morphine easing terminal cancer pain even if foreseeing hastened death).',
      'Apply ethical theories concretely to real dilemmas (voluntary euthanasia, embryo research, Just War Theory — *jus ad bellum / jus in bello*) rather than reciting abstract rules in a vacuum!',
    ],
    subtopics: [
      {
        id: 'al-rs-6-1',
        code: '6.1',
        slug: '6.1-divine-command-natural-law-and-situation-ethics',
        title: 'Divine Command Theory, Natural Moral Law (Aquinas) & Situation Ethics (Fletcher)',
        readingMinutes: 14,
        videoTitle: 'Divine Command Theory & Euthyphro Dilemma — Crash Course Philosophy #33',
        youtubeId: 'wRHBwxC8b8I',
        videoChannel: 'CrashCourse',
        videoDuration: '09:30',
        courseMatchSummary: '3 of 3 sections match Cambridge International A-Level Biblical Studies / RS (9484 Paper 4)',
        cards: [
          {
            title: 'Divine Command Theory & Plato’s Euthyphro Dilemma',
            summary: 'Does morality depend directly on God’s commands, or can human reason discern objective goodness independently?',
            bullets: [
              '**Divine Command Theory (DCT)**: holds that moral rightness consists strictly in obedience to God’s revealed will (e.g., Ten Commandments, Karl Barth’s radical ethics of divine command).',
              '**Plato’s Euthyphro Dilemma**: poses two sharp horns — **Horn 1**: *"Is something good merely because God commands it?"* (if so, morality is **arbitrary**: God could command torture and make it good, and calling God "good" becomes an empty tautology!). **Horn 2**: *"Or does God command it because it is intrinsically good?"* (if so, goodness exists *independently* above God, threatening divine sovereignty!).',
              '**Third-Way Resolution (Aquinas; Robert Merrihew Adams)**: morality is neither an arbitrary whim nor an external standard above God — goodness is rooted in **God’s own eternal, unchanging loving nature**; God cannot command cruelty because doing so contradicts who God essentially IS.',
            ],
            subHeading: 'Additional Challenges to DCT',
            subBullets: [
              'Pluralism of conflicting sacred scriptures and secular moral atheists who act heroically without believing in divine commands prompt many Christian ethicists toward **Natural Law** instead.',
            ],
            exampleHeading: 'Biblical Dilemma: The Binding of Isaac (Genesis 22)',
            examples: [
              'Kierkegaard saw Abraham’s willingness to obey God over universal ethics as a "teleological suspension of the ethical", whereas critics cite Genesis 22 to highlight the extreme peril of blind Divine Command ethics.',
            ],
            glossaryPills: [
              { term: 'Euthyphro Dilemma', definition: 'Plato’s famous challenge asking whether moral acts are good merely because God commands them (arbitrary) or commanded because they are independently good.' },
              { term: 'Natural Moral Law', definition: 'Thomas Aquinas’s rational, teleological ethical system deriving universal moral obligations from human nature’s God-given purpose (*telos*).' },
            ],
            diagram: 'ethical-philosophical-framework',
            memoryAid: 'Aquinas’s 5 Primary Precepts = P.R.E.O.W. (Preserve life, Reproduce, Educate, Ordered society, Worship God)!',
          },
          {
            title: 'Thomas Aquinas’s Natural Moral Law & Doctrine of Double Effect',
            summary: 'Fusing Aristotle’s *telos* (purpose) with Christian theology, Aquinas built an enduring universal ethic accessible to human reason.',
            bullets: [
              '**Synderesis & Five Primary Precepts**: universal rational instinct to *"do good and avoid evil"* yields five timeless, absolute **Primary Precepts** — **Preserve innocent life**, **Reproduce**, **Educate the young**, **Live in an ordered society**, and **Worship God** — from which specific **Secondary Precepts** (e.g., against murder, theft, euthanasia) are deduced.',
              '**Real vs Apparent Goods & Interior/Exterior Acts**: humans sometimes sin by mistaking an *apparent good* (addiction, stolen money) for a true *real good*; moral action requires BOTH right exterior act AND right interior intention.',
              '**Doctrine of Double Effect (DDE)**: permits an action with a foreseen bad side-effect ONLY when (1) the act itself is good/neutral, (2) only the good effect is *intended*, (3) the bad effect is NOT the *means* to the good, and (4) there is proportionate grave reason (e.g., self-defence or palliative morphine).',
            ],
            subHeading: 'Strengths & Critiques of Natural Law',
            subBullets: [
              '**Strengths**: defends universal human rights regardless of religion or culture; respects bodily dignity. **Critiques**: **David Hume’s Is–Ought Fallacy** (you cannot deduce moral values strictly from biological facts!); inflexible secondary precepts (e.g., banning contraception even against HIV) ignore compassionate context.',
            ],
            exampleHeading: 'Double Effect in Medical Ethics: Palliative Care',
            examples: [
              'Administering high-dose painkillers to relieve a dying patient’s agony is permissible under DDE even if it foreseeably shortens life — whereas giving a lethal injection directly intends death as the means and is forbidden.',
            ],
            glossaryPills: [
              { term: 'Doctrine of Double Effect', definition: 'Aquinas’s ethical principle permitting a morally good action that carries an unintended, foreseen harmful side-effect provided harm is not the intended means.' },
              { term: 'Situation Ethics', definition: 'Joseph Fletcher’s relativistic Christian ethics holding that unconditional self-giving love (*agape*) is the sole absolute rule guiding every unique moral decision.' },
            ],
            commonMistake: 'Describing Natural Moral Law as strictly "blind Bible rule-following" — Aquinas insisted Natural Law is discoverable by **unaided human reason** across all cultures, which is why it inspired modern universal human rights!',
          },
          {
            title: 'Joseph Fletcher’s Situation Ethics (1966): Radical *Agape* Relativism',
            summary: 'Rejecting both rigid Legalism (strict Natural Law) and chaotic Antinomianism (no rules), Anglican ethicist Joseph Fletcher championed radical contextual love.',
            bullets: [
              '**Middle way**: only ONE thing is intrinsically good — **agape** (unconditional goodwill seeking the neighbour’s highest welfare); every other rule (against lying, stealing, euthanasia) is merely a flexible "illuminator" to be broken whenever *agape* demands it.',
              '**Four Working Principles**: **Pragmatism** (must actually work lovingly), **Relativism** (rules relative to love), **Positivism** (choosing love by faith commitment), and **Personalism** (people ALWAYS come before laws — echoing Jesus healing on the Sabbath, Mark 2:27!).',
              '**Strengths & Critiques**: **Strengths** — deeply compassionate, Christ-centred, adaptable to tough real dilemmas (e.g., lying to Gestapo officers hiding Jewish refugees, or compassionate end-of-life care). **Critiques** — **subjectivity/selfish rationalisation** (humans easily deceive themselves that convenient choices are "loving"); inability to predict future consequences reliably; Pope Pius XII & traditional Christians objected it erodes protective moral absolutes.',
            ],
            subHeading: 'Proportionalism (Bernard Hoose)',
            subBullets: [
              'Bridges Aquinas and Fletcher: upholds Natural Law moral norms firmly, yet allows exceptions only for a genuinely **proportionate reason** in rare extreme dilemmas.',
            ],
            exampleHeading: 'Classic Situation Ethics Case: Mrs Bergmeier (Fletcher, 1966)',
            examples: [
              'Fletcher argued a war-prisoner mother who committed adultery with a camp guard specifically to become pregnant, win release, and reunite with her desperate family acted lovingly — sharply dividing strict absolutists and contextual relativists.',
            ],
            glossaryPills: [
              { term: 'Is–Ought Fallacy', definition: 'David Hume’s meta-ethical critique arguing one cannot logically jump from descriptive biological facts ("what is") to moral obligations ("what ought to be").' },
            ],
          },
        ],
        checklistPoints: [
          'Explain Divine Command Theory, Plato’s Euthyphro Dilemma, and the "God’s good nature" third-way resolution.',
          'Evaluate Aquinas’s Natural Moral Law (5 Primary Precepts, Double Effect) against Hume’s Is–Ought critique and rigid inflexibility.',
          'Assess Joseph Fletcher’s Situation Ethics (*agape*, 4 Working Principles) against absolutist and subjectivity critiques.',
        ],
        mcqs: [
          {
            prompt: 'How do classical Christian thinkers like Aquinas and Robert Merrihew Adams resolve Plato’s Euthyphro Dilemma?',
            options: [
              'By grounding goodness in God’s own eternal, unchanging loving nature — avoiding both arbitrary divine whim and an external moral law standing above God',
              'By agreeing that God could arbitrarily declare murder morally virtuous tomorrow',
              'By rejecting any connection between God and goodness',
              'By replacing all moral reasoning with random coin flips',
            ],
            correctIndex: 0,
            explanation: 'Rooting morality in God’s immutable character cuts cleanly between both horns of Plato’s dilemma.',
          },
          {
            prompt: 'According to Thomas Aquinas’s Doctrine of Double Effect, why is high-dose morphine for a dying cancer patient morally distinguishable from lethal injection?',
            options: [
              'In palliative care the intended act is relieving pain (with hastened death an unintended foreseen side-effect), whereas lethal injection directly intends death as the means',
              'Natural Moral Law permits intentional killing whenever a patient asks',
              'Morphine has zero physical effect on the human body',
              'Aquinas adopted pure Situation Ethics in medical cases',
            ],
            correctIndex: 0,
            explanation: 'Intention and means matter decisively in deontological Natural Law — you may never do an intrinsically evil act directly as the means to a good outcome.',
          },
          {
            prompt: 'How does Joseph Fletcher position Situation Ethics in relation to Legalism and Antinomianism?',
            options: [
              'As a middle way rejecting rigid rule-bound Legalism and lawless Antinomianism by elevating unconditional *agape* love as the single absolute guiding every unique situation',
              'As the strictest form of Legalism allowing zero exceptions to any rule',
              'As total moral anarchy denying that love has any value',
              'As a secular utilitarian theory rejecting Jesus’s teachings',
            ],
            correctIndex: 0,
            explanation: 'Fletcher drew directly on Jesus’s healing on the Sabbath ("The Sabbath was made for humanity, not humanity for the Sabbath") to prioritise people over rigid rules.',
          },
        ],
        multiSelect: {
          prompt: 'Select TWO standard philosophical criticisms raised against Joseph Fletcher’s Situation Ethics.',
          options: [
            'Individuals can easily rationalise selfish, biased, or harmful acts by convincing themselves they are acting "out of love"',
            'Because Situation Ethics is consequentialist, humans cannot reliably predict long-term outcomes and abandoning moral absolutes risks eroding universal human rights',
            'It forbids showing compassion in complex medical emergencies',
            'It relies strictly on Aquinas’s five inflexible Primary Precepts',
          ],
          correctIndices: [0, 1],
          explanation: 'While celebrated for compassionate flexibility, Situation Ethics struggles against self-serving rationalisation and unpredictable consequences.',
        },
        fillBlank: {
          prompt: 'Complete the Christian and philosophical ethics terms.',
          segments: ['Aquinas permitted foreseen harmful side-effects of a genuinely good act under the ', ', while David Hume challenged Natural Law’s jump from biological nature to ethics as the ', '.'],
          wordBank: ['Doctrine of Double Effect', 'Is–Ought Fallacy', 'Euthyphro Dilemma', 'epistemic distance'],
          answers: ['Doctrine of Double Effect', 'Is–Ought Fallacy'],
          explanation: 'Double Effect nuances absolutism in medical ethics; Hume’s Is–Ought gap remains Natural Law’s sharpest philosophical critique.',
        },
        flashcards: [
          { front: 'State both horns of Plato’s Euthyphro Dilemma clearly.', backBullets: ['Horn 1: Good ONLY because God commands it → makes morality arbitrary (God could command cruelty).', 'Horn 2: Commanded because independently good → makes morality superior to God, limiting divine sovereignty.'] },
          { front: 'List Aquinas’s five Primary Precepts of Natural Moral Law.', backBullets: ['Preserve innocent life, Reproduce, Educate children, Live in an ordered society, Worship God.', 'Universal, unchanging principles discerned via reason (*synderesis*).'] },
          { front: 'List Joseph Fletcher’s four Working Principles of Situation Ethics.', backBullets: ['Pragmatism (must work lovingly), Relativism (rules subordinate to agape), Positivism (faith commitment to love), Personalism (people before rules).'] },
          { front: 'What is the difference between a "real good" and an "apparent good" in Aquinas?', backBullets: ['Real good genuinely fulfils human *telos* (reason, virtue, community).', 'Apparent good feels appealing short-term (addiction, selfish deception) yet actually harms human flourishing.'] },
          { front: 'How does Bernard Hoose’s Proportionalism bridge Natural Law and Situation Ethics?', backBullets: ['Retains Natural Law’s objective moral rules as strong defaults.', 'Permits setting aside a secondary rule ONLY when there is a genuinely proportionate grave moral reason.'] },
        ],
        examStimulus: 'In a wartime crisis, a family hides refugees in their attic; when secret police knock and ask whether anyone is hidden inside, strict absolutism and contextual ethics clash sharply.',
        examParts: [
          {
            label: '(a)',
            prompt: 'Compare how Aquinas’s Natural Moral Law and Fletcher’s Situation Ethics would approach this dilemma, and evaluate which offers stronger moral guidance. [6 marks]',
            marks: 6,
            modelAnswer: 'Strict Natural Moral Law (Aquinas) faces an acute clash of precepts here: preserving innocent life is a core Primary Precept, yet Aquinas treats direct lying as intrinsically wrong because it distorts the natural *telos* of human speech, leaving absolutists struggling to reconcile truth-telling with protecting refugees (often resorting to subtle mental reservation or evasion). By contrast, Joseph Fletcher’s Situation Ethics resolves the dilemma decisively through Personalism and *agape*: because people always matter more than abstract rules, lying to murderous police is unmistakably the most loving act protecting innocent lives. However, while Fletcher shines in extreme "lifeboat" dilemmas, critics warn that abandoning moral absolutes routinely invites selfish rationalisation and weakens universal safeguards such as human rights, where Natural Law’s rational commitment to human dignity provides far firmer protection against tyranny. Overall, Fletcher’s Situation Ethics handles extreme conflicting-duty cases far more humanely, yet works best tempered by Natural Law’s foundational absolutes (Proportionalism) rather than pure situational relativism.',
            markPoints: [
              { description: 'Natural Law analysis (Preserve life Primary Precept vs intrinsic wrongness of distorting speech *telos*)', keywords: ['natural moral law', 'preserve', 'telos', 'lying'] },
              { description: 'Situation Ethics analysis (*agape* / Personalism placing innocent people above rules)', keywords: ['situation ethics', 'agape', 'personalism', 'refugees'] },
              { description: 'Critical evaluation of both (Fletcher’s subjectivity risk vs Natural Law’s human-rights anchor / Proportionalism)', keywords: ['rationalisation', 'human rights', 'proportionalism', 'inflexible'] },
              { description: 'Balanced concluding judgement integrating both strengths', keywords: ['however', 'overall', 'humanely', 'absolutes'] },
            ],
          },
        ],
      },
      {
        id: 'al-rs-6-2',
        code: '6.2',
        slug: '6.2-utilitarianism-kant-and-applied-ethics',
        title: 'Utilitarianism, Kantian Deontology & Applied Bioethics, Euthanasia & War',
        readingMinutes: 14,
        videoTitle: 'Utilitarianism, Kant & Modern Applied Ethics — Crash Course Philosophy #36',
        youtubeId: '-a739VjqdSI',
        videoChannel: 'CrashCourse',
        videoDuration: '10:02',
        courseMatchSummary: '3 of 3 sections match Cambridge International A-Level Biblical Studies / RS (9484 Paper 4)',
        cards: [
          {
            title: 'Utilitarianism (Bentham, Mill, Singer) vs Kantian Deontology',
            summary: 'The two giant secular pillars of Western ethics pit maximising collective consequences directly against inviolable moral duty and human dignity.',
            bullets: [
              '**Act Utilitarianism (Jeremy Bentham)**: teleological/consequentialist — *"the greatest happiness for the greatest number"* measured quantitatively via the **Hedonic Calculus** (intensity, duration, certainty, propinquity, fecundity, purity, extent); egalitarian ("everybody to count for one"), yet risks **tyranny of the majority** (sacrificing an innocent scapegoat to appease a riotous mob!).',
              '**Qualitative & Rule Utilitarianism (J.S. Mill; Peter Singer)**: Mill separated **higher intellectual/moral pleasures** from lower bodily pleasures (*"Better to be Socrates dissatisfied than a pig satisfied"*) and introduced **Rule Utilitarianism** (obey general rules like "never frame the innocent" that maximise long-term welfare) + the **Harm Principle**; Peter **Singer** proposed **Preference Utilitarianism** honouring sentient beings’ best interests (extending moral concern to animals).',
              '**Kantian Deontology (Immanuel Kant)**: strictly duty-based (*deon*) — only a **Good Will** acting from pure rational **duty** (*not* selfish inclination or unpredictable consequences) has moral worth! Tested by the **Categorical Imperative**: (1) **Universalisability** (act only on a maxim you can consistently will as a universal law — e.g., universal lying destroys trust itself); (2) **Formula of Humanity** (*"Always treat humanity, whether in your own person or another’s, never merely as a means, but always at the same time as an end in itself"*).',
            ],
            subHeading: 'Comparing Strengths & Weaknesses',
            subBullets: [
              '**Utilitarianism**: pragmatic, compassionate toward suffering, yet vulnerable to scapegoating minorities and unpredictable future outcomes (Bernard Williams’s integrity objection — "Jim and the Indians"). **Kant**: ironclad foundation for universal human rights and dignity, yet coldly rigid on conflicting duties (the notorious "Inquiring Murderer at the door") and indifferent to animal welfare.',
            ],
            exampleHeading: 'Kant’s Formula of Humanity in Action',
            examples: [
              'Slavery, human trafficking, and non-consensual medical trials are *intrinsically* forbidden under Kant because they instrumentalise rational persons merely as disposable tools — regardless of how much economic "utility" they might create!',
            ],
            glossaryPills: [
              { term: 'Categorical Imperative', definition: 'Immanuel Kant’s unconditional rational test of moral duty requiring actions to be universalisable and always respect every person as an end in themselves.' },
              { term: 'Rule Utilitarianism', definition: 'Refined utilitarian framework (J.S. Mill) advocating adherence to general moral rules whose universal observance maximises long-term collective wellbeing and protects minorities.' },
            ],
          },
          {
            title: 'Applied Bioethics: Sanctity vs Quality of Life & Euthanasia',
            summary: 'Modern medicine’s power to prolong biological life forces acute collision between religious Sanctity of Life and compassionate Quality of Life ethics.',
            bullets: [
              '**Sanctity of Life (Aquinas, Natural Law, Traditional Christianity)**: rooted in *Imago Dei* (Genesis 1:27 — every human life bears sacred intrinsic value gifted by God); opposes **active voluntary euthanasia** and assisted dying while strongly championing **hospice/palliative care** (Dame Cicely Saunders) and permitting withdrawal of burdensome extraordinary life support.',
              '**Quality of Life & Autonomy (Peter Singer, Joseph Fletcher, J.S. Mill)**: argues biological heartbeat alone is not sacred if terminal agony strips away dignity, consciousness, and personal autonomy — endorsing compassionate voluntary euthanasia under strict legal safeguards.',
              '**Key Debate Tensions**: **Slippery Slope** fears (will the "right to die" subtly pressure elderly or disabled patients into feeling a "duty to die"?) vs **Autonomy & Compassion** arguments (forcing terminally ill people to endure intractable suffering violates dignity).',
            ],
            subHeading: 'Embryo Ethics & Beginning of Life',
            subBullets: [
              'Natural Law / Catholic ethics hold full personhood begins at **conception**; Singer/Utilitarians focus on developing **sentience/personhood**; gradualist views weigh expanding moral status across gestation against potential therapeutic gains.',
            ],
            exampleHeading: 'Applied Contrast: Voluntary Euthanasia',
            examples: [
              'Aquinas & Kant oppose voluntary euthanasia (violates Preserve Life & treats one’s own rational agency merely as a means to end pain); Fletcher & Singer support it when rooted in clear autonomous consent and compassionate relief of unendurable suffering.',
            ],
            glossaryPills: [
              { term: 'Sanctity of Life', definition: 'Religious and ethical conviction (rooted in *Imago Dei*) that every human life holds intrinsic, inviolable worth from beginning to natural end.' },
              { term: 'Quality of Life', definition: 'Ethical criterion assessing the value and moral decisions around medical treatment based on a person’s lived wellbeing, consciousness, dignity, and freedom from severe suffering.' },
            ],
            memoryAid: 'Applied Ethics Matrix: Natural Law + Kant = Absolute Dignity/Sanctity; Utilitarianism + Situation Ethics = Outcomes/Quality/Compassion!',
            commonMistake: 'Saying Kant automatically approves voluntary euthanasia because he values "autonomy" — Kant EXPLICITLY *opposed* suicide and euthanasia because destroying your rational self to escape pain treats yourself merely as a means!',
          },
          {
            title: 'War, Pacifism & Global Justice (Just War Theory)',
            summary: 'Can lethal armed force ever be morally justified, or does Christian ethics demand absolute non-violent pacifism?',
            bullets: [
              '**Christian Pacifism (Sermon on the Mount, Quakers, Martin Luther King Jr.)**: grounded in *"turn the other cheek"* and *"love your enemies"* (Matt 5); **absolute pacifism** rejects all violence universally, while **contingent pacifism** argues modern nuclear weapons make ethical war practically impossible.',
              '**Just War Theory (Augustine, Thomas Aquinas, modern UN principles)**: tragic moral framework limiting war via strict criteria — ***Jus ad Bellum*** (just cause like self-defence/stopping genocide, legitimate authority, right intention, last resort, reasonable chance of success, proportionality) and ***Jus in Bello*** (discrimination protecting non-combatant civilians, proportional minimum force) + modern ***Jus post Bellum*** (just reconstruction).',
              '**Evaluation**: pacifism witnesses powerfully to moral idealism (Gandhi, MLK) yet struggles to answer how to halt genocidal tyrants like Hitler without force; Just War balances tragic realism with strict humanitarian boundaries (Geneva Conventions), yet faces manipulation by propaganda and indiscriminate modern weapons.',
            ],
            subHeading: 'Environmental & Wealth Justice',
            subBullets: [
              'Biblical **stewardship** (Genesis 2:15 — tending creation, NOT exploitative dominion) aligns with Singer’s global poverty ethics (*"Drowning Child"* analogy obligating wealthy citizens to prevent easily preventable starvation).',
            ],
            exampleHeading: 'Evaluating Nuclear Deterrence Under Just War',
            examples: [
              'Thermonuclear weapons targeting cities inherently violate *Jus in Bello* **discrimination** (non-combatant immunity) and **proportionality** — proving Just War theory functions chiefly as a sharp ethical brake against modern total war.',
            ],
            glossaryPills: [
              { term: 'Just War Theory', definition: 'Ethical tradition (Augustine, Aquinas) setting stringent moral criteria (*jus ad bellum* and *jus in bello*) governing when armed force is tragically permissible and how it must be restrained.' },
            ],
          },
        ],
        checklistPoints: [
          'Compare Bentham’s Act Utilitarianism, Mill’s Qualitative/Rule Utilitarianism, and Kant’s Categorical Imperative.',
          'Apply Natural Law, Situation Ethics, Utilitarianism, and Kant accurately to Sanctity vs Quality of Life and voluntary euthanasia.',
          'Evaluate Pacifism versus Augustine and Aquinas’s Just War Theory (*jus ad bellum / jus in bello*) in the modern world.',
        ],
        mcqs: [
          {
            prompt: 'Why did John Stuart Mill introduce "higher vs lower pleasures" and Rule Utilitarianism to modify Jeremy Bentham’s system?',
            options: [
              'To protect human dignity, intellectual depth, and minority rights against crude quantitative "pig philosophy" and tyranny of the majority',
              'To reject the principle of maximising human wellbeing completely',
              'To replace secular philosophy with strict Divine Command Theory',
              'To argue physical bodily pleasure always outweighs moral and intellectual happiness',
            ],
            correctIndex: 0,
            explanation: 'Mill refined utilitarianism so general justice rules and elevated human capacities are not sacrificed for short-term mob pleasure.',
          },
          {
            prompt: 'Which principle forms Kant’s second formulation of the Categorical Imperative (the Formula of Humanity)?',
            options: [
              'Always treat rational persons — both yourself and others — never merely as a means to an end, but always at the same time as ends in themselves',
              'Always break promises whenever doing so increases short-term financial profit',
              'Always act strictly according to warm emotional sympathy rather than duty',
              'Always allow majority votes to override minority rights',
            ],
            correctIndex: 0,
            explanation: 'Respecting every rational person’s intrinsic dignity makes Kant’s deontology a powerful bulwark for universal human rights.',
          },
          {
            prompt: 'Why do nuclear weapons aimed at civilian cities fundamentally fail Aquinas’s *Jus in Bello* criteria of Just War Theory?',
            options: [
              'They violate both discrimination (failing to spare innocent non-combatant civilians) and proportionality of force',
              'They are too inexpensive for sovereign states to maintain',
              'Just War Theory forbids self-defence under every circumstance',
              'Aquinas approved targeting civilian populations to end wars quickly',
            ],
            correctIndex: 0,
            explanation: 'Even when a cause is just, *Jus in Bello* strictly prohibits targeting non-combatants or inflicting disproportionate devastation.',
          },
        ],
        multiSelect: {
          prompt: 'Select TWO arguments commonly used by Sanctity of Life ethicists opposing the legalisation of voluntary active euthanasia.',
          options: [
            'Every human life possesses inviolable intrinsic worth (*Imago Dei*), and high-quality hospice palliative care can relieve pain without intentionally killing patients',
            'A "slippery slope" risk that legalising a "right to die" could subtly pressure vulnerable elderly or disabled people into feeling a "duty to die"',
            'Pain relief medication like morphine is always forbidden under the Doctrine of Double Effect',
            'Quality of life and patient comfort have zero importance in Christian healthcare',
          ],
          correctIndices: [0, 1],
          explanation: 'Sanctity-of-Life advocates pair theological conviction in intrinsic worth with practical social protection for vulnerable patients and strong palliative hospice care.',
        },
        fillBlank: {
          prompt: 'Complete the normative and applied ethics terminology.',
          segments: ['Kant’s universal rational duty test forbidding using people merely as tools is the ', ', whereas Christian ethics grounding inviolable human value in *Imago Dei* upholds the ', '.'],
          wordBank: ['Categorical Imperative', 'Sanctity of Life', 'Euthyphro Dilemma', 'Is–Ought Fallacy'],
          answers: ['Categorical Imperative', 'Sanctity of Life'],
          explanation: 'Both secular Kantian dignity and religious Sanctity of Life erect firm moral shields around vulnerable human beings.',
        },
        flashcards: [
          { front: 'What is Bentham’s Hedonic Calculus?', backBullets: ['7-factor quantitative grid measuring pleasure/pain: Intensity, Duration, Certainty, Propinquity (nearness), Fecundity (produces more pleasure), Purity (free of pain), Extent (number affected).'] },
          { front: 'Explain Bernard Williams’s "Jim and the Indians" critique of Utilitarianism.', backBullets: ['A captain offers Jim a grim deal: shoot one innocent prisoner and nineteen go free, or refuse and all twenty die.', 'Utilitarianism demands Jim become a killer easily — ignoring moral **integrity** and personal agency.'] },
          { front: 'Why did Kant reject acting purely from warm emotion/compassion as having supreme moral worth?', backBullets: ['Emotions are fickle, biased, and involuntary.', 'Only choosing right freely out of rational duty (*Good Will*) guarantees consistent universal fairness.'] },
          { front: 'Distinguish *Jus ad Bellum* and *Jus in Bello* in Just War Theory.', backBullets: ['*Jus ad Bellum*: justice of entering war (just cause, legitimate authority, last resort, right intention, proportionality, chance of success).', '*Jus in Bello*: justice in fighting (discrimination protecting civilians, proportionate force).'] },
          { front: 'What is Peter Singer’s "Drowning Child" analogy in global poverty ethics?', backBullets: ['If you would ruin expensive shoes to save a child drowning in a shallow pond right in front of you, geographic distance does not excuse failing to donate to save starving children abroad.'] },
        ],
        examStimulus: 'Voluntary euthanasia exposes a profound clash between religious Sanctity of Life principles and modern appeals to personal autonomy and compassionate relief of suffering.',
        examParts: [
          {
            label: '(a)',
            prompt: 'Evaluate whether Quality of Life ethics provides a better basis than Sanctity of Life ethics for deciding end-of-life medical dilemmas. [6 marks]',
            marks: 6,
            modelAnswer: 'Quality of Life advocates — including Joseph Fletcher’s Situation Ethics (*agape*) and Peter Singer’s Preference Utilitarianism — present a deeply compassionate case: when terminal illness inflicts unbearable agony and destroys conscious dignity, prioritising personal autonomy and merciful relief respects living persons rather than worshipping mere biological heartbeat. However, Sanctity of Life defenders grounded in *Imago Dei*, Aquinas’s Natural Moral Law, and Kant’s Formula of Humanity raise powerful counter-arguments: valuing human beings strictly by perceived "quality" or cognitive capacity dangerously devalues disabled, elderly, or comatose patients, while legalising voluntary euthanasia creates real slippery-slope pressures where vulnerable people feel a subtle "duty to die" to avoid burdening families. Moreover, modern hospice palliative care — supported ethically by Aquinas’s Doctrine of Double Effect — alleviates severe terminal pain effectively without crossing the line into intentional killing. Overall, while Quality of Life compassion rightly guides decisions to withdraw futile life-support, preserving a strong Sanctity of Life baseline remains essential to safeguard vulnerable human dignity across society.',
            markPoints: [
              { description: 'Case for Quality of Life (Fletcher agape, Singer Preference Utilitarianism, autonomy, relief of terminal agony)', keywords: ['fletcher', 'singer', 'autonomy', 'agony'] },
              { description: 'Case for Sanctity of Life (Imago Dei, Aquinas/Kant intrinsic dignity, risk to disabled/elderly, slippery slope)', keywords: ['imago dei', 'dignity', 'slippery-slope', 'disabled'] },
              { description: 'Role of hospice palliative care & Doctrine of Double Effect as constructive middle ground', keywords: ['palliative', 'hospice', 'double effect'] },
              { description: 'Balanced concluding judgement integrating compassionate treatment withdrawal with foundational dignity safeguards', keywords: ['however', 'overall', 'safeguard', 'baseline'] },
            ],
          },
        ],
      },
    ],
  },
];
