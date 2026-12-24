---
aliases:
  - "Solutions/7S Chapter 2 Solutions"
items: [exercise]
edges:
  - { to: "[[7S Chapter 1 Exercises]]", type: requires }
  - { to: "[[Symmetric Monoidal Preorder]]", type: requires }
  - { to: "[[Quantale]]", type: requires }
  - { to: "[[Enriched Category]]", type: requires }
  - { to: "[[Lawvere Metric Space]]", type: requires }
  - { to: "[[Monoidal Monotone Map]]", type: requires }
  - { to: "[[Matrix Multiplication in a Quantale]]", type: requires }
---

#exercise #solution

Exercises from 7 Sketches, Chapter 2. Each has its solution under it, folded. Index: [[Map of Content]].

## Exercise 2.5

On $(\mathbb{R}, \leq)$ someone proposes unit $1$ and product $\ast$. An expert says "that won't work." Why?

> See [[Symmetric Monoidal Preorder]].

> Sources: 7 Sketches, Exercise 2.5 and Solution A.2.

> [!solution] 2.5
> Monotonicity (a) fails: $-1 \leq -1$ and $0 \leq 1$, but $(-1) \ast 0 = 0 \not\leq -1 = (-1) \ast 1$. (On $\mathbb{R}_{\geq 0}$ it would work.)

^solution-25

## Exercise 2.8

Is it really easy to check that a commutative [[Monoid]] $(M, \ast, e)$ makes $(\mathrm{Disc}_M, =, e, \ast)$ a [[Symmetric Monoidal Preorder]]?

> Sources: 7 Sketches, Exercise 2.8 and Solution A.2.

> [!solution] 2.8
> Yes. Condition (a) says $x_1 = y_1, x_2 = y_2 \Rightarrow x_1 \ast x_2 = y_1 \ast y_2$, a tautology; (b) and (c) are the monoid equations; (d) is commutativity.

^solution-28

## Exercise 2.20

1. Prove formally from the axioms of a [[Symmetric Monoidal Preorder]] that the assertions $t \leq v + w$, $w + u \leq x + z$, $v + x \leq y$ imply $t + u \leq y + z$. 2. Where are reflexivity and transitivity used? 3. Why is symmetry not needed for diagram (2.12)?

> See [[Wiring Diagrams for Monoidal Preorders]].

> Sources: 7 Sketches, Exercise 2.20 and Solution A.2.

> [!solution] 2.20
> #proof
>
> 1.
>
> $$
> \begin{aligned} t + u &\leq (v + w) + u && \text{(monotonicity: } t \leq v + w,\ u \leq u) \\ &= v + (w + u) && \text{(associativity)} \\ &\leq v + (x + z) && \text{(monotonicity: } v \leq v,\ w + u \leq x + z) \\ &= (v + x) + z && \text{(associativity)} \\ &\leq y + z && \text{(monotonicity: } v + x \leq y,\ z \leq z). \end{aligned}
> $$
>
> 2. Reflexivity gives $u \leq u$, $v \leq v$, $z \leq z$; transitivity chains the inequalities into $t + u \leq y + z$.
> 3. No wires cross in the diagram, so symmetry is never invoked.

^solution-220

## Exercise 2.21

Check that $(\mathrm{Mat}, \to, 0, +)$ (chemical materials and reactions) satisfies (a)–(d) of Definition 2.2.

> See [[Resource Theory]].

> Sources: 7 Sketches, Exercise 2.21 and Solution A.2.

> [!solution] 2.21
> (a) If $x \to y$ and $z \to w$ are reactions then $x + z \to y + w$ is one. (b) Adding no material changes nothing. (c) Combining three collections is independent of bracketing. (d) Combining $x$ with $y$ is the same as $y$ with $x$. So it is a [[Symmetric Monoidal Preorder]].

^solution-221

## Exercise 2.29

On $(\mathbb{B}, \leq)$ with product $\vee$ (OR), what must the unit be, and do the other conditions hold?

> Sources: 7 Sketches, Exercise 2.29 and Solution A.2.

> [!solution] 2.29
> The unit must be $\mathsf{false}$ ($\mathsf{false} \vee x = x$). The remaining conditions hold by checking all cases; with $\mathsf{false} = 0$, $\mathsf{true} = 1$, $\vee$ is $\max$. See [[Bool (Monoidal Preorder)]] — this second structure is not closed.

