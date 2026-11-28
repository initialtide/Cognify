import { AuthoredTopicSpec } from '../shared/cieCourseBuilder';

export const ALEVEL_FM_UNITS_4_TO_6: AuthoredTopicSpec[] = [
  {
    number: 4,
    title: 'Further Pure 2 — Maclaurin Series, Further Calculus & Differential Equations',
    accentColor: '#0D9488',
    cheatSummary: 'Maclaurin expansions, arc length & surface area of revolution, reduction formulae, integrating factors, and second-order linear differential equations (CF + PI).',
    cheatFormula: 'f(x) = Σ f^(r)(0) xʳ / r! | I = e^(∫P dx) | ay″ + by′ + cy = f(x) ⇒ y = CF + PI',
    cheatHeading: 'FP2 Calculus & Differential Equations Reference',
    cheatPoints: [
      'Maclaurin series: f(x) = f(0) + f′(0)x + f″(0)x²/2! + f‴(0)x³/3! + …; build compound series (e.g. eˣ ln(1 + x)) by multiplying standard MF19 expansions.',
      'First-order linear ODE dy/dx + P(x)y = Q(x): multiply by integrating factor I(x) = e^(∫P(x) dx) so LHS collapses to d/dx(I·y).',
      'Second-order ODE ay″ + by′ + cy = f(x): solve auxiliary equation am² + bm + c = 0 for Complementary Function (CF), then find Particular Integral (PI); general solution y = CF + PI.',
      'Resonance / Clash rule: if your trial PI duplicates a term already in the CF, multiply the trial PI by x (or x² if double clash)!',
    ],
    cheatPitfalls: [
      'Never apply initial conditions to the CF alone — ALWAYS form y = CF + PI first, then substitute initial conditions!',
      'In first-order linear ODEs, divide through by any coefficient of dy/dx BEFORE computing P(x) and I(x).',
      'For surface area of revolution S = 2π ∫ y √(1 + (dy/dx)²) dx, do not confuse with volume V = π ∫ y² dx.',
    ],
    subtopics: [
      {
        id: 'al-fm-4-1',
        code: '4.1',
        slug: '4.1-maclaurin-series-reduction-and-further-integration',
        title: 'Maclaurin Series, Reduction Formulae, Arc Length & Surface Area of Revolution',
        readingMinutes: 13,
        videoTitle: 'Maclaurin Series in 25 minutes • A-Level Further Maths, Core Pure Year 2',
        youtubeId: 'qUMODotn0mE',
        videoChannel: 'Bicen Maths',
        videoDuration: '25:08',
        courseMatchSummary: '3 of 3 sections match Cambridge International A-Level Further Mathematics (9231 Paper 2)',
        cards: [
          {
            title: 'Maclaurin Series & Implicit Differentiation Method',
            summary: 'Approximate smooth functions around x = 0 via polynomial series using either standard MF19 expansions or implicit derivatives.',
            bullets: [
              '**Formula**: f(x) = f(0) + f′(0)x + f″(0)x²/2! + f‴(0)x³/3! + …',
              '**Standard valid ranges**: eˣ, sin x, cos x converge for ALL real x; ln(1 + x) and (1 + x)ⁿ converge for −1 < x ≤ 1 (or |x| < 1).',
              '**Implicit differentiation shortcut**: for functions like y = tan x or y = e^(sin x), form a differential relation (e.g., dy/dx = 1 + y²) and differentiate repeatedly via product/chain rule to read off y^(r)(0) fast!',
            ],
            subHeading: 'Combining Standard Series Cleanly',
            subBullets: [
              'Discard any terms exceeding the requested power (e.g., x⁴) early while multiplying two series to save time.',
            ],
            exampleHeading: 'Worked example: Expand ln(1 + sin x) up to x³',
            examples: [
              'u = sin x = x − x³/6 + …; ln(1 + u) = u − u²/2 + u³/3 = (x − x³/6) − x²/2 + x³/3 = x − x²/2 + x³/6.',
            ],
            glossaryPills: [
              { term: 'Maclaurin series', definition: 'Power series expansion of a function about x = 0 using its derivatives evaluated at 0.' },
              { term: 'radius of convergence', definition: 'The distance R from the centre within which a power series converges to the function.' },
            ],
          },
          {
            title: 'Reduction Formulae via Integration by Parts',
            summary: 'Express I_n recursively in terms of I_(n−1) or I_(n−2) to evaluate high-power definite integrals effortlessly.',
            bullets: [
              '**Strategy for trig powers I_n = ∫ sinⁿx dx**: split sinⁿx = sin^(n−1)x · sin x, integrate by parts (u = sin^(n−1)x, dv = sin x dx), then replace cos²x = 1 − sin²x to collect I_n terms on the LHS!',
              '**Strategy for I_n = ∫ xⁿ e^(ax) dx**: choose u = xⁿ so differentiating reduces the exponent directly to n − 1.',
              '**Applying definite limits early**: plug limits [0, π/2] into the [uv] boundary term immediately — it typically vanishes to 0!',
            ],
            subHeading: 'Stepping Down to Base Integrals I₀ or I₁',
            subBullets: [
              'Odd n steps down to I₁; even n steps down to I₀. Always verify the base case directly.',
            ],
            exampleHeading: 'Worked example: I_n = ∫(0 to π/2) sinⁿx dx',
            examples: [
              'n I_n = (n − 1) I_(n−2). Since I₁ = 1, I₅ = (4/5)(2/3)(1) = 8/15.',
            ],
            glossaryPills: [
              { term: 'reduction formula', definition: 'A recurrence relation linking an indexed integral I_n to lower-order integrals such as I_(n−1) or I_(n−2).' },
            ],
            commonMistake: 'Forgetting to move the −(n − 1)I_n term back to the LHS before dividing by n when deriving a trig reduction formula.',
          },
          {
            title: 'Arc Length, Surface Area of Revolution & Improper Integrals',
            summary: 'Use the Pythagorean differential ds = √(dx² + dy²) to measure curved arc lengths and revolved surface areas.',
            bullets: [
              '**Cartesian arc length**: s = ∫ √(1 + (dy/dx)²) dx; **Parametric arc length**: s = ∫ √((dx/dt)² + (dy/dt)²) dt.',
              '**Surface area of revolution about x-axis**: S = 2π ∫ y ds = 2π ∫ y √(1 + (dy/dx)²) dx (or 2π ∫ y √((dx/dt)² + (dy/dt)²) dt).',
              '**Improper integrals**: replace an infinite limit or vertical-asymptote endpoint by variable t, evaluate the definite integral, then take the limit (convergent if finite, divergent otherwise).',
            ],
            subHeading: 'Spotting Perfect Squares Under the Square Root',
            subBullets: [
              'Exam arc-length problems are crafted so 1 + (dy/dx)² simplifies to a perfect square (often via cosh²x − sinh²x = 1 or (a + b)²)!',
            ],
            exampleHeading: 'Worked example: Arc length of y = cosh x from x = 0 to ln 2',
            examples: [
              '1 + (dy/dx)² = 1 + sinh²x = cosh²x ⇒ s = ∫(0 to ln 2) cosh x dx = sinh(ln 2) = ½(2 − ½) = 3/4.',
            ],
            glossaryPills: [
              { term: 'arc length element ds', definition: 'Infinitesimal curve length √(1 + (dy/dx)²) dx used in length and revolved surface area integrals.' },
            ],
            memoryAid: 'Volume = π ∫ y² dx (disks); Surface Area = 2π ∫ y ds (circumference 2πy × slant strip ds)!',
          },
        ],
        checklistPoints: [
          'Derive Maclaurin series using both implicit differentiation and products of standard MF19 series.',
          'Establish and apply integration-by-parts reduction formulae cleanly.',
          'Evaluate Cartesian and parametric arc lengths, revolved surface areas, and improper integrals.',
        ],
        mcqs: [
          {
            prompt: 'What is the x³ term in the Maclaurin expansion of ln(1 + x)?',
            options: ['+x³/3', '−x³/3', '+x³/6', '−x³/6'],
            correctIndex: 0,
            explanation: 'ln(1 + x) = x − x²/2 + x³/3 − x⁴/4 + … (note: NO factorials in denominator!).',
          },
          {
            prompt: 'Which integral gives the curved surface area formed by rotating y = f(x) about the x-axis?',
            options: ['2π ∫ y √(1 + (dy/dx)²) dx', 'π ∫ y² dx', '2π ∫ √(1 + (dy/dx)²) dx', 'π ∫ y √(1 + (dy/dx)²) dx'],
            correctIndex: 0,
            explanation: 'Each frustum ring has circumference 2πy and slant width ds = √(1 + (dy/dx)²) dx.',
          },
          {
            prompt: 'What is the exact value of the improper integral ∫(1 to ∞) x⁻² dx?',
            options: ['1', '0', '2', 'Diverges to ∞'],
            correctIndex: 0,
            explanation: 'lim(t→∞) [−1/x]₁ᵗ = lim(t→∞)(−1/t + 1) = 1.',
          },
        ],
        multiSelect: {
          prompt: 'Select TWO true statements about Maclaurin series.',
          options: [
            'The expansion of sin x contains only odd powers of x',
            'The expansion of eˣ is valid for all real values of x',
            'ln(1 + x) has denominator r! on every term',
            'ln x has a valid Maclaurin series about x = 0',
          ],
          correctIndices: [0, 1],
          explanation: 'sin x is odd and eˣ converges for all x; ln x is undefined at x = 0 and ln(1 + x) has denominator r (not r!).',
        },
        fillBlank: {
          prompt: 'Complete the parametric arc-length formula:',
          segments: ['For a curve x(t), y(t) from t = a to t = b, arc length s = ∫(a to b) ', ' dt, where the integrand simplifies using ', ' in hyperbolic curves.'],
          wordBank: ['√((dx/dt)² + (dy/dt)²)', '1 + sinh²t = cosh²t', 'y²', 'dx/dt + dy/dt'],
          answers: ['√((dx/dt)² + (dy/dt)²)', '1 + sinh²t = cosh²t'],
          explanation: 'Parametric arc length integrates √((dx/dt)² + (dy/dt)²) dt, often simplified by 1 + sinh²t = cosh²t.',
        },
        examStimulus: '[Cambridge A-Level Further Maths 9231/21 Style] Let I_n = ∫(0 to 1) xⁿ eˣ dx for integer n ≥ 0.',
        examParts: [
          {
            label: '(a)',
            prompt: 'Use integration by parts to prove the reduction formula I_n = e − n I_(n−1) for n ≥ 1.',
            marks: 3,
            modelAnswer: 'Take u = xⁿ (du = n x^(n−1) dx) and dv = eˣ dx (v = eˣ). Then I_n = [xⁿ eˣ] from 0 to 1 − n ∫(0 to 1) x^(n−1) eˣ dx = (1·e − 0) − n I_(n−1) = e − n I_(n−1).',
            markPoints: [
              { markDescription: 'Chooses u = xⁿ and dv = eˣ dx in integration by parts', requiredKeywordGroups: [['u = x', 'parts'], ['e']] },
              { markDescription: 'Evaluates boundary [xⁿ eˣ]₀¹ = e', requiredKeywordGroups: [['e']] },
              { markDescription: 'Obtains I_n = e − n I_(n−1)', requiredKeywordGroups: [['n i', 'e - n', 'e − n']] },
            ],
          },
        ],
      },
      {
        id: 'al-fm-4-2',
        code: '4.2',
        slug: '4.2-first-and-second-order-differential-equations',
        title: 'First-Order Linear ODEs (Integrating Factor) & Second-Order Differential Equations',
        readingMinutes: 14,
        videoTitle: 'Differential Equations in 37 minutes • A-Level Further Maths, Core Pure Year 2',
        youtubeId: 'ytPNQnoctko',
        videoChannel: 'Bicen Maths',
        videoDuration: '37:12',
        courseMatchSummary: '3 of 3 sections match Cambridge International A-Level Further Mathematics (9231 Paper 2)',
        cards: [
          {
            title: 'First-Order Linear Differential Equations & Integrating Factors',
            summary: 'Turn dy/dx + P(x)y = Q(x) into an exact product-rule derivative by multiplying by I(x) = e^(∫P(x) dx).',
            bullets: [
              '**Standard form**: ALWAYS divide by any leading coefficient so dy/dx has coefficient 1: **dy/dx + P(x)y = Q(x)**.',
              '**Integrating factor**: I(x) = e^(∫ P(x) dx) (omit +C here; simplify e^(k ln x) = xᵏ!).',
              '**Solve in two lines**: d/dx [I(x) · y] = I(x) · Q(x) ⇒ I(x) · y = ∫ I(x) Q(x) dx + C ⇒ divide by I(x) (never forget to divide C by I(x) too!).',
            ],
            subHeading: 'Substitution Reducible First-Order ODEs',
            subBullets: [
              'For given substitution (e.g., u = y/x or z = y⁻¹), differentiate via product/chain rule to eliminate y and dy/dx completely before solving.',
            ],
            exampleHeading: 'Worked example: x dy/dx + 2y = 4x²',
            examples: [
              'Divide by x: dy/dx + (2/x)y = 4x. I(x) = e^(2 ln x) = x². Then d/dx(x²y) = 4x³ ⇒ x²y = x⁴ + C ⇒ y = x² + C/x².',
            ],
            glossaryPills: [
              { term: 'integrating factor', definition: 'Multiplier I(x) = e^(∫P(x) dx) converting a first-order linear ODE into an exact product-rule derivative.' },
            ],
            commonMistake: 'Forgetting to divide the constant of integration C by I(x) at the very end turns y = x² + C/x² into the wrong answer y = x² + C!',
          },
          {
            title: 'Second-Order Homogeneous ODEs & Damping Regimes',
            summary: 'The roots of the auxiliary equation am² + bm + c = 0 classify exponential decay, critical damping, and damped oscillations.',
            bullets: [
              '**Two distinct real roots m₁, m₂ (b² > 4ac — Heavy damping)**: y = A e^(m₁x) + B e^(m₂x).',
              '**Repeated real root m (b² = 4ac — Critical damping)**: y = (A + Bx) e^(mx).',
              '**Complex conjugate roots p ± qi (b² < 4ac — Light damping / SHM)**: y = e^(px)(A cos qx + B sin qx).',
            ],
            subHeading: 'Physical Interpretation in Mechanics & Circuits',
            subBullets: [
              'In mẍ + cẋ + kx = 0, c = 0 gives pure SHM; small c gives underdamped oscillation decaying inside envelope e^(−ct/2m); c² = 4mk gives fastest return without overshoot (critical damping).',
            ],
            exampleHeading: 'Worked example: y″ + 4y′ + 13y = 0',
            examples: [
              'Auxiliary: m² + 4m + 13 = 0 ⇒ m = −2 ± 3i ⇒ y = e^(−2x)(A cos 3x + B sin 3x).',
            ],
            glossaryPills: [
              { term: 'auxiliary equation', definition: 'Quadratic am² + bm + c = 0 whose roots determine the complementary function of a constant-coefficient 2nd-order ODE.' },
              { term: 'critical damping', definition: 'Damping condition (b² = 4ac) returning a displaced oscillator to equilibrium in minimum time without oscillating.' },
            ],
            memoryAid: 'Real distinct → Ae^(m₁x) + Be^(m₂x); Repeated → (A+Bx)e^(mx); Complex p±qi → e^(px)(A cos qx + B sin qx).',
          },
          {
            title: 'Non-Homogeneous ODEs: Particular Integrals & Clash Rule',
            summary: 'Match the trial Particular Integral (PI) to the forcing function f(x), then sum y = CF + PI before applying boundary conditions.',
            bullets: [
              '**Polynomial forcing (deg n)** → try full polynomial of degree n (e.g., ax² + bx + c).',
              '**Exponential forcing k e^(px)** → try λ e^(px) (if e^(px) is already in CF, try λx e^(px); if both e^(px) and x e^(px) are in CF, try λx² e^(px)!).',
              '**Trig forcing p cos ωx + q sin ωx** → ALWAYS try BOTH: **λ cos ωx + μ sin ωx** (even if only sin ωx appears on the RHS!).',
            ],
            subHeading: 'Applying Boundary / Initial Conditions',
            subBullets: [
              'Always write the complete general solution y = CF + PI FIRST, differentiate it if y′(0) is given, and solve for A and B.',
            ],
            exampleHeading: 'Worked example: Clash rule on y″ − 3y′ + 2y = eˣ',
            examples: [
              'CF = Aeˣ + Be^(2x). Since eˣ clashes with CF, try PI: y = λx eˣ ⇒ y′ = λ(1 + x)eˣ, y″ = λ(2 + x)eˣ ⇒ −λeˣ = eˣ ⇒ λ = −1 ⇒ y = Aeˣ + Be^(2x) − xeˣ.',
            ],
            glossaryPills: [
              { term: 'particular integral', definition: 'Any single function satisfying the full non-homogeneous ODE ay″ + by′ + cy = f(x).' },
              { term: 'complementary function', definition: 'The general solution of the associated homogeneous equation ay″ + by′ + cy = 0 containing arbitrary constants A, B.' },
            ],
          },
        ],
        checklistPoints: [
          'Solve first-order linear ODEs cleanly with integrating factors I(x) = e^(∫P dx).',
          'Write all three complementary function forms and link them to heavy, critical, and light damping.',
          'Select valid trial Particular Integrals (applying the clash rule when needed) and solve IVPs on y = CF + PI.',
        ],
        mcqs: [
          {
            prompt: 'What is the integrating factor for the ODE x dy/dx − 3y = x⁵?',
            options: ['x⁻³', 'x³', 'e^(−3x)', '−3 ln x'],
            correctIndex: 0,
            explanation: 'Divide by x first: dy/dx − (3/x)y = x⁴. I(x) = e^(∫ −3/x dx) = e^(−3 ln x) = x⁻³.',
          },
          {
            prompt: 'What is the complementary function of y″ − 6y′ + 9y = 0?',
            options: ['(A + Bx)e^(3x)', 'Ae^(3x) + Be^(−3x)', 'e^(3x)(A cos x + B sin x)', 'Ae^(3x)'],
            correctIndex: 0,
            explanation: '(m − 3)² = 0 gives a repeated root m = 3, so CF = (A + Bx)e^(3x).',
          },
          {
            prompt: 'If the CF of a 2nd-order ODE is Ae^(2x) + Be^(−x) and the RHS forcing term is 5e^(2x), what trial PI should you choose?',
            options: ['λx e^(2x)', 'λ e^(2x)', 'λx² e^(2x)', 'λ e^(−x)'],
            correctIndex: 0,
            explanation: 'e^(2x) already appears once in the CF, so multiply the trial PI by x → λx e^(2x).',
          },
        ],
        multiSelect: {
          prompt: 'Select TWO correct procedures when solving ay″ + by′ + cy = sin(2x) with y(0) = 1, y′(0) = 0.',
          options: [
            'Use trial PI y = λ cos(2x) + μ sin(2x) unless cos(2x) / sin(2x) is in the CF',
            'Substitute initial conditions ONLY after combining y = CF + PI',
            'Use trial PI y = μ sin(2x) alone because no cosine appears on the RHS',
            'Apply initial conditions to the CF before finding the PI',
          ],
          correctIndices: [0, 1],
          explanation: 'A sine forcing term requires both cos and sin in the trial PI, and initial conditions always apply to the full solution y = CF + PI.',
        },
        fillBlank: {
          prompt: 'Complete the second-order ODE solution structure:',
          segments: ['The general solution of a linear non-homogeneous ODE is the sum of the ', ' and a ', '.'],
          wordBank: ['complementary function', 'particular integral', 'integrating factor', 'determinant'],
          answers: ['complementary function', 'particular integral'],
          explanation: 'By linearity, y_general = y_CF + y_PI.',
        },
        examStimulus: '[Cambridge A-Level Further Maths 9231/21 Style] Consider the differential equation d²y/dx² + 2 dy/dx + 5y = 10.',
        examParts: [
          {
            label: '(a)',
            prompt: 'Find the general solution of the differential equation.',
            marks: 4,
            modelAnswer: 'Auxiliary equation m² + 2m + 5 = 0 gives m = −1 ± 2i, so CF = e^(−x)(A cos 2x + B sin 2x). For RHS = 10, try PI y = k: 5k = 10 so k = 2. General solution: y = e^(−x)(A cos 2x + B sin 2x) + 2.',
            markPoints: [
              { markDescription: 'Solves auxiliary roots m = −1 ± 2i', requiredKeywordGroups: [['-1'], ['2i']] },
              { markDescription: 'Correct CF e^(−x)(A cos 2x + B sin 2x)', requiredKeywordGroups: [['cos 2x'], ['sin 2x']] },
              { markDescription: 'Finds PI = 2 and sums y = CF + 2', numericMatch: { value: 2, tolerance: 0.01 } },
            ],
          },
        ],
      },
    ],
  },
  {
    number: 5,
    title: 'Further Mechanics (Paper 3) — Projectiles, Circular Motion, Elasticity & Collisions',
    accentColor: '#EA580C',
    cheatSummary: 'Trajectory equation of projectiles, horizontal/vertical circular motion, Hooke’s law & elastic potential energy, Newton’s experimental law of restitution, and 2D oblique collisions.',
    cheatFormula: 'y = x tan θ − gx² sec²θ / (2u²) | T = λx/l | EPE = λx²/(2l) | v₂ − v₁ = −e(u₂ − u₁)',
    cheatHeading: 'Paper 3 Further Mechanics Master Equations',
    cheatPoints: [
      'Projectile trajectory: y = x tan θ − (gx²/(2u²))(1 + tan²θ) — quadratic in tan θ lets you find the exact launch angles hitting a given point (x, y)!',
      'Vertical circular motion: combine Conservation of Mechanical Energy (½mv² + mgh = const) with radial F = mv²/r; a string goes slack when T = 0 (at top, v² ≥ gr to complete full loop), whereas a light rod only needs v ≥ 0 at top!',
      'Hooke’s law: Tension T = λx/l and Elastic Potential Energy EPE = λx²/(2l) (modulus λ in Newtons, natural length l, extension x).',
      'Direct & oblique collisions: conserve linear momentum along the line of centres AND apply Newton’s restitution law (separation speed = e × approach speed); velocity perpendicular to the line of centres stays UNCHANGED for smooth spheres!',
    ],
    cheatPitfalls: [
      'A string cannot exert thrust (compression): once x ≤ 0, T = 0 and EPE = 0 immediately!',
      'For a particle sliding off a smooth sphere, it loses contact when normal reaction R = 0 (not when v = 0!).',
      'Kinetic energy is NOT conserved in an inelastic impact (e < 1); always compute KE loss = ½mu₁² + ½mu₂² − (½mv₁² + ½mv₂²).',
    ],
    subtopics: [
      {
        id: 'al-fm-5-1',
        code: '5.1',
        slug: '5.1-projectiles-and-vertical-circular-motion',
        title: 'Projectile Trajectories & Horizontal/Vertical Circular Motion',
        readingMinutes: 13,
        videoTitle: 'Vertical Circular Motion (A2) in 49 mins • A-Level Further Maths, Further Mechanics 2',
        youtubeId: 'SrsknN2D6FQ',
        videoChannel: 'Bicen Maths',
        videoDuration: '49:10',
        courseMatchSummary: '3 of 3 sections match Cambridge International A-Level Further Mathematics (9231 Paper 3)',
        cards: [
          {
            title: 'Cartesian Trajectory Equation & Bounding Envelope',
            summary: 'Eliminating time t from projectile equations yields a quadratic in tan θ for aiming angles and maximum range.',
            bullets: [
              '**Trajectory equation**: from x = ut cos θ and y = ut sin θ − ½gt², eliminate t to get **y = x tan θ − (gx²/(2u²))(1 + tan²θ)**.',
              '**Range on horizontal plane**: R = (u² sin 2θ)/g, maximised at θ = 45° with R_max = u²/g.',
              '**Two launch angles for a target**: setting known (x, y, u) gives a quadratic in tan θ; discriminant ≥ 0 determines whether the target is reachable!',
            ],
            subHeading: 'Projectiles on an Inclined Plane',
            subBullets: [
              'Resolve acceleration g into components parallel (−g sin α) and perpendicular (−g cos α) to a slope inclined at angle α.',
            ],
            exampleHeading: 'Worked example: Maximum horizontal range for u = 20 m/s (g = 10)',
            examples: [
              'R_max = u²/g = 400 / 10 = 40 m achieved at launch angle θ = 45°.',
            ],
            glossaryPills: [
              { term: 'trajectory equation', definition: 'Time-independent Cartesian path y = x tan θ − (gx² sec²θ)/(2u²) of a projectile under uniform gravity.' },
            ],
            diagram: 'forces-free-body',
          },
          {
            title: 'Conical Pendulum & Banked Track Horizontal Circles',
            summary: 'Constant-speed horizontal circular motion requires net inward centripetal force F_c = mv²/r = mω²r.',
            bullets: [
              '**Conical pendulum**: resolve tension vertically (T cos θ = mg) and horizontally (T sin θ = mω²r = mω² l sin θ) ⇒ cos θ = g/(lω²).',
              '**Smooth banked track at angle α**: R sin α = mv²/r and R cos α = mg ⇒ ideal no-slip speed satisfies **v² = rg tan α**.',
              '**Rough banked track**: if speed exceeds √(rg tan α), friction acts DOWN the slope to prevent outward skidding; if slower, friction acts UP the slope.',
            ],
            subHeading: 'Never Draw "Centrifugal Force" on a Free-Body Diagram',
            subBullets: [
              'Only draw real physical forces (weight mg, tension T, normal R, friction F) and equate their inward resultant to mv²/r.',
            ],
            exampleHeading: 'Worked example: Banked track radius 40 m, tan α = 0.25 (g = 10)',
            examples: [
              'No-friction design speed: v = √(rg tan α) = √(40 × 10 × 0.25) = √100 = 10 m/s.',
            ],
            glossaryPills: [
              { term: 'centripetal acceleration', definition: 'Inward radial acceleration a = v²/r = ω²r directed towards the centre of a circular path.' },
            ],
            commonMistake: 'Treating centripetal force as an extra force on the diagram instead of the NET inward component of real forces.',
          },
          {
            title: 'Vertical Circular Motion: Strings vs Light Rods & Smooth Spheres',
            summary: 'Pair Conservation of Energy with radial Newton’s 2nd Law to find tensions, minimum loop speeds, and separation angles.',
            bullets: [
              '**Energy + Radial F = ma**: at angle θ from lowest point, v² = u² − 2gr(1 − cos θ), and T − mg cos θ = mv²/r.',
              '**String vs Light Rod at the top**: a string needs T ≥ 0 at top ⇒ **v_top² ≥ gr ⇒ u_bottom² ≥ 5gr** to complete full circles; a light rod can push outward, so it only needs **v_top > 0 ⇒ u_bottom² > 4gr**!',
              '**Particle sliding off outside of smooth sphere (radius a)**: starts from rest at top → leaves surface when R = 0 ⇒ mg cos θ = mv²/a with v² = 2ga(1 − cos θ) ⇒ **cos θ = 2/3**!',
            ],
            subHeading: 'Motion After String Goes Slack',
            subBullets: [
              'At the instant T = 0 (with v > 0), the particle transitions into a standard free projectile launched tangentially!',
            ],
            exampleHeading: 'Worked example: Minimum speed at bottom of vertical loop (string, r = 1.2 m, g = 10)',
            examples: [
              'u_min = √(5gr) = √(5 × 10 × 1.2) = √60 ≈ 7.75 m/s.',
            ],
            glossaryPills: [
              { term: 'vertical loop condition', definition: 'Minimum bottom speed u ≥ √(5gr) for a string (T ≥ 0 at top) vs u > √(4gr) for a rigid light rod (v > 0 at top).' },
            ],
            memoryAid: 'Vertical circle magic numbers: 5gr for a String (5 letters in S-T-R-I-N-g? Think 5 = String needs tension!); 4gr for a Rod (4-gr)!',
          },
        ],
        checklistPoints: [
          'Use the trajectory equation y = x tan θ − (gx²/2u²)(1 + tan²θ) to solve aiming and range problems.',
          'Analyse conical pendulums and smooth/rough banked tracks using F_in = mv²/r = mω²r.',
          'Solve vertical circular motion problems distinguishing strings (√5gr), rods (√4gr), and spheres (cos θ = 2/3).',
        ],
        mcqs: [
          {
            prompt: 'A bead is attached to a light inextensible STRING of length r and projected horizontally from its lowest point. What is the minimum speed u to complete a full vertical circle?',
            options: ['√(5gr)', '√(4gr)', '√(2gr)', '√(gr)'],
            correctIndex: 0,
            explanation: 'At the top T ≥ 0 requires v² ≥ gr; by energy conservation u² = v² + 4gr ≥ 5gr.',
          },
          {
            prompt: 'A particle slides from rest from the top of a smooth fixed sphere of radius a. At what angle θ from the upward vertical does it leave the sphere?',
            options: ['arccos(2/3)', 'arccos(1/2)', 'arccos(1/3)', '45°'],
            correctIndex: 0,
            explanation: 'R = 0 ⇒ mg cos θ = m(2ga(1 − cos θ))/a ⇒ 3 cos θ = 2 ⇒ cos θ = 2/3.',
          },
          {
            prompt: 'Why is the minimum bottom speed lower for a light RIGID ROD than a string in vertical circular motion?',
            options: [
              'A rod can exert outward thrust (T < 0) so the particle only needs v > 0 at the top',
              'A rod reduces gravitational acceleration',
              'A rod increases centripetal acceleration',
              'Energy is not conserved for a string',
            ],
            correctIndex: 0,
            explanation: 'A rod supports compressive thrust, so it cannot go slack; reaching the top with v > 0 (u > √(4gr)) suffices.',
          },
        ],
        multiSelect: {
          prompt: 'Select TWO true statements about a car moving at speed v on a smooth track banked at angle α (radius r).',
          options: [
            'Vertical equilibrium gives R cos α = mg',
            'Zero side-slip occurs when v² = rg tan α',
            'Horizontal circular motion requires R cos α = mv²/r',
            'The design speed depends directly on the mass of the car',
          ],
          correctIndices: [0, 1],
          explanation: 'R sin α = mv²/r and R cos α = mg divide to give tan α = v²/(rg), independent of mass.',
        },
        fillBlank: {
          prompt: 'Complete the minimum bottom speeds for completing a vertical circle of radius r:',
          segments: ['A particle on a light string requires u ≥ ', ', whereas on a light rigid rod it requires u > ', '.'],
          wordBank: ['√(5gr)', '√(4gr)', '√(2gr)', '√(gr)'],
          answers: ['√(5gr)', '√(4gr)'],
          explanation: 'String requires T ≥ 0 at top (v² ≥ gr ⇒ u² ≥ 5gr); rod only requires v > 0 at top (u² > 4gr).',
        },
        examStimulus: '[Cambridge A-Level Further Maths 9231/31 Style] A particle of mass m is attached to one end of a light inextensible string of length r = 0.8 m and projected horizontally from the lowest point with speed u = 7 m/s (take g = 10 m/s²).',
        examParts: [
          {
            label: '(a)',
            prompt: 'Show whether the particle completes a full vertical circle.',
            marks: 3,
            modelAnswer: 'To complete a full circle on a string, the minimum bottom speed required is √(5gr) = √(5 × 10 × 0.8) = √40 ≈ 6.32 m/s. Since u = 7 m/s > 6.32 m/s (equivalently v_top² = 49 − 32 = 17 > gr = 8), the tension stays positive at the top and the particle completes a full vertical circle.',
            markPoints: [
              { markDescription: 'Calculates critical condition 5gr = 40 (or v_top² = 17 vs gr = 8)', numericMatch: { value: 40, tolerance: 0.2 } },
              { markDescription: 'Concludes full circle is completed since u² = 49 > 40 (T > 0 at top)', requiredKeywordGroups: [['complete', 'full circle'], ['49', '6.32', 'greater', 'positive']] },
            ],
          },
        ],
      },
      {
        id: 'al-fm-5-2',
        code: '5.2',
        slug: '5.2-hookes-law-elastic-strings-springs-and-energy',
        title: 'Hooke’s Law, Elastic Strings & Springs, Equilibrium & Work–Energy Conservation',
        readingMinutes: 12,
        videoTitle: 'Elastic Strings & Springs in 30 minutes • A-Level Further Maths, Further Mechanics',
        youtubeId: 'mw5CkPDrlKg',
        videoChannel: 'Bicen Maths',
        videoDuration: '30:05',
        courseMatchSummary: '3 of 3 sections match Cambridge International A-Level Further Mathematics (9231 Paper 3)',
        cards: [
          {
            title: 'Hooke’s Law: Modulus of Elasticity λ & Stiffness k',
            summary: 'Tension (or thrust in a spring) is directly proportional to extension x up to the elastic limit.',
            bullets: [
              '**Cambridge Hooke’s Law form**: **T = λx / l**, where λ is the modulus of elasticity (in Newtons), l is the natural (unstretched) length, and x is the extension.',
              '**Strings vs Springs**: an elastic STRING only carries tension when stretched (x > 0; goes slack with T = 0 if length < l), whereas a SPRING carries both tension (stretched) and thrust (compressed)!',
              '**Connected strings/springs**: at equilibrium, balance forces at the particle (e.g., T₁ = T₂ + mg); note total stretched length constraint x₁ + x₂ = D − l₁ − l₂.',
            ],
            subHeading: 'Comparing λ/l to Physics Spring Constant k',
            subBullets: [
              'Notice stiffness k = λ/l: halving a spring’s natural length DOUBLES its stiffness while keeping λ constant!',
            ],
            exampleHeading: 'Worked example: Equilibrium extension of hanging mass',
            examples: [
              'Mass 2 kg hangs from spring (l = 0.5 m, λ = 40 N, g = 10): T = mg ⇒ 40x / 0.5 = 20 ⇒ 80x = 20 ⇒ x = 0.25 m.',
            ],
            glossaryPills: [
              { term: 'modulus of elasticity (λ)', definition: 'Material constant (in Newtons) equal to the force required to double the natural length of a Hookean elastic string or spring.' },
              { term: 'natural length (l)', definition: 'The unstretched, uncompressed length of an elastic string or spring at zero tension.' },
            ],
          },
          {
            title: 'Elastic Potential Energy (EPE) & Work–Energy Principle',
            summary: 'Integrating tension T = λx/l with respect to extension gives EPE = λx²/(2l), powering instant energy-conservation solutions.',
            bullets: [
              '**Elastic Potential Energy**: EPE = ∫(0 to x) (λu/l) du = **λx² / (2l)** (always ≥ 0; zero whenever an elastic string is slack!).',
              '**Conservation of Mechanical Energy (smooth system)**: KE₁ + GPE₁ + EPE₁ = KE₂ + GPE₂ + EPE₂.',
              '**Work–Energy with Friction**: Final Total Energy − Initial Total Energy = Work done by driving force − Work done against friction (F·d).',
            ],
            subHeading: 'Where Does Maximum Speed Occur?',
            subBullets: [
              'Maximum speed occurs NOT when the string becomes slack, but at the **equilibrium position** where acceleration a = 0 (net force = 0)!',
            ],
            exampleHeading: 'Worked example: Bungee drop maximum extension (m = 2 kg, l = 2 m, λ = 80 N, g = 10)',
            examples: [
              'Loss in GPE = Gain in EPE ⇒ mg(l + x) = λx²/(2l) ⇒ 20(2 + x) = 20x² ⇒ x² − x − 2 = 0 ⇒ x = 2 m (reject x = −1 m).',
            ],
            glossaryPills: [
              { term: 'elastic potential energy', definition: 'Energy stored in a stretched or compressed elastic string/spring, given by λx²/(2l).' },
            ],
            commonMistake: 'Forgetting to include the natural length l inside the GPE drop mg(l + x) when a particle falls from the fixed point of attachment!',
          },
          {
            title: 'Variable-Acceleration Motion & Simple Harmonic Equilibrium',
            summary: 'Differentiating energy or applying F = ma = −(λ/l)y links elastic springs directly to SHM oscillations.',
            bullets: [
              '**Equation of motion about equilibrium**: if displacement from equilibrium is y, the net restoring force is −(λ/l)y, giving ÿ = −(λ/(ml))y.',
              '**SHM angular frequency**: ω = √(λ/(ml)) and period T = 2π √(ml/λ), valid as long as an elastic string remains taut throughout the oscillation!',
              '**Two identical strings**: effective stiffness doubles (ω² = 2λ/(ml)), and total EPE sums the individual EPE of each stretched string.',
            ],
            subHeading: 'Checking Whether a String Goes Slack in Vertical Oscillation',
            subBullets: [
              'String stays taut throughout iff amplitude A ≤ equilibrium extension e = mgl/λ.',
            ],
            exampleHeading: 'Worked example: Maximum speed during vertical spring drop',
            examples: [
              'Equilibrium extension e = mgl/λ. Apply energy conservation between release point and y = l + e to solve directly for v_max!',
            ],
            glossaryPills: [
              { term: 'work–energy principle', definition: 'Net work done by non-conservative forces equals the change in total mechanical energy (KE + GPE + EPE).' },
            ],
            memoryAid: 'T = λx/l (derivative of EPE) and EPE = λx²/(2l) — notice d/dx(λx²/2l) = λx/l!',
          },
        ],
        checklistPoints: [
          'Apply Hooke’s law T = λx/l to equilibrium problems with single and connected strings/springs.',
          'Compute EPE = λx²/(2l) and solve conservative and frictional work–energy problems cleanly.',
          'Identify maximum speed at the zero-acceleration equilibrium position and check slack-string conditions.',
        ],
        mcqs: [
          {
            prompt: 'An elastic string of natural length 1.5 m and modulus λ = 60 N is stretched to a total length of 2.0 m. What is its elastic potential energy?',
            options: ['5 J', '10 J', '20 J', '80 J'],
            correctIndex: 0,
            explanation: 'Extension x = 2.0 − 1.5 = 0.5 m. EPE = λx²/(2l) = 60 × 0.25 / (2 × 1.5) = 15 / 3 = 5 J.',
          },
          {
            prompt: 'When a mass is dropped from the point of suspension of an elastic string, where does it reach its maximum speed?',
            options: [
              'At the equilibrium extension where T = mg',
              'At the instant the string first becomes taut (x = 0)',
              'At the lowest point of the motion',
              'Halfway between the suspension point and the lowest point',
            ],
            correctIndex: 0,
            explanation: 'While T < mg the mass still accelerates downwards; maximum speed occurs where net force = 0 (T = mg).',
          },
          {
            prompt: 'How does an elastic string differ mechanically from a light helical spring?',
            options: [
              'A string becomes slack (T = 0) when shorter than l, whereas a spring exerts thrust under compression',
              'A spring does not obey Hooke’s law',
              'A string stores twice the EPE for the same λ and l',
              'A string cannot be used in vertical motion',
            ],
            correctIndex: 0,
            explanation: 'Strings cannot sustain compressive thrust: T = 0 and EPE = 0 whenever length ≤ l.',
          },
        ],
        multiSelect: {
          prompt: 'Select TWO true statements about Hooke’s law T = λx/l.',
          options: [
            'The SI unit of modulus of elasticity λ is the Newton (N)',
            'EPE is the area under the Tension vs Extension graph: ½Tx = λx²/(2l)',
            'x represents the total stretched length rather than the extension',
            'If extension doubles, stored EPE doubles',
          ],
          correctIndices: [0, 1],
          explanation: 'x/l is dimensionless so λ has units of Newtons; EPE scales quadratically with extension (4× when x doubles).',
        },
        fillBlank: {
          prompt: 'Complete the Hooke’s law and elastic energy equations:',
          segments: ['Tension T = ', ', and stored Elastic Potential Energy EPE = ', '.'],
          wordBank: ['λx / l', 'λx² / (2l)', 'λl / x', '½ λx'],
          answers: ['λx / l', 'λx² / (2l)'],
          explanation: 'T = λx/l and integrating T dx gives EPE = λx²/(2l).',
        },
        examStimulus: '[Cambridge A-Level Further Maths 9231/31 Style] A particle of mass 1.5 kg is attached to one end of an elastic string of natural length 2 m and modulus λ = 60 N fixed at ceiling point O. It is released from rest at O (g = 10 m/s²).',
        examParts: [
          {
            label: '(a)',
            prompt: 'Find the extension x of the string at the equilibrium position where the particle achieves maximum speed.',
            marks: 2,
            modelAnswer: 'At equilibrium T = mg ⇒ λx / l = 1.5 × 10 ⇒ 60x / 2 = 15 ⇒ 30x = 15 ⇒ x = 0.5 m.',
            markPoints: [
              { markDescription: 'Equates Hooke’s tension 60x/2 to weight 15 N', requiredKeywordGroups: [['15'], ['30', '60']] },
              { markDescription: 'Correct extension x = 0.5 m', numericMatch: { value: 0.5, tolerance: 0.01 } },
            ],
          },
          {
            label: '(b)',
            prompt: 'Calculate the elastic potential energy stored in the string when x = 1.0 m.',
            marks: 2,
            modelAnswer: 'EPE = λx² / (2l) = 60 × 1.0² / (2 × 2) = 60 / 4 = 15 J.',
            markPoints: [
              { markDescription: 'Correct EPE value 15 J', numericMatch: { value: 15, tolerance: 0.05 } },
            ],
          },
        ],
      },
      {
        id: 'al-fm-5-3',
        code: '5.3',
        slug: '5.3-momentum-restitution-and-oblique-collisions',
        title: 'Momentum, Impulse, Newton’s Law of Restitution & 2D Oblique Collisions',
        readingMinutes: 13,
        videoTitle: 'Elastic Collisions in 1D in 46 minutes • A-Level Further Maths, Further Mechanics',
        youtubeId: 'dwE8rFjs7SQ',
        videoChannel: 'Bicen Maths',
        videoDuration: '46:05',
        courseMatchSummary: '3 of 3 sections match Cambridge International A-Level Further Mathematics (9231 Paper 3)',
        cards: [
          {
            title: 'Direct Impacts & Newton’s Experimental Law of Restitution',
            summary: 'Solve every 1D collision by pairing Conservation of Linear Momentum (CLM) with Newton’s Restitution Law.',
            bullets: [
              '**CLM**: m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂ (assign one consistent positive direction FIRST!).',
              '**Newton’s Restitution Law**: speed of separation = e × speed of approach, written algebraically as **v₂ − v₁ = e(u₁ − u₂)** (where 0 ≤ e ≤ 1).',
              '**Limiting cases**: **e = 1** = perfectly elastic (KE conserved); **e = 0** = perfectly inelastic (spheres coalesce and move with a common velocity).',
            ],
            subHeading: 'Impulse & Loss of Kinetic Energy',
            subBullets: [
              'Impulse on sphere 2 is I = m₂(v₂ − u₂); on sphere 1 is −I = m₁(v₁ − u₁).',
              'KE lost = ½m₁u₁² + ½m₂u₂² − (½m₁v₁² + ½m₂v₂²).',
            ],
            exampleHeading: 'Worked example: Direct collision (m₁ = 2 kg, u₁ = 6 m/s; m₂ = 4 kg, u₂ = 0; e = 0.5)',
            examples: [
              'CLM: 12 = 2v₁ + 4v₂ ⇒ v₁ + 2v₂ = 6. NEL: v₂ − v₁ = 0.5(6) = 3. Adding: 3v₂ = 9 ⇒ v₂ = 3 m/s, v₁ = 0 m/s.',
            ],
            glossaryPills: [
              { term: 'coefficient of restitution (e)', definition: 'Dimensionless ratio (0 ≤ e ≤ 1) of relative speed of separation to relative speed of approach along the line of impact.' },
              { term: 'coalescence', definition: 'Perfectly inelastic impact (e = 0) in which colliding bodies stick together and share a common velocity.' },
            ],
            memoryAid: 'CLM + NEL = 2 linear equations for 2 unknown velocities (v₁, v₂) — ALWAYS draw a Before/After arrow diagram!',
          },
          {
            title: 'Oblique Impact with a Smooth Fixed Wall & Deflection Angle',
            summary: 'Decompose velocity parallel and perpendicular to a smooth wall: parallel is unchanged, perpendicular reverses scaled by e.',
            bullets: [
              '**Parallel to smooth wall**: zero tangential impulse ⇒ **v_∥ = u cos α** (unchanged!).',
              '**Perpendicular to smooth wall**: rebounds with **v_⊥ = e · u sin α**.',
              '**Rebound angle β**: tan β = v_⊥ / v_∥ = **e tan α**; total deflection angle = α + β (or angle change between initial and final rays).',
            ],
            subHeading: 'Vector Form for Wall Impacts',
            subBullets: [
              'In vector problems with unit normal n̂, impulse is strictly along n̂: v = u − (1 + e)(u · n̂)n̂!',
            ],
            exampleHeading: 'Worked example: Ball hits smooth wall at 45° with e = 0.5',
            examples: [
              'tan β = e tan 45° = 0.5(1) = 0.5 ⇒ β = arctan(0.5) ≈ 26.6°.',
            ],
            glossaryPills: [
              { term: 'line of centres', definition: 'The straight line joining the centres of two smooth colliding spheres, along which the entire impulse acts.' },
            ],
            commonMistake: 'Applying e to the PARALLEL component instead of the PERPENDICULAR component of velocity!',
          },
          {
            title: '2D Oblique Collisions Between Two Smooth Spheres',
            summary: 'Resolve both velocities along and perpendicular to the line of centres: perpendicular components are unchanged, while parallel components obey 1D CLM + NEL.',
            bullets: [
              '**Perpendicular to line of centres (smooth spheres)**: NO impulse acts perpendicular to the line of centres, so **v₁⊥ = u₁⊥** and **v₂⊥ = u₂⊥**!',
              '**Along line of centres**: apply standard 1D CLM (m₁u₁∥ + m₂u₂∥ = m₁v₁∥ + m₂v₂∥) and NEL (v₂∥ − v₁∥ = e(u₁∥ − u₂∥)).',
              '**Conditions for subsequent collisions**: when sphere A hits B then B rebounds off a wall, a second collision happens iff returning speed of B exceeds speed of A in the same direction (or moves towards A).',
            ],
            subHeading: 'Recombining Velocity Components',
            subBullets: [
              'Final speed of sphere 1 is √(v₁∥² + v₁⊥²), and direction angle θ satisfies tan θ = v₁⊥ / v₁∥.',
            ],
            exampleHeading: 'Worked example: Equal-mass elastic (e = 1) oblique collision with stationary sphere',
            examples: [
              'Along line of centres: v₁∥ = 0, v₂∥ = u cos α. Perpendicular: v₁⊥ = u sin α, v₂⊥ = 0. The two spheres separate at exactly 90°!',
            ],
            glossaryPills: [
              { term: 'oblique impact', definition: 'Two-dimensional collision in which at least one velocity is angled to the common normal (line of centres).' },
            ],
          },
        ],
        checklistPoints: [
          'Solve 1D direct collisions and successive wall-rebound conditions using CLM + NEL.',
          'Compute impulse magnitudes and kinetic energy loss accurately.',
          'Resolve 2D oblique impacts against walls and between smooth spheres along and perpendicular to the line of impact.',
        ],
        mcqs: [
          {
            prompt: 'A smooth sphere strikes a smooth horizontal cushion at angle α to the cushion with restitution e. Which relation gives the rebound angle β to the cushion?',
            options: ['tan β = e tan α', 'tan α = e tan β', 'sin β = e sin α', 'cos β = e cos α'],
            correctIndex: 0,
            explanation: 'v_⊥ = e u sin α and v_∥ = u cos α, so tan β = v_⊥ / v_∥ = e tan α.',
          },
          {
            prompt: 'Two identical smooth spheres collide obliquely with e = 1 and the second sphere is initially at rest. What is the angle between their paths after impact?',
            options: ['90°', '45°', '60°', '180°'],
            correctIndex: 0,
            explanation: 'Sphere 1 loses all parallel velocity (moves purely perpendicular) while sphere 2 moves purely along the line of centres: 90° apart.',
          },
          {
            prompt: 'What is the value of e in a perfectly inelastic collision where two bodies coalesce?',
            options: ['0', '1', '0.5', '−1'],
            correctIndex: 0,
            explanation: 'Coalescence means speed of separation = 0, so e = 0.',
          },
        ],
        multiSelect: {
          prompt: 'Select TWO true statements for a 2D oblique collision between two smooth spheres.',
          options: [
            'The velocity component of each sphere perpendicular to the line of centres is unchanged',
            'Impulse acts solely along the line of centres',
            'Total kinetic energy is always conserved regardless of e',
            'Both spheres must move along the line of centres after collision',
          ],
          correctIndices: [0, 1],
          explanation: 'Smooth spheres cannot exert tangential friction, so impulse acts strictly along the line of centres and perpendicular velocity components stay constant.',
        },
        fillBlank: {
          prompt: 'Complete Newton’s experimental law of restitution:',
          segments: ['The speed of ', ' along the line of impact equals e multiplied by the speed of ', '.'],
          wordBank: ['separation', 'approach', 'impulse', 'deflection'],
          answers: ['separation', 'approach'],
          explanation: 'NEL states: relative speed of separation = e × relative speed of approach.',
        },
        examStimulus: '[Cambridge A-Level Further Maths 9231/31 Style] Smooth sphere A (mass 3 kg, speed 8 m/s) collides directly with stationary smooth sphere B (mass 5 kg) with coefficient of restitution e = 0.5.',
        examParts: [
          {
            label: '(a)',
            prompt: 'Find the velocities of A and B immediately after the collision.',
            marks: 4,
            modelAnswer: 'CLM: 3(8) + 0 = 3v_A + 5v_B ⇒ 3v_A + 5v_B = 24. NEL: v_B − v_A = 0.5(8 − 0) = 4 ⇒ v_A = v_B − 4. Substitute: 3(v_B − 4) + 5v_B = 24 ⇒ 8v_B = 36 ⇒ v_B = 4.5 m/s, and v_A = 0.5 m/s.',
            markPoints: [
              { markDescription: 'Correct velocity of B = 4.5 m/s', numericMatch: { value: 4.5, tolerance: 0.05 } },
              { markDescription: 'Correct velocity of A = 0.5 m/s', numericMatch: { value: 0.5, tolerance: 0.05 } },
            ],
          },
        ],
      },
    ],
  },
  {
    number: 6,
    title: 'Further Probability & Statistics (Paper 4) — CRVs, t-Tests, PGFs, χ² & Non-Parametric Tests',
    accentColor: '#059669',
    cheatSummary: 'Continuous random variable transformations, Student’s t-distribution & confidence intervals, Probability Generating Functions G_X(t), χ² goodness-of-fit/contingency tests, and Wilcoxon non-parametric tests.',
    cheatFormula: '∫ f(x) dx = 1 | t = (x̄ − μ)/(s/√n) | E(X) = G′(1) | χ² = Σ(O − E)²/E',
    cheatHeading: 'Paper 4 Further Statistics Core Formulae',
    cheatPoints: [
      'CRV transformations Y = g(X): find CDF F_Y(y) = P(g(X) ≤ y) first, then differentiate with respect to y to get PDF f_Y(y) (never skip the CDF step!).',
      'Small-sample unknown-σ inference uses Student’s t-distribution with ν = n − 1 degrees of freedom (unbiased variance s² = [Σx² − (Σx)²/n]/(n − 1)); two-sample pooled t-test uses ν = n₁ + n₂ − 2.',
      'Probability Generating Function G_X(t) = E(tˣ) = Σ p_r tʳ: G(1) = 1, E(X) = G′(1), Var(X) = G″(1) + G′(1) − [G′(1)]², and for independent sums G_(X+Y)(t) = G_X(t)·G_Y(t)!',
      'Chi-squared test χ² = Σ(O − E)²/E: ALWAYS merge adjacent classes with expected frequency E < 5 BEFORE counting degrees of freedom ν = (merged classes) − 1 − (estimated parameters)!',
    ],
    cheatPitfalls: [
      'In a χ² goodness-of-fit test, subtract 1 extra degree of freedom for EACH parameter estimated from the sample (e.g., λ in Poisson or p in Binomial)!',
      'In Wilcoxon signed-rank tests, discard zero differences BEFORE ranking |d|, and compare the SMALLER of P⁺ and P⁻ (or appropriate tail) against critical tables.',
      'For independent linear scaling Y = aX + b, G_Y(t) = tᵇ G_X(tᵃ), NOT a·G_X(t) + b!',
    ],
    subtopics: [
      {
        id: 'al-fm-6-1',
        code: '6.1',
        slug: '6.1-continuous-random-variables-and-t-tests',
        title: 'Continuous Random Variable Transformations, t-Distribution & Confidence Intervals',
        readingMinutes: 13,
        videoTitle: 'Central Limit Theorem & Sample Distributions in 23 minutes • A-Level Further Maths',
        youtubeId: '256i_V3UURc',
        videoChannel: 'Bicen Maths',
        videoDuration: '23:18',
        courseMatchSummary: '3 of 3 sections match Cambridge International A-Level Further Mathematics (9231 Paper 4)',
        cards: [
          {
            title: 'PDFs, CDFs & Transformations of Continuous Random Variables',
            summary: 'Find the PDF of Y = g(X) cleanly by transforming the cumulative distribution function F_Y(y) and differentiating.',
            bullets: [
              '**Core PDF/CDF rules**: ∫ f(x) dx = 1, F(x) = ∫(−∞ to x) f(t) dt, f(x) = F′(x), median m satisfies F(m) = 0.5.',
              '**Expectation & Variance**: E(g(X)) = ∫ g(x) f(x) dx; Var(X) = E(X²) − [E(X)]².',
              '**Transformation method**: for monotonic Y = g(X), write F_Y(y) = P(Y ≤ y) = P(g(X) ≤ y) = F_X(g⁻¹(y)) (reversing inequality if g is decreasing!), then differentiate f_Y(y) = d/dy F_Y(y) and state the NEW domain of y!',
            ],
            subHeading: 'Always Update the Domain of Y',
            subBullets: [
              'If X ∈ [0, 2] and Y = X², then Y ∈ [0, 4] — omitting the domain loses the final accuracy mark.',
            ],
            exampleHeading: 'Worked example: f_X(x) = 2x on [0, 1]; find PDF of Y = √X',
            examples: [
              'F_X(x) = x². F_Y(y) = P(√X ≤ y) = P(X ≤ y²) = (y²)² = y⁴ for 0 ≤ y ≤ 1 ⇒ f_Y(y) = 4y³ on [0, 1].',
            ],
            glossaryPills: [
              { term: 'cumulative distribution function (CDF)', definition: 'Function F(x) = P(X ≤ x) giving cumulative probability up to x; its derivative is the PDF f(x).' },
              { term: 'probability density function (PDF)', definition: 'Non-negative function f(x) whose integral over an interval equals the probability that X lies in that interval.' },
            ],
            diagram: 'normal-distribution-bell',
          },
          {
            title: 'Student’s t-Distribution & Small-Sample Confidence Intervals',
            summary: 'When population variance σ² is unknown and sample size n is small from a Normal population, use the heavier-tailed t-distribution.',
            bullets: [
              '**Unbiased sample variance**: s² = [1/(n − 1)] [Σx² − (Σx)²/n] (divide by n − 1, NOT n!).',
              '**One-sample t-test**: test statistic **t = (x̄ − μ₀) / (s / √n)** follows t_(n−1) under H₀ (requires underlying Normal population assumption).',
              '**Confidence interval for μ**: **x̄ ± t_crit · (s / √n)** where t_crit is read for ν = n − 1 and 1 − α/2 (e.g., 95% CI uses 0.975 column).',
            ],
            subHeading: 'Paired vs Unpaired Two-Sample t-Tests',
            subBullets: [
              '**Paired test**: compute differences d_i = x_i − y_i and run a single-sample t-test on d̄ (ν = n − 1).',
              '**Two-sample pooled test**: assumes independent Normal populations with EQUAL variances σ₁² = σ₂²; s_p² = [(n₁−1)s₁² + (n₂−1)s₂²] / (n₁ + n₂ − 2) with ν = n₁ + n₂ − 2.',
            ],
            exampleHeading: 'Worked example: Unbiased variance from n = 5 values summing to 20, Σx² = 96',
            examples: [
              's² = [96 − 20²/5] / (5 − 1) = (96 − 80) / 4 = 4 ⇒ s = 2.',
            ],
            glossaryPills: [
              { term: 'Student’s t-distribution', definition: 'Symmetric bell-shaped sampling distribution with heavier tails than N(0,1), parametrised by degrees of freedom ν when σ is estimated by s.' },
              { term: 'pooled variance (s_p²)', definition: 'Weighted average of two sample variances used in a two-sample t-test assuming equal population variances.' },
            ],
            commonMistake: 'Forgetting to state the Normal population assumption (and equal-variance assumption for a pooled two-sample t-test) in Cambridge Paper 4!',
          },
          {
            title: 'Interpreting Confidence Intervals & Hypothesis Decisions',
            summary: 'State precise contextual conclusions and understand the duality between two-tailed tests and confidence intervals.',
            bullets: [
              '**Meaning of a 95% CI**: if repeated random samples of size n were taken, 95% of the resulting intervals would contain the true unknown population mean μ.',
              '**CI–Test duality**: a two-tailed test at significance level α rejects H₀: μ = μ₀ iff μ₀ lies OUTSIDE the 100(1 − α)% confidence interval.',
              '**Contextual conclusion**: never write "Accept H₀" alone — always conclude "There is insufficient evidence at the 5% level to suggest that [context]".',
            ],
            subHeading: 'Checking Test Direction (One-Tailed vs Two-Tailed)',
            subBullets: [
              'Words like "greater", "reduced", "improved" indicate a one-tailed H₁; "changed" or "differs" indicate a two-tailed H₁ (splitting α into α/2 in each tail).',
            ],
            exampleHeading: 'Worked example: Two-tailed 5% test vs 95% CI',
            examples: [
              'If the 95% CI for mean battery life is [11.2 h, 12.8 h], testing H₀: μ = 13.0 at 5% two-tailed rejects H₀ immediately because 13.0 lies outside the interval.',
            ],
            glossaryPills: [
              { term: 'degrees of freedom (ν)', definition: 'Number of independent values free to vary when estimating a statistic (n − 1 for one-sample t-test; n₁ + n₂ − 2 for pooled two-sample t-test).' },
            ],
            memoryAid: 'Small n + Unknown σ + Normal population = t-test (divide by n − 1 for s²)!',
          },
        ],
        checklistPoints: [
          'Transform continuous random variables Y = g(X) cleanly via CDF differentiation and updated domains.',
          'Compute unbiased sample variance s², one-sample, paired, and pooled two-sample t-statistics accurately.',
          'Construct and interpret t-based confidence intervals and state required Normal/equal-variance assumptions.',
        ],
        mcqs: [
          {
            prompt: 'A two-sample pooled t-test compares independent Normal samples of sizes n₁ = 8 and n₂ = 10. How many degrees of freedom ν are used?',
            options: ['16', '17', '18', '15'],
            correctIndex: 0,
            explanation: 'Pooled two-sample t-test uses ν = n₁ + n₂ − 2 = 8 + 10 − 2 = 16.',
          },
          {
            prompt: 'Which assumption is required to run a one-sample t-test on n = 7 observations with unknown σ?',
            options: [
              'The underlying population is Normally distributed',
              'The population variance is known exactly',
              'The sample size must exceed 30',
              'The population distribution must be uniform',
            ],
            correctIndex: 0,
            explanation: 'For small n, t = (x̄ − μ)/(s/√n) follows Student’s t_(n−1) only if the parent population is Normal.',
          },
          {
            prompt: 'If X has CDF F_X(x) = x² on [0, 1] and Y = 2X, what is F_Y(y) on [0, 2]?',
            options: ['y² / 4', '4y²', '2y²', 'y² / 2'],
            correctIndex: 0,
            explanation: 'F_Y(y) = P(2X ≤ y) = P(X ≤ y/2) = (y/2)² = y²/4.',
          },
        ],
        multiSelect: {
          prompt: 'Select TWO true properties of Student’s t-distribution.',
          options: [
            'It is symmetric about 0 with heavier tails than N(0, 1)',
            'As degrees of freedom ν → ∞, it converges to the standard Normal N(0, 1)',
            'It is skewed positively like the chi-squared distribution',
            'It requires knowing the exact population standard deviation σ',
          ],
          correctIndices: [0, 1],
          explanation: 'Student’s t is symmetric around 0 with wider tails to reflect uncertainty in s, approaching N(0, 1) for large ν.',
        },
        fillBlank: {
          prompt: 'Complete the small-sample t-test formula:',
          segments: ['The test statistic t = (x̄ − μ₀) / ', ', using ', ' degrees of freedom for a single sample of size n.'],
          wordBank: ['(s / √n)', 'n − 1', '(s / n)', 'n − 2'],
          answers: ['(s / √n)', 'n − 1'],
          explanation: 'Standard error is s/√n and one-sample t has ν = n − 1 degrees of freedom.',
        },
        examStimulus: '[Cambridge A-Level Further Maths 9231/41 Style] A random sample of n = 9 measurements from a Normal population gives Σx = 180 and Σx² = 3728.',
        examParts: [
          {
            label: '(a)',
            prompt: 'Calculate the sample mean x̄ and the unbiased estimate of population variance s².',
            marks: 3,
            modelAnswer: 'Sample mean x̄ = 180 / 9 = 20. Unbiased variance s² = [3728 − 180²/9] / (9 − 1) = (3728 − 3600) / 8 = 128 / 8 = 16 (so s = 4).',
            markPoints: [
              { markDescription: 'Correct sample mean x̄ = 20', numericMatch: { value: 20, tolerance: 0.01 } },
              { markDescription: 'Correct unbiased variance s² = 16', numericMatch: { value: 16, tolerance: 0.05 } },
            ],
          },
          {
            label: '(b)',
            prompt: 'State the test statistic t for testing H₀: μ = 18 and the degrees of freedom ν.',
            marks: 2,
            modelAnswer: 't = (20 − 18) / (4 / √9) = 2 / (4/3) = 1.5, with ν = 9 − 1 = 8 degrees of freedom.',
            markPoints: [
              { markDescription: 'Correct t-statistic 1.5', numericMatch: { value: 1.5, tolerance: 0.02 } },
              { markDescription: 'Correct degrees of freedom 8', numericMatch: { value: 8, tolerance: 0.01 } },
            ],
          },
        ],
      },
      {
        id: 'al-fm-6-2',
        code: '6.2',
        slug: '6.2-pgf-chi-squared-and-non-parametric-tests',
        title: 'Probability Generating Functions (PGFs), χ² Tests & Non-Parametric Wilcoxon Tests',
        readingMinutes: 14,
        videoTitle: 'Chi-squared Tests in 38 minutes • A-Level Further Maths, Further Statistics 1',
        youtubeId: '8F8t2hzJWJo',
        videoChannel: 'Bicen Maths',
        videoDuration: '38:20',
        courseMatchSummary: '3 of 3 sections match Cambridge International A-Level Further Mathematics (9231 Paper 4)',
        cards: [
          {
            title: 'Probability Generating Functions G_X(t)',
            summary: 'Encode an entire discrete distribution into a polynomial/power series whose derivatives at t = 1 yield mean and variance.',
            bullets: [
              '**Definition**: G_X(t) = E(tˣ) = Σ P(X = r) · tʳ; always satisfies **G_X(1) = 1** (sum of probabilities = 1).',
              '**Mean & Variance**: **E(X) = G′_X(1)**; **Var(X) = G″_X(1) + G′_X(1) − [G′_X(1)]²**.',
              '**Sums of independent RVs**: if X and Y are independent, **G_(X+Y)(t) = G_X(t) · G_Y(t)**! For Z = aX + b, G_Z(t) = tᵇ G_X(tᵃ).',
            ],
            subHeading: 'Standard MF19 PGFs',
            subBullets: [
              'Binomial B(n, p): (1 − p + pt)ⁿ; Geometric Geo(p): pt / (1 − qt); Poisson Po(λ): e^(λ(t − 1)).',
            ],
            exampleHeading: 'Worked example: Mean of X with G_X(t) = (0.4 + 0.6t)⁵',
            examples: [
              'G′_X(t) = 5(0.6)(0.4 + 0.6t)⁴ ⇒ E(X) = G′_X(1) = 3(1)⁴ = 3 (matches np = 5 × 0.6 = 3!).',
            ],
            glossaryPills: [
              { term: 'probability generating function', definition: 'Power series G_X(t) = Σ P(X = r) tʳ whose coefficient of tʳ is P(X = r) and derivatives at t = 1 yield moments.' },
            ],
            memoryAid: 'G(1) = 1, G′(1) = Mean, Var = G″(1) + G′(1) − [G′(1)]²!',
          },
          {
            title: 'Chi-Squared (χ²) Goodness-of-Fit & Contingency Table Tests',
            summary: 'Compare observed frequencies O with theoretical expected frequencies E using χ² = Σ(O − E)²/E.',
            bullets: [
              '**Test statistic**: **χ² = Σ (O_i − E_i)² / E_i** (equivalently Σ(O_i²/E_i) − N). Always a RIGHT-TAILED test: reject H₀ if χ²_calc > χ²_crit.',
              '**Merging rule**: EVERY expected frequency MUST satisfy **E_i ≥ 5** — merge adjacent low-frequency cells before calculating χ² and ν!',
              '**Degrees of freedom ν**: Goodness-of-fit: **ν = k − 1 − m** (k = merged cells, m = parameters estimated from data); r × c contingency table: **ν = (r − 1)(c − 1)** (expected cell E = Row Total × Col Total / Grand Total).',
            ],
            subHeading: 'Yates’ Continuity Correction (Note for CIE 9231)',
            subBullets: [
              'CIE 9231 explicitly does NOT require Yates’ correction on 2×2 tables — just check E ≥ 5 and use ν = 1.',
            ],
            exampleHeading: 'Worked example: Goodness-of-fit to Poisson with estimated mean λ',
            examples: [
              'If 7 original categories merge to 5 cells (all E ≥ 5) and λ was estimated from the sample (m = 1), ν = 5 − 1 − 1 = 3.',
            ],
            glossaryPills: [
              { term: 'goodness-of-fit test', definition: 'Chi-squared test measuring whether observed sample counts match a specified theoretical distribution.' },
              { term: 'contingency table', definition: 'Two-way frequency table testing independence between two categorical variables with ν = (r − 1)(c − 1).' },
            ],
            commonMistake: 'Counting degrees of freedom BEFORE merging cells with E < 5, or forgetting to subtract m = 1 when a distribution parameter was estimated from the data!',
          },
          {
            title: 'Non-Parametric Tests: Sign Test, Wilcoxon Signed-Rank & Mann–Whitney U',
            summary: 'When the parent population is NOT Normal (or only ordinal/skewed), test population medians with distribution-free rank tests.',
            bullets: [
              '**Single-sample Sign Test**: count values above/below hypothesised median m₀ (discard exact ties = m₀) and test using B(n, 0.5).',
              '**Wilcoxon Signed-Rank Test (requires symmetry!)**: find d_i = x_i − m₀ (discard 0s), rank |d_i| from 1 to n, sum positive ranks P⁺ and negative ranks P⁻; test statistic T = min(P⁺, P⁻) (reject H₀ if T ≤ critical value!).',
              '**Wilcoxon Rank-Sum (Mann–Whitney) Test**: combine two independent samples of sizes m ≤ n, rank all m + n values, compute R_m = sum of ranks in smaller sample, test min(R_m, m(m + n + 1) − R_m) against tables (or Normal approx for large samples).',
            ],
            subHeading: 'Key Difference in Rejection Direction!',
            subBullets: [
              'Unlike z, t, and χ² (reject when BIG), Wilcoxon T rejects H₀ when T is **SMALLER THAN OR EQUAL TO** the critical value!',
            ],
            exampleHeading: 'Worked example: Wilcoxon signed-rank decision',
            examples: [
              'If P⁺ = 54, P⁻ = 24 and two-tailed 5% critical value is 17, since T = 24 > 17 we do NOT reject H₀.',
            ],
            glossaryPills: [
              { term: 'Wilcoxon signed-rank test', definition: 'Non-parametric median test using signed ranks of differences from m₀, assuming a symmetric continuous distribution.' },
              { term: 'non-parametric test', definition: 'Distribution-free hypothesis test making no assumption that the underlying population is Normal.' },
            ],
          },
        ],
        checklistPoints: [
          'Derive and manipulate PGFs to compute probabilities, E(X), Var(X), and independent sums.',
          'Execute χ² goodness-of-fit and contingency tests with proper E ≥ 5 merging and degrees of freedom.',
          'Perform Sign, Wilcoxon signed-rank, and Wilcoxon rank-sum tests and state exact distributional assumptions.',
        ],
        mcqs: [
          {
            prompt: 'A discrete random variable X has PGF G_X(t) = ¼(1 + t)². What is E(X)?',
            options: ['1', '0.5', '2', '0.25'],
            correctIndex: 0,
            explanation: 'G′_X(t) = ½(1 + t), so E(X) = G′_X(1) = ½(2) = 1.',
          },
          {
            prompt: 'In a 3 × 4 contingency table test of independence (all E ≥ 5), how many degrees of freedom are used?',
            options: ['6', '11', '12', '7'],
            correctIndex: 0,
            explanation: 'ν = (r − 1)(c − 1) = (3 − 1)(4 − 1) = 2 × 3 = 6.',
          },
          {
            prompt: 'In a Wilcoxon signed-rank test, when do you reject the null hypothesis H₀?',
            options: [
              'When test statistic T ≤ critical value',
              'When test statistic T > critical value',
              'Whenever P⁺ > P⁻',
              'Only when the sample size exceeds 30',
            ],
            correctIndex: 0,
            explanation: 'Extreme imbalance between positive and negative ranks makes the smaller rank sum T very small, so we reject when T ≤ critical value.',
          },
        ],
        multiSelect: {
          prompt: 'Select TWO true statements about χ² goodness-of-fit tests.',
          options: [
            'Adjacent classes with expected frequency E < 5 must be combined before calculating χ²',
            'Each parameter estimated from the sample reduces degrees of freedom ν by 1',
            'The χ² test is always two-tailed',
            'Expected frequencies must always be integers',
          ],
          correctIndices: [0, 1],
          explanation: 'χ² goodness-of-fit is always right-tailed, E can be non-integer decimals, and ν = k − 1 − m after merging E < 5.',
        },
        fillBlank: {
          prompt: 'Complete the PGF moment and independence rules:',
          segments: ['For independent X and Y, G_(X+Y)(t) = ', ', and the mean E(X) equals ', '.'],
          wordBank: ['G_X(t) · G_Y(t)', 'G′_X(1)', 'G_X(t) + G_Y(t)', 'G″_X(1)'],
          answers: ['G_X(t) · G_Y(t)', 'G′_X(1)'],
          explanation: 'PGFs of independent sums multiply, and differentiating at t = 1 gives E(X).',
        },
        examStimulus: '[Cambridge A-Level Further Maths 9231/41 Style] Independent random variables X and Y have PGFs G_X(t) = 0.3 + 0.7t and G_Y(t) = (0.5 + 0.5t)².',
        examParts: [
          {
            label: '(a)',
            prompt: 'Write the PGF of S = X + Y and compute E(S).',
            marks: 3,
            modelAnswer: 'Since X and Y are independent, G_S(t) = G_X(t)G_Y(t) = (0.3 + 0.7t)(0.5 + 0.5t)². E(S) = E(X) + E(Y) = G′_X(1) + G′_Y(1) = 0.7 + 1.0 = 1.7.',
            markPoints: [
              { markDescription: 'Multiplies G_X(t) and G_Y(t) for independent sum', requiredKeywordGroups: [['0.3 + 0.7t'], ['0.5 + 0.5t']] },
              { markDescription: 'Correct expected value E(S) = 1.7', numericMatch: { value: 1.7, tolerance: 0.02 } },
            ],
          },
          {
            label: '(b)',
            prompt: 'State ONE condition needed to run a Wilcoxon signed-rank test on a single sample.',
            marks: 1,
            modelAnswer: 'The underlying population distribution must be symmetric (and continuous) about its median.',
            markPoints: [
              { markDescription: 'Symmetric population distribution', requiredKeywordGroups: [['symmetr']] },
            ],
          },
        ],
      },
    ],
  },
];
