import { AuthoredTopicSpec } from '../shared/cieCourseBuilder';

export const ALEVEL_HISTORY_UNITS_1_TO_3: AuthoredTopicSpec[] = [
  {
    number: 1,
    title: 'AS European Option — France (1774–1814): Revolution & Napoleon',
    accentColor: '#B45309',
    cheatSummary: 'Structural collapse of the Ancien Régime, Estates-General to Reign of Terror, Directory instability, and Napoleon’s Consulate, Concordat, Civil Code, and Continental System.',
    cheatHeading: 'Paper 1 & 2 French Revolution & Napoleonic Synthesis',
    cheatPoints: [
      'Financial bankruptcy (Seven Years’ War + American War of Independence debt ~4 billion livres) collided with regressive tax exemptions for the First and Second Estates and the 1788–89 harvest failure.',
      'Key 1789 turning points: Tennis Court Oath (20 June), Storming of the Bastille (14 July), August Decrees abolishing feudalism, and Declaration of the Rights of Man and of the Citizen.',
      'Radicalisation (1792–94): war with Austria/Prussia, Flight to Varennes (1791), September Massacres, execution of Louis XVI (Jan 1793), Committee of Public Safety & Law of Suspects.',
      'Napoleon’s consolidation balanced authoritarian control (prefects, censorship, Lycées, Legion of Honour) with revolutionary gains (Code Napoléon 1804, meritocracy, Concordat of 1801).',
    ],
    cheatPitfalls: [
      'Avoid treating the 1789 revolution as purely ideological: always weigh fiscal collapse, subsistence crisis, and Louis XVI’s political indecisiveness alongside Enlightenment ideas.',
      'Distinguish between the Jacobin Mountain (centralised state control, sans-culottes support) and the Girondins (provincial federalism, free-market instincts).',
      'When evaluating Napoleon ("heir or destroyer of the Revolution?"), assess legal equality for men and end of feudalism against loss of political liberty and women’s legal rights under the Civil Code.',
    ],
    subtopics: [
      {
        id: 'al-hist-1-1',
        code: '1.1',
        slug: '1.1-ancien-regime-crisis-and-outbreak-of-french-revolution',
        title: 'The Ancien Régime Crisis & Outbreak of the French Revolution (1774–1789)',
        readingMinutes: 13,
        videoTitle: 'The French Revolution: Causes & 1789 Outbreak',
        youtubeId: 'OxlQSEwKcgQ',
        videoChannel: 'History Crash Course',
        videoDuration: '11:45',
        courseMatchSummary: '3 of 3 sections match Cambridge International A-Level History (9489 Paper 1/2)',
        cards: [
          {
            title: 'Structural Inequalities of the Three Estates & Fiscal Bankruptcy',
            summary: 'Pre-1789 France combined absolutist monarchy with an archaic feudal tax system that exempted the wealthiest classes from direct taxation.',
            bullets: [
              '**The Three Estates**: First Estate (clergy, ~0.5% population, owned ~10% of land, paid voluntary *don gratuit*), Second Estate (nobility, ~1.5% population, exempt from the *taille*), and Third Estate (~98% population, from wealthy bourgeoisie to urban artisans and impoverished peasantry).',
              '**Fiscal collapse**: intervention in the American War of Independence (1778–83) pushed servicing costs to over 50% of royal revenue; finance ministers Turgot, Necker, Calonne, and Brienne failed because the noble-dominated *Parlements* blocked a universal land tax.',
              '**Subsistence crisis (1788–89)**: severe hailstorms in July 1788 destroyed harvests, pushing urban bread expenditure to ~80% of a Parisian worker’s daily wage.',
            ],
            subHeading: 'Enlightenment Critique & Public Sphere',
            subBullets: [
              'Montesquieu’s separation of powers, Voltaire’s anti-clericalism, and Rousseau’s *general will* eroded divine-right absolutism among the bourgeoisie and liberal nobles.',
              'Pamphlets such as Abbé Sieyès’ *What is the Third Estate?* (January 1789) crystalised demands for political representation.',
            ],
            exampleHeading: 'Primary Evidence: Cahiers de Doléances (Spring 1789)',
            examples: [
              'Lists of grievances drawn up across all three Estates showed broad consensus for a constitution and regular Estates-General, but bitter division over feudal dues and voting by order versus voting by head.',
            ],
            glossaryPills: [
              { term: 'Ancien Régime', definition: 'The absolutist political and feudal social order of pre-revolutionary France based on the Three Estates.' },
              { term: 'taille', definition: 'The main direct land tax in pre-1789 France paid almost exclusively by the Third Estate.' },
            ],
            memoryAid: 'F.E.S.T. Causes of 1789: Fiscal bankruptcy, Estates inequality, Subsistence famine, Thinkers of the Enlightenment.',
          },
          {
            title: 'From Estates-General to the National Assembly (May–July 1789)',
            summary: 'Deadlock over voting procedures transformed a royal fiscal summons into a sovereign constitutional revolution.',
            bullets: [
              '**Voting deadlock**: although the Third Estate gained double representation (600 deputies), voting by Estate guaranteed the clergy and nobility could outvote them 2–1.',
              '**National Assembly & Tennis Court Oath (17–20 June 1789)**: Third Estate deputies declared themselves the sovereign National Assembly and vowed not to disband until France had a written constitution.',
              '**Urban & rural insurrection**: Louis XVI’s dismissal of Necker and troop encirclement of Paris sparked the Storming of the Bastille (14 July 1789), while the *Grande Peur* (Great Fear) saw peasants burn feudal *terriers* (manorial rolls).',
            ],
            subHeading: 'Significance of the Bastille & Great Fear',
            subBullets: [
              'The Bastille held only seven prisoners, yet its fall ended royal military authority in Paris and created the Paris Commune and Lafayette’s National Guard.',
              'Peasant uprisings forced the National Assembly to pass the August Decrees (4 August 1789), dismantling seigneurial privileges overnight.',
            ],
            exampleHeading: 'Constitutional Milestone: August 1789',
            examples: [
              'The Declaration of the Rights of Man and of the Citizen (26 August 1789) enshrined natural rights, legal equality, popular sovereignty, and freedom of speech — though excluded women and enslaved people in French colonies.',
            ],
            glossaryPills: [
              { term: 'Estates-General', definition: 'France’s advisory assembly representing the Three Estates, summoned in May 1789 for the first time since 1614.' },
              { term: 'Tennis Court Oath', definition: 'Pledge of 20 June 1789 by National Assembly deputies never to separate until a French constitution was established.' },
            ],
            commonMistake: 'Claiming the French Revolution aimed to create a republic in 1789 — in 1789 nearly all deputies sought a constitutional monarchy under Louis XVI, not regicide.',
          },
          {
            title: 'Historiographical Debate: Short-Term Trigger vs Long-Term Decay',
            summary: 'Cambridge Paper 2 essays require weighing Marxist socio-economic interpretations against revisionist political-cultural accounts.',
            bullets: [
              '**Classic Marxist view (Lefebvre, Soboul)**: frames 1789 as a bourgeois revolution sweeping away feudal restrictions on emerging capitalism.',
              '**Revisionist view (Cobban, Doyle, Furet)**: notes that nobles and bourgeoisie shared similar wealth profiles; blames fiscal-military overstretch, royal weakness, and political culture.',
              '**Balanced judgement**: long-term fiscal and structural flaws made crisis likely, while Louis XVI’s indecisiveness and the 1788–89 grain crisis converted reform into revolution.',
            ],
            subHeading: 'Structuring Paper 2 Causation Essays',
            subBullets: [
              'Rank factors explicitly by causal hierarchy: structural preconditions → catalytic trigger → human agency.',
            ],
            exampleHeading: 'Essay Line of Argument',
            examples: [
              'While Enlightenment pamphlets supplied the vocabulary of rights, France would not have summoned the Estates-General without the fiscal collapse caused by the American War and Parlementary obstruction.',
            ],
            glossaryPills: [
              { term: 'Grande Peur', definition: 'Wave of rural panic and anti-seigneurial riots across France in July–August 1789.' },
            ],
          },
        ],
        checklistPoints: [
          'Explain how war debt, tax exemptions, and Parlementary opposition bankrupted the French monarchy.',
          'Trace the sequence from the Estates-General (May 1789) to the August Decrees and Declaration of Rights.',
          'Evaluate the relative importance of financial crisis, harvest failure, Enlightenment ideas, and Louis XVI’s leadership.',
        ],
        mcqs: [
          {
            prompt: 'Why did the finance ministers Turgot, Calonne, and Brienne fail to resolve France’s debt crisis before 1789?',
            options: [
              'The noble-dominated Parlements refused to register a universal land tax without calling the Estates-General',
              'France possessed no overseas trade or agricultural wealth to tax',
              'The Third Estate refused to pay the taille in 1786',
              'Britain enforced a naval blockade on French ports in 1787',
            ],
            correctIndex: 0,
            explanation: 'Privileged elites in the Assembly of Notables and the Parlements blocked fiscal reform to protect tax exemptions, forcing Louis XVI to summon the Estates-General.',
          },
          {
            prompt: 'What was the immediate political consequence of the rural Grande Peur (Great Fear) in summer 1789?',
            options: [
              'The National Assembly passed the August Decrees abolishing feudal dues and privileges',
              'Louis XVI dissolved the Estates-General and restored absolutism',
              'Austria and Prussia immediately invaded Paris',
              'Robespierre was elected President of the Republic',
            ],
            correctIndex: 0,
            explanation: 'Fearing nationwide rural anarchy, liberal nobles and deputies voted on 4 August 1789 to dismantle seigneurial rights and tithes.',
          },
          {
            prompt: 'Which principle did Abbé Sieyès champion in his January 1789 pamphlet "What is the Third Estate?"',
            options: [
              'The Third Estate constituted the true nation and deserved real political representation by head',
              'The monarchy should abolish the Parlements and rule without any assembly',
              'France should immediately execute the royal family and join Austria',
              'Only clergy should hold legislative authority',
            ],
            correctIndex: 0,
            explanation: 'Sieyès argued that the productive Third Estate was "everything" yet politically "nothing", galvanising demands for voting by head.',
          },
        ],
        multiSelect: {
          prompt: 'Select TWO direct consequences of France’s intervention in the American War of Independence (1778–1783).',
          options: [
            'Severe escalation of royal debt and interest payments consuming over half of state revenue',
            'Spread of constitutional and anti-absolutist political ideas via returning veterans like Lafayette',
            'Immediate annexation of British Canada into the French Empire',
            'Permanent abolition of the taille across rural France',
          ],
          correctIndices: [0, 1],
          explanation: 'Financing the American war bankrupted the treasury while inspiring French soldiers and intellectuals with constitutional liberty.',
        },
        fillBlank: {
          prompt: 'Complete the statement explaining how the Estates-General transformed into a revolutionary legislature.',
          segments: ['On 20 June 1789, locked out of their hall, deputies swore the ', ' promising not to disband until France had a written ', '.'],
          wordBank: ['Tennis Court Oath', 'constitution', 'Concordat', 'Civil Code'],
          answers: ['Tennis Court Oath', 'constitution'],
          explanation: 'The Tennis Court Oath asserted that sovereignty resided in the nation’s elected representatives rather than the King alone.',
        },
        flashcards: [
          { front: 'Why was France’s Ancien Régime tax system structurally unable to solve the 1780s debt crisis?', backBullets: ['First and Second Estates owned a huge share of land yet were exempt from the taille.', 'Parlements defended noble fiscal privileges against royal reform edicts.'], hint: 'Think tax exemptions + Parlements.' },
          { front: 'What happened during the October Days (5–6 October 1789)?', backBullets: ['Parisian market women marched to Versailles demanding bread.', 'Louis XVI and the Assembly were forced to relocate to Paris under popular surveillance.'] },
          { front: 'What did the August Decrees (4 August 1789) abolish?', backBullets: ['Feudal dues, tithes, tax exemptions, venality of offices, and provincial legal privileges.', 'Established legal equality in principle across France.'] },
          { front: 'How did the 1788–89 harvest failure turn elite politics into a mass revolution?', backBullets: ['Bread prices spiked to ~80% of urban workers’ wages.', 'Hunger politicised Parisian sans-culottes and fuelled the Bastille and Great Fear uprisings.'] },
          { front: 'How do revisionist historians challenge the classic Marxist view of 1789?', backBullets: ['Revisionists (Cobban, Doyle) argue bourgeoisie and nobles had overlapping economic interests.', 'They stress fiscal bankruptcy, royal weakness, and political culture over class conflict.'] },
        ],
        examStimulus: 'Historians continue to debate whether long-term structural weaknesses or short-term triggers after 1786 were primarily responsible for the outbreak of the French Revolution in 1789.',
        examParts: [
          {
            label: '(a)',
            prompt: 'Explain two reasons why the French monarchy faced severe financial crisis by 1788. [4 marks]',
            marks: 4,
            modelAnswer: 'First, French intervention in costly wars, especially the American War of Independence, created huge royal debt whose interest consumed over half of state revenue. Second, the regressive tax system exempted the wealthy First and Second Estates from the taille, while the noble-dominated Parlements blocked finance ministers like Calonne from introducing a universal land tax.',
            markPoints: [
              { description: 'War debt (American War / Seven Years’ War) and servicing costs', keywords: ['war', 'debt', 'american', 'interest', 'revenue'] },
              { description: 'Tax exemptions of First/Second Estates (taille)', keywords: ['exempt', 'taille', 'estates', 'regressive'] },
              { description: 'Obstruction by Parlements blocking universal land tax reform', keywords: ['parlements', 'land tax', 'calonne', 'blocked'] },
              { description: 'Clear causal link to royal bankruptcy by 1788', keywords: ['financial', 'revenue', 'tax'] },
            ],
          },
          {
            label: '(b)',
            prompt: 'Assess how far the 1788–89 subsistence crisis explains the transformation of political reform into violent revolution in 1789. [6 marks]',
            marks: 6,
            modelAnswer: 'The 1788–89 harvest failure was crucial in mobilising ordinary French people because soaring bread prices pushed Parisian workers toward desperation, triggering the Storming of the Bastille and the rural Great Fear that compelled the Assembly to pass the August Decrees. However, hunger alone did not dictate the revolutionary programme: Enlightenment ideals and Abbé Sieyès’ attack on privilege framed the demand for a constitution and the Declaration of the Rights of Man, while Louis XVI’s indecisive dismissal of Necker and troop deployments around Paris provoked direct insurrection. Therefore, the subsistence crisis acted as the essential mass catalyst, but political leadership failure and structural fiscal breakdown were necessary preconditions.',
            markPoints: [
              { description: 'Role of harvest failure / bread prices mobilising urban and rural masses', keywords: ['harvest', 'bread', 'bastille', 'great fear'] },
              { description: 'Political/ideological factors (Enlightenment, constitution, Rights of Man)', keywords: ['enlightenment', 'constitution', 'rights of man', 'privilege'] },
              { description: 'Role of Louis XVI’s misjudgements (Necker dismissal / troops)', keywords: ['louis', 'necker', 'troop', 'insurrection'] },
              { description: 'Sustained judgement weighing catalyst vs preconditions', keywords: ['catalyst', 'preconditions', 'however', 'therefore'] },
            ],
          },
        ],
      },
      {
        id: 'al-hist-1-2',
        code: '1.2',
        slug: '1.2-constitutional-monarchy-terror-and-directory',
        title: 'The Constitutional Monarchy, Reign of Terror & Directory (1789–1799)',
        readingMinutes: 14,
        videoTitle: 'From Constitutional Monarchy to Terror & Directory',
        youtubeId: 'Pd6E38FfuMg',
        videoChannel: 'CrashCourse',
        videoDuration: '14:52',
        courseMatchSummary: '3 of 3 sections match Cambridge International A-Level History (9489 Paper 1/2)',
        cards: [
          {
            title: 'Collapse of the Constitutional Monarchy (1789–1792)',
            summary: 'Religious division, royal flight, and European war destroyed the moderate 1791 constitutional compromise.',
            bullets: [
              '**Civil Constitution of the Clergy (July 1790)**: subordinated the Catholic Church to the state and required a clerical oath, splitting France between *juring* (constitutional) and *refractory* (non-juring) priests and alienating devout peasants.',
              '**Flight to Varennes (June 1791)**: Louis XVI’s failed escape shattered trust in the King’s loyalty to the 1791 Constitution and stoked Parisian republicanism.',
              '**Outbreak of war (April 1792)**: France declared war on Austria; early military defeats and the Brunswick Manifesto provoked the *journée* of 10 August 1792, suspending the King and leading to the First French Republic (September 1792).',
            ],
            subHeading: 'Assignats & Economic Strain',
            subBullets: [
              'Paper *assignats* backed by confiscated Church lands (*biens nationaux*) rapidly inflated, hurting urban wage earners (*sans-culottes*).',
            ],
            exampleHeading: 'Turning Point: 10 August 1792',
            examples: [
              'Armed *sans-culottes* and provincial *fédérés* stormed the Tuileries Palace, killing ~600 Swiss Guards and forcing the Legislative Assembly to call elections for a National Convention.',
            ],
            glossaryPills: [
              { term: 'Civil Constitution of the Clergy', definition: '1790 law turning French priests into salaried state employees elected by citizens, causing deep religious schism.' },
              { term: 'sans-culottes', definition: 'Radical Parisian urban artisans and shopkeepers who demanded bread price controls and direct democracy.' },
            ],
          },
          {
            title: 'The Jacobin Republic & Reign of Terror (1793–1794)',
            summary: 'Facing foreign invasion, civil war in the Vendée, and hyperinflation, the Committee of Public Safety instituted emergency dictatorship.',
            bullets: [
              '**Triple crisis of 1793**: execution of Louis XVI (21 January 1793) widened war against the First Coalition; the Vendée counter-revolutionary uprising erupted; Girondins were purged (June 1793).',
              '**Machinery of Terror**: the 12-man Committee of Public Safety (dominated by Robespierre) enforced the *levée en masse* (mass conscription), the Law of the Maximum (grain price caps), and the Law of Suspects (September 1793).',
              '**Thermidorian Reaction (July 1794)**: after French victory at Fleurus removed invasion danger, the Law of 22 Prairial intensified executions (~16,600 guillotined officially, ~40,000 total deaths), prompting fearful deputies to arrest and execute Robespierre on 9 Thermidor.',
            ],
            subHeading: 'Evaluating the Terror: Circumstances vs Ideology',
            subBullets: [
              'Circumstantialist historians emphasise military survival; revisionists (Furet, Schama) argue Terror was embedded in Rousseauist "virtue" and intolerance of opposition.',
            ],
            exampleHeading: 'Primary Decree: Levée en Masse (23 August 1793)',
            examples: [
              'Mobilised the entire French nation for total war, raising ~800,000 soldiers and turning the military tide against Coalition forces by mid-1794.',
            ],
            glossaryPills: [
              { term: 'Committee of Public Safety', definition: 'Twelve-member executive body created in 1793 that directed the French war effort and Reign of Terror.' },
              { term: 'Thermidorian Reaction', definition: 'Overthrow and execution of Robespierre in July 1794, ending the Terror and restoring bourgeois moderation.' },
            ],
            memoryAid: 'Three Laws of the Terror: Maximum (Prices), Suspects (Arrests), 22 Prairial (No Defence!).',
            commonMistake: 'Treating the Terror solely as Robespierre’s personal tyranny without explaining how the Vendée revolt, First Coalition invasion, and sans-culottes pressure drove emergency centralisation.',
          },
          {
            title: 'The Directory (1795–1799): Achievements vs Chronic Instability',
            summary: 'The Constitution of Year III aimed to prevent both royalist restoration and Jacobin dictatorship, yet depended increasingly on the army.',
            bullets: [
              '**Political seesaw**: squeezed between royalists (crushed by Bonaparte’s "whiff of grapeshot" in Vendémiaire 1795 and the Coup of Fructidor 1797) and neo-Jacobins (Babeuf’s Conspiracy of Equals 1796, Coup of Floréal 1798).',
              '**Financial & administrative stabilisation**: Ramel’s 1797 "Bankruptcy of the Two-Thirds" cut debt and restored metallic currency, while tax collection and local administration improved.',
              '**Coup of 18 Brumaire (9 November 1799)**: military setbacks in the War of the Second Coalition and Director Sieyès’ search for a "sword" allowed General Napoleon Bonaparte to overthrow the Directory.',
            ],
            subHeading: 'Revisionist Reassessment of the Directory',
            subBullets: [
              'Far from total failure, the Directory survived four years, stabilised currency after assignat collapse, and laid administrative foundations Napoleon later claimed as his own.',
            ],
            exampleHeading: 'Constitutional Flaw: Annual Elections',
            examples: [
              'Because the Directory repeatedly annulled unfavourable election results via military coups (Fructidor 1797, Floréal 1798), it destroyed its own constitutional legitimacy.',
            ],
            glossaryPills: [
              { term: 'Directory', definition: 'Five-man executive government ruling France from 1795 to 1799 between the Thermidorian Reaction and Napoleon’s Brumaire coup.' },
            ],
          },
        ],
        checklistPoints: [
          'Explain how the Civil Constitution of the Clergy, Flight to Varennes, and 1792 war doomed the constitutional monarchy.',
          'Assess the balance between military emergency and Jacobin ideology in causing the Reign of Terror.',
          'Evaluate the successes and structural weaknesses of the Directory (1795–99) leading to 18 Brumaire.',
        ],
        mcqs: [
          {
            prompt: 'Why did the Civil Constitution of the Clergy (July 1790) permanently fracture support for the Revolution?',
            options: [
              'It forced priests to swear a state oath, alienating devout Catholics and fuelling rural counter-revolution',
              'It restored the tithe and doubled Church landholdings',
              'It gave the Pope direct veto power over French laws',
              'It abolished freedom of worship for Protestants and Jews',
            ],
            correctIndex: 0,
            explanation: 'Requiring an oath to the state split the clergy into juring and refractory camps and turned millions of pious peasants against Paris.',
          },
          {
            prompt: 'Which battle in June 1794 removed the immediate threat of foreign invasion, undermining justification for the Great Terror?',
            options: [
              'Battle of Fleurus',
              'Battle of Waterloo',
              'Battle of Trafalgar',
              'Battle of Austerlitz',
            ],
            correctIndex: 0,
            explanation: 'Victory at Fleurus secured France’s borders, making Robespierre’s intensification of executions under the Law of 22 Prairial appear gratuitous and dangerous to deputies.',
          },
          {
            prompt: 'How did the Directory most visibly undermine its own constitutional legitimacy between 1797 and 1799?',
            options: [
              'By repeatedly using coups (such as Fructidor 1797 and Floréal 1798) to annul election results',
              'By restoring the Bourbon monarchy under Louis XVIII',
              'By reintroducing the Law of the Maximum and the guillotine',
              'By disbanding the French army during wartime',
            ],
            correctIndex: 0,
            explanation: 'Purging royalist and neo-Jacobin electoral winners broke the rule of law and made the regime reliant on generals like Bonaparte.',
          },
        ],
        multiSelect: {
          prompt: 'Select TWO measures implemented by the Committee of Public Safety in 1793–94 to save the Republic.',
          options: [
            'The Law of the Maximum imposing ceilings on grain and essential food prices',
            'The levée en masse mobilising national manpower and resources for total war',
            'The Concordat restoring Catholicism as the majority religion with papal approval',
            'The Continental System blockading British manufactured exports',
          ],
          correctIndices: [0, 1],
          explanation: 'Price controls placated the sans-culottes while mass conscription built Europe’s largest citizen army.',
        },
        fillBlank: {
          prompt: 'Complete the summary of the fall of Robespierre and the rise of Bonaparte.',
          segments: ['Robespierre was overthrown during the ', ' of July 1794, and five years later Napoleon seized power in the Coup of ', '.'],
          wordBank: ['Thermidorian Reaction', '18 Brumaire', 'Tennis Court Oath', 'August Decrees'],
          answers: ['Thermidorian Reaction', '18 Brumaire'],
          explanation: '9 Thermidor ended Jacobin dictatorship; 18 Brumaire (9 November 1799) replaced the Directory with the Consulate.',
        },
        flashcards: [
          { front: 'Why was the Flight to Varennes (June 1791) a fatal blow to constitutional monarchy?', backBullets: ['Louis XVI left behind a manifesto denouncing the Revolution.', 'It proved he was an unwilling partner and fuelled radical republicanism.'] },
          { front: 'What was the Vendée uprising (1793)?', backBullets: ['Mass Catholic-royalist peasant rebellion in western France triggered by conscription and anti-clerical policies.', 'Brutally suppressed by Republican forces, deepening the Terror.'] },
          { front: 'What did the Law of 22 Prairial (June 1794) do?', backBullets: ['Removed defence lawyers and witnesses from the Revolutionary Tribunal.', 'Allowed only acquittal or death, triggering the Great Terror.'] },
          { front: 'Give two genuine achievements of the Directory (1795–99).', backBullets: ['Stabilised currency after assignat hyperinflation and reformed direct tax collection.', 'Kept France republican for four years while French armies expanded into Italy and the Rhineland.'] },
          { front: 'Why did Sieyès recruit Napoleon Bonaparte for the 18 Brumaire coup?', backBullets: ['Sieyès wanted a popular general ("a sword") to enforce a stronger executive constitution.', 'Napoleon outmanoeuvred Sieyès to become First Consul with real executive power.'] },
        ],
        examStimulus: 'By 1793 the moderate constitutional settlement of 1791 had collapsed into war, regicide, and the Reign of Terror.',
        examParts: [
          {
            label: '(a)',
            prompt: 'Explain two reasons why the Directory struggled to maintain political stability between 1795 and 1799. [4 marks]',
            marks: 4,
            modelAnswer: 'First, the Directory faced simultaneous opposition from royalists on the right and neo-Jacobins on the left, lacking a broad popular base. Second, its constitution lacked a peaceful mechanism to resolve disputes between the Directors and Councils, so it repeatedly used military coups such as Fructidor in 1797 to annul elections, destroying its constitutional legitimacy and making it dependent on the army.',
            markPoints: [
              { description: 'Opposition from both royalists and neo-Jacobins', keywords: ['royalists', 'jacobins', 'opposition', 'base'] },
              { description: 'Constitutional flaw / repeated coups (Fructidor / Floréal) annulling elections', keywords: ['coups', 'fructidor', 'annul', 'elections'] },
              { description: 'Reliance on the army and erosion of legitimacy', keywords: ['army', 'legitimacy', 'military'] },
              { description: 'Clear analytical link to instability 1795–99', keywords: ['constitution', 'directors', 'dependent'] },
            ],
          },
          {
            label: '(b)',
            prompt: 'How far was foreign war the main reason for the radicalisation of the French Revolution between 1791 and 1794? [6 marks]',
            marks: 6,
            modelAnswer: 'Foreign war declared in April 1792 was a decisive driver of radicalisation because military defeats and the Brunswick Manifesto convinced Parisians that Louis XVI was treasonous, sparking the 10 August uprising, the September Massacres, and eventually emergency Terror measures like the levée en masse. However, internal divisions had already radicalised politics before war began: the Civil Constitution of the Clergy fractured rural society, the Flight to Varennes destroyed trust in the King, and inflation of assignats mobilised urban sans-culottes to demand price controls. In conclusion, internal religious and economic fractures created severe instability, yet foreign war acted as the critical accelerant that justified suspension of liberty under the Committee of Public Safety.',
            markPoints: [
              { description: 'War impact (defeats, Brunswick Manifesto, 10 August, levée en masse)', keywords: ['war', 'brunswick', '10 august', 'levée'] },
              { description: 'Pre-war/internal causes (Civil Constitution, Varennes, assignats, sans-culottes)', keywords: ['clergy', 'varennes', 'assignats', 'sans-culottes'] },
              { description: 'Link to emergency centralisation / Committee of Public Safety', keywords: ['committee', 'public safety', 'terror', 'emergency'] },
              { description: 'Balanced evaluative conclusion weighing war vs internal factors', keywords: ['however', 'conclusion', 'accelerant', 'internal'] },
            ],
          },
        ],
      },
      {
        id: 'al-hist-1-3',
        code: '1.3',
        slug: '1.3-napoleon-consulate-domestic-reforms-and-empire',
        title: 'Napoleon’s Consulate, Domestic Reforms & Empire (1799–1814)',
        readingMinutes: 13,
        videoTitle: 'Napoleon’s Rise, Reforms & Overreach',
        youtubeId: 'rxV9Jx7fx3c',
        videoChannel: 'History Matters',
        videoDuration: '04:18',
        courseMatchSummary: '3 of 3 sections match Cambridge International A-Level History (9489 Paper 1/2)',
        cards: [
          {
            title: 'Consolidation of Power: Consulate to Emperor (1799–1804)',
            summary: 'Napoleon combined authoritarian centralisation and plebiscitary legitimacy to end revolutionary chaos while preserving social stability.',
            bullets: [
              '**Constitution of Year VIII (1799)**: gave First Consul Napoleon control of the executive, military, and legislative initiative, backed by manipulated **plebiscites** (universal male votes) to project popular consent.',
              '**Centralised administration**: appointed **prefects** in every *département* to enforce conscription, tax collection, and political loyalty directly from Paris.',
              '**Police state & patronage**: Fouché’s Ministry of Police enforced press censorship (cutting Parisian newspapers from 73 to 4 by 1811), while the **Legion of Honour (1802)** and imperial nobility rallied *notables* (*ralliement*) to the regime.',
            ],
            subHeading: 'From Consul for Life (1802) to Emperor (1804)',
            subBullets: [
              'Following the Peace of Amiens (1802) and royalist assassination plots (Cadoudal affair), Napoleon crowned himself Emperor in December 1804.',
            ],
            exampleHeading: 'Institutional Control: The Prefects',
            examples: [
              'Prefects replaced elected departmental assemblies, turning local government into an efficient hierarchical chain answerable solely to Napoleon.',
            ],
            glossaryPills: [
              { term: 'plebiscite', definition: 'Direct yes/no popular vote used by Napoleon to legitimise constitutional changes and imperial rule.' },
              { term: 'prefects', definition: 'Centrally appointed state officials governing each French département with sweeping administrative authority.' },
            ],
          },
          {
            title: 'Domestic Reforms: Civil Code, Concordat, Finance & Education',
            summary: 'Napoleon’s domestic settlement fused selected revolutionary principles with authoritarian order.',
            bullets: [
              '**Code Napoléon (Civil Code, 1804)**: abolished feudalism, enshrined male legal equality, religious toleration, and property rights (confirming *biens nationaux* sales), yet reinforced patriarchal authority (*paterfamilias*) and restricted women’s divorce and property rights.',
              '**Concordat of 1801**: healed the 1790 Catholic schism with Pope Pius VII — Catholicism recognised as the "religion of the majority of Frenchmen", bishops nominated by Napoleon, and confiscated Church lands permanently accepted.',
              '**Bank of France (1800) & Lycées (1802)**: stabilised the *franc de germinal* (metallic currency lasting until 1914) and trained loyal civil servants and army officers through state secondary schools.',
            ],
            subHeading: 'Heir or Destroyer of the Revolution?',
            subBullets: [
              '**Preserved**: meritocracy ("careers open to talent"), end of feudalism, uniform law, property ownership.',
              '**Betrayed**: destroyed political liberty, press freedom, elections, women’s legal gains, and restored slavery in French Caribbean colonies (1802).',
            ],
            exampleHeading: 'Exam Comparison: Concordat of 1801',
            examples: [
              'By winning peasant Catholic loyalty without returning Church land to the clergy, Napoleon simultaneously satisfied both rural conservatives and bourgeois land buyers.',
            ],
            glossaryPills: [
              { term: 'Code Napoléon', definition: 'Unified 1804 French Civil Code guaranteeing male legal equality and property rights while strengthening paternal authority.' },
              { term: 'Concordat of 1801', definition: 'Agreement between Napoleon and Pope Pius VII healing the revolutionary religious schism on state-controlled terms.' },
            ],
            memoryAid: 'C-C-B-L Domestic Reforms: Civil Code, Concordat, Bank of France, Lycées.',
            commonMistake: 'Describing the Code Napoléon as wholly progressive — examiners always credit acknowledging its severe regression on women’s legal rights and workers’ livret passbooks.',
          },
          {
            title: 'Imperial Overreach & Fall of the Napoleonic Empire (1806–1814)',
            summary: 'Military hegemony after Austerlitz (1805) unravelled through economic warfare, guerrilla attrition, and catastrophic invasion of Russia.',
            bullets: [
              '**Continental System (Berlin Decree, 1806)**: after naval defeat at Trafalgar (1805), Napoleon attempted to bankrupt Britain by banning European trade with Britain; smuggling flourished and European economies suffered.',
              '**Peninsular War (1808–14)**: invading Spain and Portugal to enforce the blockade trapped ~300,000 French troops in the "Spanish Ulcer" against Spanish guerrillas and Wellington’s Anglo-Portuguese forces.',
              '**Russian Campaign (1812) & Sixth Coalition**: Tsar Alexander I exited the Continental System; Napoleon’s 600,000-strong *Grande Armée* lost over 500,000 men to scorched-earth tactics and winter, leading to defeat at Leipzig (1813) and abdication (April 1814).',
            ],
            subHeading: 'Rise of European Nationalism',
            subBullets: [
              'French conscription, taxation, and occupation paradoxically stimulated Prussian military reforms and German/Spanish nationalist resistance.',
            ],
            exampleHeading: 'Strategic Turning Point: 1812–1813',
            examples: [
              'Defeat in Russia destroyed France’s veteran cavalry and forged the unprecedented unity of the Sixth Coalition (Russia, Prussia, Austria, Britain) at Leipzig ("Battle of the Nations").',
            ],
            glossaryPills: [
              { term: 'Continental System', definition: 'Napoleon’s 1806 economic blockade forbidding European states from trading with Britain.' },
            ],
          },
        ],
        checklistPoints: [
          'Explain how Napoleon consolidated personal authority through plebiscites, prefects, censorship, and the Legion of Honour.',
          'Evaluate the extent to which the Civil Code, Concordat, and Lycées preserved or betrayed the French Revolution.',
          'Analyse the combined impact of Britain, the Continental System, the Peninsular War, and the 1812 Russian campaign on Napoleon’s downfall.',
        ],
        mcqs: [
          {
            prompt: 'How did the Concordat of 1801 satisfy BOTH rural Catholics and bourgeois buyers of former Church lands?',
            options: [
              'It restored Catholic worship while confirming that confiscated Church lands (biens nationaux) would not be returned',
              'It returned all confiscated estates to monasteries while cutting rural taxes',
              'It made France officially Protestant under papal oversight',
              'It transferred control of the Bank of France to the Vatican',
            ],
            correctIndex: 0,
            explanation: 'Napoleon healed religious alienation while guaranteeing property security for revolutionary land buyers.',
          },
          {
            prompt: 'Which aspect of the Code Napoléon (1804) MOST clearly contradicted revolutionary ideals of equality?',
            options: [
              'It subordinated women to husbands’ legal control and restricted divorce rights',
              'It abolished seigneurial dues and feudal tithes',
              'It established uniform civil laws across all French départements',
              'It protected private property rights against arbitrary royal seizure',
            ],
            correctIndex: 0,
            explanation: 'While codifying male legal equality and ending feudalism, the Civil Code enshrined patriarchal family authority and curbed women’s legal status.',
          },
          {
            prompt: 'Why did the Continental System (1806) ultimately weaken Napoleon’s own Empire?',
            options: [
              'Enforcing the anti-British blockade dragged France into disastrous invasions of Spain and Russia while alienating European allies',
              'It caused Britain to surrender within six months and destabilised French trade',
              'It disbanded the French army in favour of merchant guilds',
              'It triggered hyperinflation of the assignats in 1807',
            ],
            correctIndex: 0,
            explanation: 'Britain dominated the seas and found alternative global markets, while Napoleon’s attempts to police the blockade sparked the Peninsular War and 1812 invasion of Russia.',
          },
        ],
        multiSelect: {
          prompt: 'Select TWO reforms Napoleon introduced during the Consulate (1799–1804) to strengthen French administration and finances.',
          options: [
            'Creation of the Bank of France (1800) and the stable franc de germinal',
            'Appointment of centrally controlled prefects across every département',
            'Restoration of regional Parlements with veto power over royal taxation',
            'Abolition of state secondary schools in favour of parish charity schools',
          ],
          correctIndices: [0, 1],
          explanation: 'The Bank of France stabilised public credit and currency, while prefects delivered efficient centralised governance.',
        },
        fillBlank: {
          prompt: 'Complete the evaluation of Napoleon’s military and economic strategy.',
          segments: ['Unable to invade Britain after Trafalgar, Napoleon launched the ', ' blockade in 1806, whose enforcement eventually entangled France in the Peninsular War and the catastrophic ', ' of 1812.'],
          wordBank: ['Continental System', 'Russian campaign', 'Concordat', 'Tennis Court Oath'],
          answers: ['Continental System', 'Russian campaign'],
          explanation: 'Both Spain (1808) and Russia (1812) stemmed directly from Napoleon’s determination to close European ports to British trade.',
        },
        flashcards: [
          { front: 'What was Napoleon’s policy of ralliement and amalgame?', backBullets: ['Ralliement won over former royalists/émigrés; amalgame blended ex-nobles and revolutionary elites into a single loyal service class.', 'Reinforced by the Legion of Honour (1802) and imperial titles.'] },
          { front: 'What were the main features of Napoleon’s Lycées (1802)?', backBullets: ['State-funded elite secondary schools with standardised, military-style curriculum.', 'Designed to train loyal civil servants and army officers rather than provide mass primary education.'] },
          { front: 'Why did Napoleon reintroduce slavery in French Caribbean colonies in 1802?', backBullets: ['To revive profitable sugar plantation revenues for the French treasury and appease colonial planters.', 'Triggered Haitian resistance and French defeat in Saint-Domingue.'] },
          { front: 'Why did historians call the Peninsular War (1808–14) the "Spanish Ulcer"?', backBullets: ['Pinned down ~300,000 French troops in constant guerrilla warfare and British-Portuguese campaigns.', 'Drained French manpower, morale, and finances for six years.'] },
          { front: 'How did the 1812 Russian campaign shatter Napoleonic hegemony?', backBullets: ['Scorched-earth retreat, supply collapse, and winter wiped out over 500,000 of the Grande Armée.', 'Encouraged Prussia, Austria, and Russia to unite in the Sixth Coalition and defeat Napoleon at Leipzig (1813).'] },
        ],
        examStimulus: 'Napoleon once declared, "I am the Revolution", yet critics argue his Empire destroyed the very liberties proclaimed in 1789.',
        examParts: [
          {
            label: '(a)',
            prompt: 'Explain two ways in which Napoleon’s domestic reforms preserved key gains of the French Revolution. [4 marks]',
            marks: 4,
            modelAnswer: 'First, the Code Napoléon of 1804 permanently abolished feudal privileges, established uniform legal equality for men, and confirmed property ownership including revolutionary biens nationaux. Second, Napoleon promoted meritocracy ("careers open to talent") through the Lycées and Legion of Honour, allowing capable bourgeois citizens to rise in state administration and the army rather than restricting office by noble birth.',
            markPoints: [
              { description: 'Code Napoléon ending feudalism / confirming male legal equality & property rights', keywords: ['code', 'feudal', 'equality', 'property'] },
              { description: 'Meritocracy ("careers open to talent") via Lycées / administration', keywords: ['meritocracy', 'talent', 'lycées', 'noble'] },
              { description: 'Confirmation of biens nationaux / Concordat security for buyers', keywords: ['biens nationaux', 'ownership', 'bourgeois'] },
              { description: 'Clear link to 1789 revolutionary principles', keywords: ['revolutionary', 'abolished', 'uniform'] },
            ],
          },
          {
            label: '(b)',
            prompt: 'Assess how far Napoleon’s rule between 1799 and 1814 betrayed the principles of the French Revolution. [6 marks]',
            marks: 6,
            modelAnswer: 'In political terms, Napoleon decisively betrayed the 1789 commitment to liberty and representative government: he replaced genuine elections with manipulated plebiscites, centralised authority through appointed prefects, imposed strict press censorship via Fouché’s police, and crowned himself hereditary Emperor in 1804. Socially, the Civil Code rolled back women’s legal rights and Napoleon restored colonial slavery in 1802. Nevertheless, he consolidated core social and civil achievements of the Revolution by eliminating feudalism permanently, codifying uniform law, establishing religious toleration via the Concordat, and securing bourgeois property rights. Overall, Napoleon betrayed political liberty while institutionalising legal and social equality for propertied men.',
            markPoints: [
              { description: 'Betrayal of political liberty (plebiscites, prefects, censorship, hereditary Emperor)', keywords: ['plebiscites', 'prefects', 'censorship', 'emperor'] },
              { description: 'Social regressions (women’s legal rights under Civil Code / colonial slavery)', keywords: ['women', 'slavery', 'civil code'] },
              { description: 'Counter-argument: preservation of anti-feudalism, uniform law, property, toleration', keywords: ['feudalism', 'toleration', 'property', 'concordat'] },
              { description: 'Balanced nuanced judgement separating political liberty from civil/social gains', keywords: ['overall', 'nevertheless', 'liberty', 'equality'] },
            ],
          },
        ],
      },
    ],
  },
  {
    number: 2,
    title: 'AS European Option — Nationalism (1848–71) & The Russian Revolutions (1894–1924)',
    accentColor: '#DC2626',
    cheatSummary: '1848 liberal-nationalist uprisings, Bismarck’s Realpolitik and German unification, Romanov autocracy under Nicholas II, 1905 & 1917 Revolutions, Bolshevik Civil War victory, and Lenin’s NEP.',
    cheatHeading: 'Unification & Russian Revolution Synthesis',
    cheatPoints: [
      '1848 Revolutions initially toppled Metternich and convened the Frankfurt Parliament, yet failed due to liberal-radical splits, nationalist rivalries, and loyal imperial armies.',
      'Bismarck unified Germany through Prussian economic strength (Zollverein), military reform (Roon/Moltke), and three opportunistic wars (Denmark 1864, Austria 1866, France 1870–71).',
      'Tsarism collapsed in February 1917 because WWI military disasters, transport breakdown, bread shortages, and Nicholas II’s personal command alienated elites, soldiers, and Petrograd workers simultaneously.',
      'Lenin’s April Theses ("Peace, Bread, Land"), Provisional Government continuation of war, Kornilov Affair, and Trotsky’s MRC enabled the October 1917 Bolshevik coup; Red unity and central geography won the Civil War (1918–21).',
    ],
    cheatPitfalls: [
      'Do not portray Bismarck as following a rigid 1862 masterplan — modern historians stress opportunistic Realpolitik exploiting Austrian and French blunders alongside Prussian coal/rail dominance.',
      'Clearly separate the spontaneous February 1917 Revolution (overthrowing Tsarism) from the planned October 1917 Bolshevik seizure of power against the Provisional Government.',
      'Explain why Lenin retreated from War Communism to the New Economic Policy (NEP) in 1921: Kronstadt Naval Mutiny and Tambov peasant uprisings threatened Bolshevik survival.',
    ],
    subtopics: [
      {
        id: 'al-hist-2-1',
        code: '2.1',
        slug: '2.1-1848-revolutions-and-german-unification',
        title: '1848 Revolutions, Liberal Nationalism & German Unification (1848–1871)',
        readingMinutes: 13,
        videoTitle: 'Reform, 1848 Revolutions & European Nationalism — Crash Course European History #25',
        youtubeId: '_uKp4FHPjHU',
        videoChannel: 'CrashCourse',
        videoDuration: '14:21',
        courseMatchSummary: '3 of 3 sections match Cambridge International A-Level History (9489 Paper 2)',
        cards: [
          {
            title: 'The 1848 "Springtime of Peoples" & Why It Failed',
            summary: 'Economic slump, harvest failure, and liberal-nationalist aspirations triggered simultaneous revolutions across Europe in 1848, only for conservative monarchies to recover by 1849.',
            bullets: [
              '**Triggers**: 1845–47 potato blight and grain crisis converged with industrial depression and demands for constitutions, press freedom, and national unity in France, the German Confederation, Italy, and the Habsburg Empire.',
              '**Frankfurt Parliament (1848–49)**: elected German liberals debated *Grossdeutschland* (including Austria) vs *Kleindeutschland* (excluding Austria), but lacked an army and collapsed when Prussian King Frederick William IV refused a "crown from the gutter".',
              '**Reasons for conservative survival**: middle-class liberals feared radical urban workers, rival ethnic nationalities (Hungarians, Czechs, Croats) fought one another inside Austria, and imperial armies remained loyal to monarchs.',
            ],
            subHeading: 'Long-Term Legacy of 1848',
            subBullets: [
              'Serfdom was permanently abolished in the Habsburg Empire, and Prussia retained a constitutional parliament (*Landtag*), proving unification would come from state power rather than liberal idealism.',
            ],
            exampleHeading: 'Case example: Austria’s Counter-Revolution (1848–49)',
            examples: [
              'Habsburg generals Windischgrätz and Radetzky crushed Prague, Vienna, and Piedmont-Sardinia, while Russian Tsar Nicholas I’s troops defeated Hungarian nationalists in 1849.',
            ],
            glossaryPills: [
              { term: 'Kleindeutschland', definition: 'The "Little Germany" unification model led by Prussia that excluded the multi-ethnic Austrian Empire.' },
              { term: 'Zollverein', definition: 'Prussian-led German customs union (1834) eliminating internal tariffs and integrating German economies without Austria.' },
            ],
          },
          {
            title: 'Prussian Economic Ascendancy & Bismarck’s Realpolitik (1862–1871)',
            summary: 'Prussia’s industrial lead through the Zollverein and railway network provided the material foundation for Otto von Bismarck’s pragmatic diplomacy.',
            bullets: [
              '**Economic & military foundation**: Ruhr coal/steel output, railway density, and the *Zollverein* gave Prussia decisive industrial superiority over agrarian Austria; Albrecht von Roon and Helmuth von Moltke modernised the Prussian army with breech-loading needle guns.',
              '**Bismarck’s Realpolitik**: appointed Prussian Minister-President in 1862 ("iron and blood"), Bismarck prioritised Prussian state interests over ideology, exploiting diplomatic openings rather than following a fixed blueprint.',
              '**Three decisive wars**: Danish War (1864, Schleswig-Holstein dispute), Austro-Prussian Seven Weeks’ War (1866, decisive victory at Königgrätz/Sadowa → North German Confederation), and Franco-Prussian War (1870–71, Ems Telegram, Sedan → German Empire proclaimed at Versailles, Jan 1871).',
            ],
            subHeading: 'Comparing Bismarck vs Cavour in Italy',
            subBullets: [
              'Like Bismarck, Piedmont’s Count Cavour harnessed economic modernisation, foreign alliances (Napoleon III at Plombières 1858), and opportunism (co-opting Garibaldi’s Thousand in 1860) to unify Italy under conservative monarchy.',
            ],
            exampleHeading: 'Diplomatic Catalyst: The Ems Telegram (July 1870)',
            examples: [
              'Bismarck edited King Wilhelm I’s report of meeting French ambassador Benedetti to look insulting, provoking Napoleon III into declaring war so southern German states rallied to Prussia as the "defender".',
            ],
            glossaryPills: [
              { term: 'Realpolitik', definition: 'Pragmatic power politics prioritising concrete national interest and military-diplomatic leverage over abstract ideology.' },
              { term: 'Ems Telegram', definition: 'July 1870 dispatch edited by Bismarck to provoke France into declaring war on Prussia, uniting southern German states.' },
            ],
            memoryAid: 'Three Wars of German Unification: D-A-F (Denmark 1864, Austria 1866, France 1870)!',
            commonMistake: 'Crediting Bismarck alone for German unification — Cambridge top-band answers integrate the Zollverein, railways, Moltke’s military reforms, and Austrian/French diplomatic errors.',
          },
          {
            title: 'Historiographical Debate: "Coal and Iron" vs "Iron and Blood"',
            summary: 'John Maynard Keynes famously remarked that the German Empire was built more truly on "coal and iron" than on "blood and iron".',
            bullets: [
              '**Intentionalist / Bismarck-centred view**: highlights Bismarck’s diplomatic mastery in isolating Denmark, Austria, and France sequentially so no hostile European coalition formed.',
              '**Structuralist view (Keynes, Bohme)**: emphasises Prussian industrial growth, *Zollverein* economic integration, and Moltke’s railway mobilisation as decisive prerequisites.',
              '**Synthesis**: economic and military superiority supplied the weapons, while Bismarck’s diplomatic agility ensured Prussia never fought two great powers simultaneously.',
            ],
            subHeading: 'Geopolitical Consequence of 1871',
            subBullets: [
              'Annexing Alsace-Lorraine created enduring French *revanchism* and shifted Europe’s balance of power toward a powerful new German Reich in Central Europe.',
            ],
            exampleHeading: 'Treaty of Frankfurt (May 1871)',
            examples: [
              'Imposed a 5-billion-franc indemnity and ceded Alsace-Lorraine to Germany, permanently poisoning Franco-German relations before 1914.',
            ],
            glossaryPills: [
              { term: 'North German Confederation', definition: 'Prussian-dominated federal state created after the 1866 defeat of Austria, unifying German states north of the River Main.' },
            ],
          },
        ],
        checklistPoints: [
          'Explain why the 1848 Revolutions initially spread rapidly yet failed to achieve liberal unification by 1849.',
          'Analyse the roles of the Zollverein, military reforms, and Bismarck’s Realpolitik across 1864, 1866, and 1870–71.',
          'Evaluate the relative importance of economic strength ("coal and iron") versus Bismarck’s diplomacy in German unification.',
        ],
        mcqs: [
          {
            prompt: 'Why did the Frankfurt Parliament (1848–49) fail to unify Germany on a liberal basis?',
            options: [
              'It lacked independent military power, divided over Grossdeutschland vs Kleindeutschland, and Frederick William IV rejected its crown',
              'Bismarck dissolved it using Russian troops in May 1848',
              'France annexed Bavaria before the delegates could vote',
              'It immediately adopted universal suffrage and abolished private property',
            ],
            correctIndex: 0,
            explanation: 'Without armed backing and divided between liberals, radicals, and Grossdeutsch/Kleindeutsch factions, the Parliament collapsed when Prussia rejected its offer.',
          },
          {
            prompt: 'What was the decisive strategic outcome of Prussia’s victory over Austria at Königgrätz (Sadowa) in 1866?',
            options: [
              'Austria was permanently excluded from German affairs and Prussia formed the North German Confederation',
              'Prussia annexed Vienna and dissolved the Habsburg Empire',
              'France immediately ceded Alsace-Lorraine to Prussia',
              'Russia formed a military alliance with Denmark',
            ],
            correctIndex: 0,
            explanation: 'Bismarck deliberately offered Austria lenient peace terms (Treaty of Prague) so Vienna stayed neutral during the 1870 war with France.',
          },
          {
            prompt: 'Why did John Maynard Keynes argue German unification owed more to "coal and iron" than to "blood and iron"?',
            options: [
              'Prussia’s Zollverein customs union, Ruhr industry, and railways created decisive economic and logistical dominance over Austria',
              'Bismarck never fought any wars to unify Germany',
              'Prussia lacked an army until 1871',
              'Coal miners led the 1848 Frankfurt Parliament',
            ],
            correctIndex: 0,
            explanation: 'Economic modernisation through the Zollverein and railway infrastructure enabled Moltke’s rapid mobilisation and bound German states commercially to Prussia.',
          },
        ],
        multiSelect: {
          prompt: 'Select TWO reasons why Bismarck’s diplomacy succeeded in isolating France in 1870.',
          options: [
            'Lenient peace terms to Austria in 1866 kept Vienna neutral in 1870',
            'Editing the Ems Telegram provoked Napoleon III into declaring war, making France appear the aggressor',
            'Britain signed a formal military alliance sending troops to Berlin',
            'Russia invaded Paris in June 1870',
          ],
          correctIndices: [0, 1],
          explanation: 'Bismarck prevented Austro-French cooperation while trapping France into appearing the aggressor, activating southern German defence treaties.',
        },
        fillBlank: {
          prompt: 'Complete the summary of Prussian economic and diplomatic leadership in German unification.',
          segments: ['The Prussian-led ', ' customs union economically integrated German states without Austria, while Bismarck’s pragmatic ', ' isolated rivals sequentially between 1864 and 1871.'],
          wordBank: ['Zollverein', 'Realpolitik', 'Concordat', 'Continental System'],
          answers: ['Zollverein', 'Realpolitik'],
          explanation: 'Economic integration via the Zollverein and diplomatic pragmatism (Realpolitik) reinforced each other to achieve Kleindeutschland.',
        },
        flashcards: [
          { front: 'What was the difference between Grossdeutschland and Kleindeutschland?', backBullets: ['Grossdeutschland included German-speaking Austria; Kleindeutschland excluded Austria under Prussian leadership.', 'Kleindeutschland triumphed in 1866–71.'] },
          { front: 'How did Prussian military reforms under Roon and Moltke help unify Germany?', backBullets: ['Expanded army size, lengthened service, introduced breech-loading needle guns and General Staff rail mobilisation.', 'Decisively outmanoeuvred Austria at Königgrätz (1866) and France at Sedan (1870).'] },
          { front: 'Why did Bismarck grant Austria lenient peace terms in the Treaty of Prague (1866)?', backBullets: ['To avoid humiliating Austria and prevent a vengeful Austro-French alliance during future conflict with France.', 'Secured Prussian control of northern Germany without overreaching.'] },
          { front: 'How did the Ems Telegram (July 1870) serve Bismarck’s aims?', backBullets: ['Edited Wilhelm I’s dispatch to provoke French honour into declaring war first.', 'Triggered mutual-defence treaties bringing Catholic southern German states alongside Prussia.'] },
          { front: 'Why did middle-class liberals lose momentum during the 1848 Revolutions?', backBullets: ['Fear of radical working-class socialism drove bourgeois liberals back toward conservative order.', 'Divisions among rival nationalities allowed royal armies to restore authority.'] },
        ],
        examStimulus: 'Between 1862 and 1871, Prussia transformed the fragmented German Confederation into the unified German Empire.',
        examParts: [
          {
            label: '(a)',
            prompt: 'Explain two reasons why the 1848 Revolutions failed to achieve German unification. [4 marks]',
            marks: 4,
            modelAnswer: 'First, the Frankfurt Parliament lacked its own army or tax authority and divided bitterly over Grossdeutschland versus Kleindeutschland, leaving it helpless when Prussian King Frederick William IV refused its offer of an imperial crown. Second, middle-class liberals feared working-class radicalism and urban unrest, allowing conservative monarchs and loyal Prussian and Austrian armies to crush revolutionary gains by 1849.',
            markPoints: [
              { description: 'Weakness/divisions of Frankfurt Parliament (no army, Grossdeutsch/Kleindeutsch, rejected crown)', keywords: ['frankfurt', 'army', 'kleindeutschland', 'crown'] },
              { description: 'Split between middle-class liberals and radical workers', keywords: ['liberals', 'radical', 'workers', 'feared'] },
              { description: 'Loyalty of royal/imperial armies enabling counter-revolution', keywords: ['loyal', 'armies', 'conservative', 'monarchs'] },
              { description: 'Clear explanation linking causes to failure by 1849', keywords: ['failed', 'helpless', 'crush'] },
            ],
          },
          {
            label: '(b)',
            prompt: 'Assess how far Otto von Bismarck’s diplomacy was the primary cause of German unification by 1871. [6 marks]',
            marks: 6,
            modelAnswer: 'Bismarck’s pragmatic Realpolitik was vital because he ensured Prussia never faced a multi-power coalition: he secured Russian neutrality, granted lenient peace to Austria after Königgrätz in 1866 so Vienna stayed out in 1870, and used the Ems Telegram to make France appear the aggressor so southern German states joined Prussia. However, diplomacy alone could not have conquered Austria and France without Prussia’s structural advantages: the Zollverein bound German states economically to Berlin, Ruhr coal and railway expansion outpaced Austria, and Roon and Moltke’s military reforms delivered swift battlefield victories at Sadowa and Sedan. Ultimately, economic and military strength created the necessary capability for unification, while Bismarck’s diplomacy provided the decisive timing and international isolation of Prussia’s rivals.',
            markPoints: [
              { description: 'Bismarck’s Realpolitik isolating rivals (1866 leniency, Ems Telegram, southern states)', keywords: ['realpolitik', 'lenient', 'ems telegram', 'aggressor'] },
              { description: 'Economic factors (Zollverein, Ruhr industry, railways)', keywords: ['zollverein', 'coal', 'railway', 'economically'] },
              { description: 'Military reforms (Roon, Moltke, Sadowa/Sedan victories)', keywords: ['roon', 'moltke', 'military', 'sedan'] },
              { description: 'Sustained judgement balancing structural capability vs diplomatic timing', keywords: ['however', 'ultimately', 'capability', 'diplomacy'] },
            ],
          },
        ],
      },
      {
        id: 'al-hist-2-2',
        code: '2.2',
        slug: '2.2-tsarist-russia-1905-and-collapse-of-romanov-rule',
        title: 'Tsarist Russia, 1905 & The Collapse of Romanov Rule (1894–1917)',
        readingMinutes: 13,
        videoTitle: 'Russian Revolution & Collapse of Tsarism — Crash Course European History #35',
        youtubeId: 'U6KR4cLLVzQ',
        videoChannel: 'CrashCourse',
        videoDuration: '14:40',
        courseMatchSummary: '3 of 3 sections match Cambridge International A-Level History (9489 Paper 2)',
        cards: [
          {
            title: 'Autocracy, Witte’s Industrialisation & The 1905 Revolution',
            summary: 'Rapid state-directed industrialisation collided with rigid Romanov autocracy, peasant land hunger, and military defeat by Japan.',
            bullets: [
              '**Witte’s Great Spurt (1892–1903)**: foreign loans, gold standard, and Trans-Siberian Railway doubled industrial output, yet created overcrowded slums, low wages, and heavy indirect peasant taxation.',
              '**1905 Revolution**: humiliating Russo-Japanese War defeats (Tsushima, Port Arthur) and **Bloody Sunday** (January 1905, troops firing on Father Gapon’s peaceful march) triggered general strikes, peasant land seizures, and the Potemkin mutiny.',
              '**Why Tsarism survived 1905**: the **October Manifesto** split liberals (Octobrists/Kadets) from workers by promising an elected **Duma**, peace with Japan freed loyal troops to crush the St Petersburg/Moscow Soviets, and the **Fundamental Laws (1906)** restored Tsar Nicholas II’s veto and Article 87 decree power.',
            ],
            subHeading: 'Stolypin’s "Wager on the Strong" (1906–1911)',
            subBullets: [
              'Prime Minister Stolypin combined ruthless repression ("Stolypin’s necktie" gallows) with agrarian reforms letting peasants leave the *mir* commune to create prosperous conservative *kulak* farmers — cut short by his 1911 assassination and WWI.',
            ],
            exampleHeading: 'Historiographical Debate: Was Tsarism Stabilising by 1914?',
            examples: [
              '**Optimists** cite growing grain output, rising literacy, and Duma cooperation; **Pessimists** highlight the 1912 Lena Goldfields massacre, rising 1914 Petrograd strikes, and Nicholas II’s refusal to share real power.',
            ],
            glossaryPills: [
              { term: 'October Manifesto', definition: 'Nicholas II’s October 1905 concession promising civil liberties and an elected legislative Duma to divide revolutionary opposition.' },
              { term: 'Duma', definition: 'Elected Russian parliamentary assembly created after 1905 whose authority was steadily curtailed by the Fundamental Laws.' },
            ],
          },
          {
            title: 'Impact of World War I on Russia (1914–1917)',
            summary: 'Total war overwhelmed Russia’s transport, finances, and political leadership, turning patriotic enthusiasm into universal disillusionment.',
            bullets: [
              '**Military catastrophe**: early defeats at Tannenberg and Masurian Lakes (1914) and the 1915 Great Retreat caused ~1.7 million Russian deaths and massive shell shortages.',
              '**Nicholas II’s fatal blunder (August 1915)**: assuming personal command at *Stavka* made the Tsar personally blamed for every defeat while leaving domestic rule to German-born Tsarina Alexandra and the notorious mystic **Rasputin**, alienating even conservative nobles and the Progressive Bloc.',
              '**Home-front breakdown**: railway prioritisation of the front left food rotting in sidings while Petrograd and Moscow suffered ~300% inflation, fuel shortages, and freezing bread queues by winter 1916–17.',
            ],
            subHeading: 'Why WWI Exposed Structural Weaknesses',
            subBullets: [
              'Russia actually increased shell output by 1916 (Brusilov Offensive), showing political legitimacy and urban distribution — not munitions alone — broke the regime.',
            ],
            exampleHeading: 'Elite Defection: The Progressive Bloc (1915)',
            examples: [
              'Moderate Duma deputies begged Nicholas II for a "ministry of public confidence"; his flat refusal convinced loyal elites that the autocrat himself was the chief obstacle to winning the war.',
            ],
            glossaryPills: [
              { term: 'Progressive Bloc', definition: 'Coalition of moderate Duma deputies formed in 1915 demanding competent constitutional ministers to manage Russia’s war effort.' },
              { term: 'Stavka', definition: 'Imperial Russian army high command headquarters where Nicholas II assumed personal military command in August 1915.' },
            ],
            memoryAid: 'Why 1905 Survived vs 1917 Fell: In 1905 the Army stayed Loyal & War Ended; in 1917 the Army Mutinied & War Dragged On!',
            commonMistake: 'Blaming Rasputin alone for the February 1917 Revolution — Rasputin damaged elite faith in the Romanovs, but mass overthrow required bread famine and Petrograd garrison mutiny.',
          },
          {
            title: 'The February 1917 Revolution & Dual Power',
            summary: 'Spontaneous International Women’s Day bread protests escalated into general strike and military mutiny, ending 304 years of Romanov rule in eight days.',
            bullets: [
              '**Sequence of collapse (23 Feb–2 Mar 1917 Old Style)**: women textile workers marched for bread → Putilov factory strikers joined (~200,000 in streets) → Nicholas II ordered troops to fire → Volynsky and Pavlovsky guards mutinied on 27 February.',
              '**Abdication (2 March 1917)**: army generals (Alekseev, Ruzsky) and Duma leaders advised Nicholas II that only abdication could preserve the war effort; Grand Duke Michael refused the throne.',
              '**Dual Power**: authority split uneasily between the unelected liberal **Provisional Government** (formal legitimacy) and the elected **Petrograd Soviet** of Workers’ and Soldiers’ Deputies, whose **Order No. 1** gave the Soviet effective control over the military.',
            ],
            subHeading: 'Role of Revolutionary Parties in February',
            subBullets: [
              'Neither Lenin (in Swiss exile) nor the Bolsheviks organised February 1917; it erupted from below through hunger, war-weariness, and garrison defection.',
            ],
            exampleHeading: 'Petrograd Soviet Order No. 1 (1 March 1917)',
            examples: [
              'Instructed soldiers to obey Provisional Government orders only when they did not contradict the Soviet, crippling the government’s coercive power from day one.',
            ],
            glossaryPills: [
              { term: 'Dual Power', definition: 'Divided political authority in Russia (Feb–Oct 1917) shared uneasily between the Provisional Government and the Petrograd Soviet.' },
            ],
          },
        ],
        checklistPoints: [
          'Explain how the October Manifesto, loyal troops, and Fundamental Laws enabled Tsarism to survive 1905.',
          'Assess the military, economic, and political impact of World War I on Nicholas II’s autocracy.',
          'Contrast why Tsarism survived 1905 yet collapsed rapidly in the spontaneous February 1917 Revolution.',
        ],
        mcqs: [
          {
            prompt: 'Why did Nicholas II survive the 1905 Revolution despite nationwide strikes and mutinies?',
            options: [
              'The October Manifesto split liberals from workers, and ending the Japanese war freed loyal troops to crush urban uprisings',
              'Britain and France sent 200,000 troops to garrison St Petersburg',
              'Nicholas II abdicated in favour of the Duma in December 1905',
              'Peasants voluntarily handed over their land to urban factory owners',
            ],
            correctIndex: 0,
            explanation: 'Concessions divided moderate reformers from radicals, while the bulk of the imperial army remained loyal after the Treaty of Portsmouth.',
          },
          {
            prompt: 'What was the chief political danger of Nicholas II taking personal military command at Stavka in August 1915?',
            options: [
              'It tied the Tsar directly to military defeats and left domestic government under the unpopular Tsarina Alexandra and Rasputin',
              'It led to immediate Russian withdrawal from World War I',
              'It transferred all military authority to the Bolshevik Party',
              'It forced the dissolution of the Orthodox Church',
            ],
            correctIndex: 0,
            explanation: 'Personal command stripped away ministerial scapegoats while "ministerial leapfrogging" under Alexandra and Rasputin alienated conservative elites.',
          },
          {
            prompt: 'Which event turned the February 1917 Petrograd bread protests into the decisive overthrow of Tsarism?',
            options: [
              'The Petrograd garrison regiments mutinied and joined the demonstrators on 27 February',
              'Lenin returned from Switzerland to lead the storming of the Winter Palace in February',
              'Germany captured Moscow in January 1917',
              'Stolypin ordered the Duma to declare a republic',
            ],
            correctIndex: 0,
            explanation: 'Unlike 1905, the military refused to defend the autocracy; once garrison regiments mutinied and top generals withdrew support, Nicholas II had to abdicate.',
          },
        ],
        multiSelect: {
          prompt: 'Select TWO consequences of Petrograd Soviet Order No. 1 (1 March 1917).',
          options: [
            'Soldiers were instructed to obey Provisional Government directives only if approved by the Soviet',
            'It entrenched "Dual Power", denying the Provisional Government reliable military control',
            'It immediately signed the Treaty of Brest-Litovsk with Germany',
            'It restored Nicholas II as constitutional commander-in-chief',
          ],
          correctIndices: [0, 1],
          explanation: 'Order No. 1 gave real coercive leverage to the Petrograd Soviet while formal legal responsibility sat with the Provisional Government.',
        },
        fillBlank: {
          prompt: 'Complete the comparison of 1905 and 1917 in Russia.',
          segments: ['After surviving 1905 through the ', ', Nicholas II fatally undermined his regime in 1915 by taking personal command at ', ', leaving domestic rule to Alexandra and Rasputin.'],
          wordBank: ['October Manifesto', 'Stavka', 'April Theses', 'Dual Power'],
          answers: ['October Manifesto', 'Stavka'],
          explanation: 'While concessions saved Nicholas in 1905, wartime military failures and political isolation at Stavka doomed him in 1917.',
        },
        flashcards: [
          { front: 'What was Sergei Witte’s "Great Spurt" (1892–1903)?', backBullets: ['State-led industrialisation funded by foreign loans, tariffs, and grain exports.', 'Built railways and heavy industry rapidly, but created urban squalor and peasant tax resentment.'] },
          { front: 'How did the Fundamental Laws (April 1906) limit the October Manifesto?', backBullets: ['Reaffirmed Nicholas II’s "Supreme Autocratic Power", veto over Duma laws, and Article 87 emergency decrees.', 'Enabled Stolypin to rig the 1907 electoral franchise for a conservative Third Duma.'] },
          { front: 'What were Stolypin’s agrarian reforms ("wager on the strong")?', backBullets: ['Allowed peasants to exit the mir commune and consolidate private holdings.', 'Aimed to create a loyal conservative kulak class, though only ~10% consolidated land by 1914.'] },
          { front: 'How did WWI shatter Russia’s home-front economy by winter 1916–17?', backBullets: ['Conscription drained farm labour; railways prioritised troops over urban grain.', 'Inflation surged ~300%, triggering freezing bread queues in Petrograd.'] },
          { front: 'What was "Dual Power" after February 1917?', backBullets: ['Provisional Government held official authority without popular mandate.', 'Petrograd Soviet commanded worker and soldier loyalty (Order No. 1) without formal governmental responsibility.'] },
        ],
        examStimulus: 'Tsar Nicholas II survived the revolutionary upheaval of 1905, yet abdicated within eight days during the February 1917 crisis.',
        examParts: [
          {
            label: '(a)',
            prompt: 'Explain two reasons why Tsar Nicholas II survived the 1905 Revolution. [4 marks]',
            marks: 4,
            modelAnswer: 'First, the October Manifesto promised civil liberties and an elected Duma, successfully splitting moderate liberals like the Octobrists away from radical workers and peasants. Second, ending the Russo-Japanese War allowed the government to bring back loyal army units to suppress the St Petersburg and Moscow Soviets by force.',
            markPoints: [
              { description: 'October Manifesto / Duma dividing moderate liberals from radicals', keywords: ['october manifesto', 'duma', 'liberals', 'split'] },
              { description: 'Loyalty of the army returning after peace with Japan', keywords: ['loyal', 'army', 'japanese', 'suppress'] },
              { description: 'Suppression of urban Soviets / lack of unified opposition', keywords: ['soviets', 'force', 'workers'] },
              { description: 'Clear link explaining survival of Romanov rule', keywords: ['moderate', 'promised', 'troops'] },
            ],
          },
          {
            label: '(b)',
            prompt: 'How far was World War I solely responsible for the collapse of Tsarism in February 1917? [6 marks]',
            marks: 6,
            modelAnswer: 'World War I was the decisive catalyst because catastrophic defeats, transport breakdown, and ~300% inflation provoked severe Petrograd bread shortages, while Nicholas II’s decision to take personal command at Stavka linked him directly to military failure and left domestic rule to Alexandra and Rasputin, alienating elites and triggering the Petrograd garrison mutiny. However, deep pre-1914 structural tensions made the regime fragile even before war: rapid industrialisation had created militant urban workers, peasant land hunger remained unresolved despite Stolypin’s reforms, and Nicholas II’s refusal to cooperate genuinely with the Duma blocked constitutional modernisation. Therefore, pre-war autocratic inflexibility created severe underlying vulnerability, yet without the intolerable stresses of total war Tsarism would likely not have collapsed in 1917.',
            markPoints: [
              { description: 'WWI catalyst (defeats, inflation, bread shortages, Stavka/Alexandra/Rasputin, garrison mutiny)', keywords: ['inflation', 'bread', 'stavka', 'mutiny'] },
              { description: 'Pre-1914 structural tensions (industrial unrest, peasant land hunger, Duma conflict)', keywords: ['industrial', 'peasant', 'duma', 'stolypin'] },
              { description: 'Role of elite alienation alongside mass uprising', keywords: ['elites', 'alexandra', 'rasputin', 'autocratic'] },
              { description: 'Balanced final judgement weighing catalyst vs long-term vulnerability', keywords: ['however', 'therefore', 'catalyst', 'vulnerability'] },
            ],
          },
        ],
      },
      {
        id: 'al-hist-2-3',
        code: '2.3',
        slug: '2.3-bolshevik-seizure-civil-war-and-nep',
        title: 'Bolshevik Seizure of Power, Civil War & Lenin’s NEP (1917–1924)',
        readingMinutes: 14,
        videoTitle: 'Bolshevik October Revolution, Civil War & Lenin’s USSR',
        youtubeId: 'diZ0yKMm4HA',
        videoChannel: 'Heimler\'s History',
        videoDuration: '10:35',
        courseMatchSummary: '3 of 3 sections match Cambridge International A-Level History (9489 Paper 2)',
        cards: [
          {
            title: 'Failure of the Provisional Government & October 1917',
            summary: 'Continuing an unwinnable war and delaying land reform destroyed Provisional Government authority, opening the door for Lenin and Trotsky.',
            bullets: [
              '**Fatal errors of the Provisional Government**: insisted on continuing WWI (disastrous June 1917 Kerensky Offensive) to honour Allied loans and postponed peasant land redistribution until an elected Constituent Assembly.',
              '**Lenin’s April Theses (April 1917)**: broke with moderate socialists by calling for *"Peace, Bread, Land"* and *"All Power to the Soviets"*, making the Bolsheviks the sole anti-war party.',
              '**Kornilov Affair (August 1917) & October Coup (25–26 Oct)**: Kerensky armed the Bolshevik Red Guards to stop General Kornilov’s right-wing coup, restoring Bolshevik credibility; Leon Trotsky’s Military Revolutionary Committee (MRC) then seized Petrograd’s bridges, telegraph offices, and the Winter Palace almost bloodlessly.',
            ],
            subHeading: 'Consolidation of One-Party Rule (1917–1918)',
            subBullets: [
              'Initial populist decrees (Decree on Peace, Decree on Land) followed by dissolving the SR-dominated **Constituent Assembly** (January 1918), creating the **Cheka** secret police, and signing the harsh **Treaty of Brest-Litovsk** (March 1918, ceding a third of European Russia’s population and farmland to Germany).',
            ],
            exampleHeading: 'Historiographical Debate: Coup d’État or Popular Revolution?',
            examples: [
              '**Liberal/Pipes view**: emphasises a disciplined conspiratorial coup by a tiny vanguard; **Revisionist/Figes/Fitzpatrick view**: stresses genuine factory-committee and soldier radicalisation that left the Provisional Government empty of defenders.',
            ],
            glossaryPills: [
              { term: 'April Theses', definition: 'Lenin’s April 1917 programme demanding immediate withdrawal from WWI, land to peasants, and transfer of power to the Soviets.' },
              { term: 'Treaty of Brest-Litovsk', definition: 'March 1918 peace treaty exiting Russia from WWI at the cost of massive western territory and resources to Germany.' },
            ],
          },
          {
            title: 'The Russian Civil War (1918–1921) & War Communism',
            summary: 'Superior unity, central geography, Trotsky’s Red Army discipline, and ruthless War Communism secured Bolshevik victory against divided White armies.',
            bullets: [
              '**Red advantages**: controlled Russia’s central heartland (Moscow–Petrograd railways, armament factories, dense population), unified ideological leadership under Lenin, and Trotsky’s strict Red Army discipline (conscription, ex-Tsarist officers watched by political commissars).',
              '**White weaknesses**: geographically scattered (Kolchak in Siberia, Denikin/Wrangel in south, Yudenich in northwest), politically divided between monarchists and liberals, alienated peasants by threatening to return estates, and suffered inconsistent Allied intervention.',
              '**War Communism & Red Terror**: nationalised industry, banned private trade, and deployed armed *prodrazvyorstka* grain-requisitioning squads alongside Cheka executions (including the Romanov family, July 1918) — winning the war while collapsing industrial output and triggering the 1921 famine (~5 million deaths).',
            ],
            subHeading: 'Peasant "Green" Armies & National Minorities',
            subBullets: [
              'Most peasants despised both Red grain squads and White landlords, yet feared White restoration of gentry estates slightly more.',
            ],
            exampleHeading: 'Military Leadership: Trotsky’s Armoured Train',
            examples: [
              'Trotsky transformed undisciplined Red Guards into a 5-million-strong Red Army, personally rushing supplies and morale to collapsing fronts.',
            ],
            glossaryPills: [
              { term: 'War Communism', definition: 'Emergency 1918–21 Bolshevik economic system enforcing grain requisitioning, state nationalisation, and ban on private trade.' },
              { term: 'Cheka', definition: 'Bolshevik secret police founded in December 1917 under Felix Dzerzhinsky to eliminate counter-revolutionary opposition.' },
            ],
            memoryAid: 'Red Victory C.U.T.: Central geography/railways, Unified command, Trotsky’s Red Army discipline!',
            commonMistake: 'Assuming War Communism was purely emergency pragmatism — many Bolsheviks initially celebrated abolishing money and private markets as an ideological leap into socialism.',
          },
          {
            title: 'Kronstadt Mutiny & Lenin’s New Economic Policy (1921–1924)',
            summary: 'Facing nationwide revolt after winning the Civil War, Lenin executed a tactical economic retreat while tightening single-party political control.',
            bullets: [
              '**Crisis of 1921**: the Tambov peasant uprising and the **Kronstadt Naval Mutiny** (March 1921 — sailors once praised as the "pride of the revolution" demanding *"Soviets without Bolsheviks"*) shocked Lenin into abandoning War Communism.',
              '**New Economic Policy (NEP, March 1921)**: replaced grain requisitioning with a fixed tax-in-kind (*prodnalog*), legalised private retail trade and small workshops (*Nepmen*), while keeping the "commanding heights" (heavy industry, banks, railways, foreign trade) state-owned.',
              '**Political tightening**: at the exact same 10th Party Congress (1921), Lenin passed the **Ban on Factions**, outlawing organised internal party dissent and paving the institutional road for Stalin’s future dictatorship.',
            ],
            subHeading: 'Economic Recovery vs "Scissors Crisis"',
            subBullets: [
              'By 1926 agricultural and industrial output recovered near 1913 levels, though ideologues resented wealthy *Nepmen* and *kulaks* and feared slow heavy-industry growth.',
            ],
            exampleHeading: 'Lenin’s Tactical Formula',
            examples: [
              'Lenin described the NEP as "one step backward to take two steps forward" — relaxing economic coercion only while consolidating absolute Bolshevik political monopoly.',
            ],
            glossaryPills: [
              { term: 'New Economic Policy (NEP)', definition: 'Lenin’s 1921 tactical mixed economy restoring private peasant grain sales and small business while keeping heavy industry state-owned.' },
              { term: 'Ban on Factions', definition: '1921 10th Party Congress decree prohibiting organised opposition groups inside the Communist Party.' },
            ],
          },
        ],
        checklistPoints: [
          'Explain how Provisional Government mistakes, Lenin’s April Theses, and the Kornilov Affair enabled the October 1917 seizure.',
          'Compare Red strengths and White weaknesses to explain Bolshevik victory in the Russian Civil War (1918–21).',
          'Evaluate the causes, economic results, and political paradox of Lenin’s shift from War Communism to the NEP in 1921.',
        ],
        mcqs: [
          {
            prompt: 'How did the Kornilov Affair (August 1917) directly accelerate the Bolshevik seizure of power?',
            options: [
              'Kerensky armed Bolshevik Red Guards to defend Petrograd, restoring Bolshevik popularity and weapons right before October',
              'General Kornilov successfully established a constitutional monarchy',
              'It forced the Bolsheviks to merge permanently with the Kadets',
              'It led Germany to surrender to Russia in September 1917',
            ],
            correctIndex: 0,
            explanation: 'Bolsheviks emerged as the saviours of the Revolution, winning majorities in both the Petrograd and Moscow Soviets by September 1917.',
          },
          {
            prompt: 'Which combination of factors BEST explains why the Reds defeated the Whites in the Russian Civil War?',
            options: [
              'Central railway/industrial geography, unified leadership, Trotsky’s disciplined Red Army, and White political disunity',
              'Massive financial aid and combat divisions provided to the Reds by Britain and France',
              'Unanimous peasant enthusiasm for forced grain requisitioning under War Communism',
              'Immediate economic prosperity achieved by abolishing all money in 1919',
            ],
            correctIndex: 0,
            explanation: 'Internal lines of communication, ideological unity, and military discipline outweighed White armies that were scattered and deeply divided.',
          },
          {
            prompt: 'Which crisis in March 1921 finally convinced Lenin to replace War Communism with the New Economic Policy (NEP)?',
            options: [
              'The Kronstadt Naval Mutiny alongside widespread peasant revolts such as Tambov',
              'A German invasion of Moscow during World War I',
              'The abdication of Tsar Nicholas II',
              'The assassination of Sergei Witte',
            ],
            correctIndex: 0,
            explanation: 'When loyal revolutionary sailors at Kronstadt demanded "Soviets without Bolsheviks", Lenin recognised War Communism threatened regime survival.',
          },
        ],
        multiSelect: {
          prompt: 'Select TWO core features introduced by the 10th Party Congress in March 1921.',
          options: [
            'Replacement of forced grain requisitioning with a fixed tax-in-kind and legalised private trade (NEP)',
            'The Ban on Factions outlawing organised internal opposition within the Communist Party',
            'Multi-party free elections for a restored Constituent Assembly',
            'Privatisation of heavy steelworks, banks, and national railways',
          ],
          correctIndices: [0, 1],
          explanation: 'Lenin coupled economic liberalisation (NEP) with stricter political authoritarianism (Ban on Factions) to preserve party monopoly.',
        },
        fillBlank: {
          prompt: 'Complete the timeline of Bolshevik consolidation from 1917 to 1921.',
          segments: ['Lenin won mass anti-war support through his ', ' of April 1917, won the Civil War under harsh ', ', and stabilised the economy via the NEP in 1921.'],
          wordBank: ['April Theses', 'War Communism', 'October Manifesto', 'Concordat'],
          answers: ['April Theses', 'War Communism'],
          explanation: 'Lenin shifted pragmatically from revolutionary agitation (April Theses) to emergency mobilisation (War Communism) and tactical mixed-economy retreat (NEP).',
        },
        flashcards: [
          { front: 'Why did the Provisional Government lose popular support by autumn 1917?', backBullets: ['Continued fighting WWI (disastrous June Offensive).', 'Delayed peasant land redistribution and failed to halt urban food inflation.'] },
          { front: 'Why did Lenin sign the harsh Treaty of Brest-Litovsk (March 1918)?', backBullets: ['Fulfilled his promise of peace to war-weary soldiers and secured breathing space to defend Bolshevik rule internally.', 'Believed imminent European socialist revolutions would overturn the treaty.'] },
          { front: 'What was War Communism’s prodrazvyorstka?', backBullets: ['Armed grain requisitioning taking peasant surpluses to feed the Red Army and cities.', 'Sparked peasant resistance, reduced sowing, and worsened the 1921 famine.'] },
          { front: 'What were the "commanding heights" kept under state control during the NEP?', backBullets: ['Heavy industry, banking, railways, and foreign trade remained nationalised.', 'Small workshops, retail trade, and surplus peasant grain sales reopened to private enterprise.'] },
          { front: 'Why was the 1921 Ban on Factions so important for Soviet history?', backBullets: ['Outlawed organised internal policy groups inside the Communist Party.', 'Later allowed Stalin to label rivals (Trotsky, Zinoviev, Bukharin) as "factionalists" and expel them.'] },
        ],
        examStimulus: 'Between April 1917 and March 1921, the Bolsheviks rose from a small minority faction to undisputed masters of Soviet Russia.',
        examParts: [
          {
            label: '(a)',
            prompt: 'Explain two reasons why the Provisional Government failed to stay in power during 1917. [4 marks]',
            marks: 4,
            modelAnswer: 'First, the Provisional Government persisted in fighting World War I, launching the disastrous June Offensive which destroyed soldier morale and increased desertions. Second, it delayed legalising peasant land seizures until a Constituent Assembly met, while Dual Power with the Petrograd Soviet (especially Order No. 1) prevented it from enforcing authority.',
            markPoints: [
              { description: 'Continuation of WWI / disastrous June Offensive', keywords: ['war', 'june offensive', 'morale', 'desertions'] },
              { description: 'Failure to resolve peasant land question / economic crisis', keywords: ['land', 'peasant', 'constituent assembly'] },
              { description: 'Weakness under Dual Power / Order No. 1', keywords: ['dual power', 'soviet', 'order no. 1'] },
              { description: 'Clear causal explanation of collapse in 1917', keywords: ['authority', 'delayed', 'persisted'] },
            ],
          },
          {
            label: '(b)',
            prompt: 'Assess how far Lenin’s leadership was the main reason the Bolsheviks consolidated power between October 1917 and 1924. [6 marks]',
            marks: 6,
            modelAnswer: 'Lenin’s pragmatic flexibility was crucial to Bolshevik survival: he issued popular decrees on peace and land, accepted the painful Treaty of Brest-Litovsk to keep power, dissolved the Constituent Assembly decisively, and pivoted from War Communism to the New Economic Policy after the 1921 Kronstadt Mutiny while securing party unity via the Ban on Factions. However, consolidation equally depended on Trotsky’s organisational genius in directing the October MRC coup and forging the disciplined Red Army during the Civil War, as well as structural Red advantages of central railway geography and White political divisions. Overall, structural advantages and Trotsky’s military leadership won the Civil War, while Lenin’s tactical political realism prevented the regime from fracturing after victory.',
            markPoints: [
              { description: 'Lenin’s decisive/pragmatic leadership (Brest-Litovsk, Constituent Assembly, NEP, Ban on Factions)', keywords: ['brest-litovsk', 'nep', 'kronstadt', 'factions'] },
              { description: 'Role of Trotsky (MRC October coup and Red Army discipline)', keywords: ['trotsky', 'red army', 'mrc'] },
              { description: 'Structural factors (central railway geography, White disunity)', keywords: ['railway', 'geography', 'white', 'divisions'] },
              { description: 'Sustained balanced judgement weighing Lenin against wider factors', keywords: ['however', 'overall', 'realism', 'structural'] },
            ],
          },
        ],
      },
    ],
  },
  {
    number: 3,
    title: 'AS International Option — Imperialism, WWI & Interwar Collective Security (1870–1939)',
    accentColor: '#0369A1',
    cheatSummary: 'Scramble for Africa, Bismarckian vs Wilhelmine alliance blocs, July Crisis 1914, Treaty of Versailles, League of Nations successes/failures (Manchuria & Abyssinia), and appeasement to September 1939.',
    cheatHeading: 'International Relations (1870–1939) Core Framework',
    cheatPoints: [
      'New Imperialism (1870–1914) combined economic markets/raw materials, strategic chokepoints (Suez Canal), nationalist prestige, and Social Darwinist ideology (Berlin Conference 1884–85).',
      'WWI origins fused long-term alliance polarisation (Triple Alliance vs Triple Entente), Anglo-German naval race, Balkan nationalism, and July 1914 mobilisation rigidity (Schlieffen Plan).',
      'Treaty of Versailles (1919) reflected uneasy compromise among Clemenceau (security), Wilson (Fourteen Points), and Lloyd George (trade recovery), fueling German resentment without permanently crippling Germany.',
      'Collective security collapsed in the 1930s because the Great Depression triggered isolationism, the League lacked an army or US/USSR early membership, and Britain/France failed to stop Japan (Manchuria 1931), Italy (Abyssinia 1935), and Hitler (Rhineland → Munich → Poland).',
    ],
    cheatPitfalls: [
      'Avoid mono-causal WWI explanations ("Germany alone" vs "everyone stumbled blindly"): weigh Fischer’s thesis on German expansionism against Clark’s "sleepwalkers" emphasis on Austrian, Russian, and Serbian miscalculations.',
      'Do not claim the League of Nations was a total failure from 1920: credit genuine 1920s settlements (Åland Islands 1921, Upper Silesia, Bulgaria-Greece 1925, humanitarian agencies) alongside 1930s failures.',
      'Judge Chamberlain’s appeasement fairly in 1938 context (British military unreadiness, pacifist public opinion, Dominion reluctance, fear of Stalin) before evaluating its strategic failure at Munich.',
    ],
    subtopics: [
      {
        id: 'al-hist-3-1',
        code: '3.1',
        slug: '3.1-imperialism-alliances-and-origins-of-ww1',
        title: 'New Imperialism, Alliance Systems & Origins of World War I (1870–1914)',
        readingMinutes: 13,
        videoTitle: 'Imperialism, Alliances & Origins of World War I',
        youtubeId: 'HXiq5VLWXug',
        videoChannel: "Heimler's History",
        videoDuration: '11:20',
        courseMatchSummary: '3 of 3 sections match Cambridge International A-Level History (9489 Paper 1/2)',
        cards: [
          {
            title: 'New Imperialism & The Scramble for Africa (1870–1914)',
            summary: 'European powers partitioned over 90% of Africa within three decades, intensifying great-power rivalry and reshaping global geopolitics.',
            bullets: [
              '**Economic & strategic drivers**: industrial demand for rubber, palm oil, tin, and investment outlets (Hobson–Lenin thesis) interacted with strategic control of trade routes — notably Britain’s 1882 occupation of Egypt to guard the **Suez Canal** to India.',
              '**Berlin Conference (1884–85)**: Bismarck regulated Africa’s partition through the principle of **"effective occupation"** (requiring administration/treaties on the ground rather than coastal claims), accelerating colonial annexations without consulting African rulers.',
              '**Flashpoints & colonial tension**: the 1898 **Fashoda Incident** (Britain vs France in Sudan) was settled diplomatically, helping forge the 1904 *Entente Cordiale*, whereas Kaiser Wilhelm II’s *Weltpolitik* provoked the Moroccan Crises (1905, 1911) that drove Britain and France closer.',
            ],
            subHeading: 'Impact on European Alliances',
            subBullets: [
              'Imperial rivalries rarely triggered war directly among Europe’s Great Powers, yet colonial crises tested alliance solidarity and hardened German fears of "encirclement".',
            ],
            exampleHeading: 'Case example: Belgian Congo & King Leopold II',
            examples: [
              'Recognised at Berlin (1885) as Leopold’s personal Congo Free State, brutal rubber quotas caused millions of deaths and prompted international humanitarian outcry.',
            ],
            glossaryPills: [
              { term: 'Berlin Conference (1884–85)', definition: 'European summit setting "effective occupation" rules for partitioning Africa among colonial powers.' },
              { term: 'Weltpolitik', definition: 'Kaiser Wilhelm II’s assertive post-1890 German foreign policy seeking global colonies, prestige, and a blue-water navy.' },
            ],
          },
          {
            title: 'Alliance Polarisation, Naval Race & Balkan Powder Keg',
            summary: 'Bismarck’s cautious defensive web gave way after 1890 to two rigid, heavily armed European blocs confronting explosive Balkan nationalism.',
            bullets: [
              '**Shift from Bismarck to Wilhelm II**: Bismarck isolated France via the Dual Alliance (1879) and Reinsurance Treaty with Russia (1887); Wilhelm II’s failure to renew the Russian treaty (1890) produced the **Franco-Russian Alliance (1894)**.',
              '**Anglo-German Naval Race**: Admiral Tirpitz’s Naval Laws (1898, 1900) and Britain’s **HMS Dreadnought (1906)** ended Britain’s "splendid isolation", yielding the **Entente Cordiale (1904)** and **Anglo-Russian Entente (1907)** (Triple Entente vs Triple Alliance).',
              '**Balkan Crises (1908–1913)**: Austro-Hungarian annexation of Bosnia (1908) humiliated Serbia and Russia; the Balkan Wars (1912–13) doubled Serbia’s size, convincing Vienna that South Slav nationalism threatened Habsburg survival.',
            ],
            subHeading: 'Rigid War Plans: The Schlieffen Plan',
            subBullets: [
              'Germany’s timetable assumed slow Russian mobilisation and planned to defeat France rapidly via neutral Belgium — turning any eastern mobilisation into a two-front European war.',
            ],
            exampleHeading: 'Crisis Escalation: Bosnian Crisis (1908)',
            examples: [
              'Germany’s firm backing forced Russia to climb down in 1908, making St Petersburg vow never to abandon Serbia again in a future Balkan crisis.',
            ],
            glossaryPills: [
              { term: 'Schlieffen Plan', definition: 'German war strategy aiming to knock out France quickly via neutral Belgium before turning east against Russia.' },
              { term: 'Triple Entente', definition: 'Diplomatic alignment linking Britain, France, and Russia (1907) balancing the Triple Alliance of Germany, Austria-Hungary, and Italy.' },
            ],
            memoryAid: 'M.A.I.N. + J: Militarism, Alliances, Imperialism, Nationalism + July 1914 Crisis!',
            commonMistake: 'Describing the Triple Entente as a binding military treaty — Britain had no formal obligation to defend France or Russia until Germany violated Belgian neutrality (1839 Treaty of London).',
          },
          {
            title: 'The July Crisis (1914) & Historiographical Responsibility',
            summary: 'Assassination at Sarajevo activated alliance commitments, military timetables, and calculated gambles that escalated a regional dispute into world war.',
            bullets: [
              '**Chain reaction (28 June–4 August 1914)**: Archduke Franz Ferdinand assassinated by Gavrilo Princip → Germany’s **"Blank Cheque"** (5 July) backing Austrian action → harsh Austrian ultimatum (23 July) → Austria declares war on Serbia (28 July) → Russian general mobilisation (30 July) → German declarations on Russia/France and invasion of Belgium (4 August) bringing Britain into war.',
              '**Fischer Thesis (1961)**: argues Germany deliberately courted war in 1914 (citing the December 1912 War Council and *Septemberprogramm*) to secure European hegemony and defuse domestic SPD pressure.',
              '**Shared Responsibility / "Sleepwalkers" (Christopher Clark, 2012)**: emphasises Austro-Hungarian determination to crush Serbia, Russian mobilisation triggering Germany’s timetable, and French/Serbian culpability.',
            ],
            subHeading: 'Evaluating Short-Term Agency vs Long-Term Tensions',
            subBullets: [
              'Europe survived crises in 1905, 1908, 1911, and 1912–13 without world war — proving specific 1914 decisions (Blank Cheque, ultimatum, Russian mobilisation) were decisive.',
            ],
            exampleHeading: 'Key Primary Source: German "Blank Cheque" (5 July 1914)',
            examples: [
              'Bethmann Hollweg assured Vienna that Germany would faithfully stand by Austria-Hungary regardless of its action against Serbia, emboldening Viennese hawks.',
            ],
            glossaryPills: [
              { term: 'Blank Cheque', definition: 'Germany’s unconditional 5 July 1914 pledge of military support to Austria-Hungary against Serbia.' },
            ],
          },
        ],
        checklistPoints: [
          'Evaluate economic, strategic, and nationalist motives behind the Scramble for Africa and the Berlin Conference.',
          'Trace how Wilhelmine Weltpolitik, the naval race, and Balkan crises polarised Europe into rival alliance blocs.',
          'Weigh German responsibility (Fischer thesis) against shared great-power miscalculation during the July 1914 Crisis.',
        ],
        mcqs: [
          {
            prompt: 'What key legal principle did the Berlin Conference (1884–85) establish for European colonisation of Africa?',
            options: [
              'Effective occupation requiring visible colonial administration and treaties on the ground',
              'Full independence and democratic representation for African kingdoms',
              'Exclusion of Britain and France from all territories south of the Sahara',
              'Division of Africa strictly between Spain and Portugal',
            ],
            correctIndex: 0,
            explanation: 'Requiring "effective occupation" spurred European powers to rush inland signing treaties and establishing garrisons, accelerating the Scramble for Africa.',
          },
          {
            prompt: 'Why did Britain formally enter World War I on 4 August 1914?',
            options: [
              'Germany invaded neutral Belgium under the Schlieffen Plan, violating the 1839 Treaty of London',
              'Russia invoked a binding Anglo-Russian mutual defence pact',
              'Austria-Hungary attacked British naval bases in Egypt',
              'France refused to pay debts owed to London banks',
            ],
            correctIndex: 0,
            explanation: 'While Britain had naval talks with France, it was Germany’s invasion of neutral Belgium that united the British Cabinet and Parliament behind war.',
          },
          {
            prompt: 'What is the central argument of Fritz Fischer’s thesis on the origins of World War I?',
            options: [
              'Germany actively courted expansionist war in 1914 to secure European dominance and deflect domestic political tensions',
              'Serbia and Belgium orchestrated a secret conspiracy to invade Berlin',
              'Economic imperialism had zero influence on pre-1914 diplomacy',
              'All powers entered war accidentally with zero German responsibility',
            ],
            correctIndex: 0,
            explanation: 'Fischer argued continuity in German war aims (Septemberprogramm) and deliberate risk-taking in issuing the July 1914 Blank Cheque.',
          },
        ],
        multiSelect: {
          prompt: 'Select TWO consequences of Kaiser Wilhelm II’s post-1890 foreign policy (Weltpolitik and Naval Laws).',
          options: [
            'Britain abandoned "splendid isolation" and formed ententes with France (1904) and Russia (1907)',
            'Failure to renew the Reinsurance Treaty drove Russia into the 1894 Franco-Russian Alliance',
            'Permanent reconciliation between Germany and France over Alsace-Lorraine',
            'Disarmament of Europe’s major battleships before 1910',
          ],
          correctIndices: [0, 1],
          explanation: 'Abandoning Bismarck’s cautious diplomacy left Germany facing the very two-front encirclement Bismarck had feared.',
        },
        fillBlank: {
          prompt: 'Complete the explanation of how the July 1914 Crisis escalated into general European war.',
          segments: ['Germany’s unconditional ', ' emboldened Austria-Hungary to issue an ultimatum to Serbia, and Russian mobilisation activated Germany’s rigid ', ' targeting France through Belgium.'],
          wordBank: ['Blank Cheque', 'Schlieffen Plan', 'Berlin Conference', 'Treaty of Versailles'],
          answers: ['Blank Cheque', 'Schlieffen Plan'],
          explanation: 'Diplomatic unconditional backing combined with inflexible mobilisation schedules prevented late-July de-escalation.',
        },
        flashcards: [
          { front: 'How did the Fashoda Incident (1898) paradoxically improve Anglo-French relations?', backBullets: ['France backed down in Sudan rather than risk naval war with Britain.', 'Prompted both countries to settle colonial disputes in the 1904 Entente Cordiale against rising Germany.'] },
          { front: 'Why did the 1908 Bosnian Crisis sharpen tensions for 1914?', backBullets: ['Austria-Hungary annexed Bosnia-Herzegovina; Germany forced Russia to back down.', 'Serbia radicalised and Russia vowed never to humiliate itself again by abandoning Serbia.'] },
          { front: 'What was the Anglo-German Naval Race?', backBullets: ['Tirpitz’s Naval Laws built a German High Seas Fleet to challenge British supremacy.', 'Britain responded with HMS Dreadnought (1906) and diplomatic ententes with France and Russia.'] },
          { front: 'Compare Fritz Fischer and Christopher Clark on 1914 war guilt.', backBullets: ['Fischer blames deliberate German expansionist aggression (Blank Cheque, Septemberprogramm).', 'Clark ("Sleepwalkers") highlights multi-power miscalculation involving Austria, Russia, Serbia, and France alongside Germany.'] },
          { front: 'How did the Schlieffen Plan convert an eastern crisis into a western war?', backBullets: ['Required invading France via Belgium before Russia finished mobilising.', 'Once Russia mobilised on 30 July, German generals insisted war had to begin immediately in the West.'] },
        ],
        examStimulus: 'Europe had weathered diplomatic crises in Morocco and the Balkans between 1905 and 1913, yet plunged into general war in August 1914.',
        examParts: [
          {
            label: '(a)',
            prompt: 'Explain two reasons why European powers accelerated the Scramble for Africa after 1880. [4 marks]',
            marks: 4,
            modelAnswer: 'First, industrialising European economies sought reliable raw materials such as rubber and minerals alongside new overseas markets and investment outlets. Second, strategic competition and national prestige intensified after Britain occupied Egypt to secure the Suez Canal and the 1884–85 Berlin Conference introduced "effective occupation" rules requiring powers to administer claims on the ground.',
            markPoints: [
              { description: 'Economic motives (raw materials, markets, investment)', keywords: ['raw materials', 'markets', 'industrial', 'rubber'] },
              { description: 'Strategic motives (Suez Canal / trade routes / prestige)', keywords: ['suez', 'strategic', 'prestige', 'egypt'] },
              { description: 'Berlin Conference "effective occupation" rule accelerating annexations', keywords: ['berlin conference', 'effective occupation', 'administer'] },
              { description: 'Clear causal link to post-1880 acceleration', keywords: ['competition', 'economies', 'claims'] },
            ],
          },
          {
            label: '(b)',
            prompt: 'Assess how far Germany bears primary responsibility for the outbreak of World War I in August 1914. [6 marks]',
            marks: 6,
            modelAnswer: 'A strong case assigns Germany primary responsibility: Weltpolitik and Tirpitz’s naval race alienated Britain, Germany issued the unconditional Blank Cheque on 5 July 1914 encouraging Austria-Hungary to crush Serbia, and Germany’s rigid Schlieffen Plan invaded neutral Belgium, ensuring British intervention. However, responsibility was clearly shared across multiple powers: Austria-Hungary deliberately drafted an unacceptable ultimatum to eliminate Serbia, Serbian nationalists enabled the Sarajevo assassination, and Russia’s premature general mobilisation on 30 July closed diplomatic exit ramps. Therefore, while all major governments contributed to a dangerous alliance environment, Germany’s Blank Cheque and willingness to escalate a Balkan conflict into a two-front continental war give Berlin the largest single share of responsibility.',
            markPoints: [
              { description: 'German culpability (Weltpolitik/naval race, Blank Cheque, Schlieffen Plan/Belgium)', keywords: ['blank cheque', 'schlieffen', 'belgium', 'naval'] },
              { description: 'Shared responsibility (Austrian ultimatum, Serbian nationalism, Russian mobilisation)', keywords: ['austria', 'ultimatum', 'russia', 'mobilisation'] },
              { description: 'Role of rigid alliances / systemic tensions', keywords: ['alliance', 'balkan', 'sarajevo'] },
              { description: 'Reasoned evaluative judgement weighing German vs shared guilt', keywords: ['however', 'therefore', 'responsibility', 'shared'] },
            ],
          },
        ],
      },
      {
        id: 'al-hist-3-2',
        code: '3.2',
        slug: '3.2-versailles-league-of-nations-and-collective-security',
        title: 'The Versailles Settlement, League of Nations & Collective Security (1919–1939)',
        readingMinutes: 14,
        videoTitle: 'Post-WWI Recovery, Versailles & Interwar Crisis — Crash Course European History #36',
        youtubeId: 'xzWL2XPBHMk',
        videoChannel: 'CrashCourse',
        videoDuration: '14:15',
        courseMatchSummary: '3 of 3 sections match Cambridge International A-Level History (9489 Paper 1/2)',
        cards: [
          {
            title: 'The Paris Peace Settlement & Treaty of Versailles (1919)',
            summary: 'Conflicting aims among the "Big Three" produced a compromise treaty too harsh to reconcile Germany yet too lenient to permanently prevent German resurgence.',
            bullets: [
              '**Big Three tensions**: Clemenceau (France) wanted permanent German weakness and Rhineland security; Woodrow Wilson (USA) sought **Fourteen Points**, self-determination, and a League of Nations; Lloyd George (Britain) sought German economic recovery for trade while satisfying domestic anti-German voters.',
              '**Key Versailles terms**: Article 231 (**War Guilt Clause**), £6.6 billion reparations (set 1921), army capped at 100,000 with no air force/submarines, **demilitarised Rhineland**, loss of 13% territory (Alsace-Lorraine, Polish Corridor separating East Prussia, all colonies as mandates), and ban on *Anschluss* with Austria.',
              '**Critique**: Keynes (*The Economic Consequences of the Peace*, 1919) condemned reparations as destabilising; modern historians (Sally Marks, Zara Steiner) note Germany’s industrial core remained intact and reparations were scaled back via the Dawes (1924) and Young (1929) Plans.',
            ],
            subHeading: '1920s Stabilisation: Dawes & Locarno (1924–1929)',
            subBullets: [
              'US loans under the **Dawes Plan (1924)** ended the 1923 Ruhr hyperinflation crisis, while the **Locarno Treaties (1925)** saw Germany voluntarily accept its western borders (though NOT its eastern borders with Poland!) and join the League (1926).',
            ],
            exampleHeading: 'Contemporary Verdict: Marshal Foch (1919)',
            examples: [
              'French Marshal Ferdinand Foch prophetically remarked of Versailles: "This is not a peace. It is an armistice for twenty years."',
            ],
            glossaryPills: [
              { term: 'War Guilt Clause (Article 231)', definition: 'Versailles clause assigning Germany and its allies legal responsibility for WWI losses to justify reparations.' },
              { term: 'Locarno Treaties (1925)', definition: 'Agreements guaranteeing Germany’s western borders with France and Belgium while leaving eastern borders open to revision.' },
            ],
          },
          {
            title: 'The League of Nations: 1920s Successes vs 1930s Collapse',
            summary: 'Structurally handicapped by missing great powers and unanimity voting, the League worked on minor disputes in the 1920s but collapsed under 1930s aggression.',
            bullets: [
              '**Structural weaknesses**: the US Senate refused to join (depriving the League of decisive economic/military clout), Germany (until 1926) and the USSR (until 1934) were initially excluded, Assembly/Council votes required unanimity, and the League possessed no standing army.',
              '**1920s achievements**: resolved Åland Islands (1921), Upper Silesia (1921), and Greek-Bulgarian clash (1925), repatriated ~400,000 POWs under Nansen, and fought trafficking and epidemics.',
              '**Fatal 1930s crises**: in **Manchuria (1931–33)** Japan ignored the Lytton Report and quit the League; in **Abyssinia (1935–36)** Britain and France undermined sanctions (excluding oil and keeping Suez open) via the secret **Hoare-Laval Pact**, destroying collective security.',
            ],
            subHeading: 'Impact of the Great Depression (1929)',
            subBullets: [
              'Economic collapse destroyed Locarno goodwill, fuelled ultranationalism in Japan and Germany, and made cash-strapped Britain and France unwilling to enforce costly economic sanctions.',
            ],
            exampleHeading: 'Turning Point: Abyssinia (1935–36)',
            examples: [
              'Half-hearted sanctions neither stopped Mussolini’s conquest nor preserved the Stresa Front — instead driving fascist Italy straight into the Rome–Berlin Axis (1936).',
            ],
            glossaryPills: [
              { term: 'collective security', definition: 'League of Nations principle that aggression against one member would be deterred by united economic or military action from all.' },
              { term: 'Hoare-Laval Pact', definition: 'Leaked December 1935 Anglo-French secret proposal offering Mussolini two-thirds of Abyssinia, fatally discrediting the League.' },
            ],
            memoryAid: 'Three Nails in the League’s Coffin: Great Depression (1929), Manchuria (1931), Abyssinia (1935).',
            commonMistake: 'Writing that the League "did nothing" in Abyssinia — it DID impose partial economic sanctions, yet excluded oil and coal out of fear of war with Italy and US non-cooperation.',
          },
          {
            title: 'Hitler’s Revisionism, Appeasement & Road to War (1933–1939)',
            summary: 'Systematic Nazi dismantling of Versailles intersected with Anglo-French appeasement and Soviet strategic realpolitik.',
            bullets: [
              '**Escalating Nazi challenges**: German rearmament (1935), **remilitarisation of the Rhineland** (March 1936 — a huge bluff unopposed by France/Britain), *Anschluss* with Austria (March 1938), and the **Munich Agreement** (September 1938) ceding Czechoslovakia’s fortified Sudetenland.',
              '**Case for & against Appeasement**: supporters note Britain needed time to rearm (RAF radar/Spitfires), public opinion feared another Somme, and Versailles was seen as unfair; critics (Churchill, Cato) argue Munich sacrificed 35 Czech divisions and convinced Hitler the democracies would never fight.',
              '**Final trigger (1939)**: Hitler’s occupation of non-German Prague (March 1939) ended appeasement, prompting Britain’s guarantee to Poland; Stalin, distrusting Western hesitation, signed the **Nazi-Soviet Pact** (23 August 1939), enabling Germany’s invasion of Poland on 1 September 1939.',
            ],
            subHeading: 'Historiography of Appeasement',
            subBullets: [
              'Orthodox critics ("Guilty Men") condemned cowardice; 1960s revisionists (A.J.P. Taylor, Watt) highlighted structural constraints; post-revisionists (R.A.C. Parker) argue Chamberlain actively dismissed viable deterrence alternatives.',
            ],
            exampleHeading: 'Nazi-Soviet Pact (Molotov-Ribbentrop, August 1939)',
            examples: [
              'Secret protocol partitioned Poland and the Baltic states between Berlin and Moscow, removing Hitler’s fear of an immediate two-front war.',
            ],
            glossaryPills: [
              { term: 'appeasement', definition: '1930s British and French policy of granting limited concessions to Nazi Germany to avoid another European war.' },
            ],
          },
        ],
        checklistPoints: [
          'Evaluate how the competing priorities of Clemenceau, Wilson, and Lloyd George shaped the Treaty of Versailles.',
          'Compare the League of Nations’ 1920s successes against the structural and Depression-era failures of Manchuria and Abyssinia.',
          'Assess the motives, achievements, and strategic failures of appeasement from the Rhineland (1936) to Poland (1939).',
        ],
        mcqs: [
          {
            prompt: 'Why did the Locarno Treaties (1925) leave a serious long-term vulnerability in European security?',
            options: [
              'Germany guaranteed its western borders with France and Belgium but refused to guarantee its eastern borders with Poland and Czechoslovakia',
              'They dissolved the League of Nations immediately',
              'They authorised immediate German rearmament and annexation of Austria',
              'They expelled Britain from European diplomacy',
            ],
            correctIndex: 0,
            explanation: 'Stresemann’s "fulfilment" diplomacy calmed Western Europe while deliberately keeping eastern frontier revision open.',
          },
          {
            prompt: 'Why did the Abyssinian Crisis (1935–36) deal a fatal blow to the League of Nations?',
            options: [
              'Britain and France refused oil sanctions and negotiated the secret Hoare-Laval Pact, proving self-interest overrode collective security',
              'The United States vetoed the League’s military deployment in the Security Council',
              'Ethiopia invaded Italian Eritrea unprovoked',
              'Germany led a League army to restore Haile Selassie',
            ],
            correctIndex: 0,
            explanation: 'Undermining the League’s own sanctions for fear of losing Mussolini against Hitler destroyed faith in collective security everywhere.',
          },
          {
            prompt: 'Which event in March 1939 definitively ended Chamberlain’s policy of appeasement?',
            options: [
              'Hitler’s military occupation of the remaining non-German Czech lands (Prague), breaking the Munich pledge',
              'Japan’s invasion of Manchuria',
              'Germany’s signature of the Dawes Plan',
              'The signing of the Kellogg-Briand Pact',
            ],
            correctIndex: 0,
            explanation: 'Occupying Prague proved Hitler’s goal was continental conquest rather than self-determination for German speakers, prompting the British guarantee to Poland.',
          },
        ],
        multiSelect: {
          prompt: 'Select TWO major structural handicaps that weakened the League of Nations from its creation in 1920.',
          options: [
            'Absence of the United States after the US Senate refused to ratify the Treaty of Versailles',
            'Lack of an independent standing army and requirement for unanimous decisions on major action',
            'Inclusion of Germany and the USSR as founding permanent Council members in 1920',
            'Prohibition on imposing economic sanctions against aggressor states',
          ],
          correctIndices: [0, 1],
          explanation: 'US absence crippled economic sanctions (non-members kept trading), while unanimity and no standing army slowed decisive enforcement.',
        },
        fillBlank: {
          prompt: 'Complete the summary of the collapse of interwar security in 1938–39.',
          segments: ['Britain and France pursued ', ' by ceding the Sudetenland at Munich (1938), yet Hitler’s seizure of Prague and the August 1939 ', ' cleared the way for the invasion of Poland.'],
          wordBank: ['appeasement', 'Nazi-Soviet Pact', 'Locarno Treaties', 'Dawes Plan'],
          answers: ['appeasement', 'Nazi-Soviet Pact'],
          explanation: 'Appeasement failed to satisfy Nazi expansionism, while the Molotov-Ribbentrop Pact eliminated Hitler’s immediate fear of a two-front war.',
        },
        flashcards: [
          { front: 'How did the Big Three differ at Versailles (1919)?', backBullets: ['Clemenceau demanded strict security/reparations; Wilson wanted Fourteen Points and League; Lloyd George wanted trade recovery and naval security.', 'Compromise left Germany bitter yet still Europe’s largest industrial power.'] },
          { front: 'Why did the League fail over Manchuria (1931–33)?', backBullets: ['Lytton Report took a year; Great Depression deterred sanctions; Britain/France feared war in East Asia without US/USSR help.', 'Japan simply walked out of the League in 1933.'] },
          { front: 'Why was Hitler’s remilitarisation of the Rhineland (March 1936) a crucial missed opportunity?', backBullets: ['German troops had secret orders to retreat if France intervened.', 'Distracted by Abyssinia and domestic division, France and Britain did nothing, emboldening Hitler.'] },
          { front: 'Give two arguments defending Chamberlain’s Munich Agreement (1938).', backBullets: ['Bought Britain a vital year to build Hurricane/Spitfire fighters and coastal radar.', 'Reflected anti-war public opinion, Dominion reluctance, and unreadiness to fight in 1938.'] },
          { front: 'Why did Stalin sign the Nazi-Soviet Pact (August 1939)?', backBullets: ['Distrusted Britain and France after being excluded from Munich and seeing slow 1939 alliance talks.', 'Gained time to rebuild the purged Red Army plus a territorial buffer in eastern Poland and the Baltics.'] },
        ],
        examStimulus: 'Within twenty years of the Treaty of Versailles, the interwar system of collective security had collapsed into World War II.',
        examParts: [
          {
            label: '(a)',
            prompt: 'Explain two reasons why the League of Nations failed to deter major aggression in the 1930s. [4 marks]',
            marks: 4,
            modelAnswer: 'First, the absence of the United States and the lack of a standing League army meant economic sanctions were weak and military enforcement depended on reluctant powers. Second, the Great Depression made Britain and France prioritise domestic recovery and national self-interest over collective security, shown by their refusal to impose oil sanctions on Italy and the secret Hoare-Laval Pact during the 1935 Abyssinian crisis.',
            markPoints: [
              { description: 'Structural flaws (US absence, no standing army, unanimity)', keywords: ['united states', 'army', 'sanctions', 'absence'] },
              { description: 'Great Depression driving self-interest over collective security', keywords: ['depression', 'self-interest', 'collective security'] },
              { description: 'Specific 1930s evidence (Abyssinia, oil sanctions, Hoare-Laval, Manchuria)', keywords: ['abyssinia', 'hoare-laval', 'oil', 'italy'] },
              { description: 'Clear analytical link explaining failure to deter aggressors', keywords: ['reluctant', 'weak', 'britain'] },
            ],
          },
          {
            label: '(b)',
            prompt: 'Assess how far British and French appeasement was responsible for the outbreak of World War II in Europe in 1939. [6 marks]',
            marks: 6,
            modelAnswer: 'Appeasement undeniably contributed to war because failing to oppose the 1936 Rhineland remilitarisation and surrendering the Sudetenland at Munich in 1938 convinced Hitler that Britain and France lacked the resolve to fight, while also destroying Stalin’s faith in Western deterrence and encouraging the Nazi-Soviet Pact. However, Hitler’s long-term expansionist ideology — seeking Lebensraum in Eastern Europe and dismantling Versailles — was the active driving force of aggression, and structural weaknesses from the Great Depression and British military unreadiness severely constrained Chamberlain’s options in 1938. In conclusion, appeasement miscalculated Hitler’s appetite and lowered the cost of early Nazi aggression, yet primary responsibility for starting World War II rests with Nazi expansionist policy rather than Western concessions alone.',
            markPoints: [
              { description: 'Case against appeasement (Rhineland/Munich emboldening Hitler, alienating Stalin)', keywords: ['rhineland', 'munich', 'stalin', 'nazi-soviet'] },
              { description: 'Primary role of Hitler’s expansionism / Lebensraum ideology', keywords: ['hitler', 'lebensraum', 'expansionist', 'versailles'] },
              { description: 'Contextual constraints (Great Depression, military unreadiness, public opinion)', keywords: ['depression', 'unreadiness', 'constrained', 'chamberlain'] },
              { description: 'Balanced concluding judgement weighing appeasement vs Nazi aggression', keywords: ['however', 'conclusion', 'responsibility', 'aggression'] },
            ],
          },
        ],
      },
    ],
  },
];
