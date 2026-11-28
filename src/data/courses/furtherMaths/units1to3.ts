import { AuthoredTopicSpec } from '../shared/cieCourseBuilder';

export const ALEVEL_FM_UNITS_1_TO_3: AuthoredTopicSpec[] = [
  {
    number: 1,
    title: 'Further Pure 1 — Roots of Polynomials, Matrices & Linear Transformations',
    accentColor: '#4F46E5',
    cheatSummary: 'Vieta’s relations for cubics/quartics, linear root substitutions, 2×2 & 3×3 matrix determinants/inverses, and invariant points/lines under linear transformations.',
    cheatFormula: 'Σα = −b/a | Σαβ = c/a | αβγ = −d/a | det(M) = ad − bc | M⁻¹ = (1/det M)[[d,−b],[−c,a]]',
    cheatHeading: 'FP1 Algebra & Matrix Transformation Essentials',
    cheatPoints: [
      'For ax³ + bx² + cx + d = 0: Σα = −b/a, Σαβ = c/a, αβγ = −d/a; compute Σα² = (Σα)² − 2Σαβ.',
      'To build a new polynomial with roots u = f(α), invert to α = f⁻¹(u) and substitute directly into the original equation (faster & less error-prone than expanding sums).',
      '2×2 matrix columns are the images of unit basis vectors i = (1, 0) and j = (0, 1); Area(Image) = |det(M)| × Area(Object).',
      'det(M) < 0 indicates a reflection (orientation reversed); det(M) = 0 indicates a singular matrix mapping 2D space onto a line or the origin.',
    ],
    cheatPitfalls: [
      'Never forget alternating signs in Vieta’s relations: −b/a, +c/a, −d/a, +e/a.',
      'Composition order reads RIGHT to LEFT: BA applies transformation A first, then B.',
      'Distinguish a line of invariant points (Mx = x for every point on the line) from an invariant line (Mx lies on the line, even if points slide along it).',
    ],
    subtopics: [
      {
        id: 'al-fm-1-1',
        code: '1.1',
        slug: '1.1-roots-of-polynomials-and-rational-functions',
        title: 'Roots of Polynomials, Vieta’s Relations & Rational Function Graphs',
        readingMinutes: 13,
        videoTitle: 'Roots of Polynomials in 22 minutes • A-Level Further Maths, Core Pure Year 1',
        youtubeId: 'DceAxYhtXXc',
        videoChannel: 'Bicen Maths',
        videoDuration: '22:10',
        courseMatchSummary: '3 of 3 sections match Cambridge International A-Level Further Mathematics (9231 Paper 1)',
        cards: [
          {
            title: 'Vieta’s Relations for Quadratics, Cubics & Quartics',
            summary: 'Symmetric sums of polynomial roots connect directly to the coefficients without solving the equation.',
            bullets: [
              '**Cubic ax³ + bx² + cx + d = 0** (roots α, β, γ): Σα = −b/a, Σαβ = c/a, and αβγ = −d/a.',
              '**Quartic ax⁴ + bx³ + cx² + dx + e = 0** (roots α, β, γ, δ): Σα = −b/a, Σαβ = c/a, Σαβγ = −d/a, αβγδ = e/a.',
              '**Power-sum identities**: Σα² = (Σα)² − 2Σαβ; Σ(1/α) = (Σαβ)/(αβγ) for a cubic; use the polynomial itself (aα³ + bα² + cα + d = 0) summed over all roots to find Σα³ rapidly!',
            ],
            subHeading: 'Worked Cubic Sum-of-Squares & Cubes',
            subBullets: [
              'Always list Σα, Σαβ, αβγ cleanly before substituting into algebraic identities.',
              'Summing the cubic equation directly gives aΣα³ + bΣα² + cΣα + 3d = 0 (note the 3d, NOT d!).',
            ],
            exampleHeading: 'Worked example: 2x³ − 4x² + 5x − 6 = 0',
            examples: [
              'Step 1: Σα = 4/2 = 2, Σαβ = 5/2, αβγ = 6/2 = 3.',
              'Step 2: Σα² = (2)² − 2(5/2) = 4 − 5 = −1 (proving a pair of complex conjugate roots exist!).',
            ],
            glossaryPills: [
              { term: 'Vieta’s relations', definition: 'Formulas expressing elementary symmetric sums of polynomial roots directly in terms of its coefficients.' },
              { term: 'symmetric sum', definition: 'An expression in polynomial roots unchanged by permuting any two roots (e.g., Σα²).' },
            ],
            memoryAid: 'Alternating signs from degree n−1 downwards: Minus, Plus, Minus, Plus (−b/a, +c/a, −d/a, +e/a).',
            diagram: 'quadratic-graph',
          },
          {
            title: 'Linear & Non-Linear Root Substitutions',
            summary: 'Form a new polynomial with transformed roots by inverting the transformation and substituting into the original equation.',
            bullets: [
              '**Linear transformation w = px + q**: rearrange to x = (w − q)/p, substitute into P(x) = 0, and clear denominators to get integer coefficients.',
              '**Square transformation w = x²**: substitute x = √w, isolate odd-power terms on one side and even-power terms on the other, then square both sides.',
              '**Reciprocal transformation w = 1/x**: reverses the order of coefficients (ax³ + bx² + cx + d = 0 becomes dw³ + cw² + bw + a = 0).',
            ],
            subHeading: 'Comparing Substitution vs Direct Vieta Expansion',
            subBullets: [
              'Substitution works cleanly for any bijection w = f(x) and prevents sign errors in quartics.',
            ],
            exampleHeading: 'Worked example: Roots α + 2 from x³ − 3x + 1 = 0',
            examples: [
              'Let w = x + 2 ⇒ x = w − 2. Substitute: (w − 2)³ − 3(w − 2) + 1 = 0 ⇒ w³ − 6w² + 9w − 1 = 0.',
            ],
            glossaryPills: [
              { term: 'root substitution', definition: 'Replacing x with f⁻¹(w) in P(x) = 0 to construct the polynomial whose roots are f(α).' },
            ],
            commonMistake: 'When summing a constant term d over all n roots of a degree-n polynomial, Σd = n·d (not d)!',
          },
          {
            title: 'Rational Functions, Asymptotes & Range via Discriminant',
            summary: 'Sketch y = P(x)/Q(x) using vertical, horizontal, and oblique asymptotes, intercepts, and turning points.',
            bullets: [
              '**Vertical asymptotes**: roots of denominator Q(x) = 0 (after cancelling any common factor, which creates a removable hole).',
              '**Horizontal / Oblique asymptotes**: divide P(x) by Q(x); if deg P = deg Q, horizontal asymptote y = leading ratio; if deg P = deg Q + 1, polynomial division yields oblique asymptote y = mx + c.',
              '**Proving forbidden y-values (range)**: rearrange y = P(x)/Q(x) into a quadratic in x and enforce Δ = B² − 4AC ≥ 0 for real x; solving Δ = 0 pinpoints exact stationary y-values!',
            ],
            subHeading: 'Sign-Change Table Near Asymptotes',
            subBullets: [
              'Test x just above and below each vertical asymptote to determine whether y → +∞ or −∞.',
            ],
            exampleHeading: 'Worked example: Oblique asymptote of y = (x² + 2x + 3)/(x − 1)',
            examples: [
              'Polynomial division: (x² + 2x + 3) ÷ (x − 1) = (x + 3) + 6/(x − 1). Vertical asymptote x = 1; oblique asymptote y = x + 3.',
            ],
            glossaryPills: [
              { term: 'oblique asymptote', definition: 'A slanted straight line y = mx + c approached by a rational curve as |x| → ∞ when deg(numerator) = deg(denominator) + 1.' },
              { term: 'discriminant range test', definition: 'Requiring B² − 4AC ≥ 0 on a quadratic in x formed from y = f(x) to deduce the exact attainable range of y.' },
            ],
          },
        ],
        checklistPoints: [
          'State Vieta’s relations cleanly for cubic and quartic polynomials with correct alternating signs.',
          'Derive transformed polynomials using both root substitution w = f(x) and symmetric sums.',
          'Find vertical, horizontal, and oblique asymptotes and prove range restrictions using Δ ≥ 0.',
        ],
        mcqs: [
          {
            prompt: 'For the cubic 2x³ − 6x² + 5x − 8 = 0 with roots α, β, γ, what is the value of αβγ?',
            options: ['−4', '4', '−8', '3'],
            correctIndex: 1,
            explanation: 'αβγ = −d/a = −(−8)/2 = 4.',
          },
          {
            prompt: 'Which polynomial has roots 1/α, 1/β, 1/γ where α, β, γ satisfy x³ + 2x² − 5x + 3 = 0?',
            options: ['3w³ − 5w² + 2w + 1 = 0', 'w³ − 5w² + 2w + 3 = 0', '3w³ + 5w² − 2w + 1 = 0', '3w³ + 2w² − 5w + 1 = 0'],
            correctIndex: 0,
            explanation: 'Replacing x = 1/w and multiplying by w³ reverses the coefficients: 3w³ − 5w² + 2w + 1 = 0.',
          },
          {
            prompt: 'What is the oblique asymptote of y = (2x² − x + 4)/(x + 1)?',
            options: ['y = 2x − 3', 'y = 2x + 1', 'y = 2x − 1', 'y = x − 3'],
            correctIndex: 0,
            explanation: 'Dividing 2x² − x + 4 by (x + 1) gives 2x − 3 + 7/(x + 1), so y = 2x − 3.',
          },
        ],
        multiSelect: {
          prompt: 'Select TWO true statements for a cubic ax³ + bx² + cx + d = 0 with real coefficients.',
          options: [
            'Σα² = (Σα)² − 2Σαβ',
            'If a complex number p + qi (q ≠ 0) is a root, p − qi is also a root',
            'Σd over the three roots equals d',
            'The product of the three roots equals +d/a',
          ],
          correctIndices: [0, 1],
          explanation: 'Complex roots of real polynomials occur in conjugate pairs, and Σα² = (Σα)² − 2Σαβ. Note Σd = 3d and αβγ = −d/a.',
        },
        fillBlank: {
          prompt: 'Complete the Vieta relation for a cubic ax³ + bx² + cx + d = 0:',
          segments: ['The sum of roots Σα equals ', ', while the product of roots αβγ equals ', '.'],
          wordBank: ['−b/a', '−d/a', '+b/a', '+c/a'],
          answers: ['−b/a', '−d/a'],
          explanation: 'Signs alternate starting negative: Σα = −b/a, Σαβ = +c/a, αβγ = −d/a.',
        },
        examStimulus: '[Cambridge A-Level Further Maths 9231/11 Style] The cubic equation x³ − 3x² + 4x − 2 = 0 has roots α, β, γ.',
        examParts: [
          {
            label: '(a)',
            prompt: 'Find the value of α² + β² + γ².',
            marks: 2,
            modelAnswer: 'From Vieta’s relations Σα = 3 and Σαβ = 4. Hence Σα² = (Σα)² − 2Σαβ = 9 − 8 = 1.',
            markPoints: [
              { markDescription: 'Correct Vieta values Σα = 3 and Σαβ = 4', requiredKeywordGroups: [['3'], ['4']] },
              { markDescription: 'Correct final answer Σα² = 1', numericMatch: { value: 1, tolerance: 0.01 } },
            ],
          },
          {
            label: '(b)',
            prompt: 'Explain how the discriminant Δ ≥ 0 is used to find the range of a rational function y = (x² + 1)/(x − 1).',
            marks: 2,
            modelAnswer: 'Multiply through to form a quadratic in x: x² − yx + (1 + y) = 0. Because x must be real, its discriminant y² − 4(1 + y) ≥ 0 determines the attainable range of y values.',
            markPoints: [
              { markDescription: 'Rearrange into a quadratic equation in x', requiredKeywordGroups: [['quadratic']] },
              { markDescription: 'Set discriminant ≥ 0 for real x values', requiredKeywordGroups: [['discriminant', 'b2 - 4ac', '≥ 0', '>= 0'], ['real']] },
            ],
          },
        ],
      },
      {
        id: 'al-fm-1-2',
        code: '1.2',
        slug: '1.2-matrices-determinants-and-inverses',
        title: 'Matrices, Determinants, 3×3 Inverses & Systems of Linear Equations',
        readingMinutes: 13,
        videoTitle: 'Matrices in 33 minutes • A-Level Further Maths, Core Pure Year 1',
        youtubeId: 'DWYAMr6eI-4',
        videoChannel: 'Bicen Maths',
        videoDuration: '33:15',
        courseMatchSummary: '3 of 3 sections match Cambridge International A-Level Further Mathematics (9231 Paper 1)',
        cards: [
          {
            title: 'Matrix Algebra, Non-Commutativity & Multiplicative Properties',
            summary: 'Matrix multiplication combines linear maps; it is associative and distributive but generally non-commutative (AB ≠ BA).',
            bullets: [
              '**Conformability**: An (m × n) matrix multiplied by an (n × p) matrix yields an (m × p) matrix.',
              '**Non-commutativity**: In general AB ≠ BA, so always specify pre-multiplication (M⁻¹ on the left) vs post-multiplication (M⁻¹ on the right).',
              '**Reverse-order rule**: (AB)⁻¹ = B⁻¹A⁻¹ and (AB)ᵀ = BᵀAᵀ (just like putting on socks then shoes, then reversing to remove them!).',
            ],
            subHeading: 'Determinant Multiplication Theorem',
            subBullets: [
              '**det(AB) = det(A) · det(B)** — allows instant verification of determinants without multiplying full 3×3 matrices.',
            ],
            exampleHeading: 'Worked example: Solve AX = B for matrix X',
            examples: [
              'Pre-multiply both sides by A⁻¹: A⁻¹AX = A⁻¹B ⇒ IX = A⁻¹B ⇒ X = A⁻¹B (never write BA⁻¹ unless A was on the right!).',
            ],
            glossaryPills: [
              { term: 'singular matrix', definition: 'A square matrix whose determinant is zero and therefore has no multiplicative inverse.' },
              { term: 'non-commutativity', definition: 'The property that changing the order of matrix multiplication (AB vs BA) generally produces a different matrix.' },
            ],
            memoryAid: 'Socks-and-shoes rule: (AB)⁻¹ = B⁻¹A⁻¹ — undo the LAST transformation first!',
          },
          {
            title: '3×3 Determinants, Minors, Cofactors & Adjugate Inverses',
            summary: 'Invert a non-singular 3×3 matrix via M⁻¹ = (1/det M) · Cᵀ where C is the cofactor matrix.',
            bullets: [
              '**Cofactor sign grid**: alternating checkerboard starting with + at top-left: [[+,−,+],[−,+,−],[+,−,+]].',
              '**Determinant expansion**: det(M) = a₁₁C₁₁ + a₁₂C₁₂ + a₁₃C₁₃ along any row or column (pick a row with zeros to save time!).',
              '**Four-step 3×3 inverse**: (1) compute det(M) ≠ 0; (2) form matrix of 2×2 minors; (3) apply cofactor sign grid → C; (4) transpose C to get adjugate Cᵀ and divide by det(M).',
            ],
            subHeading: 'Sanity Check After Inversion',
            subBullets: [
              'Multiply one row of M by one column of M⁻¹: diagonal entry must give 1 and off-diagonal entry must give 0.',
            ],
            exampleHeading: 'Worked example: Diagonal matrix inverse',
            examples: [
              'For diag(2, 5, −4), det = 2 × 5 × (−4) = −40, and M⁻¹ = diag(1/2, 1/5, −1/4).',
            ],
            glossaryPills: [
              { term: 'cofactor matrix', definition: 'Matrix of signed 2×2 minor determinants used to compute a 3×3 inverse via its transpose.' },
              { term: 'adjugate matrix', definition: 'The transpose Cᵀ of the cofactor matrix; satisfies M · adj(M) = det(M) · I.' },
            ],
            commonMistake: 'Forgetting to TRANSPOSE the cofactor matrix C before dividing by det(M) is the single most common 3×3 inverse error in 9231.',
          },
          {
            title: 'Geometric Interpretation of 3×3 Linear Systems (Planes)',
            summary: 'Three linear equations in x, y, z represent three planes in 3D space whose intersection depends on det(M) and consistency.',
            bullets: [
              '**det(M) ≠ 0 (Unique solution)**: the three planes meet at a single point r = M⁻¹b.',
              '**det(M) = 0 & Consistent (Infinite solutions)**: either planes meet along a common line (sheaf of planes) or coincide.',
              '**det(M) = 0 & Inconsistent (No solution)**: either parallel planes or three planes forming a triangular prism (no common point).',
            ],
            subHeading: 'Eliminating a Variable to Test Consistency',
            subBullets: [
              'When det(M) = 0, eliminate z between pairs of equations: obtaining 0 = 0 confirms a sheaf (line of solutions), while 0 = k (k ≠ 0) confirms inconsistency (prism/parallel).',
            ],
            exampleHeading: 'Worked example: Sheaf vs Prism test',
            examples: [
              'If Row 1 + Row 2 = Row 3 on the LHS, check the RHS: if RHS₁ + RHS₂ = RHS₃ → sheaf (infinite solutions along a line); otherwise → triangular prism (no solution).',
            ],
            glossaryPills: [
              { term: 'sheaf of planes', definition: 'Three planes intersecting along a single common straight line, giving infinitely many solutions.' },
              { term: 'triangular prism configuration', definition: 'Three non-parallel planes with det(M) = 0 that meet in three parallel lines with no point common to all three.' },
            ],
          },
        ],
        checklistPoints: [
          'Apply (AB)⁻¹ = B⁻¹A⁻¹ and det(AB) = det(A)det(B) fluently in matrix algebra proofs.',
          'Compute 3×3 determinants and inverses accurately via minors, cofactors, and transposition.',
          'Classify 3×3 plane intersections into unique point, sheaf, parallel planes, or triangular prism.',
        ],
        mcqs: [
          {
            prompt: 'If A and B are invertible 3×3 matrices with det(A) = 4 and det(B) = −3, what is det((AB)⁻¹)?',
            options: ['−1/12', '−12', '1/12', '12'],
            correctIndex: 0,
            explanation: 'det(AB) = 4 × (−3) = −12, so det((AB)⁻¹) = 1 / det(AB) = −1/12.',
          },
          {
            prompt: 'Which expression correctly simplifies (ABC)⁻¹?',
            options: ['C⁻¹B⁻¹A⁻¹', 'A⁻¹B⁻¹C⁻¹', 'B⁻¹A⁻¹C⁻¹', 'C⁻¹A⁻¹B⁻¹'],
            correctIndex: 0,
            explanation: 'Matrix inversion reverses the order of all factors: (ABC)⁻¹ = C⁻¹B⁻¹A⁻¹.',
          },
          {
            prompt: 'Three non-parallel planes have det(M) = 0 and reducing the system produces 0 = 5. What is their geometric configuration?',
            options: ['Triangular prism (inconsistent, no solution)', 'Sheaf of planes intersecting in a line', 'Unique intersection point', 'Identical coincident planes'],
            correctIndex: 0,
            explanation: '0 = 5 is inconsistent (no common point); since the planes are not parallel, they form a triangular prism.',
          },
        ],
        multiSelect: {
          prompt: 'Select TWO true statements about a singular 3×3 matrix M.',
          options: [
            'det(M) = 0',
            'M has no multiplicative inverse M⁻¹',
            'The system Mx = b always has a unique solution',
            'M transforms 3D volumes by a strictly positive scale factor',
          ],
          correctIndices: [0, 1],
          explanation: 'A singular matrix has det(M) = 0, no inverse, and collapses 3D volume to 0.',
        },
        fillBlank: {
          prompt: 'Complete the 3×3 inverse formula:',
          segments: ['For a non-singular matrix M, M⁻¹ equals 1/det(M) multiplied by the ', ' of the ', ' matrix.'],
          wordBank: ['transpose', 'cofactor', 'diagonal', 'identity'],
          answers: ['transpose', 'cofactor'],
          explanation: 'M⁻¹ = (1/det M) · Cᵀ, the transpose of the cofactor matrix (the adjugate).',
        },
        examStimulus: '[Cambridge A-Level Further Maths 9231/11 Style] Matrix M = [[2, 1, 0], [1, k, 1], [0, 1, 2]] represents the coefficients of three planes.',
        examParts: [
          {
            label: '(a)',
            prompt: 'Find the determinant of M in terms of k and determine the value of k for which M is singular.',
            marks: 3,
            modelAnswer: 'Expanding along row 1: det(M) = 2(2k − 1) − 1(2 − 0) + 0 = 4k − 4. M is singular when det(M) = 0, giving 4k − 4 = 0 so k = 1.',
            markPoints: [
              { markDescription: 'Correct expansion giving 4k − 4', requiredKeywordGroups: [['4k'], ['4']] },
              { markDescription: 'Sets det(M) = 0 for singular matrix', requiredKeywordGroups: [['0', 'singular']] },
              { markDescription: 'Correct value k = 1', numericMatch: { value: 1, tolerance: 0.01 } },
            ],
          },
        ],
      },
      {
        id: 'al-fm-1-3',
        code: '1.3',
        slug: '1.3-linear-transformations-and-invariant-lines',
        title: '2D & 3D Linear Transformations, Determinants & Invariant Lines',
        readingMinutes: 12,
        videoTitle: 'Linear Transformations in 29 minutes • A-Level Further Maths, Core Pure Year 1',
        youtubeId: 'joDOnTFxbfc',
        videoChannel: 'Bicen Maths',
        videoDuration: '29:05',
        courseMatchSummary: '3 of 3 sections match Cambridge International A-Level Further Mathematics (9231 Paper 1)',
        cards: [
          {
            title: 'Standard 2D & 3D Transformation Matrices',
            summary: 'Read any linear transformation directly from the images of the unit basis vectors i, j (and k in 3D).',
            bullets: [
              '**Anticlockwise rotation by θ about O**: [[cos θ, −sin θ], [sin θ, cos θ]] (det = +1).',
              '**Reflection in line y = x tan θ**: [[cos 2θ, sin 2θ], [sin 2θ, −cos 2θ]] (det = −1, self-inverse M² = I).',
              '**Stretch & Shear**: Stretch scale a parallel to x, b parallel to y is [[a, 0], [0, b]]; Shear parallel to x-axis by factor k is [[1, k], [0, 1]] (det = +1, area preserved!).',
            ],
            subHeading: '3D Rotations & Reflections',
            subBullets: [
              'To rotate by θ about the x-axis, leave the x-column as (1, 0, 0)ᵀ and place the 2D rotation block in the y–z submatrix.',
            ],
            exampleHeading: 'Worked example: Identify [[0, −1], [1, 0]]',
            examples: [
              'Column 1: (1, 0) → (0, 1); Column 2: (0, 1) → (−1, 0). This is a 90° anticlockwise rotation about the origin.',
            ],
            glossaryPills: [
              { term: 'area scale factor', definition: 'The absolute value |det(M)| giving the ratio of transformed image area to original object area.' },
              { term: 'shear transformation', definition: 'A linear map that shifts points parallel to a fixed invariant line proportionally to their distance from it, preserving area (det = 1).' },
            ],
            diagram: 'matrix-transformation-2d',
            memoryAid: 'Columns = Images of i and j! Never guess a matrix — just track where (1,0) and (0,1) land.',
          },
          {
            title: 'Invariant Points vs Invariant Lines',
            summary: 'Solve Mx = x for invariant points and y′ = mx′ + c for invariant lines under M.',
            bullets: [
              '**Invariant points**: solve M(x, y)ᵀ = (x, y)ᵀ. Every linear map fixes the origin (0, 0); a line of invariant points occurs when the two equations collapse into one.',
              '**Invariant line y = mx + c**: apply M to (x, mx + c)ᵀ → (x′, y′)ᵀ, then force y′ = mx′ + c identically for all x (equate x-coefficients and constant terms separately).',
              '**Through the origin (c = 0)**: leads to a quadratic in gradient m whose real roots give the invariant lines through O (corresponding to real eigenvectors!).',
            ],
            subHeading: 'Checking Vertical Invariant Lines x = k',
            subBullets: [
              'Always test x = 0 (the y-axis) separately because y = mx cannot represent infinite gradient!',
            ],
            exampleHeading: 'Worked example: Invariant lines y = mx of [[4, 1], [2, 3]]',
            examples: [
              'M(x, mx)ᵀ = ((4 + m)x, (2 + 3m)x)ᵀ. Require 2 + 3m = m(4 + m) ⇒ m² + m − 2 = 0 ⇒ (m + 2)(m − 1) = 0 ⇒ y = x and y = −2x.',
            ],
            glossaryPills: [
              { term: 'invariant line', definition: 'A line L mapped onto itself by transformation T (every point on L maps to a point on L, though individual points may move).' },
              { term: 'line of invariant points', definition: 'A line whose every individual point maps strictly to itself (T(P) = P).' },
            ],
            commonMistake: 'Confusing an invariant line with a line of invariant points: every line of invariant points is an invariant line, but the converse is false!',
          },
          {
            title: 'Composite Transformations & Determinant Geometry',
            summary: 'Successive transformations multiply right-to-left and determinants multiply to track net area/volume scaling.',
            bullets: [
              '**Order matters**: applying T₁ (matrix A) then T₂ (matrix B) has single matrix **BA**, NOT AB.',
              '**Determinant of composite**: det(BA) = det(B) · det(A). Two reflections (det −1 each) compose into a rotation (det +1)!',
              '**3D volume scale factor**: |det(M)| scales 3D volumes; a singular 3×3 matrix collapses 3D shapes onto a plane, line, or point (volume 0).',
            ],
            subHeading: 'Undoing a Composite Transformation',
            subBullets: [
              'To find the original object from an image under BA, apply (BA)⁻¹ = A⁻¹B⁻¹.',
            ],
            exampleHeading: 'Worked example: Area of triangle under M = [[3, 1], [1, 2]]',
            examples: [
              'det(M) = 3(2) − 1(1) = 5. A triangle of area 6 cm² maps to an image of area 5 × 6 = 30 cm².',
            ],
            glossaryPills: [
              { term: 'orientation reversal', definition: 'Occurs when det(M) < 0, turning a clockwise-labelled shape into an anticlockwise-labelled image.' },
            ],
          },
        ],
        checklistPoints: [
          'Construct 2D & 3D rotation, reflection, stretch, and shear matrices from basis vector images.',
          'Calculate image areas/volumes using |det(M)| and interpret negative or zero determinants.',
          'Find all invariant points and invariant lines (including testing x = 0 separately).',
        ],
        mcqs: [
          {
            prompt: 'A triangle of area 8 units² is transformed by matrix M = [[2, 5], [1, 1]]. What is the area of the image?',
            options: ['24 units²', '−24 units²', '56 units²', '16 units²'],
            correctIndex: 0,
            explanation: 'det(M) = 2(1) − 5(1) = −3, so area scale factor is |−3| = 3 and image area = 3 × 8 = 24 units².',
          },
          {
            prompt: 'Which matrix represents a reflection in the line y = x?',
            options: ['[[0, 1], [1, 0]]', '[[0, −1], [1, 0]]', '[[1, 0], [0, −1]]', '[[−1, 0], [0, −1]]'],
            correctIndex: 0,
            explanation: 'Reflecting in y = x swaps (1,0) → (0,1) and (0,1) → (1,0), giving [[0,1],[1,0]] (det = −1).',
          },
          {
            prompt: 'Transformation A is followed by transformation B. What single matrix represents this combined transformation?',
            options: ['BA', 'AB', 'A + B', 'B⁻¹A'],
            correctIndex: 0,
            explanation: 'Matrices act on column vectors from the left: B(Ax) = (BA)x.',
          },
        ],
        multiSelect: {
          prompt: 'Select TWO properties true for ANY 2D shear parallel to the x-axis, [[1, k], [0, 1]] (k ≠ 0).',
          options: [
            'The determinant equals +1 (area is preserved)',
            'The x-axis (y = 0) is a line of invariant points',
            'Orientation is reversed',
            'The y-axis is an invariant line',
          ],
          correctIndices: [0, 1],
          explanation: 'det = 1(1) − 0 = 1 (area & orientation preserved), and every point (x, 0) maps to (x, 0).',
        },
        fillBlank: {
          prompt: 'Complete the determinant rule for linear transformations:',
          segments: ['The area scale factor of a 2×2 matrix M is ', ', and if det(M) is negative, the transformation reverses ', '.'],
          wordBank: ['|det(M)|', 'orientation', 'gradient', 'dimensions'],
          answers: ['|det(M)|', 'orientation'],
          explanation: 'Absolute determinant |det(M)| gives the area scale factor; negative det(M) flips handedness/orientation.',
        },
        examStimulus: '[Cambridge A-Level Further Maths 9231/11 Style] Transformation T is represented by matrix M = [[5, −2], [2, 1]].',
        examParts: [
          {
            label: '(a)',
            prompt: 'Find the area scale factor of T.',
            marks: 2,
            modelAnswer: 'det(M) = (5)(1) − (−2)(2) = 5 + 4 = 9, so the area scale factor is 9.',
            markPoints: [
              { markDescription: 'Correct determinant 9', numericMatch: { value: 9, tolerance: 0.01 } },
            ],
          },
          {
            label: '(b)',
            prompt: 'Find the equation of the invariant line through the origin under T.',
            marks: 3,
            modelAnswer: 'Applying M to (x, mx) gives x′ = (5 − 2m)x and y′ = (2 + m)x. Setting y′ = mx′ gives 2 + m = 5m − 2m², so 2m² − 4m + 2 = 0, (m − 1)² = 0, m = 1. The invariant line is y = x.',
            markPoints: [
              { markDescription: 'Forms quadratic 2m² − 4m + 2 = 0 (or m² − 2m + 1 = 0)', requiredKeywordGroups: [['2m2', 'm2'], ['1', '2']] },
              { markDescription: 'Solves m = 1 and writes y = x', requiredKeywordGroups: [['y = x', 'm = 1']] },
            ],
          },
        ],
      },
    ],
  },
  {
    number: 2,
    title: 'Further Pure 1 — Proof by Induction, Series, Polar Coordinates & 3D Vectors',
    accentColor: '#0284C7',
    cheatSummary: 'Mathematical induction (series, divisibility, matrices, derivatives), method of differences, polar curves & areas A = ½∫r² dθ, and 3D vector cross products & planes.',
    cheatFormula: 'A_polar = ½ ∫ r² dθ | a × b = |a||b| sin θ n̂ | Shortest dist = |(a₂ − a₁) · n̂|',
    cheatHeading: 'Induction, Series, Polar & Vector Core Toolkit',
    cheatPoints: [
      'Induction always needs 4 explicit pillars: Base Case (n = 1), Inductive Assumption (true for n = k), Inductive Step (prove for n = k + 1), and Formal Conclusion.',
      'Method of Differences: split u_r = f(r) − f(r + 1) using partial fractions so interior terms telescope cleanly; keep track of surviving head and tail terms.',
      'Polar coordinates: x = r cos θ, y = r sin θ, r² = x² + y², Area = ½ ∫ r² dθ (remember the ½!).',
      'Vector cross product a × b produces a vector perpendicular to both a and b; plane equation r · n = d where n = d₁ × d₂.',
    ],
    cheatPitfalls: [
      'In induction conclusions, explicitly write "true for n = 1, and if true for n = k then true for n = k + 1, hence true for all positive integers n by mathematical induction".',
      'Never forget the ½ factor in polar area A = ½ ∫ r² dθ or confuse r = 0 tangent angles with symmetry lines.',
      'Skew-line shortest distance uses the UNIT normal n̂ = (d₁ × d₂)/|d₁ × d₂|.',
    ],
    subtopics: [
      {
        id: 'al-fm-2-1',
        code: '2.1',
        slug: '2.1-mathematical-induction-and-series-summation',
        title: 'Proof by Mathematical Induction & Standard Series Summations',
        readingMinutes: 13,
        videoTitle: 'Proof by Induction in 20 minutes • A-Level Further Maths, Core Pure Year 1',
        youtubeId: 'zRHuTNF1x9c',
        videoChannel: 'Bicen Maths',
        videoDuration: '20:14',
        courseMatchSummary: '3 of 3 sections match Cambridge International A-Level Further Mathematics (9231 Paper 1)',
        cards: [
          {
            title: 'Four-Step Proof by Mathematical Induction',
            summary: 'Domino logic proves statements for all integers n ≥ n₀ via Base Case, Hypothesis, Inductive Step, and Conclusion.',
            bullets: [
              '**1. Base Case**: evaluate LHS and RHS separately for n = 1 (or specified n₀) and explicitly verify LHS = RHS.',
              '**2. Inductive Hypothesis**: assume the statement holds for an arbitrary integer n = k (write the exact formula with k).',
              '**3. Inductive Step**: prove the statement for n = k + 1 by substituting the hypothesis cleanly and factoring towards the target (k + 1) form.',
              '**4. Formal Conclusion**: state explicitly that since P(1) holds and P(k) ⇒ P(k + 1), P(n) holds for all integers n ≥ 1.',
            ],
            subHeading: 'Divisibility Induction Trick (f(k + 1) − c·f(k))',
            subBullets: [
              'For divisibility proofs (e.g., show 7 divides 3^(2n) + 2^(n+1)), compute f(k + 1) − m·f(k) choosing m to eliminate one exponential term cleanly!',
            ],
            exampleHeading: 'Worked example: Prove 3 divides 4ⁿ − 1 for all n ≥ 1',
            examples: [
              'Base n = 1: 4¹ − 1 = 3 (divisible by 3). Assume 4ᵏ − 1 = 3M ⇒ 4ᵏ = 3M + 1.',
              'Step n = k + 1: 4^(k+1) − 1 = 4(3M + 1) − 1 = 12M + 3 = 3(4M + 1), divisible by 3 ✓.',
            ],
            glossaryPills: [
              { term: 'mathematical induction', definition: 'Deductive proof technique establishing P(n) for all integers n ≥ n₀ from a base case and implication P(k) ⇒ P(k + 1).' },
              { term: 'inductive hypothesis', definition: 'The assumption that proposition P(k) holds for an arbitrary integer k ≥ n₀.' },
            ],
            memoryAid: 'B-A-S-C: Base case → Assume n = k → Show n = k + 1 → Conclude formally!',
          },
          {
            title: 'Matrix Power & Derivative Induction',
            summary: 'CIE 9231 frequently tests induction on Mⁿ matrices and higher derivatives dⁿy/dxⁿ.',
            bullets: [
              '**Matrix powers**: write M^(k+1) = Mᵏ · M (or M · Mᵏ), substitute the assumed formula for Mᵏ, multiply entries carefully, and simplify to the k + 1 pattern.',
              '**Higher derivatives**: differentiate the assumed expression for dᵏy/dxᵏ once using the product/chain rule to produce d^(k+1)y/dx^(k+1).',
              '**Inequality induction**: start from the LHS of n = k + 1, substitute the k inequality in ONE direction only, and show the intermediate expression satisfies the target bound.',
            ],
            subHeading: 'Factorising Before Expanding in Series Induction',
            subBullets: [
              'When proving Σr² or Σr³, factor out common terms like (k + 1)/6 BEFORE expanding brackets to avoid tedious cubic algebra.',
            ],
            exampleHeading: 'Worked example: Upper-triangular matrix power',
            examples: [
              'If M = [[1, 2], [0, 1]], assume Mᵏ = [[1, 2k], [0, 1]]. Then M^(k+1) = [[1, 2k], [0, 1]][[1, 2], [0, 1]] = [[1, 2(k + 1)], [0, 1]] ✓.',
            ],
            glossaryPills: [
              { term: 'closed-form expression', definition: 'An explicit formula evaluating a sum or nth matrix power directly in terms of n without iteration.' },
            ],
            commonMistake: 'Writing "Assume true for all k" instead of "Assume true for some integer n = k" loses the conclusion mark because assuming it for all k is circular!',
          },
          {
            title: 'Standard Power Sums (Σr, Σr², Σr³)',
            summary: 'Combine MF19 standard summation identities to evaluate polynomial series rapidly.',
            bullets: [
              '**Σr (r = 1 to n)** = ½ n(n + 1).',
              '**Σr² (r = 1 to n)** = (1/6) n(n + 1)(2n + 1).',
              '**Σr³ (r = 1 to n)** = ¼ n²(n + 1)² = (Σr)².',
              '**Shifted lower limits**: Σ(r = m to n) f(r) = Σ(r = 1 to n) f(r) − Σ(r = 1 to m − 1) f(r) (subtract up to m − 1, NOT m!).',
            ],
            subHeading: 'Linearity of Sigma Notation',
            subBullets: [
              'Split Σ(ar² + br + c) = aΣr² + bΣr + c·n (remember Σ1 from 1 to n equals n, not 1!).',
            ],
            exampleHeading: 'Worked example: Evaluate Σ(r = 1 to n) r(r + 1)',
            examples: [
              'Σr² + Σr = (1/6)n(n+1)(2n+1) + (3/6)n(n+1) = (1/6)n(n+1)(2n+4) = (1/3)n(n+1)(n+2).',
            ],
            glossaryPills: [
              { term: 'linearity of summation', definition: 'Property allowing constants to be factored outside Σ and sums of terms to be split into separate sums.' },
            ],
          },
        ],
        checklistPoints: [
          'Write rigorous 4-step induction proofs for series, divisibility, matrices, and derivatives.',
          'Factor early during the inductive step rather than expanding high-degree polynomials.',
          'Apply Σr, Σr², Σr³ and lower-limit shifts Σ(r = m to n) accurately.',
        ],
        mcqs: [
          {
            prompt: 'What is the closed form of Σ(r = 1 to n) r³?',
            options: ['¼ n²(n + 1)²', '(1/6) n(n + 1)(2n + 1)', '½ n(n + 1)', '¼ n(n + 1)²'],
            correctIndex: 0,
            explanation: 'Σr³ = [½ n(n + 1)]² = ¼ n²(n + 1)².',
          },
          {
            prompt: 'To compute Σ(r = 10 to 25) r², which subtraction is correct?',
            options: ['Σ(1 to 25) − Σ(1 to 9)', 'Σ(1 to 25) − Σ(1 to 10)', 'Σ(1 to 24) − Σ(1 to 9)', 'Σ(1 to 25) − 10²'],
            correctIndex: 0,
            explanation: 'To keep r = 10 inside the sum, subtract terms r = 1 through r = 9.',
          },
          {
            prompt: 'Why is stating "Assume P(k) is true for ALL k" invalid in an induction proof?',
            options: [
              'It assumes the very result being proved (circular reasoning)',
              'It skips the arithmetic simplification',
              'It only works for negative integers',
              'It changes the base case value',
            ],
            correctIndex: 0,
            explanation: 'You must assume P(k) holds for one arbitrary integer k ≥ n₀, then deduce P(k + 1).',
          },
        ],
        multiSelect: {
          prompt: 'Select TWO mandatory components of a full-mark CIE 9231 induction proof.',
          options: [
            'Explicitly verifying the base case (e.g., n = 1) on both LHS and RHS',
            'Stating the formal conclusion linking base case and k ⇒ k + 1 step',
            'Testing n = 1, 2, 3, 4 numerically instead of an algebraic k + 1 step',
            'Assuming P(k + 1) first and working backwards without equivalence',
          ],
          correctIndices: [0, 1],
          explanation: 'Numerical examples never prove a statement for all n; both the base case and formal conclusion are required.',
        },
        fillBlank: {
          prompt: 'Complete the standard summation formula:',
          segments: ['Σ(r = 1 to n) r² equals ', ', and Σ(r = 1 to n) c (for constant c) equals ', '.'],
          wordBank: ['(1/6)n(n+1)(2n+1)', 'cn', 'c', '½n(n+1)'],
          answers: ['(1/6)n(n+1)(2n+1)', 'cn'],
          explanation: 'Summing constant c n times yields c·n, while Σr² = (1/6)n(n+1)(2n+1).',
        },
        examStimulus: '[Cambridge A-Level Further Maths 9231/11 Style] Prove by mathematical induction that for all integers n ≥ 1, Σ(r = 1 to n) (2r − 1) = n².',
        examParts: [
          {
            label: '(a)',
            prompt: 'Show the base case and the inductive step from n = k to n = k + 1, including a formal conclusion.',
            marks: 4,
            modelAnswer: 'Base case n = 1: LHS = 2(1) − 1 = 1 and RHS = 1² = 1, so true for n = 1. Assume true for n = k: sum up to k equals k². For n = k + 1, add the (k + 1)th term: k² + (2(k + 1) − 1) = k² + 2k + 1 = (k + 1)². Since true for n = 1 and true for n = k implies true for n = k + 1, it holds for all positive integers n by mathematical induction.',
            markPoints: [
              { markDescription: 'Verifies base case n = 1 (LHS = RHS = 1)', requiredKeywordGroups: [['n = 1', 'base'], ['1']] },
              { markDescription: 'Assumes true for n = k (sum = k²)', requiredKeywordGroups: [['assume'], ['k']] },
              { markDescription: 'Adds (2k + 1) to k² to obtain (k + 1)²', requiredKeywordGroups: [['k2', 'k²'], ['k + 1']] },
              { markDescription: 'Formal induction conclusion for all positive integers', requiredKeywordGroups: [['induction'], ['positive integer', 'all n', 'n ≥ 1']] },
            ],
          },
        ],
      },
      {
        id: 'al-fm-2-2',
        code: '2.2',
        slug: '2.2-method-of-differences-polar-and-vectors',
        title: 'Method of Differences, Polar Coordinates & 3D Vector Geometry',
        readingMinutes: 14,
        videoTitle: 'Polar Coordinates in 29 minutes • A-Level Further Maths, Core Pure Year 2',
        youtubeId: 'a9gvcNYh3ME',
        videoChannel: 'Bicen Maths',
        videoDuration: '29:18',
        courseMatchSummary: '3 of 3 sections match Cambridge International A-Level Further Mathematics (9231 Paper 1)',
        cards: [
          {
            title: 'Method of Differences (Telescoping Series) & Convergence',
            summary: 'Express u_r = f(r) − f(r + 1) or f(r) − f(r + 2) so adjacent terms cancel in a telescoping sum.',
            bullets: [
              '**Step 1 (Partial Fractions)**: split rational general terms such as 1/[r(r + 1)] = 1/r − 1/(r + 1).',
              '**Step 2 (Tabulate rows)**: explicitly write rows r = 1, 2, 3 and r = n − 1, n so cancellation diagonals are unmistakable.',
              '**Step 3 (Sum to Infinity)**: take the limit as n → ∞ (terms like 1/(n + 1) → 0) to confirm convergence.',
            ],
            subHeading: 'Offset-2 Telescoping (f(r) − f(r + 2))',
            subBullets: [
              'When terms cancel two rows apart, TWO terms survive at the start (r = 1, 2) and TWO terms survive at the end (r = n − 1, n)!',
            ],
            exampleHeading: 'Worked example: Sum to infinity of 1/[r(r + 1)]',
            examples: [
              'S_n = (1 − ½) + (½ − ⅓) + … + (1/n − 1/(n+1)) = 1 − 1/(n + 1). As n → ∞, S_∞ = 1.',
            ],
            glossaryPills: [
              { term: 'method of differences', definition: 'Summation method rewriting each term as f(r) − f(r + d) so interior terms cancel pairwise (telescope).' },
              { term: 'sum to infinity', definition: 'The finite limit lim(n → ∞) S_n when a series converges.' },
            ],
            diagram: 'right-triangle-trig',
          },
          {
            title: 'Polar Curves, Symmetry, Tangents & Sector Area',
            summary: 'Polar coordinates (r, θ) measure radial distance from the pole O and angle θ from the initial line.',
            bullets: [
              '**Cartesian conversions**: x = r cos θ, y = r sin θ, r² = x² + y², tan θ = y/x (with CIE convention r ≥ 0).',
              '**Polar area formula**: Area bounded by r = f(θ) between θ = α and θ = β is **A = ½ ∫(α to β) r² dθ**.',
              '**Parallel/Perpendicular tangents**: tangent parallel to initial line (horizontal) when dy/dθ = 0 (y = r sin θ); perpendicular (vertical) when dx/dθ = 0 (x = r cos θ).',
            ],
            subHeading: 'Using Double-Angle Identities in Polar Integration',
            subBullets: [
              'Replace cos²θ = ½(1 + cos 2θ) and sin²θ = ½(1 − cos 2θ) before integrating r² dθ!',
            ],
            exampleHeading: 'Worked example: Area of cardioid r = a(1 + cos θ)',
            examples: [
              'A = ½ ∫(0 to 2π) a²(1 + 2 cos θ + cos²θ) dθ = ½ a² [θ + 2 sin θ + ½θ + ¼ sin 2θ]₀^(2π) = (3/2)πa².',
            ],
            glossaryPills: [
              { term: 'initial line', definition: 'The fixed reference ray θ = 0 extending rightwards from the pole O in polar coordinates.' },
              { term: 'cardioid', definition: 'Heart-shaped polar curve r = a(1 ± cos θ) or r = a(1 ± sin θ) with a cusp at the pole.' },
            ],
            commonMistake: 'Forgetting the ½ in A = ½ ∫ r² dθ or integrating over a range where r < 0 when r ≥ 0 is specified in CIE 9231.',
          },
          {
            title: '3D Vectors: Cross Product, Planes & Shortest Distances',
            summary: 'Use the vector product a × b to build plane normals, angles between planes, and skew-line shortest distances.',
            bullets: [
              '**Vector (cross) product**: a × b = (a₂b₃ − a₃b₂, a₃b₁ − a₁b₃, a₁b₂ − a₂b₁) is perpendicular to BOTH a and b, with |a × b| = |a||b| sin θ (= area of parallelogram).',
              '**Plane equations**: Cartesian ax + by + cz = d corresponds to vector normal form r · n = a · n where n = (a, b, c)ᵀ.',
              '**Shortest distances**: point P to plane r · n = d is |p · n − d| / |n|; between skew lines r = a₁ + λd₁ and r = a₂ + μd₂ is |(a₂ − a₁) · (d₁ × d₂)| / |d₁ × d₂|.',
            ],
            subHeading: 'Angle Between Line and Plane',
            subBullets: [
              'If θ is the acute angle between line direction d and plane normal n, then the angle α between the line and the plane is 90° − θ, so **sin α = |d · n| / (|d||n|)**!',
            ],
            exampleHeading: 'Worked example: Distance from (1, 2, 3) to 2x − y + 2z = 11',
            examples: [
              '|2(1) − 2 + 2(3) − 11| / √(2² + (−1)² + 2²) = |6 − 11| / 3 = 5/3 units.',
            ],
            glossaryPills: [
              { term: 'vector product (cross product)', definition: 'Operation a × b yielding a vector orthogonal to both a and b with magnitude |a||b| sin θ.' },
              { term: 'skew lines', definition: 'Two lines in 3D space that are neither parallel nor intersecting.' },
            ],
            memoryAid: 'Line-to-plane uses SIN (not cos!) because the plane normal is 90° to the plane surface.',
          },
        ],
        checklistPoints: [
          'Sum telescoping series using partial fractions and evaluate limits as n → ∞.',
          'Sketch polar curves, compute polar areas via A = ½ ∫ r² dθ, and find horizontal/vertical tangents.',
          'Compute cross products, plane equations, line–plane angles, and shortest skew-line distances.',
        ],
        mcqs: [
          {
            prompt: 'What is the polar area formula for the region bounded by r = f(θ) from θ = α to θ = β?',
            options: ['½ ∫(α to β) r² dθ', '∫(α to β) r² dθ', '½ ∫(α to β) r dθ', 'π ∫(α to β) r² dθ'],
            correctIndex: 0,
            explanation: 'Infinitesimal sector area is dA = ½ r² dθ, giving A = ½ ∫ r² dθ.',
          },
          {
            prompt: 'For vectors a and b, what does |a × b| represent geometrically?',
            options: [
              'Area of the parallelogram spanned by a and b',
              'Volume of the cube spanned by a and b',
              'Projection of a onto b',
              'Perimeter of the triangle formed by a and b',
            ],
            correctIndex: 0,
            explanation: '|a × b| = |a||b| sin θ, which is base × perpendicular height = area of the parallelogram.',
          },
          {
            prompt: 'When finding the acute angle α between a line (direction d) and a plane (normal n), which formula is correct?',
            options: ['sin α = |d · n| / (|d||n|)', 'cos α = |d · n| / (|d||n|)', 'tan α = |d · n| / (|d||n|)', 'sin α = |d × n| / (|d||n|)'],
            correctIndex: 0,
            explanation: 'Because n is perpendicular to the plane, cos(90° − α) = sin α = |d · n| / (|d||n|).',
          },
        ],
        multiSelect: {
          prompt: 'Select TWO true statements about 3D vector geometry.',
          options: [
            'a × b = −(b × a) (anti-commutative)',
            'The distance from point P(p) to plane r · n = d is |p · n − d| / |n|',
            'a × a equals |a|²',
            'Parallel lines have cross product magnitude equal to |a||b|',
          ],
          correctIndices: [0, 1],
          explanation: 'Cross product is anti-commutative and a × a = 0 (since sin 0 = 0).',
        },
        fillBlank: {
          prompt: 'Complete the Cartesian-to-polar conversion identities:',
          segments: ['In polar coordinates, x = ', ' and y = ', '.'],
          wordBank: ['r cos θ', 'r sin θ', 'r tan θ', 'r² cos θ'],
          answers: ['r cos θ', 'r sin θ'],
          explanation: 'Right-triangle trigonometry from the pole gives x = r cos θ and y = r sin θ.',
        },
        examStimulus: '[Cambridge A-Level Further Maths 9231/11 Style] A polar curve has equation r = 2 cos θ for −π/2 ≤ θ ≤ π/2.',
        examParts: [
          {
            label: '(a)',
            prompt: 'Find the Cartesian equation of the curve and identify its geometric shape.',
            marks: 2,
            modelAnswer: 'Multiply both sides by r to get r² = 2r cos θ, which converts to x² + y² = 2x, or (x − 1)² + y² = 1. This is a circle of centre (1, 0) and radius 1.',
            markPoints: [
              { markDescription: 'Converts to x² + y² = 2x or (x − 1)² + y² = 1', requiredKeywordGroups: [['x2 + y2 = 2x', '(x - 1)2 + y2 = 1', 'x² + y² = 2x']] },
              { markDescription: 'Identifies circle with centre (1, 0) and radius 1', requiredKeywordGroups: [['circle'], ['1']] },
            ],
          },
          {
            label: '(b)',
            prompt: 'Use polar integration to verify that the enclosed area equals π.',
            marks: 2,
            modelAnswer: 'A = ½ ∫(−π/2 to π/2) 4 cos²θ dθ = ∫(−π/2 to π/2) (1 + cos 2θ) dθ = [θ + ½ sin 2θ] from −π/2 to π/2 = π.',
            markPoints: [
              { markDescription: 'Applies A = ½ ∫ r² dθ with double-angle identity 1 + cos 2θ', requiredKeywordGroups: [['cos 2', 'cos²', 'cos2']] },
              { markDescription: 'Evaluates exact area π', requiredKeywordGroups: [['π', 'pi']] },
            ],
          },
        ],
      },
    ],
  },
  {
    number: 3,
    title: 'Further Pure 2 — Hyperbolic Functions, Complex Numbers & De Moivre’s Theorem',
    accentColor: '#7C3AED',
    cheatSummary: 'sinh/cosh/tanh definitions, Osborn’s rule, inverse hyperbolic logarithmic forms, Euler’s formula e^(iθ), De Moivre’s theorem, and nth roots of unity.',
    cheatFormula: 'cosh²x − sinh²x = 1 | arsinh x = ln(x + √(x² + 1)) | (cos θ + i sin θ)ⁿ = cos nθ + i sin nθ',
    cheatHeading: 'Hyperbolic Identities & De Moivre Mastery',
    cheatPoints: [
      'sinh x = ½(eˣ − e⁻ˣ) (odd), cosh x = ½(eˣ + e⁻ˣ) (even, ≥ 1), tanh x = (eˣ − e⁻ˣ)/(eˣ + e⁻ˣ) (range −1 < y < 1).',
      'Osborn’s rule: replace sin → sinh, cos → cosh, and FLIP the sign of every product of TWO sines (e.g., cos² + sin² = 1 becomes cosh² − sinh² = 1).',
      'De Moivre’s theorem enables BOTH multiple-angle expansions (cos nθ via binomial expansion) AND power linearisation (cosⁿθ via z + z⁻¹ = 2 cos θ).',
      'The n roots of zⁿ = w have equal modulus |w|^(1/n) and form vertices of a regular n-gon on the Argand diagram separated by angle 2π/n.',
    ],
    cheatPitfalls: [
      'Differentiating cosh x gives +sinh x (NO minus sign, unlike d/dx(cos x) = −sin x!).',
      'arcosh x = ln(x + √(x² − 1)) requires x ≥ 1; discard the minus root because arcosh x ≥ 0.',
      'In nth roots of unity zⁿ = 1, the sum of ALL n roots is always 0 (1 + ω + ω² + … + ω^(n−1) = 0).',
    ],
    subtopics: [
      {
        id: 'al-fm-3-1',
        code: '3.1',
        slug: '3.1-hyperbolic-functions-identities-and-calculus',
        title: 'Hyperbolic Functions, Osborn’s Rule, Inverse Forms & Hyperbolic Calculus',
        readingMinutes: 13,
        videoTitle: 'Hyperbolic Functions in 26 minutes • A-Level Further Maths, Core Pure Year 2',
        youtubeId: 'xsKIq-zZJ5I',
        videoChannel: 'Bicen Maths',
        videoDuration: '26:12',
        courseMatchSummary: '3 of 3 sections match Cambridge International A-Level Further Mathematics (9231 Paper 2)',
        cards: [
          {
            title: 'Exponential Definitions & Graphs of sinh, cosh & tanh',
            summary: 'Hyperbolic functions are symmetric and antisymmetric combinations of eˣ and e⁻ˣ modelling catenaries and waves.',
            bullets: [
              '**sinh x = ½(eˣ − e⁻ˣ)**: odd function (sinh(−x) = −sinh x), passes through (0, 0), strictly increasing over all ℝ.',
              '**cosh x = ½(eˣ + e⁻ˣ)**: even function (cosh(−x) = cosh x), minimum value 1 at (0, 1), shaped like a hanging chain (catenary).',
              '**tanh x = sinh x / cosh x = (e²ˣ − 1)/(e²ˣ + 1)**: odd function with horizontal asymptotes y = +1 and y = −1.',
            ],
            subHeading: 'Solving Hyperbolic Equations via eˣ Substitution',
            subBullets: [
              'Substitute exponential definitions and multiply by eˣ to obtain a quadratic in u = eˣ; reject any u ≤ 0 since eˣ > 0 always!',
            ],
            exampleHeading: 'Worked example: Solve 2 cosh x + sinh x = 4',
            examples: [
              '(eˣ + e⁻ˣ) + ½(eˣ − e⁻ˣ) = 4 ⇒ 3e²ˣ − 8eˣ + 1 = 0 ⇒ eˣ = (8 ± √52)/6 ⇒ x = ln((4 ± √13)/3).',
            ],
            glossaryPills: [
              { term: 'Osborn’s rule', definition: 'Rule converting any trig identity to its hyperbolic analogue by flipping the sign of every product of two sine terms.' },
              { term: 'catenary', definition: 'The U-shaped curve y = a cosh(x/a) formed by a uniform flexible cable hanging under gravity.' },
            ],
            memoryAid: 'Cosh is EVEN (like cos) and stays ≥ 1; Sinh is ODD (like sin) and passes through (0, 0).',
          },
          {
            title: 'Osborn’s Rule & Logarithmic Forms of Inverse Hyperbolics',
            summary: 'Invert y = sinh x or y = cosh x via a quadratic in eʸ to obtain exact logarithmic formulas.',
            bullets: [
              '**Core identities**: cosh²x − sinh²x = 1; 1 − tanh²x = sech²x; sinh 2x = 2 sinh x cosh x; cosh 2x = cosh²x + sinh²x = 2 cosh²x − 1 = 1 + 2 sinh²x.',
              '**arsinh x = ln(x + √(x² + 1))** for all real x.',
              '**arcosh x = ln(x + √(x² − 1))** for x ≥ 1 (take the + root so y ≥ 0).',
              '**artanh x = ½ ln((1 + x)/(1 − x))** for −1 < x < 1.',
            ],
            subHeading: 'Deriving arsinh x From Scratch (Common 4-Mark Proof)',
            subBullets: [
              'Let y = arsinh x ⇒ x = ½(eʸ − e⁻ʸ) ⇒ e²ʸ − 2x eʸ − 1 = 0 ⇒ eʸ = x + √(x² + 1) (since √(x² + 1) > |x|, minus root gives eʸ < 0, impossible!).',
            ],
            exampleHeading: 'Worked example: Exact value of arsinh(3/4)',
            examples: [
              'arsinh(3/4) = ln(3/4 + √(9/16 + 1)) = ln(3/4 + 5/4) = ln(2).',
            ],
            glossaryPills: [
              { term: 'arsinh x', definition: 'Inverse hyperbolic sine function equal to ln(x + √(x² + 1)) for all real x.' },
            ],
            commonMistake: 'Applying Osborn’s rule to sin²x = ½(1 − cos 2x) gives sinh²x = ½(cosh 2x − 1) — do NOT forget the hidden product of two sines on the LHS!',
          },
          {
            title: 'Differentiating & Integrating Hyperbolic and Inverse Hyperbolic Functions',
            summary: 'Hyperbolic substitutions x = a sinh u and x = a cosh u evaluate standard square-root integrals cleanly.',
            bullets: [
              '**Derivatives**: d/dx(sinh x) = cosh x; **d/dx(cosh x) = +sinh x** (no minus!); d/dx(tanh x) = sech²x.',
              '**Inverse derivatives**: d/dx(arsinh(x/a)) = 1/√(x² + a²); d/dx(arcosh(x/a)) = 1/√(x² − a²) (x > a).',
              '**Standard integrals**: ∫ 1/√(x² + a²) dx = arsinh(x/a) + C; ∫ 1/√(x² − a²) dx = arcosh(x/a) + C; complete the square on quadratics inside roots first!',
            ],
            subHeading: 'Choosing Trig vs Hyperbolic Substitution',
            subBullets: [
              '√(a² − x²) → x = a sin θ; √(x² + a²) → x = a sinh u; √(x² − a²) → x = a cosh u.',
            ],
            exampleHeading: 'Worked example: ∫ 1/√(x² + 4x + 13) dx',
            examples: [
              'Complete square: x² + 4x + 13 = (x + 2)² + 9 = (x + 2)² + 3². Integral = arsinh((x + 2)/3) + C.',
            ],
            glossaryPills: [
              { term: 'hyperbolic substitution', definition: 'Integration technique substituting x = a sinh u or x = a cosh u to remove square roots like √(x² ± a²).' },
            ],
          },
        ],
        checklistPoints: [
          'Convert between exponential and hyperbolic forms to solve equations and sketch graphs.',
          'Derive the exact logarithmic forms of arsinh, arcosh, and artanh with domain justifications.',
          'Differentiate and integrate hyperbolic expressions and √(x² ± a²) integrals accurately.',
        ],
        mcqs: [
          {
            prompt: 'What is the derivative of y = cosh(3x)?',
            options: ['3 sinh(3x)', '−3 sinh(3x)', '3 sech²(3x)', 'sinh(3x)'],
            correctIndex: 0,
            explanation: 'd/dx(cosh u) = +sinh u · du/dx (no negative sign), giving 3 sinh(3x).',
          },
          {
            prompt: 'Using Osborn’s rule on cos 2x = 1 − 2 sin²x, which hyperbolic identity is correct?',
            options: ['cosh 2x = 1 + 2 sinh²x', 'cosh 2x = 1 − 2 sinh²x', 'cosh 2x = 2 sinh²x − 1', 'sinh 2x = 1 + 2 cosh²x'],
            correctIndex: 0,
            explanation: 'sin²x is a product of two sines, so its sign flips: cosh 2x = 1 + 2 sinh²x.',
          },
          {
            prompt: 'Which integral equals arsinh(x/4) + C?',
            options: ['∫ 1/√(x² + 16) dx', '∫ 1/√(16 − x²) dx', '∫ 1/√(x² − 16) dx', '∫ 1/(x² + 16) dx'],
            correctIndex: 0,
            explanation: '∫ 1/√(x² + a²) dx = arsinh(x/a) + C with a = 4.',
          },
        ],
        multiSelect: {
          prompt: 'Select TWO true properties of cosh x for real x.',
          options: [
            'cosh x ≥ 1 for all real x',
            'cosh(−x) = cosh x (even function)',
            'cosh 0 = 0',
            'cosh²x + sinh²x = 1',
          ],
          correctIndices: [0, 1],
          explanation: 'cosh 0 = 1 (minimum value), it is even, and cosh²x − sinh²x = 1 (whereas cosh²x + sinh²x = cosh 2x).',
        },
        fillBlank: {
          prompt: 'Complete the logarithmic forms of inverse hyperbolic functions:',
          segments: ['arsinh x = ', ' and arcosh x = ', ' (for x ≥ 1).'],
          wordBank: ['ln(x + √(x² + 1))', 'ln(x + √(x² − 1))', 'ln(x − √(x² + 1))', '½ ln((1+x)/(1−x))'],
          answers: ['ln(x + √(x² + 1))', 'ln(x + √(x² − 1))'],
          explanation: 'Solving quadratics in eʸ yields ln(x + √(x² + 1)) for arsinh and ln(x + √(x² − 1)) for arcosh.',
        },
        examStimulus: '[Cambridge A-Level Further Maths 9231/21 Style] Prove the identity cosh²x − sinh²x = 1 from exponential definitions, and solve cosh 2x − 5 sinh x = 4.',
        examParts: [
          {
            label: '(a)',
            prompt: 'Prove cosh²x − sinh²x = 1 using the exponential definitions of cosh x and sinh x.',
            marks: 2,
            modelAnswer: 'cosh²x − sinh²x = ¼(e²ˣ + 2 + e⁻²ˣ) − ¼(e²ˣ − 2 + e⁻²ˣ) = ¼(4) = 1.',
            markPoints: [
              { markDescription: 'Expands ¼(e²ˣ + 2 + e⁻²ˣ) and ¼(e²ˣ − 2 + e⁻²ˣ)', requiredKeywordGroups: [['e2x', 'e²ˣ'], ['2']] },
              { markDescription: 'Simplifies cleanly to 1', numericMatch: { value: 1, tolerance: 0.01 } },
            ],
          },
          {
            label: '(b)',
            prompt: 'Using cosh 2x = 1 + 2 sinh²x, find the exact values of sinh x satisfying cosh 2x − 5 sinh x = 4.',
            marks: 2,
            modelAnswer: 'Substitute 1 + 2 sinh²x − 5 sinh x = 4 ⇒ 2 sinh²x − 5 sinh x − 3 = 0 ⇒ (2 sinh x + 1)(sinh x − 3) = 0, giving sinh x = −1/2 or sinh x = 3.',
            markPoints: [
              { markDescription: 'Forms quadratic 2 sinh²x − 5 sinh x − 3 = 0', requiredKeywordGroups: [['2 sinh', '2sinh'], ['3']] },
              { markDescription: 'Solves sinh x = −1/2 and 3', requiredKeywordGroups: [['-1/2', '-0.5'], ['3']] },
            ],
          },
        ],
      },
      {
        id: 'al-fm-3-2',
        code: '3.2',
        slug: '3.2-complex-numbers-argand-and-de-moivre',
        title: 'Complex Numbers, Argand Geometry, De Moivre’s Theorem & Roots of Unity',
        readingMinutes: 14,
        videoTitle: 'Complex Numbers (Year 2) in 48 minutes • A-Level Further Maths, Core Pure Year 2',
        youtubeId: 'JOnKsD-lc8Q',
        videoChannel: 'Bicen Maths',
        videoDuration: '48:10',
        courseMatchSummary: '3 of 3 sections match Cambridge International A-Level Further Mathematics (9231 Paper 2)',
        cards: [
          {
            title: 'Euler’s Form, De Moivre’s Theorem & Complex Powers',
            summary: 'Complex multiplication scales moduli and adds arguments; De Moivre extends this cleanly to integer and fractional powers.',
            bullets: [
              '**Exponential (Euler) form**: z = r(cos θ + i sin θ) = r e^(iθ), with principal argument −π < θ ≤ π.',
              '**De Moivre’s theorem**: [r(cos θ + i sin θ)]ⁿ = rⁿ(cos nθ + i sin nθ) for all integers n (proved for n ≥ 1 by induction, and extended to negative integers via z⁻ⁿ = 1/zⁿ).',
              '**Fundamental z ± z⁻¹ identities**: for z = e^(iθ), **zⁿ + z⁻ⁿ = 2 cos(nθ)** and **zⁿ − z⁻ⁿ = 2i sin(nθ)**.',
            ],
            subHeading: 'Proving Multiple-Angle & Power-Reduction Identities',
            subBullets: [
              'To express cos(nθ) in powers of cos θ: equate real parts of (cos θ + i sin θ)ⁿ = cos nθ + i sin nθ.',
              'To express cosⁿθ in terms of cos(kθ): expand (z + z⁻¹)ⁿ = (2 cos θ)ⁿ and pair symmetric terms zᵏ + z⁻ᵏ = 2 cos(kθ)!',
            ],
            exampleHeading: 'Worked example: Express cos³θ in terms of cos 3θ and cos θ',
            examples: [
              '(2 cos θ)³ = (z + z⁻¹)³ = (z³ + z⁻³) + 3(z + z⁻¹) = 2 cos 3θ + 6 cos θ ⇒ cos³θ = ¼ cos 3θ + ¾ cos θ.',
            ],
            glossaryPills: [
              { term: 'De Moivre’s theorem', definition: 'Identity (cos θ + i sin θ)ⁿ = cos(nθ) + i sin(nθ) linking complex exponentiation to angle rotation.' },
              { term: 'Euler’s formula', definition: 'e^(iθ) = cos θ + i sin θ uniting exponential, trigonometric, and complex analysis.' },
            ],
            diagram: 'argand-complex-plane',
            memoryAid: 'z + 1/z = 2 cos θ (real!); z − 1/z = 2i sin θ (never forget the i!).',
          },
          {
            title: 'Solving zⁿ = w & Geometry of nth Roots of Unity',
            summary: 'Add 2kπ to the argument before dividing by n to capture all n distinct roots arranged as a regular polygon.',
            bullets: [
              '**Finding all n roots of zⁿ = r e^(iα)**: write zⁿ = r e^(i(α + 2kπ)), then **z_k = r^(1/n) e^(i(α + 2kπ)/n)** for k = 0, 1, …, n − 1 (adjust into −π < θ ≤ π).',
              '**Regular n-gon geometry**: all n roots lie on the circle |z| = r^(1/n) centred at the origin, spaced equally by 2π/n radians.',
              '**Zero-sum property**: for n ≥ 2, the sum of all n roots of zⁿ = w is 0 (equivalently, 1 + ω + ω² + … + ω^(n−1) = 0 for primitive root ω = e^(2πi/n)).',
            ],
            subHeading: 'Summing Geometric Complex Series (C + iS Method)',
            subBullets: [
              'To sum C = Σ rᵏ cos(kθ), form C + iS = Σ (r e^(iθ))ᵏ as a geometric series a(1 − Rⁿ)/(1 − R), rationalise the denominator (or factor e^(iθ/2)), and take the real part!',
            ],
            exampleHeading: 'Worked example: Solve z³ = 8i',
            examples: [
              '8i = 8 e^(i(π/2 + 2kπ)) ⇒ z = 2 e^(i(π/6 + 2kπ/3)) for k = 0, 1, −1: z = 2e^(iπ/6), 2e^(i5π/6), 2e^(−iπ/2) = −2i.',
            ],
            glossaryPills: [
              { term: 'nth roots of unity', definition: 'The n complex solutions of zⁿ = 1, forming vertices of a regular n-gon on the unit circle with sum 0.' },
              { term: 'C + iS method', definition: 'Technique converting a finite or infinite trigonometric series into the real or imaginary part of a complex geometric series.' },
            ],
            commonMistake: 'When expanding (2i sin θ)ⁿ, never forget to raise the i to the power n (e.g., (2i)³ = −8i, (2i)⁴ = +16)!',
          },
          {
            title: 'Complex Loci & Regions on the Argand Diagram',
            summary: 'Interpret modulus and argument equations as circles, perpendicular bisectors, and half-lines.',
            bullets: [
              '**|z − z₁| = R**: circle centred at z₁ with radius R.',
              '**|z − z₁| = |z − z₂|**: perpendicular bisector of the segment joining z₁ and z₂.',
              '**arg(z − z₁) = α**: half-line (ray) starting from (excluding) z₁ at angle α measured anticlockwise from the positive real direction.',
            ],
            subHeading: 'Extremal Modulus & Argument on a Circle Locus',
            subBullets: [
              'For a circle centre C (distance d from O) and radius R: max |z| = d + R, min |z| = |d − R|; extreme arguments occur on the two tangents from O to the circle (sin Δθ = R/d).',
            ],
            exampleHeading: 'Worked example: Max |z| on |z − (3 + 4i)| = 2',
            examples: [
              'Centre is (3, 4) with distance d = √(3² + 4²) = 5 from origin; radius R = 2 ⇒ max |z| = 5 + 2 = 7, min |z| = 5 − 2 = 3.',
            ],
            glossaryPills: [
              { term: 'Argand locus', definition: 'The geometric set of points in the complex plane satisfying a modulus or argument condition.' },
            ],
          },
        ],
        checklistPoints: [
          'Use De Moivre’s theorem to derive multiple-angle trig formulas and linearise trig powers for integration.',
          'Find all n roots of zⁿ = w in exponential/Cartesian form and apply the zero-sum polygon property.',
          'Sum trigonometric series via C + iS and sketch/solve Argand loci problems.',
        ],
        mcqs: [
          {
            prompt: 'If z = cos θ + i sin θ, what does z⁴ − z⁻⁴ simplify to?',
            options: ['2i sin 4θ', '2 cos 4θ', '2 sin 4θ', '−2i sin 4θ'],
            correctIndex: 0,
            explanation: 'zⁿ − z⁻ⁿ = (cos nθ + i sin nθ) − (cos nθ − i sin nθ) = 2i sin nθ.',
          },
          {
            prompt: 'The five roots of z⁵ = 32 are plotted on an Argand diagram. What is the sum of all five roots?',
            options: ['0', '2', '10', '32'],
            correctIndex: 0,
            explanation: 'The z⁴ coefficient in z⁵ − 32 = 0 is 0, so by Vieta’s relations (and symmetry) the sum of all roots is 0.',
          },
          {
            prompt: 'What geometric locus is defined by |z − (2 − i)| = |z + 4|?',
            options: [
              'Perpendicular bisector of the line joining (2, −1) and (−4, 0)',
              'Circle of radius 4 centred at (2, −1)',
              'Half-line starting at (2, −1)',
              'Straight line passing through (2, −1) and (−4, 0)',
            ],
            correctIndex: 0,
            explanation: '|z − z₁| = |z − z₂| is the set of points equidistant from z₁ = 2 − i and z₂ = −4: their perpendicular bisector.',
          },
        ],
        multiSelect: {
          prompt: 'Select TWO true facts about the roots of z⁴ = 16.',
          options: [
            'All four roots have modulus 2',
            'Adjacent roots are separated by angle π/2 radians',
            'All four roots are strictly real',
            'The sum of the four roots equals 16',
          ],
          correctIndices: [0, 1],
          explanation: 'The roots are 2, 2i, −2, −2i: modulus 2, spaced by 2π/4 = π/2, summing to 0.',
        },
        fillBlank: {
          prompt: 'Complete De Moivre’s power-reduction identities for z = e^(iθ):',
          segments: ['zⁿ + z⁻ⁿ = ', ', and zⁿ − z⁻ⁿ = ', '.'],
          wordBank: ['2 cos(nθ)', '2i sin(nθ)', '2 sin(nθ)', '2i cos(nθ)'],
          answers: ['2 cos(nθ)', '2i sin(nθ)'],
          explanation: 'Adding conjugate exponentials doubles the real part (2 cos nθ); subtracting doubles the imaginary part (2i sin nθ).',
        },
        examStimulus: '[Cambridge A-Level Further Maths 9231/21 Style] Let z = cos θ + i sin θ.',
        examParts: [
          {
            label: '(a)',
            prompt: 'Use De Moivre’s theorem to show that sin 3θ = 3 sin θ − 4 sin³θ.',
            marks: 3,
            modelAnswer: 'By De Moivre, cos 3θ + i sin 3θ = (cos θ + i sin θ)³ = cos³θ + 3i cos²θ sin θ − 3 cos θ sin²θ − i sin³θ. Equating imaginary parts: sin 3θ = 3 cos²θ sin θ − sin³θ = 3(1 − sin²θ) sin θ − sin³θ = 3 sin θ − 4 sin³θ.',
            markPoints: [
              { markDescription: 'Expands (cos θ + i sin θ)³ binomially', requiredKeywordGroups: [['cos'], ['sin'], ['3i', '3']] },
              { markDescription: 'Equates imaginary parts and substitutes cos²θ = 1 − sin²θ', requiredKeywordGroups: [['imaginary'], ['1 - sin']] },
              { markDescription: 'Obtains 3 sin θ − 4 sin³θ', requiredKeywordGroups: [['3 sin'], ['4 sin']] },
            ],
          },
        ],
      },
    ],
  },
];