^solution-229

## Exercise 2.31

Show there is a monoidal structure on $(\mathbb{N}, \leq)$ with product $\ast$. What is the unit?

> Sources: 7 Sketches, Exercise 2.31 and Solution A.2.

> [!solution] 2.31
> The unit is $1$. Multiplication of naturals is monotone ($x_1 \leq y_1, x_2 \leq y_2 \Rightarrow x_1 x_2 \leq y_1 y_2$), associative, unital, and commutative.

^solution-231

## Exercise 2.33

On the [[Divisibility Order]] $(\mathbb{N}, \mid)$ someone proposes unit $0$ and product $+$. Does it work?

> Sources: 7 Sketches, Exercise 2.33 and Solution A.2.

> [!solution] 2.33
> No: monotonicity fails. $1 \mid 1$ and $1 \mid 2$, but $1 + 1 = 2 \nmid 3 = 1 + 2$.

^solution-233

## Exercise 2.34

On $\mathsf{no} \leq \mathsf{maybe} \leq \mathsf{yes}$ with unit $\mathsf{yes}$ and product $\min$: 1. fill in the table for $\min$; 2. check the axioms for $\mathbf{NMY}$.

> Sources: 7 Sketches, Exercise 2.34 and Solution A.2.

> [!solution] 2.34
> 1. $\min$ takes the smaller element:
>
> | $\min$ | no | maybe | yes |
> |---|---|---|---|
> | no | no | no | no |
> | maybe | no | maybe | maybe |
> | yes | no | maybe | yes |
>
> 2. (a) $x \leq y, z \leq w \Rightarrow \min(x,z) \leq \min(y,w)$; (b) $\min(x, \mathsf{yes}) = x$; (c), (d) associativity and commutativity of $\min$ — all by checking cases. So $\mathbf{NMY} = (P, \leq, \mathsf{yes}, \min)$ is a [[Symmetric Monoidal Preorder]]. $\mathbf{NMY}$-categories are interpreted in [[7S Chapter 2 Exercises#Exercise 2.61|7S Exercise 2.61]].

^solution-234

## Exercise 2.35

Is $(\mathcal{P}(S), \subseteq, S, \cap)$ a [[Symmetric Monoidal Preorder]]?

> Sources: 7 Sketches, Exercise 2.35 and Solution A.2.

> [!solution] 2.35
> Yes: $\cap$ is monotone with respect to $\subseteq$, $S \cap A = A$, and $\cap$ is associative and commutative. It is in fact a [[Quantale]] ([[7S Chapter 2 Exercises#Exercise 2.94|7S Exercise 2.94]]).

^solution-235

## Exercise 2.36

$\mathrm{Prop}_{\mathbb{N}}$ is the set of statements about a natural number, with $P \leq Q$ iff $P(n) \Rightarrow Q(n)$ for all $n$. Define a monoidal unit and product satisfying Definition 2.2.

> Sources: 7 Sketches, Exercise 2.36 and Solution A.2.

> [!solution] 2.36
> Take unit $\mathsf{true}$ ("$n$ is a natural number") and product $\wedge$: $(P \wedge Q)(n)$ true iff both are. Alternatively unit $\mathsf{false}$ ("$n$ is made of cheese") and product $\vee$. Both give [[Symmetric Monoidal Preorder|symmetric monoidal preorders]] (compare [[Closure Operator|modal operators]] in Example 1.123).

^solution-236

## Exercise 2.39

Complete the proof of Proposition 2.38 ([[Opposite Monoidal Preorder]]): unitality, associativity and symmetry hold in $X^{\mathrm{op}}$.

> Sources: 7 Sketches, Exercise 2.39 and Solution A.2.

> [!solution] 2.39
> #proof
>
> Unitality and associativity are equations not involving the order, so they transfer. Symmetry asks $x \otimes y \cong y \otimes x$: in $X$ this means $x \otimes y \leq y \otimes x$ and $y \otimes x \leq x \otimes y$, which in $X^{\mathrm{op}}$ read $y \otimes x \leq x \otimes y$ and $x \otimes y \leq y \otimes x$ — the same two facts.

^solution-239

## Exercise 2.40

Describe $\mathbf{Cost}^{\mathrm{op}}$: its preorder, unit, and product.

> Sources: 7 Sketches, Exercise 2.40 and Solution A.2.

> [!solution] 2.40
> $([0, \infty], \leq)$ with the usual increasing order; unit $0$; product $+$. See [[Cost]].

^solution-240

## Exercise 2.43

Check that $g : \mathbf{Bool} \to \mathbf{Cost}$, $g(\mathsf{false}) = \infty$, $g(\mathsf{true}) = 0$, is a [[Monoidal Monotone Map]]; is it strict?

> Sources: 7 Sketches, Exercise 2.43 and Solution A.2.

> [!solution] 2.43
> Monotone: $\mathsf{false} \leq \mathsf{true}$ and $\infty \geq 0$. (a): $0 \geq 0 = g(\mathsf{true})$. (b): $g(a) + g(b) \geq g(a \wedge b)$ in all four cases ($\infty + \infty \geq \infty$, $\infty + 0 \geq \infty$, $0 + 0 \geq 0$). All are equalities, so $g$ is strict.

^solution-243

## Exercise 2.44

Consider $d, u : [0, \infty] \to \mathbb{B}$ with $d(x) = [x = 0]$ and $u(x) = [x < \infty]$. Are they monotone, monoidal monotone, strict?

> Sources: 7 Sketches, Exercise 2.44 and Solution A.2.

> [!solution] 2.44
> Yes to everything: both are strict [[Monoidal Monotone Map|monoidal monotones]] $\mathbf{Cost} \to \mathbf{Bool}$. $d$ asks "is $x = 0$?": $0$ is $0$, and a sum is $0$ iff both summands are. $u$ asks "is $x$ finite?": $0$ is finite, and a sum is finite iff both summands are. They give two different [[Change of Base|changes of base]] from [[Lawvere Metric Space|metric spaces]] to preorders ([[7S Chapter 2 Exercises#Exercise 2.68|7S Exercise 2.68]]).

^solution-244

## Exercise 2.45

1. Is $(\mathbb{N}, \leq, 1, \ast)$ a monoidal preorder? 2. Is there a [[Monoidal Monotone Map]] $(\mathbb{N}, \leq, 0, +) \to (\mathbb{N}, \leq, 1, \ast)$? 3. Is $(\mathbb{Z}, \leq, 1, \ast)$ a monoidal preorder?

> Sources: 7 Sketches, Exercise 2.45 and Solution A.2.

> [!solution] 2.45
> 1. Yes ([[7S Chapter 2 Exercises#Exercise 2.31|7S Exercise 2.31]]). 2. Yes: $f(n) = 1$ for all $n$ (in fact it is the unique one: $f(0) \geq 1$ forces $f(0) = 1$... and $f(n) \cdot f(m) \leq f(n + m)$ with monotonicity pins everything to $1$). 3. No: $\ast$ is not monotone on $\mathbb{Z}$, e.g. $-1 \leq 0$ but $(-1)(-1) = 1 \not\leq 0 = 0 \cdot 0$.

^solution-245

## Exercise 2.50

Show the constructions of Theorem 2.49 ([[Preorders are Bool-Categories]]) are mutually inverse.

> Sources: 7 Sketches, Exercise 2.50 and Solution A.2.

> [!solution] 2.50
> #proof
>
> 1. From $(P, \leq)$ build $\mathcal{X}_P$ with $\mathcal{X}_P(p, q) = \mathsf{true}$ iff $p \leq q$; the preorder recovered has $p \leq q$ iff $\mathcal{X}_P(p,q) = \mathsf{true}$ iff $p \leq q$ — the original.
> 2. From a $\mathbf{Bool}$-category $\mathcal{X}$ build the preorder $x \leq y$ iff $\mathcal{X}(x,y) = \mathsf{true}$, then the $\mathbf{Bool}$-category $\mathcal{X}'$ with $\mathcal{X}'(x,y) = \mathsf{true}$ iff $x \leq y$ iff $\mathcal{X}(x,y) = \mathsf{true}$. So $\mathcal{X}' = \mathcal{X}$.

^solution-250

## Exercise 2.52

With the "worst-case" regional distance, which is bigger: $d(\mathrm{Spain}, \mathrm{US})$ or $d(\mathrm{US}, \mathrm{Spain})$?

> Sources: 7 Sketches, Exercise 2.52 and Solution A.2.

> [!solution] 2.52
> $d(\mathrm{US}, \mathrm{Spain})$: from San Diego to anywhere in Spain is farther than from anywhere in Spain to New York. See [[Hausdorff Distance]], [[Metric Space]].

^solution-252

## Exercise 2.55

How does a [[Lawvere Metric Space]] differ from an $(\mathbb{R}_{\geq 0}, \geq, 0, +)$-category?

> Sources: 7 Sketches, Exercise 2.55 and Solution A.2.

> [!solution] 2.55
> The latter forbids infinite distances: a "finite-distance Lawvere metric space".

^solution-255

## Exercise 2.58

Fill in the distance table for the [[Weighted Graph]] $X$ of Eq. (2.56) ($A \xrightarrow{3} C$, $B \xrightarrow{2} A$, $B \xrightarrow{5} D$, $C \xrightarrow{3} B$, $D \xrightarrow{6} C$).

> Sources: 7 Sketches, Exercise 2.58 and Solution A.2.

> [!solution] 2.58
> | $d_X$ | A | B | C | D |
> |---|---|---|---|---|
> | A | 0 | 6 | 3 | 11 |
> | B | 2 | 0 | 5 | 5 |
> | C | 5 | 3 | 0 | 8 |
> | D | 11 | 9 | 6 | 0 |
>
> E.g. $d(A, B) = 3 + 3$ via $C$; $d(A, D) = 3 + 3 + 5$.

^solution-258

## Exercise 2.60

Fill out the graph matrix $M_X$ for the graph $X$ of Eq. (2.56).

> Sources: 7 Sketches, Exercise 2.60 and Solution A.2.

> [!solution] 2.60
> $$M_X = \begin{pmatrix} 0 & \infty & 3 & \infty \\ 2 & 0 & \infty & 5 \\ \infty & 3 & 0 & \infty \\ \infty & \infty & 6 & 0 \end{pmatrix}$$ (rows/columns $A, B, C, D$). Its powers give $d_X$ ([[7S Chapter 2 Exercises#Exercise 2.105|7S Exercise 2.105]]).

^solution-260

## Exercise 2.61

Interpret an $\mathbf{NMY}$-[[Enriched Category|category]] ($\mathbf{NMY}$ from [[7S Chapter 2 Exercises#Exercise 2.34|7S Exercise 2.34]]).

> Sources: 7 Sketches, Exercise 2.61 and Solution A.2.

> [!solution] 2.61
> A set of points with, for each pair $(x, y)$, a value $\mathcal{X}(x,y) \in \{\mathsf{no}, \mathsf{maybe}, \mathsf{yes}\}$ — whether it is possible to get from $x$ to $y$ — such that $\mathcal{X}(x,x) = \mathsf{yes}$ and $\min(\mathcal{X}(x,y), \mathcal{X}(y,z)) \leq \mathcal{X}(x,z)$: it is at least as possible to go $x \to z$ directly as via $y$.

^solution-261

## Exercise 2.62

Let $\mathcal{M} = (\mathcal{P}(M), \subseteq, M, \cap)$ with $M = \{\mathsf{car}, \mathsf{boat}, \mathsf{foot}\}$ ("modes of transportation"). 1. Draw a graph with four vertices labeled by subsets. 2. Build the $\mathcal{M}$-category (union over paths of the intersection along each path) and write its matrix. 3. Is the interpretation "the hom-object is the set of modes that get you from $a$ to $b$" right?

> Sources: 7 Sketches, Exercise 2.62 and Solution A.2.

> [!solution] 2.62
> 1. $A \xrightarrow{\{\mathsf{boat}\}} B$, $B \xrightarrow{\{\mathsf{boat}\}} D$, $C \xrightarrow{\{\mathsf{foot},\mathsf{boat}\}} A$, $C \xrightarrow{\{\mathsf{foot},\mathsf{car}\}} D$, $D \xrightarrow{\{\mathsf{foot},\mathsf{car}\}} C$ (say).
> 2. E.g. $\mathcal{X}(C, D)$: paths $C \to A \to B \to D$ (intersection $\{\mathsf{boat}\}$) and $C \to D$ ($\{\mathsf{foot},\mathsf{car}\}$); union $= M$. Diagonal entries are $M$. Taking the union over all paths guarantees $\mathcal{X}(x,y) \cap \mathcal{X}(y,z) \subseteq \mathcal{X}(x,z)$: it is a [[Weighted Graph|presented $\mathcal{V}$-category]].
> 3. Yes, the interpretation looks right.

^solution-262

## Exercise 2.63

For $\mathbf{W} = (\mathbb{N} \cup \{\infty\}, \leq, \infty, \min)$: draw a labeled graph, compute the matrix of max-over-paths of min-edge-label, show it is a $\mathbf{W}$-category, and interpret.

> Sources: 7 Sketches, Exercise 2.63 and Solution A.2.

> [!solution] 2.63
> Graph $A \xrightarrow{5} B$, $A \xrightarrow{10} C$, $B \xrightarrow{6} C$, $B \xrightarrow{10} A$, $C \xrightarrow{10} B$ gives
>
> $$
> \begin{pmatrix} \infty & 6 & 10 \\ 10 & \infty & 10 \\ 10 & 6 & \infty \end{pmatrix}.
> $$
>
> Diagonals equal the unit $\infty$ and $\min(M(x,y), M(y,z)) \leq M(x,z)$, so it is a $\mathbf{W}$-category. Interpretation: **weight limits** for trucking cargo — the hom-object is the maximum cargo weight allowed from $x$ to $y$; staying put has no limit; the limit $x \to z$ is at least $\min$ of the limits via $y$ (a "bottleneck" or max-min path problem).

^solution-263

## Exercise 2.67

Apply the [[Change of Base]] $f(x) = [x = 0]$ to the regions Boston, US, Spain and draw the resulting preorder. Interpretation?

> Sources: 7 Sketches, Exercise 2.67 and Solution A.2.

> [!solution] 2.67
> $\mathrm{Boston} \leq \mathrm{US}$, and Spain is only related to itself: the "is a part of" relation, since $x \leq y$ iff $d(x,y) = 0$ iff every point of $x$ is (at distance $0$ from) a point of $y$.

^solution-267

## Exercise 2.68

1. Find another [[Monoidal Monotone Map]] $\mathbf{Cost} \to \mathbf{Bool}$. 2. Find a [[Lawvere Metric Space]] on which it and $f(x) = [x = 0]$ give different preorders.

> Sources: 7 Sketches, Exercise 2.68 and Solution A.2.

> [!solution] 2.68
> 1. $u(x) = [x < \infty]$ from [[7S Chapter 2 Exercises#Exercise 2.44|7S Exercise 2.44]].
> 2. Two points $A, B$ with $d(A,B) = d(B,A) = 5$: $\mathcal{X}_f$ is the [[Discrete Preorder]] on $\{A, B\}$, while $\mathcal{X}_u$ is the [[Codiscrete Preorder]] ($A \leq B \leq A$).

^solution-268

## Exercise 2.73

1. Show that a skeletal dagger [[Cost]]-category is an extended [[Metric Space]]. 2. Make sense of "preorders are to sets as Lawvere metric spaces are to extended metric spaces."

> See [[Opposite Enriched Category]].

> Sources: 7 Sketches, Exercise 2.73 and Solution A.2.

> [!solution] 2.73
> #proof
>
> 1. Dagger: the identity is a $\mathbf{Cost}$-functor $\mathcal{X} \to \mathcal{X}^{\mathrm{op}}$, so $d(x,y) \geq d(y,x)$ for all $x,y$, hence by symmetry of the quantifier $d(x,y) = d(y,x)$ — property (c). Skeletal: $0 \geq d(x,y)$ and $0 \geq d(y,x)$ imply $x = y$; given (c) this is property (b). So skeletal dagger $\mathbf{Cost}$-categories are exactly extended metric spaces.
> 2. By [[7S Chapter 1 Exercises#Exercise 1.73|7S Exercise 1.73]], skeletal dagger $\mathbf{Bool}$-categories (preorders) are sets. So in both cases "skeletal dagger" turns the enriched notion into the classical one.

^solution-273

## Exercise 2.75

Verify that the [[Product of Enriched Categories|$\mathcal{V}$-product]] $\mathcal{X} \times \mathcal{Y}$ is a $\mathcal{V}$-category, and point out where symmetry is used.

> Sources: 7 Sketches, Exercise 2.75 and Solution A.2.

> [!solution] 2.75
> #proof
>
> 1. $I = I \otimes I \leq \mathcal{X}(x,x) \otimes \mathcal{Y}(y,y) = (\mathcal{X} \times \mathcal{Y})((x,y),(x,y))$.
> 2. $\mathcal{X}(x_1,x_2) \otimes \mathcal{Y}(y_1,y_2) \otimes \mathcal{X}(x_2,x_3) \otimes \mathcal{Y}(y_2,y_3) \cong \mathcal{X}(x_1,x_2) \otimes \mathcal{X}(x_2,x_3) \otimes \mathcal{Y}(y_1,y_2) \otimes \mathcal{Y}(y_2,y_3) \leq \mathcal{X}(x_1,x_3) \otimes \mathcal{Y}(y_1,y_3)$ by monotonicity.
> 3. Symmetry is used to swap $\mathcal{Y}(y_1,y_2) \otimes \mathcal{X}(x_2,x_3) \cong \mathcal{X}(x_2,x_3) \otimes \mathcal{Y}(y_1,y_2)$.

^solution-275

## Exercise 2.78

In the [[Cost]]-product $\mathbb{R} \times \mathbb{R}$, what is the distance from $(5, 6)$ to $(-1, 4)$?

> Sources: 7 Sketches, Exercise 2.78 and Solution A.2.

> [!solution] 2.78
> $d((5,6),(-1,4)) = |{-1} - 5| + |4 - 6| = 6 + 2 = 8$ — the Manhattan distance, not $\sqrt{40}$. See [[Product of Enriched Categories]].

^solution-278

## Exercise 2.82

Prove that a monoidal preorder is [[Monoidal Closed Preorder|closed]] iff $(- \otimes v)$ has a right adjoint $(v \multimap -)$ for every $v$: 1. $(- \otimes v)$ is monotone; 2. if closed, $(v \multimap w) \otimes v \leq w$; 3. $(v \multimap -)$ is monotone; 4. conclude.

> Sources: 7 Sketches, Exercise 2.82 and Solution A.2.

> [!solution] 2.82
> #proof
>
> 1. If $u \leq u'$ then $u \otimes v \leq u' \otimes v$ by monotonicity (a) with $v \leq v$.
> 2. Put $a := v \multimap w$ in (2.80): the right side $(v \multimap w) \leq (v \multimap w)$ holds by reflexivity, so $(v \multimap w) \otimes v \leq w$.
> 3. If $u \leq u'$ then $(v \multimap u) \otimes v \leq u \leq u'$, so by (2.80) $(v \multimap u) \leq (v \multimap u')$.
> 4. (2.80) is exactly the [[Galois Connection]] condition for $(- \otimes v) \dashv (v \multimap -)$, and 1, 3 supply the required monotonicity.

^solution-282

## Exercise 2.84

Show that $\mathbf{Bool} = (\mathbb{B}, \leq, \mathsf{true}, \wedge)$ is [[Monoidal Closed Preorder|monoidal closed]].

> Sources: 7 Sketches, Exercise 2.84 and Solution A.2.

> [!solution] 2.84
> #proof
>
> Define $v \Rightarrow w$ by: $\mathsf{false} \Rightarrow w = \mathsf{true}$, $\mathsf{true} \Rightarrow w = w$. Then $(a \wedge v) \leq w$ iff $a \leq (v \Rightarrow w)$: if $v = \mathsf{false}$ both sides are always true; if $v = \mathsf{true}$ both sides say $a \leq w$.

^solution-284

## Exercise 2.92

1. What is $\bigvee \varnothing$ ("$0$") in $\mathbf{Bool}$ and in $\mathbf{Cost}$? 2. What is $x \vee y$ in each?

> Sources: 7 Sketches, Exercise 2.92 and Solution A.2.

> [!solution] 2.92
> 1a. $\mathsf{false}$, the least element. 1b. $\infty$: because [[Cost]] uses the reversed order $\geq$, $\infty$ is the least element — so the "$0$" of Definition 2.90 is $\infty$ here; beware.
> 2a. OR. 2b. $\min(x, y)$, the greatest number $\leq$ both under the usual order.

^solution-292

## Exercise 2.93

Show $\mathbf{Bool}$ is a [[Quantale]].

> Sources: 7 Sketches, Exercise 2.93 and Solution A.2.

> [!solution] 2.93
> It is closed ([[7S Chapter 2 Exercises#Exercise 2.84|7S Exercise 2.84]]) and has all joins, given by OR ([[7S Chapter 1 Exercises#Exercise 1.7|7S Exercise 1.7]], Example 1.88; the empty join is $\mathsf{false}$).

^solution-293

## Exercise 2.94

Is $(\mathcal{P}(S), \subseteq, S, \cap)$ a [[Quantale]]?

> Sources: 7 Sketches, Exercise 2.94 and Solution A.2.

> [!solution] 2.94
> #proof
>
> Yes. Joins are unions. The hom-element is $B \multimap C = \overline{B} \cup C$: if $A \cap B \subseteq C$ then $A = (A \cap B) \cup (A \cap \overline{B}) \subseteq \overline{B} \cup C$; conversely if $A \subseteq \overline{B} \cup C$ then $A \cap B \subseteq (\overline{B} \cup C) \cap B = C \cap B \subseteq C$. (This is the [[Topos|Boolean/Heyting algebra]] structure of the power set.)

^solution-294

## Exercise 2.103

Write the $2 \times 2$ identity [[Matrix Multiplication in a Quantale|$\mathcal{V}$-matrix]] for $(\mathbb{N}, \leq, 1, \ast)$, $\mathbf{Bool}$, $\mathbf{Cost}$.

> Sources: 7 Sketches, Exercise 2.103 and Solution A.2.

> [!solution] 2.103
> $\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$, $\begin{pmatrix} \mathsf{true} & \mathsf{false} \\ \mathsf{false} & \mathsf{true} \end{pmatrix}$, $\begin{pmatrix} 0 & \infty \\ \infty & 0 \end{pmatrix}$ — unit on the diagonal, $\bigvee\varnothing$ elsewhere.

^solution-2103

## Exercise 2.104

In a [[Quantale]], prove 1. $I_X \ast M = M$; 2. $(M \ast N) \ast P = M \ast (N \ast P)$.

> Sources: 7 Sketches, Exercise 2.104 and Solution A.2.

> [!solution] 2.104
> #proof
>
> First, $0 \otimes v = v \otimes \bigvee \varnothing = \bigvee_{a \in \varnothing} v \otimes a = 0$ by Proposition 2.87(b) and symmetry.
> 1. $(I_X \ast M)(x, y) = \bigvee_{x'} I_X(x,x') \otimes M(x', y) = (I \otimes M(x,y)) \vee \bigvee_{x' \neq x} (0 \otimes M(x',y)) = M(x,y) \vee 0 = M(x,y)$.
> 2. $((M \ast N) \ast P)(w,z) = \bigvee_y \big(\bigvee_x M(w,x) \otimes N(x,y)\big) \otimes P(y,z) = \bigvee_{x,y} M(w,x) \otimes N(x,y) \otimes P(y,z) = \bigvee_x M(w,x) \otimes \big(\bigvee_y N(x,y) \otimes P(y,z)\big) = (M \ast (N \ast P))(w,z)$, using distributivity of $\otimes$ over joins and associativity of $\otimes$.

^solution-2104

## Exercise 2.105

Compute $M_X^2$, $M_X^3$, $M_X^4$ for the matrix of [[7S Chapter 2 Exercises#Exercise 2.60|7S Exercise 2.60]] and compare with [[7S Chapter 2 Exercises#Exercise 2.58|7S Exercise 2.58]].

> Sources: 7 Sketches, Exercise 2.105 and Solution A.2.

> [!solution] 2.105
> $$
> M_X = \begin{pmatrix} 0 & \infty & 3 & \infty \\ 2 & 0 & \infty & 5 \\ \infty & 3 & 0 & \infty \\ \infty & \infty & 6 & 0 \end{pmatrix},\quad M_X^2 = \begin{pmatrix} 0 & 6 & 3 & \infty \\ 2 & 0 & 5 & 5 \\ 5 & 3 & 0 & 8 \\ \infty & 9 & 6 & 0 \end{pmatrix},\quad M_X^3 = M_X^4 = \begin{pmatrix} 0 & 6 & 3 & 11 \\ 2 & 0 & 5 & 5 \\ 5 & 3 & 0 & 8 \\ 11 & 9 & 6 & 0 \end{pmatrix} = d_X.
> $$
>
> The powers stabilize at the distance matrix ([[Matrix Multiplication in a Quantale]]).

^solution-2105
