import { AuthoredFlashcardSpec } from '../shared/cieCourseBuilder';

type FiveFlashcards = [
  AuthoredFlashcardSpec,
  AuthoredFlashcardSpec,
  AuthoredFlashcardSpec,
  AuthoredFlashcardSpec,
  AuthoredFlashcardSpec,
];

export const ALEVEL_FM_FLASHCARDS_BY_SUBTOPIC: Record<string, FiveFlashcards> = {
  'al-fm-1-1': [
    {
      front: 'State Vieta’s relations for a cubic ax³ + bx² + cx + d = 0 with roots α, β, γ.',
      backBullets: [
        'Σα = −b/a, Σαβ = +c/a, and αβγ = −d/a.',
        'Signs alternate starting negative from degree n−1 downwards.',
      ],
      hint: 'Minus, Plus, Minus.',
    },
    {
      front: 'How do you express Σα² in terms of elementary symmetric sums?',
      backBullets: [
        'Σα² = (Σα)² − 2Σαβ.',
        'If Σα² < 0 for a real polynomial, at least one complex conjugate pair of roots exists.',
      ],
    },
    {
      front: 'What is the fastest method to form a polynomial with roots w = 2α − 3?',
      backBullets: [
        'Invert the substitution to α = (w + 3)/2 and substitute x = (w + 3)/2 directly into P(x) = 0.',
        'Clear denominators to obtain integer coefficients without expanding symmetric sums.',
      ],
      hint: 'Invert w = f(x) to x = f⁻¹(w).',
    },
    {
      front: 'When does a rational function y = P(x)/Q(x) have an oblique asymptote?',
      backBullets: [
        'When deg(P) = deg(Q) + 1.',
        'Perform polynomial long division: the linear quotient y = mx + c is the oblique asymptote.',
      ],
    },
    {
      front: 'How does the discriminant test determine the unattainable range of y = P(x)/Q(x)?',
      backBullets: [
        'Multiply through to form a quadratic Ax² + Bx + C = 0 whose coefficients depend on y.',
        'Enforce Δ = B² − 4AC ≥ 0 for real x; solving Δ = 0 pinpoints exact stationary y-values.',
      ],
    },
  ],
  'al-fm-1-2': [
    {
      front: 'State the condition for a square matrix M to be non-singular (invertible).',
      backBullets: [
        'det(M) ≠ 0.',
        'If det(M) = 0, M is singular and has no inverse M⁻¹.',
      ],
    },
    {
      front: 'What is the formula for the inverse of a 3×3 matrix M using cofactors?',
      backBullets: [
        'M⁻¹ = (1 / det M) × Cᵀ, where C is the matrix of cofactors (alternating checkerboard signs applied to 2×2 minors).',
        'Check accuracy by verifying M M⁻¹ = I.',
      ],
      hint: 'Transpose the cofactor matrix (adjugate) and divide by det(M).',
    },
    {
      front: 'How does matrix multiplication behave with inverses and transposes?',
      backBullets: [
        '(AB)⁻¹ = B⁻¹ A⁻¹ and (AB)ᵀ = Bᵀ Aᵀ (shoes-and-socks reverse order).',
        'Matrix multiplication is associative (AB)C = A(BC) but generally NOT commutative (AB ≠ BA).',
      ],
    },
    {
      front: 'Geometrically, what happens when three 3D planes form a consistent system with det(M) = 0?',
      backBullets: [
        'Either the three planes intersect along a common line (sheaf of planes), or at least two planes coincide.',
        'There are infinitely many solutions expressible with one (or two) free parameters.',
      ],
    },
    {
      front: 'What are the geometric cases for an inconsistent 3×3 linear system (det M = 0, no solution)?',
      backBullets: [
        'Three planes form a triangular prism (no two parallel, normals coplanar), OR two/three planes are parallel and distinct.',
      ],
    },
  ],
  'al-fm-1-3': [
    {
      front: 'How do you read a 2D linear transformation matrix M directly from unit vectors?',
      backBullets: [
        'Column 1 is the image of i = (1, 0); Column 2 is the image of j = (0, 1).',
        'Every 2×2 linear transformation fixes the origin (0, 0).',
      ],
    },
    {
      front: 'State the 2D rotation matrix (anticlockwise by θ) and reflection matrix in y = x tan θ.',
      backBullets: [
        'Rotation by θ: [[cos θ, −sin θ], [sin θ, cos θ]] (det = +1).',
        'Reflection in y = x tan θ: [[cos 2θ, sin 2θ], [sin 2θ, −cos 2θ]] (det = −1).',
      ],
    },
    {
      front: 'How does |det(M)| relate to area or volume under a linear transformation?',
      backBullets: [
        'Area(Image) = |det(M)| × Area(Object) in 2D; Volume(Image) = |det(M)| × Volume(Object) in 3D.',
        'A negative determinant indicates that orientation is reversed (a reflection component).',
      ],
    },
    {
      front: 'Distinguish a line of invariant points from an invariant line.',
      backBullets: [
        'Line of invariant points: every point (x, y) maps to itself, M(x, y)ᵀ = (x, y)ᵀ.',
        'Invariant line y = mx + c: points may move along the line, so M(x, mx + c)ᵀ = (x′, mx′ + c)ᵀ.',
      ],
      hint: 'Invariant points stay fixed; invariant lines stay on the same line.',
    },
    {
      front: 'Which transformation is applied FIRST in the composite matrix product BA?',
      backBullets: [
        'Transformation A is applied first, then transformation B (right-to-left order: (BA)v = B(Av)).',
      ],
    },
  ],
  'al-fm-2-1': [
    {
      front: 'List the four mandatory steps of a CIE 9231 Proof by Mathematical Induction.',
      backBullets: [
        '1. Base case: verify true for n = n₀ (usually n = 1).',
        '2. Inductive hypothesis: assume true for n = k.',
        '3. Inductive step: prove true for n = k + 1 using the k assumption explicitly.',
        '4. Conclusion: since true for n = n₀ and k ⇒ k + 1, true for all integers n ≥ n₀ by mathematical induction.',
      ],
    },
    {
      front: 'State the standard power sum formulas for Σr, Σr², and Σr³ from r = 1 to n.',
      backBullets: [
        'Σr = ½ n(n + 1).',
        'Σr² = (1/6) n(n + 1)(2n + 1).',
        'Σr³ = ¼ n²(n + 1)² = (Σr)².',
      ],
      hint: 'Notice Σr³ is simply the square of Σr.',
    },
    {
      front: 'How do you prove a divisibility result such as f(n) divisible by d using induction?',
      backBullets: [
        'Show f(n₀) is a multiple of d; assume f(k) = d·m.',
        'Compute f(k + 1) − c·f(k) (choosing c to cancel the dominant exponential term) and factor out d explicitly.',
      ],
    },
    {
      front: 'How do you compute a shifted sum Σ_{r=m}^{n} f(r) when m > 1?',
      backBullets: [
        'Write Σ_{r=m}^{n} f(r) = Σ_{r=1}^{n} f(r) − Σ_{r=1}^{m−1} f(r).',
        'Never subtract up to m — always subtract up to m − 1!',
      ],
    },
    {
      front: 'What must you show in the inductive step when proving a matrix power formula Mⁿ = F(n)?',
      backBullets: [
        'Multiply M^(k+1) = Mᵏ · M (substituting the inductive hypothesis F(k) for Mᵏ) and simplify directly to F(k + 1).',
      ],
    },
  ],
  'al-fm-2-2': [
    {
      front: 'How does the Method of Differences evaluate Σ_{r=1}^{n} u_r?',
      backBullets: [
        'Express u_r = f(r) − f(r + 1) (often via partial fractions).',
        'Write out the first two and last two rows to cancel interior telescoping terms, leaving only surviving boundary terms.',
      ],
    },
    {
      front: 'State the formula for the area of a polar sector bounded by r = f(θ) from θ = α to β.',
      backBullets: [
        'Area = ½ ∫_α^β r² dθ.',
        'Always verify whether the curve passes through the pole (r = 0) to pick exact integration limits.',
      ],
      hint: 'Analogous to area of circular sector ½ r² θ.',
    },
    {
      front: 'How do you find tangents parallel and perpendicular to the initial line θ = 0 on a polar curve?',
      backBullets: [
        'Parallel to initial line (horizontal): set dy/dθ = d(r sin θ)/dθ = 0 (with dx/dθ ≠ 0).',
        'Perpendicular to initial line (vertical): set dx/dθ = d(r cos θ)/dθ = 0 (with dy/dθ ≠ 0).',
      ],
    },
    {
      front: 'State the geometric meaning of the vector cross product a × b in 3D.',
      backBullets: [
        'a × b is perpendicular to both a and b (right-hand rule) with magnitude |a × b| = |a| |b| sin θ.',
        '|a × b| equals the area of the parallelogram spanned by a and b (½|a × b| = triangle area).',
      ],
    },
    {
      front: 'State the shortest distance formula between two skew 3D lines r = a₁ + λd₁ and r = a₂ + μd₂.',
      backBullets: [
        'Compute common perpendicular n = d₁ × d₂.',
        'Shortest distance D = |(a₂ − a₁) · n| / |n|.',
      ],
      hint: 'Project the vector joining the lines onto their common normal.',
    },
  ],
  'al-fm-3-1': [
    {
      front: 'Define sinh x, cosh x, and tanh x in terms of eˣ and e^(−x).',
      backBullets: [
        'sinh x = (eˣ − e^(−x)) / 2 (odd function, range ℝ).',
        'cosh x = (eˣ + e^(−x)) / 2 (even function, range [1, ∞)).',
        'tanh x = (eˣ − e^(−x)) / (eˣ + e^(−x)) (range (−1, 1)).',
      ],
    },
    {
      front: 'State Osborn’s Rule for converting trig identities into hyperbolic identities.',
      backBullets: [
        'Replace sin → sinh and cos → cosh, and negate the sign of every product (or implied product) of TWO sines.',
        'Example: cos²x + sin²x = 1 becomes cosh²x − sinh²x = 1.',
      ],
      hint: 'Only products of two sines (including tan²x = sin²x/cos²x) flip sign.',
    },
    {
      front: 'State the logarithmic forms of arsinh x, arcosh x, and artanh x.',
      backBullets: [
        'arsinh x = ln(x + √(x² + 1)) for all real x.',
        'arcosh x = ln(x + √(x² − 1)) for x ≥ 1.',
        'artanh x = ½ ln((1 + x) / (1 − x)) for |x| < 1.',
      ],
    },
    {
      front: 'What are the derivatives of arsinh(x/a) and arcosh(x/a)?',
      backBullets: [
        'd/dx [arsinh(x/a)] = 1 / √(x² + a²).',
        'd/dx [arcosh(x/a)] = 1 / √(x² − a²) for x > a.',
      ],
    },
    {
      front: 'Which substitution simplifies ∫ 1/√(x² + a²) dx versus ∫ 1/√(x² − a²) dx?',
      backBullets: [
        'Use x = a sinh u for √(x² + a²) since 1 + sinh²u = cosh²u.',
        'Use x = a cosh u for √(x² − a²) since cosh²u − 1 = sinh²u.',
      ],
    },
  ],
  'al-fm-3-2': [
    {
      front: 'State De Moivre’s Theorem and its exponential (Euler) form.',
      backBullets: [
        '(cos θ + i sin θ)ⁿ = cos(nθ) + i sin(nθ) for all integers n (and rational n for principal/multiple roots).',
        'In Euler form: (re^(iθ))ⁿ = rⁿ e^(inθ).',
      ],
    },
    {
      front: 'How are z + z⁻¹ and z − z⁻¹ used to express cosⁿθ or sinⁿθ in multiple-angle form?',
      backBullets: [
        'Let z = e^(iθ), so z + z⁻¹ = 2 cos θ, z − z⁻¹ = 2i sin θ, zⁿ + z⁻ⁿ = 2 cos(nθ), and zⁿ − z⁻ⁿ = 2i sin(nθ).',
        'Expand (z ± z⁻¹)ⁿ binomially and pair symmetric terms zᵏ ± z⁻ᵏ.',
      ],
    },
    {
      front: 'How do you find ALL n solutions of zⁿ = r e^(iα) on the Argand diagram?',
      backBullets: [
        'Write zⁿ = r e^(i(α + 2kπ)) so z_k = r^(1/n) e^(i(α + 2kπ)/n) for k = 0, 1, ..., n − 1.',
        'The n roots form vertices of a regular n-gon centred at the origin on radius r^(1/n).',
      ],
      hint: 'Always add +2kπ to the argument before dividing by n.',
    },
    {
      front: 'What is the sum of all n nth roots of unity 1 + ω + ω² + ... + ω^(n−1)?',
      backBullets: [
        'Strictly 0 (for every n ≥ 2), because the regular n-gon of roots is centred at the origin.',
      ],
    },
    {
      front: 'Identify the three standard Argand loci: |z − a| = r, |z − a| = |z − b|, and arg(z − a) = θ.',
      backBullets: [
        '|z − a| = r: circle centred at a with radius r.',
        '|z − a| = |z − b|: perpendicular bisector of the segment joining a and b.',
        'arg(z − a) = θ: open half-line starting at a (excluding a) at angle θ to the positive real axis.',
      ],
    },
  ],
  'al-fm-4-1': [
    {
      front: 'State the general Maclaurin series expansion of f(x) around x = 0.',
      backBullets: [
        'f(x) = f(0) + f′(0)x + f″(0)x²/2! + f‴(0)x³/3! + ... + f⁽ⁿ⁾(0)xⁿ/n! + ...',
        'Implicit differentiation often finds f⁽ⁿ⁾(0) much faster than differentiating explicitly.',
      ],
    },
    {
      front: 'State the standard Maclaurin series for eˣ, sin x, cos x, and ln(1 + x) with validity.',
      backBullets: [
        'eˣ = 1 + x + x²/2! + x³/3! + ... (all x); sin x = x − x³/3! + x⁵/5! − ...; cos x = 1 − x²/2! + x⁴/4! − ...',
        'ln(1 + x) = x − x²/2 + x³/3 − x⁴/4 + ... (valid for −1 < x ≤ 1).',
      ],
    },
    {
      front: 'How do you derive a reduction formula for I_n = ∫ sinⁿx dx or ∫ xⁿ eˣ dx?',
      backBullets: [
        'Split off one factor (e.g., sinⁿ⁻¹x · sin x) and integrate by parts once.',
        'Use trig/algebraic identities (cos²x = 1 − sin²x) to express the remaining integral in terms of I_n and I_(n−2), then rearrange for I_n.',
      ],
    },
    {
      front: 'State the Cartesian and parametric formulas for arc length s of a curve.',
      backBullets: [
        'Cartesian: s = ∫ √(1 + (dy/dx)²) dx.',
        'Parametric: s = ∫ √((dx/dt)² + (dy/dt)²) dt.',
      ],
      hint: 'Infinitesimal Pythagoras: ds = √(dx² + dy²).',
    },
    {
      front: 'State the formula for surface area of revolution S about the x-axis.',
      backBullets: [
        'S = 2π ∫ y √(1 + (dy/dx)²) dx (or 2π ∫ y √((dx/dt)² + (dy/dt)²) dt parametrically).',
        'Remember the factor 2π (circumference 2πy × arc strip ds), NOT πy² (which is volume!).',
      ],
    },
  ],
  'al-fm-4-2': [
    {
      front: 'How do you solve a first-order linear ODE dy/dx + P(x)y = Q(x)?',
      backBullets: [
        'First ensure the coefficient of dy/dx is 1! Compute integrating factor I(x) = e^(∫ P(x) dx).',
        'Multiply through to get d/dx [I(x)·y] = I(x)·Q(x), integrate both sides (+ C!), and divide by I(x).',
      ],
    },
    {
      front: 'List the three Complementary Function (CF) forms for a y″ + b y′ + c y = 0.',
      backBullets: [
        'Two distinct real roots m₁, m₂: y_CF = A e^(m₁x) + B e^(m₂x) (overdamped).',
        'Repeated real root m: y_CF = (A + Bx) e^(mx) (critically damped).',
        'Complex conjugate roots p ± qi: y_CF = e^(px)(A cos qx + B sin qx) (underdamped).',
      ],
    },
    {
      front: 'What is the "Clash Rule" when selecting a trial Particular Integral (PI)?',
      backBullets: [
        'If your trial PI already appears inside the Complementary Function, multiply the trial PI by x (or x² if still clashing with a repeated root).',
        'Example: if CF contains A e^(2x) and RHS is 5 e^(2x), try y_PI = λ x e^(2x).',
      ],
      hint: 'Any term already in CF yields 0 when plugged into the LHS.',
    },
    {
      front: 'How do you choose the trial PI when the RHS is 3 cos(2x) or 4x² − 1?',
      backBullets: [
        'For 3 cos(2x): try y_PI = p cos(2x) + q sin(2x) (include BOTH sin and cos!).',
        'For 4x² − 1: try y_PI = ax² + bx + c (include ALL lower powers!).',
      ],
    },
    {
      front: 'When should initial boundary conditions (y(0), y′(0)) be applied in a non-homogeneous ODE?',
      backBullets: [
        'ONLY AFTER combining y = y_CF + y_PI into the full General Solution — never to y_CF alone!',
      ],
    },
  ],
  'al-fm-5-1': [
    {
      front: 'State the Cartesian equation of a projectile trajectory launched at speed u and angle α.',
      backBullets: [
        'y = x tan α − (g x² / (2u²)) (1 + tan²α), using sec²α = 1 + tan²α.',
        'Treat this as a quadratic in tan α to find the two launch angles hitting a given target (x, y).',
      ],
      hint: 'Eliminate t = x / (u cos α) from y = u t sin α − ½gt².',
    },
    {
      front: 'What is the bounding parabola (envelope of safety) for launch speed u from the origin?',
      backBullets: [
        'Set discriminant Δ = 0 in the tan α quadratic: y = u²/(2g) − g x²/(2u²).',
        'No projectile launched with speed u can ever reach points above this parabola.',
      ],
    },
    {
      front: 'How do you resolve forces for a conical pendulum or banked track in horizontal circular motion?',
      backBullets: [
        'Resolve VERTICALLY (zero vertical acceleration): T cos θ = mg (or R cos θ = mg on frictionless bank).',
        'Resolve HORIZONTALLY (towards circle centre): T sin θ = m v²/r = m r ω² (so tan θ = v²/(rg)).',
      ],
    },
    {
      front: 'Contrast the minimum top-of-circle condition for a particle on a LIGHT STRING vs a LIGHT ROD.',
      backBullets: [
        'Light string (goes slack when T = 0): requires T ≥ 0 at top ⇒ v_top ≥ √(gr) ⇒ launch speed u_bottom ≥ √(5gr).',
        'Light rigid rod (can exert outward thrust): only requires v_top > 0 ⇒ launch speed u_bottom > √(4gr) = 2√(gr).',
      ],
      hint: 'String: √(5gr); Rod: √(4gr).',
    },
    {
      front: 'At what angle θ from the top does a particle sliding off a smooth sphere of radius r lose contact?',
      backBullets: [
        'Set normal reaction R = 0 in mg cos θ − R = mv²/r combined with energy ½mv² = mgr(1 − cos θ).',
        'Solving gives cos θ = 2/3 (θ ≈ 48.2°) if released from rest at the top.',
      ],
    },
  ],
  'al-fm-5-2': [
    {
      front: 'State Hooke’s Law in terms of modulus of elasticity λ and natural length l.',
      backBullets: [
        'T = λx / l, where x is extension (or compression for a spring) and λ has units of newtons (N).',
        'Stiffness constant k = λ / l; an elastic string goes slack (T = 0) whenever length < l.',
      ],
    },
    {
      front: 'State the Elastic Potential Energy (EPE) stored in a stretched string or spring.',
      backBullets: [
        'EPE = λx² / (2l) = ½ k x² = ½ T x.',
        'Always measure extension x strictly from natural length l, NOT from the equilibrium position!',
      ],
      hint: 'Area under the T–x triangle: ½ × base x × height (λx/l).',
    },
    {
      front: 'Write the Work–Energy Principle for an elastic system with friction or external forces.',
      backBullets: [
        'Work done by driving force − Work done against resistance = ΔKE + ΔGPE + ΔEPE.',
        'When no non-conservative forces act, total mechanical energy KE + GPE + EPE is strictly conserved.',
      ],
    },
    {
      front: 'How do you express acceleration a in variable-acceleration ODEs when force depends on displacement x vs time t?',
      backBullets: [
        'Use a = v (dv/dx) = d/dx(½v²) when F = F(x) or F(v, x).',
        'Use a = dv/dt when F = F(t) or F(v) and time t is requested.',
      ],
    },
    {
      front: 'What is the period T of small vertical SHM oscillations of mass m hanging on a spring (λ, l)?',
      backBullets: [
        'About equilibrium (extension e = mgl/λ), restoring force gives m ẍ = −(λ/l)x ⇒ ω² = λ/(ml).',
        'Period T = 2π / ω = 2π √(ml / λ) (provided string stays taut throughout!).',
      ],
    },
  ],
  'al-fm-5-3': [
    {
      front: 'State the two governing equations for a direct (1D) impact between two spheres.',
      backBullets: [
        '1. Conservation of linear momentum: m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂.',
        '2. Newton’s Law of Restitution: (v₂ − v₁) = e (u₁ − u₂), i.e. speed of separation = e × speed of approach (0 ≤ e ≤ 1).',
      ],
    },
    {
      front: 'What are the two special cases e = 1 and e = 0 in Newton’s Law of Restitution?',
      backBullets: [
        'e = 1 (perfectly elastic): zero kinetic energy lost; separation speed equals approach speed.',
        'e = 0 (perfectly inelastic / coalescence): spheres stick together with common velocity v₁ = v₂.',
      ],
    },
    {
      front: 'How do velocity components transform in an oblique impact against a smooth fixed wall?',
      backBullets: [
        'Parallel to the wall: velocity component is UNCHANGED (v_∥ = u_∥, zero friction impulse).',
        'Perpendicular to the wall: velocity reverses and scales by e (v_⊥ = −e u_⊥), so tan β = e tan α.',
      ],
      hint: 'Parallel unchanged; normal multiplied by −e.',
    },
    {
      front: 'How do you solve a 2D oblique collision between two smooth spheres A and B?',
      backBullets: [
        'Resolve velocities ALONG and PERPENDICULAR to the Line of Centres (LoC) at impact.',
        'Perpendicular to LoC: each sphere’s own velocity component is UNCHANGED. Along LoC: apply CLM + NELR.',
      ],
    },
    {
      front: 'How do you calculate the impulse J exerted on a sphere during a collision?',
      backBullets: [
        'J = m(v − u) evaluated strictly along the Line of Centres (normal direction).',
        'By Newton’s Third Law, spheres exert equal and opposite impulses on each other.',
      ],
    },
  ],
  'al-fm-6-1': [
    {
      front: 'How do you find the PDF g(y) of a strictly monotonic transformation Y = h(X) via the CDF method?',
      backBullets: [
        'Step 1: Write G(y) = P(Y ≤ y) = P(h(X) ≤ y), carefully flipping inequality if h is strictly decreasing.',
        'Step 2: Express G(y) in terms of F_X(x), then differentiate: g(y) = dG(y)/dy and state the exact support range of y.',
      ],
    },
    {
      front: 'When should you use Student’s t-distribution instead of the normal z-distribution?',
      backBullets: [
        'When sampling from a Normal population with UNKNOWN population variance σ², estimating it by unbiased sample variance s².',
        'For a single sample of size n, degrees of freedom ν = n − 1 and test statistic t = (x̄ − μ) / (s / √n).',
      ],
      hint: 'Unknown σ² → t-distribution with ν = n − 1.',
    },
    {
      front: 'State the pooled variance s_p² and degrees of freedom for a two-sample independent t-test.',
      backBullets: [
        's_p² = [(n₁ − 1)s₁² + (n₂ − 1)s₂²] / (n₁ + n₂ − 2), assuming equal population variances σ₁² = σ₂².',
        'Degrees of freedom ν = n₁ + n₂ − 2; t = (x̄₁ − x̄₂) / (s_p √(1/n₁ + 1/n₂)).',
      ],
    },
    {
      front: 'When is a paired t-test used instead of a two-sample t-test?',
      backBullets: [
        'When observations come in natural matched pairs (e.g., before/after measurements on the same subjects).',
        'Compute differences d_i = x_i − y_i and run a single-sample t-test on d̄ with ν = n − 1.',
      ],
    },
    {
      front: 'What is the exact frequentist interpretation of a 95% confidence interval for μ?',
      backBullets: [
        'In repeated random sampling of the same size, 95% of the confidence intervals constructed by this method will contain the true fixed population mean μ.',
        'Never say "there is a 95% probability that μ lies in this specific interval" — μ is fixed, not random.',
      ],
    },
  ],
  'al-fm-6-2': [
    {
      front: 'Define the Probability Generating Function G_X(t) and state how E(X) and Var(X) are extracted.',
      backBullets: [
        'G_X(t) = E(tˣ) = Σ P(X = x) tˣ, with G_X(1) = 1.',
        'E(X) = G′_X(1) and Var(X) = G″_X(1) + G′_X(1) − [G′_X(1)]².',
      ],
      hint: 'Differentiate at t = 1; remember the + G′(1) term in Var(X)!',
    },
    {
      front: 'How do PGFs simplify the sum Z = X + Y of independent discrete random variables?',
      backBullets: [
        'G_{X+Y}(t) = G_X(t) · G_Y(t) (multiplication of PGFs!).',
        'For a linear shift aX + b: G_{aX+b}(t) = tᵇ G_X(tᵃ).',
      ],
    },
    {
      front: 'State the χ² test statistic, minimum expected frequency rule, and degrees of freedom.',
      backBullets: [
        'χ² = Σ (O − E)² / E. Combine adjacent classes whenever any expected frequency E < 5.',
        'Goodness-of-fit: ν = (classes after combining) − 1 − (estimated parameters). Contingency table (r × c): ν = (r − 1)(c − 1).',
      ],
    },
    {
      front: 'Contrast the Sign Test and Wilcoxon Signed-Rank Test for single/paired non-parametric data.',
      backBullets: [
        'Sign test: uses only +/− signs above/below hypothesised median (tested via Binomial B(n, 0.5)); makes NO symmetry assumption.',
        'Wilcoxon signed-rank: ranks |differences| (ignoring zeros) and uses min(P, Q); more powerful but requires a SYMMETRIC continuous population.',
      ],
    },
    {
      front: 'When do you use the Wilcoxon Rank-Sum (Mann–Whitney U) test instead of a two-sample t-test?',
      backBullets: [
        'When comparing medians of two INDEPENDENT samples whose populations cannot be assumed Normal.',
        'Rank all n₁ + n₂ values jointly, compute R_m for the smaller sample size m, and compare T = min(R_m, m(m + n + 1) − R_m) against tables.',
      ],
    },
  ],
};
