import { AuthoredTopicSpec, buildAuthoredModule } from '../shared/cieCourseBuilder';

const IGCSE_HIST_EXTRA_SPEC: AuthoredTopicSpec[] = [
  {
    number: 5,
    title: 'Eastern Europe, Gulf Crises & End of the Cold War (Option B Core 6–7)',
    accentColor: '#1E40AF',
    cheatSummary: 'Soviet control over Eastern Europe (Hungary 1956, Berlin Wall 1961, Prague Spring 1968, Polish Solidarity 1980–89), Gorbachev’s reforms & 1989 collapse, and Gulf tensions (Iran-Iraq War 1980–88 & First Gulf War 1990–91).',
    cheatHeading: 'CIE 0470 Core Units 6 & 7 Synthesis',
    cheatPoints: [
      'Soviet control (1948–89): Cominform, Comecon, Warsaw Pact (1955), and secret police; Hungary 1956 (Imre Nagy left Warsaw Pact → Soviet tanks); Berlin Wall 1961 (stopped 2.7M brain drain); Czechoslovakia 1968 (Dubček’s "Socialism with a human face" crushed under the **Brezhnev Doctrine**).',
      'Poland’s **Solidarity** (Lech Walesa, 1980): Gdansk shipyard independent trade union survived General Jaruzelski’s 1981 martial law with Catholic Church & Pope John Paul II support, sweeping 1989 elections.',
      'End of Soviet control (1985–91): Gorbachev’s **Glasnost** & **Perestroika**, economic bankruptcy, Afghan quagmire, and abandoning the Brezhnev Doctrine ("Sinatra Doctrine") triggered the fall of the Berlin Wall (Nov 1989) and USSR dissolution (Dec 1991).',
      'Gulf events (1970–2000): Saddam Hussein’s Ba’athist dictatorship (1979), Iranian Islamic Revolution (Ayatollah Khomeini, 1979), brutal 8-year Iran-Iraq War (1980–88), and Saddam’s 1990 invasion of Kuwait → UN Operation Desert Storm (1991).',
    ],
    cheatPitfalls: [
      'Distinguish **Hungary 1956** (Nagy announced withdrawal from the Warsaw Pact — crossing Khrushchev’s red line!) from **Czechoslovakia 1968** (Dubček promised to STAY in the Warsaw Pact, yet Brezhnev still invaded to stop political liberalisation spreading!).',
      'Never blame Gorbachev alone for 1989 — combine Gorbachev’s refusal to send tanks with long-term economic failure, Chernobyl, Afghanistan, and Eastern European "people power" like Solidarity.',
      'For CIE 0470 Paper 1 10-mark "How far..." essays, write TWO developed sides + an explicit comparative conclusion explaining which factor mattered most.',
    ],
    subtopics: [
      {
        id: 'ighist-5-1',
        code: '5.1',
        slug: '5.1-soviet-control-eastern-europe-hungary-berlin-prague',
        title: 'Soviet Control Over Eastern Europe: Hungary (1956), Berlin Wall (1961) & Prague Spring (1968)',
        readingMinutes: 12,
        videoTitle: 'Soviet Spheres, Crises & Buffer State Strategy in Cold War Europe',
        youtubeId: 'N6aOk0SiHgI',
        videoChannel: 'History Matters',
        videoDuration: '04:05',
        courseMatchSummary: '3 of 3 sections match Cambridge IGCSE History (0470 Core Topic 6)',
        cards: [
          {
            title: 'Uprisings Crushed: Hungary (1956) & The Berlin Wall (1961)',
            summary: 'Stalin’s death raised hopes of reform across Soviet satellite states, yet Moscow drew hard military boundaries whenever Warsaw Pact unity was threatened.',
            bullets: [
              '**Hungarian Uprising (October–November 1956)**: triggered by Khrushchev’s Secret Speech and hated Stalinist Rákosi; reformer **Imre Nagy** promised free elections and **withdrawal from the Warsaw Pact** — Khrushchev sent 200,000 Soviet troops and 1,000 tanks, killing ~2,500–3,000 Hungarians, executing Nagy (1958), and installing loyalist János Kádár; the West (distracted by the Suez Crisis) did NOT intervene militarily.',
              '**The Berlin Wall (August 1961)**: living standards in Marshall-Plan West Berlin dwarfed Ulbricht’s East Germany (GDR), prompting ~2.7 million East Germans (many doctors, engineers, teachers) to flee westward (**"brain drain"**).',
              '**Overnight seal**: on 13 August 1961, East German troops unrolled barbed wire and erected concrete walls dividing families; Kennedy declared *"Ich bin ein Berliner"* (1963) — a huge Western propaganda win, though the Wall stabilised GDR economics and cooled direct Berlin war threats.',
            ],
            subHeading: 'Comparing Western Reactions in 1956 & 1961',
            subBullets: [
              'In both crises, US and NATO leaders condemned Moscow vocally yet avoided sending troops across the Iron Curtain for fear of sparking nuclear World War III.',
            ],
            exampleHeading: 'Exam Link: Why Khrushchev Invaded Hungary',
            examples: [
              'Khrushchev tolerated Poland’s cautious reformer Gomułka because Poland stayed inside the Warsaw Pact; Nagy’s neutrality pledge crossed Moscow’s absolute security red line.',
            ],
            glossaryPills: [
              { term: 'Warsaw Pact', definition: '1955 Soviet-led Eastern European military alliance formed in response to West Germany joining NATO, binding satellite armies to Moscow.' },
              { term: 'brain drain', definition: 'Mass emigration of skilled young professionals from East Germany via open West Berlin before August 1961, threatening GDR economic collapse.' },
              { term: 'Imre Nagy', definition: 'Reformist Hungarian Prime Minister during the 1956 Uprising whose pledge to leave the Warsaw Pact triggered Soviet invasion and his later execution.' },
            ],
          },
          {
            title: 'Prague Spring (1968) & The Brezhnev Doctrine',
            summary: 'Even loyal Communist reformers trying to humanise socialism from within faced overwhelming Warsaw Pact military intervention.',
            bullets: [
              '**Alexander Dubček’s "Socialism with a Human Face" (1968)**: relaxed press censorship, allowed non-Communist discussion clubs, curbed secret police, and opened market incentives — explicitly reassuring Moscow that Czechoslovakia would **remain loyal to the Warsaw Pact and Comecon**!',
              '**Warsaw Pact Invasion (August 1968)**: alarmed that free speech would spread to East Germany and Poland, Leonid Brezhnev sent ~500,000 Warsaw Pact troops; Czechs staged brave non-violent resistance (turning street signs, student Jan Palach’s later self-immolation), yet Dubček was arrested and replaced by hardliner Gustáv Husák.',
              '**The Brezhnev Doctrine**: declared that any threat to single-party socialism in one Warsaw Pact country justified joint military intervention by all others — locking Eastern Europe in stagnation for two decades.',
            ],
            subHeading: 'Hungary 1956 vs Czechoslovakia 1968',
            subBullets: [
              '**Similarities**: triggered by economic hardship/repression, crushed by Soviet tanks, zero Western military rescue. **Differences**: Hungary fought bitterly with arms and tried to exit the Warsaw Pact; Czechoslovakia used peaceful civil resistance and planned to stay inside the Warsaw Pact.',
            ],
            exampleHeading: 'International Backlash in 1968',
            examples: [
              'China (Mao), Romania (Ceaușescu), and Western European Communist parties openly condemned Brezhnev’s invasion, fracturing international Communism.',
            ],
            glossaryPills: [
              { term: 'Prague Spring', definition: 'Brief 1968 period of political liberalisation and press freedom in Czechoslovakia under Alexander Dubček ("Socialism with a human face").' },
              { term: 'Brezhnev Doctrine', definition: '1968 Soviet policy proclaiming Moscow’s right to invade any Eastern Bloc state threatening Communist Party monopoly.' },
              { term: 'satellite state', definition: 'Formally independent Eastern European nation politically, economically, and militarily dominated by the Soviet Union.' },
            ],
            memoryAid: 'Three Crises of Soviet Control: 1956 Hungary (Left Pact → Tanks), 1961 Berlin (Brain Drain → Wall), 1968 Prague (Free Speech → Brezhnev Doctrine)!',
            commonMistake: 'Writing that Czechoslovakia tried to leave the Warsaw Pact in 1968 — Dubček carefully vowed to STAY in the Warsaw Pact, yet Moscow still invaded out of fear liberalisation would spread!',
          },
        ],
        checklistPoints: [
          'Compare causes, events, and outcomes of the 1956 Hungarian Uprising and 1968 Prague Spring.',
          'Explain why Khrushchev built the Berlin Wall (1961) and its contrasting impacts on East Germany and Cold War tension.',
          'Define the Brezhnev Doctrine and explain why the West did not intervene militarily in Eastern Europe.',
        ],
        mcqs: [
          {
            prompt: 'Which action by Hungarian Prime Minister Imre Nagy in November 1956 finally triggered Khrushchev’s full-scale Soviet military invasion?',
            options: [
              'Announcing Hungary’s withdrawal from the Warsaw Pact and return to multi-party free elections',
              'Constructing a concrete wall around Budapest',
              'Invading neighbouring West Germany',
              'Joining the Korean War on China’s side',
            ],
            correctIndex: 0,
            explanation: 'Leaving the Warsaw Pact threatened to unravel the USSR’s entire Eastern European defensive buffer.',
          },
          {
            prompt: 'Why did East Germany and the USSR erect the Berlin Wall overnight in August 1961?',
            options: [
              'To halt the devastating "brain drain" of ~2.7 million skilled East Germans fleeing through open West Berlin',
              'To block Western tourists from buying East German luxury cars',
              'To fulfil a requirement of the Marshall Plan',
              'To celebrate the reunification of Germany under NATO',
            ],
            correctIndex: 0,
            explanation: 'Losing young doctors, engineers, and workers via West Berlin risked collapsing the GDR economy completely.',
          },
          {
            prompt: 'How did the 1968 Prague Spring differ importantly from the 1956 Hungarian Uprising?',
            options: [
              'Alexander Dubček promised to keep Czechoslovakia loyal inside the Warsaw Pact and resistance was mainly non-violent, unlike Hungary’s armed uprising and pact withdrawal',
              'NATO sent ground troops to defend Prague successfully in 1968',
              'Brezhnev approved Dubček’s reforms permanently',
              'Hungary 1956 involved zero casualties or Soviet tanks',
            ],
            correctIndex: 0,
            explanation: 'Crushing even loyal reformer Dubček led directly to the harsh Brezhnev Doctrine.',
          },
        ],
        multiSelect: {
          prompt: 'Select TWO reasons why the United States and NATO did NOT send military forces to rescue Hungary (1956) or Czechoslovakia (1968).',
          options: [
            'Fear that crossing the Iron Curtain militarily would escalate into nuclear World War III with the USSR',
            'Tacit Cold War acceptance of spheres of influence alongside Western distractions (such as the 1956 Suez Crisis and 1968 Vietnam War)',
            'The United States had formally joined the Warsaw Pact in 1955',
            'Hungary and Czechoslovakia never asked for international sympathy',
          ],
          correctIndices: [0, 1],
          explanation: 'Nuclear deterrence and competing Western crises confined NATO responses strictly to diplomatic protest and asylum for refugees.',
        },
        fillBlank: {
          prompt: 'Complete the Eastern European Cold War concepts.',
          segments: ['The mass flight of skilled East Germans through West Berlin before 1961 was called the ', ', while Moscow’s 1968 justification for invading reforming allies became the ', '.'],
          wordBank: ['brain drain', 'Brezhnev Doctrine', 'Solidarity', 'appeasement'],
          answers: ['brain drain', 'Brezhnev Doctrine'],
          explanation: 'Both concepts capture how Moscow enforced political uniformity despite glaring economic gaps with the West.',
        },
        flashcards: [
          { front: 'Why was the Berlin Wall paradoxically seen by some historians as reducing short-term nuclear war risk?', backBullets: ['Removed the acute crisis over West Berlin refugee flows.', 'While morally appalling, it settled the Cold War flashpoint border in Central Europe peacefully for 28 years.'] },
          { front: 'What did Alexander Dubček mean by "Socialism with a human face"?', backBullets: ['Keeping Communist leadership and Warsaw Pact loyalty while ending censorship, secret police terror, and rigid central economic control.'] },
          { front: 'Who was Jan Palach (1969)?', backBullets: ['Prague university student who set himself on fire in Wenceslas Square to protest Soviet occupation and public resignation.'] },
          { front: 'What were Cominform (1947) and Comecon (1949)?', backBullets: ['Cominform coordinated political loyalty across Eastern European Communist parties; Comecon tied their trade and economies to Moscow.'] },
          { front: 'Why did the Suez Crisis hurt Hungarian rebels in November 1956?', backBullets: ['Britain and France’s invasion of Egypt divided the Western alliance and diverted global diplomatic outrage away from Soviet tanks in Budapest.'] },
        ],
        examStimulus: 'In both 1956 and 1968, Soviet tanks rolled into Eastern European capitals to restore hardline Communist control.',
        examParts: [
          {
            label: '(a)',
            prompt: 'Explain two reasons why Soviet leaders viewed control over Eastern Europe as vital between 1956 and 1968. [4 marks]',
            marks: 4,
            modelAnswer: 'First, after suffering catastrophic invasion losses in World War II, Moscow regarded Eastern European satellite states inside the Warsaw Pact as an essential defensive buffer zone against NATO and rearmed West Germany. Second, Soviet leaders feared a domino effect: allowing free speech or multi-party elections in Hungary (1956) or Czechoslovakia’s Prague Spring (1968) could spark anti-Communist uprisings across Poland, East Germany, and the USSR itself, prompting the Brezhnev Doctrine.',
            markPoints: [
              { description: 'Security buffer zone / Warsaw Pact defence against NATO & West Germany', keywords: ['buffer', 'warsaw pact', 'nato', 'defensive'] },
              { description: 'Fear of ideological domino effect spreading reform to neighbouring satellites/USSR', keywords: ['domino', 'spread', 'free speech', 'uprisings'] },
              { description: 'Reference to specific 1956/1968 examples or Brezhnev Doctrine', keywords: ['hungary', 'prague spring', 'brezhnev doctrine', '1968'] },
              { description: 'Clear causal explanation of Moscow’s strategic priority', keywords: ['satellite', 'control', 'essential'] },
            ],
          },
        ],
      },
      {
        id: 'ighist-5-2',
        code: '5.2',
        slug: '5.2-solidarity-gorbachev-and-collapse-of-soviet-control',
        title: 'Solidarity in Poland, Gorbachev’s Reforms & Collapse of Soviet Control (1980–1991)',
        readingMinutes: 12,
        videoTitle: 'Nuclear Deterrence, Cold War Rivalry & Late-Cold-War Shifts',
        youtubeId: '0RNwR1Sewh8',
        videoChannel: 'History Matters',
        videoDuration: '04:10',
        courseMatchSummary: '3 of 3 sections match Cambridge IGCSE History (0470 Core Topic 6)',
        cards: [
          {
            title: 'Poland’s Solidarity (1980–1989): People Power Defies Communism',
            summary: 'In Poland, a mass shipyard workers’ trade union achieved what armed uprisings could not — legally forcing Communist rulers to negotiate.',
            bullets: [
              '**Birth at Gdansk Shipyard (August 1980)**: triggered by sharp meat price rises, electrician **Lech Walesa** led strikes issuing **21 Demands** (free trade unions, right to strike, Catholic radio broadcasts); within months **Solidarity (*Solidarność*)** swelled to **10 million members** — one-third of Poland’s workforce!',
              '**Why Solidarity survived where earlier revolts failed**: disciplined **non-violent strategy**, huge grassroots size across vital heavy industries, moral backing from **Polish Pope John Paul II** (elected 1978) and the Catholic Church, and international media visibility.',
              '**Martial Law (December 1981) to 1989 Triumph**: General **Jaruzelski** banned Solidarity and jailed Walesa to pre-empt Soviet invasion, yet underground printing kept it alive until economic collapse forced Round Table talks and Solidarity swept June 1989 semi-free elections!',
            ],
            subHeading: 'Significance of Solidarity for Eastern Europe',
            subBullets: [
              'Proved the Communist Party no longer represented the working class and provided a peaceful negotiation blueprint copied across Hungary, East Germany, and Czechoslovakia in 1989.',
            ],
            exampleHeading: 'Iconic Turning Point: June 1989 Polish Elections',
            examples: [
              'Solidarity won 99 out of 100 Senate seats and every single contested Sejm seat, producing the Eastern Bloc’s first non-Communist Prime Minister (Tadeusz Mazowiecki) since 1948.',
            ],
            glossaryPills: [
              { term: 'Solidarity (Solidarność)', definition: 'Independent Polish trade union founded by Lech Walesa in 1980 that mobilised 10 million workers and peacefully ended Communist rule in 1989.' },
              { term: 'martial law', definition: 'Military rule imposed by General Jaruzelski in Poland (December 1981–1983) outlawing Solidarity and imprisoning leaders to prevent Soviet intervention.' },
              { term: 'Sinatra Doctrine', definition: 'Gorbachev’s 1989 abandonment of the Brezhnev Doctrine allowing Eastern European states to choose their own political paths ("do it their way").' },
            ],
          },
          {
            title: 'Gorbachev, Fall of the Berlin Wall (1989) & USSR Collapse (1991)',
            summary: 'Economic stagnation, Afghan defeat, Reagan’s arms pressure, and Gorbachev’s radical reforms dismantled the Iron Curtain in a single astonishing year.',
            bullets: [
              '**Soviet crisis by 1985**: stagnant command economy, acute food/consumer queues, ~20% GDP consumed by Cold War weapons, draining 1979–89 **Afghanistan war**, and the 1986 **Chernobyl** nuclear disaster.',
              '**Gorbachev’s twin reforms**: **Perestroika** (economic restructuring allowing small private enterprises) worsened short-term shortages; **Glasnost** ("openness") ended censorship, unleashing nationalist protests and exposing past lies; abroad he signed the **1987 INF Treaty** with Reagan and abandoned the Brezhnev Doctrine.',
              '**Domino collapse of 1989 & 1991**: Hungary cut border fences to Austria → mass East German emigration & Leipzig rallies → crowds tore down the **Berlin Wall (9 November 1989)** → Czechoslovakia’s peaceful **Velvet Revolution** → Baltic independence → failed August 1991 hardliner coup → **Gorbachev resigned (25 December 1991)** and the USSR dissolved into 15 republics!',
            ],
            subHeading: 'Weighing Causes of Collapse (0470 10-Mark Essay)',
            subBullets: [
              'Balance **Gorbachev’s decisions** (refusing force, Glasnost/Perestroika) against **long-term Soviet economic bankruptcy**, **Solidarity/people power**, and **Reagan’s SDI/arms race pressure**.',
            ],
            exampleHeading: 'November 1989: The Accidental Opening of the Berlin Wall',
            examples: [
              'When East German spokesperson Günter Schabowski mistakenly announced travel rules took effect "immediately", jubilant Berliners flooded checkpoints and guards refused to fire.',
            ],
            glossaryPills: [
              { term: 'Perestroika', definition: 'Gorbachev’s economic restructuring attempting to revive Soviet productivity through decentralised enterprise and limited private business.' },
              { term: 'Glasnost', definition: 'Gorbachev’s policy of political openness relaxing state censorship and encouraging candid public debate.' },
              { term: 'Velvet Revolution', definition: 'Peaceful November 1989 civic uprising in Czechoslovakia led by Václav Havel that ended Communist rule without bloodshed.' },
            ],
            memoryAid: '1989 Collapse Formula: Empty Shelves (Economy) + Solidarity (People Power) + Gorbachev’s No-Tanks Policy = Wall Falls!',
            commonMistake: 'Writing that Gorbachev wanted to end Communism and break up the USSR — Gorbachev was a loyal reformer who tried to *save* socialism through modernisation and openness!',
          },
        ],
        checklistPoints: [
          'Explain why Solidarity succeeded in Poland (1980–89) where earlier Eastern European revolts were permanently crushed.',
          'Analyse how Gorbachev’s Perestroika, Glasnost, and Sinatra Doctrine unintentionally accelerated the 1989 revolutions.',
          'Weigh Gorbachev’s leadership against economic stagnation, Reagan’s pressure, and grassroots people power in ending the Cold War.',
        ],
        mcqs: [
          {
            prompt: 'Why did Poland’s Solidarity union pose a uniquely difficult dilemma for Moscow in 1980–81?',
            options: [
              'It was a disciplined, non-violent 10-million-strong working-class movement backed by the Catholic Church and global media, making Soviet tank invasion deeply risky',
              'Solidarity secretly launched an armed nuclear attack on Moscow',
              'Solidarity consisted of only fifty university professors in Warsaw',
              'Poland had already joined NATO in 1979',
            ],
            correctIndex: 0,
            explanation: 'Crushing a huge peaceful workers’ union backed by a Polish Pope while Moscow was already bogged down in Afghanistan carried massive political costs.',
          },
          {
            prompt: 'Which crucial policy shift by Mikhail Gorbachev directly enabled the peaceful revolutions across Eastern Europe in 1989?',
            options: [
              'Abandoning the Brezhnev Doctrine ("Sinatra Doctrine") by declaring Soviet tanks would no longer rescue unpopular satellite regimes',
              'Sending 500,000 troops to reinforce the Berlin Wall',
              'Invading West Germany in November 1989',
              'Reintroducing strict Stalinist censorship across Poland',
            ],
            correctIndex: 0,
            explanation: 'Without Soviet military backing, unpopular Eastern European Communist leaderships crumbled rapidly under peaceful protests.',
          },
          {
            prompt: 'How did Gorbachev’s domestic policies of Glasnost and Perestroika backfire on Communist Party authority inside the USSR?',
            options: [
              'Perestroika disrupted central planning and worsened shortages just as Glasnost freed citizens and Baltic republics to criticise the Party openly',
              'Both policies doubled Soviet gold reserves overnight and restored Stalinism',
              'Glasnost banned all newspapers and television broadcasts',
              'Perestroika abolished all international trade treaties',
            ],
            correctIndex: 0,
            explanation: 'Economic dislocation eroded living standards precisely when free speech unleashed long-suppressed nationalist demands.',
          },
        ],
        multiSelect: {
          prompt: 'Select TWO major events of 1989 that signalled the irreversible collapse of the Iron Curtain.',
          options: [
            'Hungary cutting its border fence with Austria, letting thousands of East Germans escape westward',
            'Jubilant crowds breaching the Berlin Wall on 9 November 1989 after mass peaceful demonstrations',
            'The signing of the Treaty of Versailles in Paris',
            'Soviet troops launching the Berlin Blockade against West Berlin',
          ],
          correctIndices: [0, 1],
          explanation: 'Hungary’s open border drained East Germany’s population again, culminating in the dramatic breach of the Berlin Wall.',
        },
        fillBlank: {
          prompt: 'Complete the end-of-Cold-War terminology.',
          segments: ['Poland’s 10-million-strong independent trade union led by Lech Walesa was ', ', while Gorbachev’s political openness policy lifting state censorship was ', '.'],
          wordBank: ['Solidarity (Solidarność)', 'Glasnost', 'Warsaw Pact', 'martial law'],
          answers: ['Solidarity (Solidarność)', 'Glasnost'],
          explanation: 'Solidarity from below and Glasnost from above worked together to unravel single-party rule across Europe.',
        },
        flashcards: [
          { front: 'Why did General Jaruzelski impose martial law in Poland in December 1981?', backBullets: ['Claimed suppressing Solidarity himself was the "lesser evil" to prevent a bloody full-scale Soviet military invasion.', 'Drove Solidarity underground rather than destroying its public support.'] },
          { front: 'How did Pope John Paul II strengthen Solidarity?', backBullets: ['First Polish Pope (elected 1978); his 1979 visit drew millions chanting peacefully, boosting Polish national pride and anti-Communist moral courage.'] },
          { front: 'What happened during the August 1991 Moscow Coup?', backBullets: ['Communist hardliners detained Gorbachev in Crimea to halt a looser Union Treaty.', 'Boris Yeltsin led public resistance atop a tank; the coup’s collapse banned the Communist Party and accelerated USSR dissolution.'] },
          { front: 'How did the 1979–89 Soviet war in Afghanistan weaken Soviet control?', backBullets: ['Drained billions of roubles, caused ~15,000 Soviet deaths ("Russia’s Vietnam"), and shattered the myth of Red Army invincibility.'] },
          { front: 'Why did Romania’s 1989 revolution differ from Czechoslovakia’s Velvet Revolution?', backBullets: ['Czechoslovakia transitioned peacefully via Civic Forum rallies; Romanian dictator Nicolae Ceaușescu ordered troops to shoot protesters before being captured and executed.'] },
        ],
        examStimulus: 'In 1989, Communist regimes that had stood for forty years across Eastern Europe collapsed within six months.',
        examParts: [
          {
            label: '(a)',
            prompt: 'How far was Mikhail Gorbachev personally responsible for the collapse of Soviet control over Eastern Europe in 1989? [6 marks]',
            marks: 6,
            modelAnswer: 'Mikhail Gorbachev played a decisive personal role because he explicitly abandoned the Brezhnev Doctrine in favour of the Sinatra Doctrine, making clear that Soviet tanks would not rescue unpopular satellite dictators when protests surged, while Glasnost and Perestroika encouraged reform movements and weakened Communist ideological authority. However, deeper long-term forces pushed collapse independently of Gorbachev: severe Soviet economic bankruptcy, heavy arms spending pressured by Reagan, and the draining war in Afghanistan meant Moscow could no longer afford to subsidise or police its empire, while courageous grassroots movements — especially Lech Walesa’s Solidarity in Poland and mass demonstrators in East Germany and Czechoslovakia — actively toppled the regimes from below. Therefore, structural economic decay and people power made crisis inevitable, yet Gorbachev’s personal refusal to use military force was the critical factor ensuring control collapsed rapidly and mostly peacefully in 1989.',
            markPoints: [
              { description: 'Gorbachev’s decisive role (abandoning Brezhnev Doctrine / Sinatra Doctrine, Glasnost/Perestroika)', keywords: ['brezhnev doctrine', 'sinatra', 'glasnost', 'perestroika'] },
              { description: 'Long-term structural/economic pressures (economic bankruptcy, arms race/Reagan, Afghanistan)', keywords: ['economic', 'reagan', 'afghanistan', 'afford'] },
              { description: 'Grassroots people power (Solidarity in Poland, East German/Czech protesters)', keywords: ['solidarity', 'walesa', 'protesters', 'below'] },
              { description: 'Sustained balanced judgement weighing structural crisis vs Gorbachev’s refusal to use force', keywords: ['however', 'therefore', 'peacefully', 'inevitable'] },
            ],
          },
        ],
      },
      {
        id: 'ighist-5-3',
        code: '5.3',
        slug: '5.3-gulf-crises-iran-iraq-war-and-first-gulf-war',
        title: 'Events in the Gulf (1970–2000): Saddam Hussein, Iran-Iraq War & First Gulf War',
        readingMinutes: 12,
        videoTitle: 'Post-WWII Geopolitics, Empires & Regional Conflicts Overview',
        youtubeId: '0cxMrCykadY',
        videoChannel: 'History Matters',
        videoDuration: '04:15',
        courseMatchSummary: '3 of 3 sections match Cambridge IGCSE History (0470 Core Topic 7)',
        cards: [
          {
            title: 'Saddam Hussein’s Iraq & The 1979 Iranian Islamic Revolution',
            summary: 'Twin 1979 political shocks in Baghdad and Tehran transformed the oil-rich Persian Gulf into a fierce regional flashpoint.',
            bullets: [
              '**Saddam Hussein’s Rise (1979)**: rose through the secular Arab-nationalist **Ba’ath Party**, nationalised oil (1972) to fund schools, hospitals, and electricity — yet cemented brutal personal dictatorship via the 1979 televised Ba’ath Party purge, secret police, Cult of Personality, and violent suppression of majority Shia Muslims and northern **Kurds** (later using chemical gas at Halabja, 1988).',
              '**Iranian Islamic Revolution (1979)**: corrupt, Western-backed **Shah Reza Pahlavi** alienated traditional clergy and urban poor through harsh *SAVAK* secret police and rapid Westernisation (*White Revolution*); mass strikes toppled the Shah and brought **Ayatollah Khomeini** back from exile to establish a strict Shia **Islamic Republic** (followed by the 444-day US Embassy hostage crisis).',
              '**Flashpoints driving war (1980)**: bitter dispute over the strategic **Shatt al-Arab** waterway, fear in Sunni-led Baghdad that Khomeini would export Shia revolution into Iraq, and Saddam’s opportunistic gamble that revolutionary chaos had weakened Iran’s army.',
            ],
            subHeading: 'The Iran-Iraq War (1980–1988)',
            subBullets: [
              'Saddam’s expected quick victory bogged down into an horrific 8-year WWI-style trench and chemical-warfare stalemate (~1 million casualties), financed by Western/Gulf loans to Iraq before UN Resolution 598 ended the war with unchanged borders — leaving Iraq $80 billion in debt!',
            ],
            exampleHeading: 'Direct Causal Chain: 1988 → 1990',
            examples: [
              'Bankrupted by the Iran-Iraq War and furious at Kuwait for allegedly over-producing oil (depressing prices) and slant-drilling the Rumaila oilfield, Saddam invaded Kuwait in August 1990!',
            ],
            glossaryPills: [
              { term: 'Ba’ath Party', definition: 'Secular pan-Arab nationalist and socialist party through which Saddam Hussein seized absolute dictatorship over Iraq in 1979.' },
              { term: 'Shatt al-Arab', definition: 'Strategic oil-shipping river estuary dividing southern Iraq and Iran, central to the outbreak of the 1980–88 Iran-Iraq War.' },
              { term: 'Islamic Revolution (1979)', definition: 'Mass Iranian uprising overthrowing the Western-backed Shah and establishing Ayatollah Khomeini’s Shia Islamic Republic.' },
            ],
          },
          {
            title: 'Invasion of Kuwait & The First Gulf War (1990–1991)',
            summary: 'Saddam’s miscalculation triggered an unprecedented post-Cold-War UN coalition led by the United States.',
            bullets: [
              '**Causes of Iraq’s invasion (2 August 1990)**: crippling ~$80 billion war debt (including $14B owed to Kuwait), accusations that Kuwait exceeded OPEC oil quotas and slant-drilled Iraq’s Rumaila field, historic territorial claims to Kuwait as Iraq’s "19th province", and misreading US Ambassador April Glaspie’s diplomatic signals.',
              '**Operation Desert Shield & Desert Storm (Jan–Feb 1991)**: UN Security Council (with post-Cold-War Soviet support!) imposed sanctions and authorised "all necessary means" (Resolution 678); a 34-nation coalition (US, UK, France, Saudi Arabia, Egypt, Syria) crushed Iraqi forces through 38 days of precision air strikes and a 100-hour ground offensive liberating Kuwait.',
              '**Aftermath & Contested Legacy**: President George H.W. Bush halted at Iraq’s border rather than marching on Baghdad (staying strictly inside the UN mandate to avoid occupation chaos); Saddam survived, brutally crushed Shia and Kurdish uprisings, and faced a decade of UN No-Fly Zones, weapons inspections (UNSCOM), and crippling economic sanctions.',
            ],
            subHeading: 'Why the Coalition Won So Swiftly',
            subBullets: [
              'Overwhelming air superiority, satellite-guided precision munitions, broad Arab and Soviet diplomatic legitimacy, and poor Iraqi conscript morale after 8 years fighting Iran.',
            ],
            exampleHeading: 'Environmental & Human Cost',
            examples: [
              'Retreating Iraqi forces ignited ~700 Kuwaiti oil wells, while post-war UN sanctions inadvertently caused severe medicine and food shortages among ordinary Iraqi civilians.',
            ],
            glossaryPills: [
              { term: 'Operation Desert Storm', definition: '1991 UN-authorised 34-nation military campaign led by the United States that expelled Iraqi forces from occupied Kuwait.' },
              { term: 'OPEC', definition: 'Organization of the Petroleum Exporting Countries coordinating global oil output quotas and prices — central to Saddam’s 1990 dispute with Kuwait.' },
              { term: 'No-Fly Zones', definition: 'Post-1991 Western-patrolled airspace restrictions over northern and southern Iraq intended to protect Kurdish and Shia populations from Saddam’s air force.' },
            ],
            memoryAid: 'Gulf Chain: 1979 (Saddam + Khomeini) → 1980–88 Iran-Iraq Stalemate ($80B Debt) → Aug 1990 Kuwait Invasion → Jan 1991 Desert Storm!',
            commonMistake: 'Confusing the First Gulf War (1990–91, UN-backed liberation of Kuwait stopping at Baghdad’s border) with the later 2003 Iraq War (US/UK invasion toppling Saddam)!',
          },
        ],
        checklistPoints: [
          'Explain how Saddam Hussein consolidated Ba’athist rule in Iraq and why the Shah fell in the 1979 Iranian Revolution.',
          'Analyse the causes, brutal character, and debt legacy of the 1980–88 Iran-Iraq War.',
          'Evaluate causes of Saddam’s 1990 Kuwait invasion, UN coalition success in Operation Desert Storm, and why Saddam survived in power.',
        ],
        mcqs: [
          {
            prompt: 'Which combination of factors directly drove Saddam Hussein to invade Kuwait in August 1990?',
            options: [
              'Massive $80 billion debt from the Iran-Iraq War, anger at Kuwait exceeding OPEC oil quotas and drilling Rumaila oil, and historic territorial claims',
              'An unprovoked Kuwaiti tank invasion of Baghdad',
              'Direct orders from the United Nations Security Council',
              'Iran and Iraq uniting into one federation in 1989',
            ],
            correctIndex: 0,
            explanation: 'Financial bankruptcy from eight years fighting Iran made Kuwait’s rich oilfields and cancelled debts irresistible to Saddam.',
          },
          {
            prompt: 'Why did the 1991 UN-backed coalition under President George H.W. Bush stop once Kuwait was liberated rather than occupying Baghdad?',
            options: [
              'UN Resolution 678 authorised ONLY liberating Kuwait; marching on Baghdad risked fracturing the Arab coalition and plunging into protracted civil war',
              'Iraqi troops decisively defeated the coalition air force',
              'The USSR vetoed liberating Kuwait in January 1991',
              'Saddam Hussein surrendered power voluntarily in February 1991',
            ],
            correctIndex: 0,
            explanation: 'Sticking strictly to the UN mandate kept Arab allies (Egypt, Syria, Saudi Arabia) united and avoided an open-ended occupation.',
          },
          {
            prompt: 'Why did the Shah of Iran lose power during the 1979 Islamic Revolution?',
            options: [
              'Brutal SAVAK secret-police repression, glaring wealth inequality, and resentment of Westernised reforms united clergy, bazaaris, and students behind Ayatollah Khomeini',
              'Iran lost a war against Kuwait in 1978',
              'The United States invaded Tehran to install Khomeini',
              'The Shah abolished Islam across Iran by military decree in 1950',
            ],
            correctIndex: 0,
            explanation: 'Economic frustration and authoritarian repression turned traditional religious leaders and secular protesters alike against the Pahlavi monarchy.',
          },
        ],
        multiSelect: {
          prompt: 'Select TWO major outcomes of the 1980–1988 Iran-Iraq War.',
          options: [
            'Approximately one million casualties and devastating chemical warfare with virtually unchanged borders under UN Resolution 598',
            'Crippling $80 billion Iraqi war debt that helped trigger Saddam’s 1990 invasion of Kuwait',
            'Complete peaceful reconciliation between Baghdad and Tehran in 1982',
            'Immediate democratic elections held across Iraq in 1988',
          ],
          correctIndices: [0, 1],
          explanation: 'Eight years of attrition yielded horrific human cost, zero territorial gains, and financial ruin setting up the next Gulf conflict.',
        },
        fillBlank: {
          prompt: 'Complete the Gulf history concepts (CIE 0470).',
          segments: ['Territorial rivalry over the oil-shipping ', ' waterway helped ignite the 1980 Iran-Iraq War, while the 1991 UN coalition campaign liberating Kuwait was codenamed ', '.'],
          wordBank: ['Shatt al-Arab', 'Operation Desert Storm', 'Brezhnev Doctrine', 'Warsaw Pact'],
          answers: ['Shatt al-Arab', 'Operation Desert Storm'],
          explanation: 'Connecting 1979–88 events cleanly to 1990–91 demonstrates strong causal command on Paper 1.',
        },
        flashcards: [
          { front: 'How did Saddam Hussein combine modernization with terror in Iraq?', backBullets: ['Used oil wealth to expand literacy, roads, hospitals, and electricity.', 'Simultaneously purged Ba’ath rivals (1979), deployed ubiquitous secret police, and gassed Kurdish civilians at Halabja (1988).'] },
          { front: 'Why did Western powers quietly aid Saddam’s Iraq during the 1980–88 Iran-Iraq War?', backBullets: ['Feared Ayatollah Khomeini’s revolutionary Shia Islam spreading across oil-rich Gulf monarchies after the 1979 US Embassy hostage crisis.'] },
          { front: 'Why was post-Cold-War timing crucial for UN action in 1990–91?', backBullets: ['With Cold War rivalry thawing under Gorbachev, the USSR backed UN sanctions and Resolution 678 instead of vetoing US-led intervention.'] },
          { front: 'What happened inside Iraq immediately after Operation Desert Storm ended?', backBullets: ['Shia in the south and Kurds in the north rebelled hoping for US help; coalition forces stood back as Saddam crushed them brutally, prompting Western No-Fly Zones.'] },
          { front: 'What were UNSCOM weapons inspections in the 1990s?', backBullets: ['UN inspection teams tasked with locating and dismantling Iraq’s chemical, biological, and nuclear weapons programmes under cease-fire sanctions.'] },
        ],
        examStimulus: 'In August 1990, just two years after the end of the Iran-Iraq War, Iraqi tanks crossed into neighbouring Kuwait.',
        examParts: [
          {
            label: '(a)',
            prompt: 'Explain two reasons why the Iran-Iraq War (1980–88) helped cause Saddam Hussein’s invasion of Kuwait in 1990. [4 marks]',
            marks: 4,
            modelAnswer: 'First, eight years of attritional war left Iraq approximately $80 billion in foreign debt (including $14 billion owed to Kuwait), and Saddam resented Gulf states demanding repayment when he believed Iraq had shielded them from revolutionary Iran. Second, Iraq desperately needed high oil prices to rebuild its shattered economy, so when Kuwait exceeded OPEC production quotas (pushing prices down) and allegedly slant-drilled the disputed Rumaila oilfield, Saddam invaded to wipe out debts and seize Kuwait’s oil wealth.',
            markPoints: [
              { description: 'Massive Iraqi war debt (~$80B / $14B owed to Kuwait) and financial desperation', keywords: ['debt', '80 billion', 'repayment', 'kuwait'] },
              { description: 'Dispute over OPEC oil quotas depressing oil prices needed for reconstruction', keywords: ['opec', 'oil prices', 'quotas', 'economy'] },
              { description: 'Rumaila oilfield slant-drilling dispute / seizing Kuwaiti oil wealth', keywords: ['rumaila', 'oilfield', 'seize', 'oil'] },
              { description: 'Clear causal bridge connecting 1980–88 war directly to 1990 invasion', keywords: ['iran', 'rebuild', 'shattered'] },
            ],
          },
        ],
      },
    ],
  },
  {
    number: 6,
    title: 'Paper 2 Source Skills & Paper 4 Depth Study Mastery (0470 Exam Craft)',
    accentColor: '#B45309',
    cheatSummary: 'Mastering every CIE 0470 Paper 2 source question type (cartoons, utility, surprise, comparison, 12-mark hypothesis), interwar/imperial case contexts, and Paper 4 Depth Study essays (Germany 1918–45 / USA / Russia).',
    cheatHeading: 'CIE 0470 Paper 2 Source Playbook & Paper 4 Essay Structure',
    cheatPoints: [
      'Paper 2 Cartoon Message Qs: NEVER just describe drawings! Identify the cartoonist’s **BIG MESSAGE (attitude/point of view)** + quote/describe visual details proving it + anchor to exact **historical context on the publication date**!',
      'Paper 2 "Are you surprised by Source X?" & Utility Qs: argue BOTH sides (why surprised/useful vs why NOT surprised/limited) using **cross-referencing** to other sources AND **contextualised provenance** (who wrote it, when, why)!',
      'Paper 2 Final 12-Mark "How far do all sources support..." Q: explicitly evaluate sources that **SUPPORT** AND sources that **CHALLENGE** the statement (quoting/testing at least 4–5 sources), adding 2 marks bonus for evaluating source reliability/provenance!',
      'Paper 4 Depth Study (40 marks): select 1 sharp 2-part essay (Part a: 15-mark analytical explanation of 3 distinct causes/impacts; Part b: 25-mark balanced judgement weighing the named factor against 2–3 rival factors with precise dates/stats!).',
    ],
    cheatPitfalls: [
      'Never write "Source B is biased because it is a cartoon/speech so it is useless" — explain *what* the bias reveals about the author’s motive and contemporary political propaganda!',
      'On Paper 2 "How far do the sources support..." NEVER ignore sources that do BOTH or forget to explicitly name which side each source supports!',
      'In Paper 1 & Paper 4 essays, avoid descriptive storytelling ("Hitler did this, then that") — open every paragraph with a causal/analytical claim ("Economically, the 1929 Wall Street Crash...") backed by precise dates and numbers.',
    ],
    subtopics: [
      {
        id: 'ighist-6-1',
        code: '6.1',
        slug: '6.1-paper-2-cartoons-purpose-and-surprise-questions',
        title: 'Paper 2 Source Mastery: Political Cartoons, Purpose & "Are You Surprised?"',
        readingMinutes: 11,
        videoTitle: 'Evaluating Diplomatic Motives & Source Context in European History',
        youtubeId: 'H63wgtmW8fQ',
        videoChannel: 'History Matters',
        videoDuration: '04:08',
        courseMatchSummary: '3 of 3 sections match Cambridge IGCSE History (0470 Paper 2)',
        cards: [
          {
            title: 'Cracking Political Cartoons & "Why Was This Published?" (Purpose)',
            summary: 'Every Cambridge 0470 Paper 2 opens with political cartoons and purpose questions that reward crisp Big-Message decoding.',
            bullets: [
              '**Cartoon Message Formula**: (1) State the cartoonist’s clear **Big Message / Point of View** in sentence 1 (*"The cartoonist mocks the League of Nations as cowardly and powerless against Japanese aggression"*); (2) Support with **2–3 specific visual details** (size contrast, facial expressions, labels, ironic captions); (3) Anchor to **historical context on that exact date** (e.g., David Low’s 1933 "Doormat" cartoon right after the Lytton Report!).',
              '**"Why was this source published in [year]?"**: always specify **Audience + Intended Impact + Immediate Context** — e.g., *"Published in a British newspaper in September 1938 to persuade anxious British voters to back Chamberlain’s Munich Agreement right as war seemed imminent."*',
              '**Spotting irony & caricature**: exaggerating a leader’s arrogance, shrinking a weak institution, or placing noble slogans beside rubble reveals sharp satirical intent.',
            ],
            subHeading: 'Level 1 vs Top-Level Cartoon Answer',
            subBullets: [
              'Surface description (*"A soldier walks over a woman"*) = Level 1/2; Decoding satire (*"David Low depicts Japan trampling the League doormat to condemn Western appeasement after Manchuria"*) = Top Level!',
            ],
            exampleHeading: 'Iconic Paper 2 Cartoon: David Low’s "Doormat" (1933)',
            examples: [
              'British diplomat Sir John Simon bows politely while Japan wipes boots on the League of Nations — exposing British hypocrisy and weakness.',
            ],
            glossaryPills: [
              { term: 'provenance', definition: 'Authorship, publication date, nationality, format, and intended audience of a historical source used to judge purpose and reliability.' },
              { term: 'satirical cartoon', definition: 'Visual political commentary using caricature, irony, and labels to critique leaders, policies, or institutions.' },
              { term: 'purpose question', definition: 'Paper 2 prompt asking why a source was created at a specific moment — requiring Big Message + intended audience reaction + dated historical context.' },
            ],
            diagram: 'historical-source-provenance',
            memoryAid: 'Paper 2 Purpose Formula = M.A.C. (Big Message + Intended Audience Action + Exact Historical Context on that Date)!',
          },
          {
            title: 'Mastering "Are You Surprised?" & Cross-Referencing Reliability',
            summary: 'Cambridge Paper 2 loves testing whether you can reconcile conflicting claims through contextual knowledge and source cross-referencing.',
            bullets: [
              '**"Are you surprised by Source C?" (Top-Level Strategy)**: NEVER answer solely "Yes" or "No" on surface content! (1) Explain why the **content** might look surprising (contradicting another source or historical facts); (2) Then explain why, once you check **provenance & exact context**, you are **NOT surprised** (e.g., a politician boasting publicly right before an election has a clear motive to exaggerate!).',
              '**Cross-referencing**: explicitly test Source C’s claim against Source D or verified context (*"Source C’s claim is challenged by Source D, a confidential cabinet minute..."*).',
              '**"How useful is Source E?"**: judge utility for the SPECIFIC enquiry — even biased propaganda is highly useful for studying what a government wanted citizens to believe, while limited for objective statistics.',
            ],
            subHeading: 'Comparing Two Sources (Paper 2 Q1/Q2)',
            subBullets: [
              'Identify explicit **agreements** AND **disagreements** directly on content first, THEN compare overall Big Messages or tone — always quoting brief phrases from BOTH extracts!',
            ],
            exampleHeading: 'Top-Level "Surprise" Move',
            examples: [
              '"At first glance Source C’s claim that Munich secured lasting peace is surprising because Hitler occupied Prague six months later; however, knowing it was Chamberlain’s radio broadcast on 30 September 1938 defending his deal to terrified British listeners makes his optimistic reassurance completely unsurprising."',
            ],
            glossaryPills: [
              { term: 'cross-referencing', definition: 'Testing a historical source’s accuracy by comparing its claims against other independent sources and verified historical knowledge.' },
              { term: 'source utility', definition: 'Value of a source for answering a particular historical enquiry, recognising that biased sources still reveal contemporary attitudes and motives.' },
              { term: 'contextualised provenance', definition: 'Using specific historical events on the exact date a source was written to explain the author’s motive rather than generic "it is biased" clichés.' },
            ],
            commonMistake: 'Writing "Source B is a secondary source/speech so it is biased and unreliable" — generic stock phrases score zero provenance credit on Cambridge 0470 Paper 2!',
          },
        ],
        checklistPoints: [
          'Decode political cartoons using Big Message + visual details + exact dated context rather than literal description.',
          'Answer "Why was this published?" with Message + Intended Audience Impact + Immediate Context (M.A.C.).',
          'Handle "Are you surprised?" and Utility questions using cross-referencing and contextualised provenance.',
        ],
        mcqs: [
          {
            prompt: 'Which answer strategy earns TOP marks on a Cambridge 0470 Paper 2 cartoon question ("What is the cartoonist’s message?")?',
            options: [
              'State the cartoonist’s sharp satirical Big Message clearly, back it with 2–3 specific visual details/labels, and link directly to historical events on its publication date',
              'List every physical object drawn in the cartoon without explaining the artist’s attitude',
              'Ignore the cartoon caption and publication date completely',
              'Write that cartoons are biased and therefore meaningless',
            ],
            correctIndex: 0,
            explanation: 'Top levels require inferring the overarching point of view supported by both visual evidence and historical context.',
          },
          {
            prompt: 'What is the smartest top-level structure for a Paper 2 "Are you surprised by Source D?" question?',
            options: [
              'Test surface content against contextual facts or another source (why it looks surprising) AND evaluate provenance/purpose on that date (why the author’s motive makes it unsurprising)',
              'Write "No, nothing in history surprises me" with zero analysis',
              'Simply copy two sentences out of Source D verbatim',
              'Ignore the attribution line showing author and date',
            ],
            correctIndex: 0,
            explanation: 'Weighing content contradictions against contextualised authorial purpose consistently unlocks top Paper 2 levels.',
          },
          {
            prompt: 'Why is a 1938 Nazi propaganda poster still "useful" to a historian investigating life in Nazi Germany?',
            options: [
              'Although unreliable for objective economic facts, it provides authentic primary evidence of the regime’s official ideology and persuasion methods aimed at German citizens',
              'Because propaganda posters never exaggerate or omit uncomfortable truths',
              'Because visual posters have no authorship bias',
              'It is completely useless and historians discard all propaganda',
            ],
            correctIndex: 0,
            explanation: 'Utility always depends on *what* you are investigating — propaganda illuminates official messages and public culture vividly.',
          },
        ],
        multiSelect: {
          prompt: 'Select TWO essential ingredients when answering a Paper 2 "Why was this source published in [year]?" question.',
          options: [
            'Identifying the intended audience and the specific political action or belief the author wanted to persuade them to adopt',
            'Anchoring the publication firmly to immediate historical events happening in that exact year',
            'Writing generic clichés like "to inform people about history"',
            'Ignoring the source’s content to recite unrelated textbook dates',
          ],
          correctIndices: [0, 1],
          explanation: 'Purpose = Message + Audience Action + Dated Historical Context.',
        },
        fillBlank: {
          prompt: 'Complete the Paper 2 source-evaluation vocabulary.',
          segments: ['Testing a source’s factual claims against independent documents uses ', ', while judging an author’s motive using events on the exact date it was created uses ', '.'],
          wordBank: ['cross-referencing', 'contextualised provenance', 'martial law', 'satellite state'],
          answers: ['cross-referencing', 'contextualised provenance'],
          explanation: 'Pairing cross-referencing with contextualised provenance unlocks top Paper 2 mark bands across all six questions.',
        },
        flashcards: [
          { front: 'How many marks is the final "How far do all the sources support..." question on 0470 Paper 2?', backBullets: ['12 marks (10 marks for testing supporting + challenging source content across multiple sources, plus up to 2 bonus marks for evaluating reliability/provenance!).'] },
          { front: 'What is the biggest trap in Paper 2 source comparison ("How far do Sources A and B agree?")?', backBullets: ['Describing A then B separately without matching exact points of agreement AND disagreement directly!', 'Always compare point-by-point and conclude on overall Big Message.'] },
          { front: 'Why should you ALWAYS read the attribution line above a source first?', backBullets: ['Author, role, nationality, format, and exact date immediately unlock purpose, audience, and potential blind spots.'] },
          { front: 'How do you earn the extra 2 reliability marks on the 12-mark final question?', backBullets: ['Don’t just group sources Yes/No — explicitly test the trustworthiness of 2–3 key sources using provenance and context to weigh which side carries stronger evidence.'] },
          { front: 'What makes a source "witting" vs "unwitting" evidence?', backBullets: ['Witting: deliberate claim the author intends to make; Unwitting: underlying fears or attitudes revealed unintentionally.'] },
        ],
        examStimulus: 'Source A (British cartoon, October 1938) shows Prime Minister Chamberlain handing a tiny terrified Czech lamb to a grinning Nazi wolf labelled "Peace in Our Time".',
        examParts: [
          {
            label: '(a)',
            prompt: 'Explain the cartoonist’s main message and why this cartoon was published in October 1938. [4 marks]',
            marks: 4,
            modelAnswer: 'The cartoonist’s main message is a fierce condemnation of Chamberlain’s appeasement as cowardly and futile, suggesting sacrificing helpless Czechoslovakia ("tiny terrified lamb") will only embolden Hitler’s predatory aggression ("grinning Nazi wolf") rather than securing peace ("Peace in Our Time" used ironically). It was published immediately after the September 1938 Munich Agreement to warn the British public against celebrating Chamberlain’s deal and pressure Parliament to recognise Hitler could not be trusted and to accelerate rearmament.',
            markPoints: [
              { description: 'Identifies Big Message condemning appeasement as futile/cowardly betrayal', keywords: ['appeasement', 'condemnation', 'futile', 'embolden'] },
              { description: 'Uses specific visual details/ironic caption (lamb, grinning wolf, "Peace in Our Time")', keywords: ['lamb', 'wolf', 'peace in our time', 'ironically'] },
              { description: 'Links directly to immediate October 1938 / post-Munich context', keywords: ['munich', '1938', 'chamberlain', 'czechoslovakia'] },
              { description: 'Identifies clear intended audience impact (warning British public / pushing rearmament)', keywords: ['warn', 'british public', 'rearmament', 'pressure'] },
            ],
          },
        ],
      },
      {
        id: 'ighist-6-2',
        code: '6.2',
        slug: '6.2-paper-2-final-hypothesis-and-global-context',
        title: 'Paper 2 Final 12-Mark Hypothesis & Global Post-WWII Contexts',
        readingMinutes: 11,
        videoTitle: 'Post-WWII Allied Decisions & Geopolitical Division Analysis',
        youtubeId: 'yOWX9LVUt2w',
        videoChannel: 'History Matters',
        videoDuration: '04:12',
        courseMatchSummary: '3 of 3 sections match Cambridge IGCSE History (0470 Paper 2)',
        cards: [
          {
            title: 'Acing the 12-Mark Paper 2 Final Question ("How Far Do All Sources Support...")',
            summary: 'The final question on Paper 2 is worth nearly a third of the paper — clear two-sided grouping plus source reliability weighting secures 11–12/12.',
            bullets: [
              '**Step 1 — Sort ALL sources into a quick T-chart**: list every source supporting the statement (`YES`) and every source challenging it (`NO`) — note that a single rich source often contains nuances supporting BOTH sides!',
              '**Step 2 — Paragraph 1 (Supporting Sources)**: group 2–3 supporting sources cleanly, citing explicit short quotes/visual details explaining *how* each backs the hypothesis.',
              '**Step 3 — Paragraph 2 (Challenging Sources)**: group 2–3 challenging sources cleanly with exact textual/visual proof.',
              '**Step 4 — Reliability Weighting & Verdict (+2 Bonus Marks!)**: test the provenance/reliability of at least two pivotal sources (e.g., private diplomatic telegram vs biased wartime memoir) to judge **which side carries more credible historical weight**!',
            ],
            subHeading: 'Time Discipline on Paper 2 (1 hr 45 min)',
            subBullets: [
              'Save at least **25 full minutes** for the 12-mark final question — rushing it in 8 minutes is the single most common reason strong students drop from A* to B on Paper 2!',
            ],
            exampleHeading: 'Weighing Evidence Sentence',
            examples: [
              '"Although Sources B, D, and F support the statement, Source F’s retrospective 1960s Cold War bias weakens its reliability compared with the corroborated contemporary diplomatic dispatches in Sources A and C."',
            ],
            glossaryPills: [
              { term: 'evidence weighting', definition: 'Evaluating which side of a multi-source enquiry holds greater credibility based on provenance and corroboration rather than simply counting sources.' },
              { term: 'two-sided grouping', definition: 'Organising Paper 2 final responses cleanly into sources supporting versus challenging the given hypothesis.' },
              { term: 'retrospective bias', definition: 'Distortion introduced when memoirs or speeches written years later reshape past events with hindsight to defend reputations.' },
            ],
          },
          {
            title: 'Contextual Precision Across Option B International Themes',
            summary: 'Knowing crisp anchor dates and turning points lets you verify any Paper 2 source claim instantly.',
            bullets: [
              '**1919–1939 Anchor Timeline**: Versailles (June 1919) → Ruhr/Hyperinflation (1923) → Locarno (1925) → Wall Street Crash (Oct 1929) → Manchuria (1931) → Hitler Chancellor (Jan 1933) → Abyssinia (1935) → Rhineland (Mar 1936) → Anschluss & Munich (1938) → Prague & Nazi-Soviet Pact & Poland (1939).',
              '**1945–1991 Cold War Anchor Timeline**: Yalta & Potsdam (1945) → Truman Doctrine & Marshall Plan (1947) → Berlin Airlift (1948–49) → NATO & China (1949) → Korea (1950–53) → Hungary (1956) → Berlin Wall (1961) → Cuba (1962) → Prague Spring (1968) → Solidarity (1980) → Gorbachev (1985) → Wall Falls (1989) → USSR Dissolves (1991).',
              '**Checking omissions**: when a source conspicuously *leaves out* a major contemporary fact (e.g., a 1948 Soviet account of Berlin omitting the Western currency reform, or a 1938 British speech omitting Czech fortification losses), spotting that omission proves sharp historical literacy!',
            ],
            subHeading: 'Keeping Sources Centre-Stage',
            subBullets: [
              'In Paper 2, contextual knowledge is a *testing lens* — NEVER write a textbook narrative ignoring the printed sources!',
            ],
            exampleHeading: 'Spotting Strategic Omissions',
            examples: [
              'A 1962 US newspaper celebrating Kennedy’s Cuban triumph while omitting the secret removal of US Jupiter missiles from Turkey illustrates how omissions shape public perception.',
            ],
            glossaryPills: [
              { term: 'strategic omission', definition: 'Deliberate exclusion of inconvenient facts by a source’s author to steer audience judgement — spotted using contextual knowledge.' },
              { term: 'corroboration', definition: 'Agreement across two or more independent primary sources strengthening factual reliability.' },
              { term: 'anchor timeline', definition: 'Mental sequence of exact turning-point dates enabling instant contextual verification of historical source claims.' },
            ],
            memoryAid: 'Paper 2 Final 12-Mark Blueprint: T-Chart All Sources → Supporting Group (Quoted) → Challenging Group (Quoted) → Weigh Reliability (+2 Bonus) → Clear Verdict!',
            commonMistake: 'Listing "Source A says... Source B says... Source C says..." one by one without grouping or evaluating reliability — always group clearly for/against and test source trustworthiness!',
          },
        ],
        checklistPoints: [
          'Group all Paper 2 final-question sources into supporting and challenging sides backed by exact textual/visual details.',
          'Earn the +2 reliability bonus marks by evaluating provenance and weighing evidence quality rather than counting sources.',
          'Deploy exact Option B anchor timelines to spot contextual omissions and retrospective bias cleanly.',
        ],
        mcqs: [
          {
            prompt: 'How do candidates secure the top 11–12 marks on the Cambridge 0470 Paper 2 final "How far do all sources support..." question?',
            options: [
              'Group supporting and challenging sources explicitly with direct quotes/details AND evaluate provenance/reliability to weigh which side is more credible',
              'Simply count whether there are more "Yes" sources or "No" sources and stop',
              'Write strictly about the three sources that agree while ignoring contradicting extracts',
              'Ignore all printed sources and write a general essay from memory',
            ],
            correctIndex: 0,
            explanation: 'Balanced source testing plus explicit provenance/reliability evaluation unlocks full 12/12 credit.',
          },
          {
            prompt: 'Why is spotting a "strategic omission" in a primary source an impressive Paper 2 analytical move?',
            options: [
              'Using dated contextual knowledge to identify inconvenient facts the author deliberately left out exposes bias and clarifies purpose powerfully',
              'It shows the exam board misprinted the paper',
              'It allows students to avoid quoting what the source actually says',
              'It proves the source must be a forgery',
            ],
            correctIndex: 0,
            explanation: 'Noticing what a speech or newspaper leaves unsaid reveals how propaganda and diplomacy construct partial narratives.',
          },
          {
            prompt: 'How much exam time should you reserve for the 12-mark final question on Paper 2?',
            options: [
              'Approximately 25 minutes so you can group sources, quote precisely, evaluate reliability, and conclude cleanly',
              'Only 5 minutes right before the bell rings',
              'All 105 minutes while leaving Questions 1–5 blank',
              'Zero minutes — it is optional',
            ],
            correctIndex: 0,
            explanation: 'Disciplined pacing ensures the highest-tariff question receives thorough, unhurried analysis.',
          },
        ],
        multiSelect: {
          prompt: 'Select TWO valid reasons why retrospective memoirs written 20 years after an event often carry lower factual reliability than private contemporary telegrams.',
          options: [
            'Hindsight and desire to protect personal or national reputation tempt authors to rewrite past miscalculations',
            'Fading memory over decades blurs exact sequence and quotes compared with immediate confidential dispatches',
            'Memoirs are always fictional novels invented by historians',
            'Contemporary diplomats never possessed personal opinions',
          ],
          correctIndices: [0, 1],
          explanation: 'Memory fade and self-justifying hindsight are classic retrospective-bias risks, though even contemporary telegrams still require testing.',
        },
        fillBlank: {
          prompt: 'Complete the Paper 2 multi-source skills concepts.',
          segments: ['Judging which group of sources is more trustworthy rather than merely head-counting uses ', ', while noticing an inconvenient fact deliberately left out spots a ', '.'],
          wordBank: ['evidence weighting', 'strategic omission', 'martial law', 'Velvet Revolution'],
          answers: ['evidence weighting', 'strategic omission'],
          explanation: 'Evidence weighting and spotting omissions lift source evaluation straight into Band A*.',
        },
        flashcards: [
          { front: 'Can a single Paper 2 source belong on BOTH the supporting and challenging sides?', backBullets: ['YES! Recognising mixed nuances inside one rich source shows sharp reading — explicitly explain which detail supports and which challenges the claim.'] },
          { front: 'Why should you avoid writing "Sources A, B, and C all agree" without proving how?', backBullets: ['Examiners require concrete quotes or visual specifics from EACH named source proving exactly how it supports or challenges the prompt.'] },
          { front: 'What is the ideal order of steps inside a 12-mark final response?', backBullets: ['1. Brief opening thesis; 2. Supporting sources paragraph with quotes; 3. Challenging sources paragraph with quotes; 4. Provenance/reliability weighting + clear final judgement.'] },
          { front: 'How does corroboration boost a source’s weight?', backBullets: ['When two sources from opposing nationalities or private/public contexts independently confirm the same fact, credibility rises sharply.'] },
          { front: 'Why is the exact date in an attribution line critical?', backBullets: ['A speech in September 1938 (Munich euphoria) has totally different context and purpose from March 1939 (after Hitler broke Munich in Prague!).'] },
        ],
        examStimulus: 'Hypothesis: "Stalin’s aggressive expansionism was solely responsible for starting the Cold War." Sources A & B (1947 US speeches) support the claim; Sources C & D (1946 confidential Soviet memo + 1945 Truman diary noting atomic leverage) challenge it.',
        examParts: [
          {
            label: '(a)',
            prompt: 'Explain how a candidate could weight the reliability of these sources to reach a top-level judgement on the hypothesis. [4 marks]',
            marks: 4,
            modelAnswer: 'While Sources A and B clearly support the hypothesis by portraying Soviet control in Eastern Europe as expansionist aggression, their provenance reduces their objective weight because 1947 US public speeches were designed to persuade Congress and voters to fund containment policies like the Truman Doctrine. By contrast, Sources C and D challenge the "solely responsible" claim with higher candid reliability: a confidential Soviet memo and Truman’s private 1945 diary reveal genuine mutual security fears and US atomic diplomacy, proving both superpowers contributed rather than Stalin acting alone.',
            markPoints: [
              { description: 'Evaluates provenance/purpose limiting public 1947 US speeches (persuading Congress/funding)', keywords: ['public', 'persuade', 'congress', 'truman doctrine'] },
              { description: 'Evaluates higher candour of private/confidential Sources C & D (memo / Truman diary)', keywords: ['confidential', 'private', 'diary', 'candid'] },
              { description: 'Explicitly weighs evidence credibility across supporting vs challenging sides', keywords: ['weight', 'reliability', 'by contrast', 'challenge'] },
              { description: 'Balanced concluding judgement rejecting "solely responsible" in favour of mutual causes', keywords: ['both', 'mutual', 'alone', 'security'] },
            ],
          },
        ],
      },
      {
        id: 'ighist-6-3',
        code: '6.3',
        slug: '6.3-paper-4-depth-study-essays-and-historical-significance',
        title: 'Paper 4 Depth Study Essays: Significance, Causation & Balanced Judgements',
        readingMinutes: 12,
        videoTitle: 'Imperial Ambition, Structural Causes & Long-Term Historical Turning Points',
        youtubeId: 'CoxRduAbxRs',
        videoChannel: 'History Matters',
        videoDuration: '04:02',
        courseMatchSummary: '3 of 3 sections match Cambridge IGCSE History (0470 Paper 4)',
        cards: [
          {
            title: 'Cracking CIE 0470 Paper 4 (40-Mark Depth Study Essay Structure)',
            summary: 'Paper 4 (1 hour) requires ONE multi-part structured essay testing deep causal explanation (Part a: 15 marks) and sustained comparative evaluation (Part b: 25 marks).',
            bullets: [
              '**Part (a) — 15 Marks ("Write an account of..." / "Explain why...")**: write **3 well-developed analytical paragraphs** (~20 minutes), explaining distinct causes, consequences, or stages with precise dates, laws, names, and statistics (e.g., Weimar 1919–23: Versailles + Kapp Putsch + 1923 Ruhr Hyperinflation) — link factors explicitly ("Moreover, economic collapse intensified...").',
              '**Part (b) — 25 Marks ("Discuss the impact/importance of X..." / "How far was X the main reason...")**: spend **~35–40 minutes** writing **4–5 rich paragraphs** weighing the **named factor thoroughly first** (2 paragraphs or multi-faceted depth) against **2–3 rival factors**, finishing with a **clinching comparative conclusion**!',
              '**Criteria for "Significance" / "Importance"**: judge factors using explicit historical criteria — **scale** (how many affected?), **duration** (short-term shock vs lasting structural change?), **turning-point causality** (did it trigger everything else?), and **symbolic/political impact**.',
            ],
            subHeading: 'Germany 1918–45 High-Yield Depth Facts (Paper 4 Favourite)',
            subBullets: [
              'Weimar 1924–29 Stresemann (Rentenmark, Dawes 800M marks, Locarno, League 1926 — "dancing on a volcano"); Nazi Rise (Wall Street Crash 6M unemployed, 37.3% July 1932, Papen/Hindenburg Jan 1933); Nazi Control (Enabling Act, SS/Gestapo, DAF/KdF, Hitler Youth, Edelweiss Pirates/White Rose, Nuremberg Laws 1935, Kristallnacht 1938).',
            ],
            exampleHeading: 'High-Band Clinching Link Sentence',
            examples: [
              '"Although Goebbels’ propaganda sharpened Nazi appeal, without the 1929 Great Depression destroying middle-class savings and lifting unemployment to 6 million, Hitler’s message would have remained on the 2.6% fringe as in 1928."',
            ],
            glossaryPills: [
              { term: 'historical significance', definition: 'Evaluating an event or factor’s importance using explicit criteria: scale of impact, long-term duration, causal catalyst role, and political resonance.' },
              { term: 'causal hierarchy', definition: 'Ranking multiple historical causes explicitly by weighing long-term preconditions against decisive short-term catalysts.' },
              { term: 'depth study', definition: 'Detailed thematic investigation of one society (e.g., Germany 1918–45, Russia 1905–41, USA 1919–41) examined in Cambridge 0470 Paper 4.' },
            ],
          },
          {
            title: 'Upgrading From Narrative Description to Top-Band Analysis',
            summary: 'The difference between a C/B narrative essay and an A* Paper 4 essay lies in explicit causal links and weighing factors against each other.',
            bullets: [
              '**PEEL → CAUSAL CHAIN**: don’t stop after stating a fact (*"In 1923 France occupied the Ruhr"*); explain the exact mechanism (*"France’s Ruhr occupation triggered German passive resistance, forcing Weimar to print worthless banknotes, wiping out middle-class savings and permanently poisoning bourgeois loyalty to democracy"*).',
              '**Counter-factual testing**: testing *"Without Factor A, would Factor B alone have succeeded?"* demonstrates razor-sharp A* causal judgement.',
              '**Balanced precision across groups**: when evaluating Nazi rule or Stalinism or New Deal USA, distinguish impacts across **social groups** (e.g., industrialists vs trade unionists, women vs youth, Aryans vs persecuted Jewish/minority citizens, pre-1939 vs WWII).',
            ],
            subHeading: 'Paper 1 (4 / 6 / 10 Mark) Quick Timing Guide',
            subBullets: [
              '**4-mark Describe**: 4 crisp factual details (4 min); **6-mark Explain**: 2 fully explained PEEL reasons (8 min); **10-mark "How far"**: 2 sides (2–3 factors each) + clinching comparative judgement (15 min)!',
            ],
            exampleHeading: 'Differentiating Groups (A* Nuance)',
            examples: [
              'Assessing whether life improved under the Nazis (1933–39): unemployed manual workers gained jobs and KdF holidays, YET banned trade unions cut wage bargaining while women, Jews, and political opponents faced systemic exclusion and terror.',
            ],
            glossaryPills: [
              { term: 'counter-factual reasoning', definition: 'Testing a cause’s true weight by evaluating whether the historical outcome could still have occurred without that factor.' },
              { term: 'multi-group differentiation', definition: 'Analysing how a policy or regime impacted distinct social groups (workers, women, youth, minorities) divergently rather than generalising.' },
              { term: 'catalytic trigger', definition: 'Short-term shock event (such as the 1929 Wall Street Crash) that activates deeper underlying structural vulnerabilities into rapid historical change.' },
            ],
            memoryAid: 'Paper 4 25-Mark Formula: Named Factor (Deeply!) + 2–3 Rival Factors + Group/Time Differentiation + Ranked Causal Hierarchy Verdict!',
            commonMistake: 'Forgetting to devote sufficient depth to the NAMED factor in a 25-mark essay — always examine the factor named in the prompt thoroughly FIRST before comparing rival causes!',
          },
        ],
        checklistPoints: [
          'Structure Paper 4 Part (a) (15 marks) around three causally linked analytical paragraphs with precise dates and statistics.',
          'Structure Paper 4 Part (b) (25 marks) weighing the named factor deeply against rival factors using explicit significance criteria.',
          'Differentiate impacts across social groups and time periods while using counter-factual causal judgements.',
        ],
        mcqs: [
          {
            prompt: 'Which combination of skills distinguishes a top-band 25-mark Cambridge 0470 Paper 4(b) essay from a middle-band narrative?',
            options: [
              'Weighing the named factor deeply against 2–3 rival causes using exact evidence, differentiating across social groups, and ranking causal hierarchy in a clinching verdict',
              'Telling the chronological life story of Adolf Hitler from childhood to 1945 without mentioning the prompt',
              'Agreeing 100% with the named factor while ignoring all other historical causes',
              'Writing bullet-point notes instead of continuous analytical paragraphs',
            ],
            correctIndex: 0,
            explanation: 'Balanced comparative evaluation anchored in concrete dates, statistics, and explicit criteria unlocks Level 5 (22–25/25).',
          },
          {
            prompt: 'Why is counter-factual reasoning ("Without the 1929 Wall Street Crash, Nazi support had stalled at 2.6% in 1928...") so persuasive in causation essays?',
            options: [
              'It tests causal hierarchy directly, proving the Depression acted as the essential catalytic trigger turning Nazi ideology into mass electoral appeal',
              'It invents imaginary history unrelated to real evidence',
              'It eliminates the need to discuss Goebbels’ propaganda or conservative elites',
              'It replaces dates and statistics with vague opinions',
            ],
            correctIndex: 0,
            explanation: 'Contrasting 1928 (2.6%) with July 1932 (37.3%) empirically demonstrates how decisive the economic catalyst was.',
          },
          {
            prompt: 'When evaluating "Did ordinary Germans benefit under Nazi rule 1933–39?", what analytical move secures top-band nuance?',
            options: [
              'Differentiating impacts across groups — weighing job creation and KdF leisure for conforming workers against lost union rights, consumer shortages, and brutal persecution of Jews and dissenters',
              'Concluding every single person in Germany either loved or hated the regime identically',
              'Focusing solely on World War II battles after 1942',
              'Ignoring economic policies like Schacht’s New Plan and the DAF completely',
            ],
            correctIndex: 0,
            explanation: 'Nuanced group-by-group evaluation captures historical complexity accurately rather than oversimplifying.',
          },
        ],
        multiSelect: {
          prompt: 'Select TWO explicit historical criteria useful for evaluating "how significant" or "how important" an event was on Paper 4.',
          options: [
            'Scale and duration — how many people were affected and whether consequences reshaped society long-term or briefly',
            'Causal catalyst role — whether the event directly triggered subsequent turning points that would not have occurred otherwise',
            'Whether the event’s name starts with a vowel',
            'How many pages a textbook happens to print about it',
          ],
          correctIndices: [0, 1],
          explanation: 'Applying clear historical significance criteria transforms subjective opinions into authoritative historical judgements.',
        },
        fillBlank: {
          prompt: 'Complete the historical essay-writing terms.',
          segments: ['Ranking multiple causes to judge which mattered most builds a ', ', while analysing how a policy affected workers, women, and minorities differently applies ', '.'],
          wordBank: ['causal hierarchy', 'multi-group differentiation', 'retrospective bias', 'cross-referencing'],
          answers: ['causal hierarchy', 'multi-group differentiation'],
          explanation: 'Causal ranking and group differentiation elevate both Paper 1 (10-mark) and Paper 4 (25-mark) essays to A*.',
        },
        flashcards: [
          { front: 'How long should you spend on Part (a) [15 marks] vs Part (b) [25 marks] on Paper 4 (60 mins)?', backBullets: ['~20 minutes on Part (a) (3 sharp analytical paragraphs).', '~40 minutes on Part (b) (5 min plan + named factor + 2–3 rival factors + clinching ranked verdict).'] },
          { front: 'Give three sharp stats proving how the Great Depression transformed Weimar politics.', backBullets: ['Unemployment soared to 6 million by 1932; NSDAP Reichstag vote leapt from 2.6% (1928) to 37.3% (July 1932); Article 48 decrees replaced democratic legislation.'] },
          { front: 'What does "dancing on a volcano" (Stresemann, 1929) illustrate for Paper 4 essays?', backBullets: ['Weimar’s 1924–29 Golden Years prosperity depended dangerously on short-term US Dawes loans — showing underlying structural fragility before the Crash.'] },
          { front: 'How do you link paragraphs analytically rather than writing "Another factor was..."?', backBullets: ['Show causal interplay: "Economic collapse directly amplified Nazi propaganda’s effectiveness because desperate voters who ignored Hitler in 1928 now embraced simple scapegoats."'] },
          { front: 'What are the 3 question tariffs on CIE 0470 Paper 1?', backBullets: ['(a) 4 marks Describe (4 clear facts); (b) 6 marks Explain (2 fully developed causal paragraphs); (c) 10 marks "How far..." (both sides + clinching comparative judgement).'] },
        ],
        examStimulus: 'Paper 4 Depth Study prompt: "Discuss the view that the Great Depression was the most important reason Hitler became Chancellor in January 1933."',
        examParts: [
          {
            label: '(a)',
            prompt: 'Write a concise concluding judgement paragraph (~75 words) ranking the Great Depression against Nazi propaganda and conservative elite intrigue using counter-factual reasoning. [4 marks]',
            marks: 4,
            modelAnswer: 'Ultimately, the Great Depression ranks at the top of the causal hierarchy as the indispensable catalytic trigger: before the 1929 Wall Street Crash, Goebbels’ propaganda and Hitler’s oratory failed to lift the Nazis past 2.6% in 1928, whereas six million unemployed propelled them to 37.3% by July 1932. Nevertheless, depression alone never gave Hitler a parliamentary majority — conservative elite miscalculation by Papen and Hindenburg supplied the final political key turning mass crisis into Hitler’s appointment as Chancellor in January 1933.',
            markPoints: [
              { description: 'Explicitly ranks Great Depression as indispensable catalytic trigger via causal hierarchy', keywords: ['causal hierarchy', 'catalytic', 'depression', 'indispensable'] },
              { description: 'Uses counter-factual contrast with exact stats (2.6% in 1928 vs 37.3% in 1932 / 6M unemployed)', keywords: ['2.6%', '1928', '37.3%', 'six million'] },
              { description: 'Integrates rival factors (Goebbels propaganda + Papen/Hindenburg elite miscalculation)', keywords: ['propaganda', 'papen', 'hindenburg', 'miscalculation'] },
              { description: 'Synthesises how crisis + elite deal combined to appoint Hitler in January 1933', keywords: ['january 1933', 'majority', 'chancellor', 'key'] },
            ],
          },
        ],
      },
    ],
  },
];

const EXTRA_BUILT = buildAuthoredModule('ighist-ext', IGCSE_HIST_EXTRA_SPEC, {
  startingExamNumber: 9,
});

export const IGCSE_HIST_EXTRA_TOPICS = EXTRA_BUILT.topics;
export const IGCSE_HIST_EXTRA_NOTES = EXTRA_BUILT.notes;
export const IGCSE_HIST_EXTRA_QUIZZES = EXTRA_BUILT.quizzes;
export const IGCSE_HIST_EXTRA_FLASHCARDS = EXTRA_BUILT.flashcards;
export const IGCSE_HIST_EXTRA_EXAMS = EXTRA_BUILT.examPractice;
export const IGCSE_HIST_EXTRA_CHEAT_SHEETS = EXTRA_BUILT.cheatSheets;
export const IGCSE_HIST_EXTRA_KEY_TERMS = EXTRA_BUILT.keyTerms;
