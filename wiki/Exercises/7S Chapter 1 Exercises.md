---
aliases:
  - "Solutions/7S Chapter 1 Solutions"
items: [exercise]
edges:
  - { to: "[[Preorder]]", type: requires }
  - { to: "[[Monotone Map]]", type: requires }
  - { to: "[[Partition]]", type: requires }
  - { to: "[[Meet]]", type: requires }
  - { to: "[[Join]]", type: requires }
  - { to: "[[Galois Connection]]", type: requires }
---

#exercise #solution

Exercises from 7 Sketches, Chapter 1. Each has its solution under it, folded. Index: [[Map of Content]].

## Exercise 1.1

A function $f : \mathbb{R} \to \mathbb{R}$ is called (a) **order-preserving** if $x \leq y$ implies $f(x) \leq f(y)$; (b) **metric-preserving** if $|x - y| = |f(x) - f(y)|$; (c) **addition-preserving** if $f(x + y) = f(x) + f(y)$. For each property *foo*, find an $f$ that is foo-preserving and one that is not.

> 7 Sketches §1.1; context: [[Generative Effect]], [[Monotone Map]].

> Sources: 7 Sketches, Exercise 1.1 and Solution A.1.

> [!solution] 1.1
> - **Order**: $f(x) = x + 5$ preserves order; $g(x) = -x$ does not ($1 \leq 2$ but $-1 \not\leq -2$).
> - **Metric**: $f(x) = x + 5$ preserves the metric; $g(x) = 2x$ does not ($|1 - 2| = 1$ but $|2 - 4| = 2$).
> - **Addition**: $f(x) = 3x$ preserves addition; $g(x) = x + 1$ does not ($g(0 + 0) = 1 \neq 2 = g(0) + g(0)$).
>
> The moral: "asking which aspects of $X$ one wants to preserve under the observation $f$ becomes the question *what category are you working in?*"

^solution-11

## Exercise 1.4

What is the result of joining the two systems (partitions of $\{11,12,13,21,22,23\}$): $\{11,12\},\{13\},\{21,22,23\}$ and $\{11\},\{12,13\},\{21\},\{22\},\{23\}$?

> 7 Sketches §1.1.1; see [[Join]], [[Preorder of Partitions]].

> Sources: 7 Sketches, Exercise 1.4 and Solution A.1.

> [!solution] 1.4
> Take the transitive closure of the union of connections: $11 \sim 12$ and $12 \sim 13$ give $\{11, 12, 13\}$, and the second system adds nothing to the bottom row, so the join is $\{11,12,13\},\{21,22,23\}$.

^solution-14

## Exercise 1.6

1. Write down all partitions of $\{\bullet, \ast\}$, order them, and draw the [[Hasse Diagram]]. 2. Do the same for $\{1,2,3,4\}$ (15 partitions). Choose two systems $A$, $B$. 3. What is $A \vee B$? 4. Is $A \leq A \vee B$ and $B \leq A \vee B$? 5. Which $C$ satisfy $A \leq C$ and $B \leq C$? 6. Is $(A \vee B) \leq C$ in each case?

> 7 Sketches §1.1.2; see [[Preorder of Partitions]], [[Join]].

> Sources: 7 Sketches, Exercise 1.6 and Solution A.1.

> [!solution] 1.6
> 1. $(1)(2) \leq (12)$: two elements, one arrow.
> 2. The 15 partitions of $\{1,2,3,4\}$ in four rows: bottom $(1)(2)(3)(4)$; then the six with one pair $(12)(3)(4), (13)(2)(4), (14)(2)(3), (1)(23)(4), (1)(24)(3), (1)(2)(34)$; then the seven with a triple or two pairs $(123)(4), (124)(3), (134)(2), (1)(234), (12)(34), (13)(24), (14)(23)$; top $(1234)$.
>    Choose $A = (12)(3)(4)$, $B = (13)(2)(4)$.
> 3. $A \vee B = (123)(4)$.
> 4. Yes.
> 5. $C \in \{(123)(4), (1234)\}$.
> 6. Yes: $(123)(4) \leq (123)(4)$ and $(123)(4) \leq (1234)$.

^solution-16

## Exercise 1.7

Using $\mathsf{false} \leq \mathsf{true}$ on $\mathbb{B}$, compute $\mathsf{true} \vee \mathsf{false}$, $\mathsf{false} \vee \mathsf{true}$, $\mathsf{true} \vee \mathsf{true}$, $\mathsf{false} \vee \mathsf{false}$.

> 7 Sketches §1.1.2; see [[Booleans]], [[Join]].

> Sources: 7 Sketches, Exercise 1.7 and Solution A.1.

> [!solution] 1.7
> $\mathsf{true}$, $\mathsf{true}$, $\mathsf{true}$, $\mathsf{false}$ — the join in $\mathbb{B}$ is OR.

^solution-17

## Exercise 1.10

Is it true that 1. $\mathbb{N} = \{n \in \mathbb{Z} \mid n \geq 0\}$? 2. $\mathbb{N} = \{n \in \mathbb{Z} \mid n \geq 1\}$? 3. $\varnothing = \{n \in \mathbb{Z} \mid 1 < n < 2\}$?

> 7 Sketches §1.2.1; see [[Set]].

> Sources: 7 Sketches, Exercise 1.10 and Solution A.1.

> [!solution] 1.10
> 1. True. 2. False: $0 \in \mathbb{N}$ but $0 \notin \{n \geq 1\}$. 3. True: no integer lies strictly between $1$ and $2$.

^solution-110

## Exercise 1.11

Let $A := \{h, 1\}$, $B := \{1,2,3\}$. 1. Write the eight subsets of $B$. 2. Union of two nonempty subsets. 3. The six elements of $A \times B$. 4. The five elements of $A \sqcup B$. 5. Viewing $A, B \subseteq \{h,1,2,3\}$, the four elements of $A \cup B$.

> 7 Sketches §1.2.1; see [[Set]], [[Power Set]].

> Sources: 7 Sketches, Exercise 1.11 and Solution A.1.

> [!solution] 1.11
> 1. $\varnothing, \{1\}, \{2\}, \{3\}, \{1,2\}, \{1,3\}, \{2,3\}, \{1,2,3\}$.
> 2. E.g. $\{1,2,3\} \cup \{1\} = \{1,2,3\}$.
> 3. $(h,1), (h,2), (h,3), (1,1), (1,2), (1,3)$.
> 4. $(h,1), (1,1), (1,2), (2,2), (3,2)$ (tagged by which set they come from).
> 5. $h, 1, 2, 3$.

^solution-111

## Exercise 1.16

Suppose $\{A_p\}_{p \in P}$ and $\{A'_{p'}\}_{p' \in P'}$ are [[Partition|partitions]] of $A$ such that for each $p$ there is $p'$ with $A_p = A'_{p'}$. 1. Show there is at most one such $p'$. 2. Show that for each $p'$ there is a $p$ with $A_p = A'_{p'}$.

> 7 Sketches §1.2.1.

> Sources: 7 Sketches, Exercise 1.16 and Solution A.1.

> [!solution] 1.16
> #proof
>
> 1. If $A_p = A'_{p'_1} = A'_{p'_2}$ then $A'_{p'_1} \cap A'_{p'_2} = A'_{p'_1} \neq \varnothing$; by the partition axiom distinct labels have disjoint parts, so $p'_1 = p'_2$.
> 2. Pick $a \in A'_{p'}$ (parts are nonempty). Since $A = \bigcup_p A_p$ there is $p$ with $a \in A_p$, and by assumption $A_p = A'_{p''}$ for some $p''$. Then $a \in A'_{p'} \cap A'_{p''}$, so $p' = p''$ and $A_p = A'_{p'}$.
>
> Hence "same partition up to relabeling" is a well-defined notion.

^solution-116

## Exercise 1.17

For the partition $\{11,12\},\{13\},\{21\},\{22,23\}$ of $\{11,12,13,21,22,23\}$, write down every pair $(a,b)$ in the same part (there should be 10).

> 7 Sketches §1.2.1; see [[Partition]], [[Equivalence Relation]]. Hint: "two elements $a, b$" may be the same element.

> Sources: 7 Sketches, Exercise 1.17 and Solution A.1.

> [!solution] 1.17
> $(11,11), (11,12), (12,11), (12,12), (13,13), (21,21), (22,22), (22,23), (23,22), (23,23)$.

^solution-117

## Exercise 1.20

Let $\sim$ be an [[Equivalence Relation]] on $A$ and $P$ the set of $(\sim)$-closed, $(\sim)$-connected subsets $\{A_p\}$. Show 1. each $A_p$ is nonempty; 2. if $p \neq q$ then $A_p \cap A_q = \varnothing$; 3. $A = \bigcup_p A_p$.

> 7 Sketches Proposition 1.19 ([[Partitions Correspond to Equivalence Relations]]).

> Sources: 7 Sketches, Exercise 1.20 and Solution A.1.

> [!solution] 1.20
> #proof
>
> 1. Connected subsets are nonempty by definition.
> 2. Suppose $a \in A_p \cap A_q$. For $a' \in A_p$, connectedness gives $a \sim a'$, and closedness of $A_q$ gives $a' \in A_q$; symmetrically $A_q \subseteq A_p$. So $A_p = A_q$, contradicting $p \neq q$.
> 3. For $a \in A$ let $X := \{a' \mid a' \sim a\}$. $X$ is closed (if $a' \in X$ and $b \sim a'$ then $b \sim a$ by transitivity/symmetry), connected (if $b, c \in X$ then $b \sim c$), and contains $a$ (reflexivity). So $a$ lies in some part.

^solution-120

## Exercise 1.24

1. Find $f : A \to B$ injective but not surjective. 2. Surjective but not injective. For the four relations drawn (between three-element sets): 3. Is it a function? 4. If so, is it injective, surjective, both, or neither?

> 7 Sketches §1.2.1; see [[Function]], [[Injection]], [[Surjection]].

> Sources: 7 Sketches, Exercise 1.24 and Solution A.1.

> [!solution] 1.24
> 1. The unique function $\varnothing \to \{1\}$. 2. The unique function $\{a, b\} \to \{1\}$.
> 3–4. The second and third relations are not functions (the second is not *deterministic* — one element related to two — and neither is *total*). The first is a function that is neither injective nor surjective; the fourth is a [[Bijection]].

^solution-124

## Exercise 1.25

Suppose $f : A \to \varnothing$ is a function to the empty set. Show that $A$ is empty.

> 7 Sketches §1.2.1; see [[Function]], [[Initial Object]].

> Sources: 7 Sketches, Exercise 1.25 and Solution A.1.

> [!solution] 1.25
> #proof
>
> By Definition 1.22, $f$ is a subset $F \subseteq A \times \varnothing$ such that for every $a \in A$ there is a unique $b \in \varnothing$ with $(a, b) \in F$. There are no $b \in \varnothing$, so there can be no $a \in A$: $A = \varnothing$. (Categorically: $\varnothing$ is [[Initial Object|initial]] and *strict* in $\mathbf{Set}$ — any map into it is an isomorphism.)

^solution-125

## Exercise 1.27

Write down a [[Surjection]] corresponding to each of the five [[Partition|partitions]] of $\{\bullet, \ast, \circ\}$.

> 7 Sketches Example 1.26.

> Sources: 7 Sketches, Exercise 1.27 and Solution A.1.

> [!solution] 1.27
> | partition | surjection onto |
> |---|---|
> | $(\bullet)(\ast)(\circ)$ | $\{p_1, p_2, p_3\}$, $\bullet \mapsto p_1, \ast \mapsto p_2, \circ \mapsto p_3$ |
> | $(\bullet\ast)(\circ)$ | $\{p_1, p_2\}$, $\bullet, \ast \mapsto p_1$, $\circ \mapsto p_2$ |
> | $(\bullet\circ)(\ast)$ | $\{p_1, p_2\}$, $\bullet, \circ \mapsto p_1$, $\ast \mapsto p_2$ |
> | $(\bullet)(\ast\circ)$ | $\{p_1, p_2\}$, $\bullet \mapsto p_1$, $\ast, \circ \mapsto p_2$ |
> | $(\bullet\ast\circ)$ | $\{p_1\}$, everything $\mapsto p_1$ |

^solution-127

## Exercise 1.38

Fill in the source/target table for the [[Graph]] of Example 1.37.

> Sources: 7 Sketches, Exercise 1.38 and Solution A.1.

> [!solution] 1.38
> $a : 1 \to 2$, $b : 1 \to 3$, $c : 1 \to 3$, $d : 2 \to 2$, $e : 2 \to 3$.

^solution-138

## Exercise 1.40

What [[Preorder]] $(P, \leq)$ is depicted by the graph $G$ of Example 1.37 read as a [[Hasse Diagram]]?

> Sources: 7 Sketches, Exercise 1.40 and Solution A.1.

> [!solution] 1.40
> $P = \{1,2,3,4\}$ with $p \leq q$ iff there is a path $p \to q$: $1 \leq 1, 1 \leq 2, 1 \leq 3, 2 \leq 2, 2 \leq 3, 3 \leq 3, 4 \leq 4$. The parallel arrows $b, c$ and the loop $d$ are "useless" from a preorder point of view but do no harm.

^solution-140

## Exercise 1.41

Does a collection of points, like the [[Discrete Preorder]] of Example 1.32, count as a [[Hasse Diagram]]?

> Sources: 7 Sketches, Exercise 1.41 and Solution A.1.

> [!solution] 1.41
> Yes: it is the Hasse diagram of the discrete order $x \leq y$ iff $x = y$ (a graph with no arrows).

^solution-141

## Exercise 1.42

Let $X$ be the five [[Partition|partitions]] of $\{\bullet, \circ, \ast\}$ ordered by coarseness. Write every pair $x \leq y$ (12 pairs).

> Sources: 7 Sketches, Exercise 1.42 and Solution A.1.

> [!solution] 1.42
> Writing $\alpha = (\bullet)(\circ)(\ast)$, $\beta = (\bullet\circ)(\ast)$, $\gamma = (\bullet\ast)(\circ)$, $\delta = (\bullet)(\circ\ast)$, $\omega = (\bullet\circ\ast)$: the five reflexive pairs $\alpha \leq \alpha, \dots, \omega \leq \omega$; $\alpha \leq \beta, \alpha \leq \gamma, \alpha \leq \delta, \alpha \leq \omega$; $\beta \leq \omega, \gamma \leq \omega, \delta \leq \omega$.

^solution-142

## Exercise 1.44

Is it correct to say that a [[Discrete Preorder]] is one where no two elements are comparable?

> Sources: 7 Sketches, Exercise 1.44 and Solution A.1.

> [!solution] 1.44
> Almost: every element is comparable with itself. A discrete preorder is one where $x$ and $y$ are comparable iff $x = y$.

^solution-144

## Exercise 1.46

Write down $1, \dots, 10$ and draw $a \to b$ if $a$ divides $b$. Is it a [[Total Order]]?

> See [[Divisibility Order]] (Hasse diagram drawn there).

> Sources: 7 Sketches, Exercise 1.46 and Solution A.1.

> [!solution] 1.46
> No: e.g. $4 \nmid 6$ and $6 \nmid 4$, so $4$ and $6$ are incomparable.

^solution-146

## Exercise 1.48

Is the usual $\leq$ on $\mathbb{R}$ a [[Total Order]]?

> Sources: 7 Sketches, Exercise 1.48 and Solution A.1.

> [!solution] 1.48
> Yes: for all $a, b \in \mathbb{R}$, either $a \leq b$ or $b \leq a$. See [[Real Numbers]].

^solution-148

## Exercise 1.51

Draw the [[Hasse Diagram|Hasse diagrams]] for $\mathcal{P}(\varnothing)$, $\mathcal{P}\{1\}$, $\mathcal{P}\{1,2\}$.

> See [[Power Set]].

> Sources: 7 Sketches, Exercise 1.51 and Solution A.1.

> [!solution] 1.51
> $\mathcal{P}(\varnothing) = \{\varnothing\}$: a single point. $\mathcal{P}\{1\}$: $\varnothing \to \{1\}$. $\mathcal{P}\{1,2\}$: a square $\varnothing \to \{1\}, \{2\} \to \{1,2\}$.
>
> ```tikz
> \usepackage{tikz-cd}
> \begin{document}
> \begin{tikzcd}[row sep=small]
> \varnothing & & \{1\} & & & \{1,2\} & \\
>  & & \varnothing \arrow[u] & & \{1\} \arrow[ur] & & \{2\} \arrow[ul] \\
>  & & & & & \varnothing \arrow[ul] \arrow[ur] &
> \end{tikzcd}
> \end{document}
> ```

^solution-151

## Exercise 1.53

For any set $S$, which [[Surjection]] corresponds to the coarsest [[Partition]] (one part)? To the finest (singletons)?

> Sources: 7 Sketches, Exercise 1.53 and Solution A.1.

> [!solution] 1.53
> Coarsest: the unique map $! : S \to \{1\}$. Finest: the identity $\mathrm{id}_S : S \to S$. See [[Preorder of Partitions]].

^solution-153

## Exercise 1.55

Prove that the preorder of [[Upper Set|upper sets]] on a [[Discrete Preorder]] $X$ is the [[Power Set]] $\mathcal{P}(X)$.

> Sources: 7 Sketches, Exercise 1.55 and Solution A.1.

> [!solution] 1.55
> #proof
>
> Every subset $U \subseteq X$ is an upper set: if $p \in U$, the only $q$ with $p \leq q$ is $p$ itself, which is in $U$. So $\mathcal{U}(X)$ contains all subsets and is ordered by inclusion, i.e. $\mathcal{U}(X) = \mathcal{P}(X)$.

^solution-155

## Exercise 1.57

Draw the Hasse diagram of the [[Product Preorder]] of $(b \geq a \leq c)$ and $(1 \leq 2)$; for bonus points compute its [[Upper Set|upper-set preorder]].

> Sources: 7 Sketches, Exercise 1.57 and Solution A.1.

> [!solution] 1.57
> The product has six elements: $(a,1)$ at the bottom; $(c,1), (a,2), (b,1)$ above it; $(c,2)$ above $(c,1), (a,2)$; $(b,2)$ above $(a,2), (b,1)$ (diagram in [[Product Preorder]]).
>
> Upper sets (14 of them, ordered by inclusion): $\varnothing$; $\{(c,2)\}$, $\{(b,2)\}$; $\{(c,1),(c,2)\}$, $\{(b,2),(c,2)\}$, $\{(b,1),(b,2)\}$; $\{(b,2),(c,1),(c,2)\}$, $\{(a,2),(b,2),(c,2)\}$, $\{(b,1),(b,2),(c,2)\}$; $\{(a,2),(b,2),(c,1),(c,2)\}$, $\{(a,2),(b,1),(b,2),(c,2)\}$; $\{(a,2),(b,1),(b,2),(c,1),(c,2)\}$; and all six elements.

^solution-157

## Exercise 1.63

Let $X = \{0,1,2\}$. 1. Draw the Hasse diagram of $\mathcal{P}(X)$. 2. Draw $0 \leq 1 \leq 2 \leq 3$. 3. Draw the [[Cardinality]] map $|\cdot|$ as dashed lines.

> Sources: 7 Sketches, Exercise 1.63 and Solution A.1.

> [!solution] 1.63
> $\mathcal{P}(X)$ is the cube in [[Power Set]]; the chain is $0 \to 1 \to 2 \to 3$; $|\cdot|$ sends $\varnothing \mapsto 0$, singletons $\mapsto 1$, pairs $\mapsto 2$, $X \mapsto 3$ — each level of the cube to the corresponding element of the chain. It is a [[Monotone Map]].

^solution-163

## Exercise 1.65

Draw the monotone map $\mathcal{U}(\mathbb{B}) \to \mathcal{P}(\mathbb{B})$ of Example 1.64.

> Sources: 7 Sketches, Exercise 1.65 and Solution A.1.

> [!solution] 1.65
> $\mathcal{U}(\mathbb{B}) = \varnothing \to \{\mathsf{true}\} \to \{\mathsf{true},\mathsf{false}\}$ maps into the square $\mathcal{P}(\mathbb{B})$ by inclusion, missing only $\{\mathsf{false}\}$. See [[Upper Set]], [[Booleans]].

^solution-165

## Exercise 1.66

For a preorder $P$ and $p \in P$: 1. show $\uparrow p := \{p' \mid p \leq p'\}$ is an upper set; 2. show $\uparrow : P^{\mathrm{op}} \to \mathcal{U}(P)$ is monotone; 3. show $p \leq p'$ iff $\uparrow p' \subseteq \uparrow p$; 4. draw $\uparrow$ for $P = (b \geq a \leq c)$.

> Sources: 7 Sketches, Exercise 1.66 and Solution A.1.

> [!solution] 1.66
> #proof
>
> See [[Yoneda Lemma for Preorders]] for the proofs. For 4: $\uparrow a = \{a,b,c\}$, $\uparrow b = \{b\}$, $\uparrow c = \{c\}$; in $\mathcal{U}(P)$, $\{b\}, \{c\} \subseteq \{b, c\} \subseteq \{a,b,c\}$, and $\uparrow$ sends the bottom element $a$ of $P$ to the top element of $\mathcal{U}(P)$.

^solution-166

## Exercise 1.67

Show that if $(P, \leq_P)$ is a [[Discrete Preorder]], then every function $P \to Q$ is [[Monotone Map|monotone]], whatever the order on $Q$.

> Sources: 7 Sketches, Exercise 1.67 and Solution A.1.

> [!solution] 1.67
> #proof
>
> If $p_1 \leq_P p_2$ then $p_1 = p_2$ (discreteness), so $f(p_1) = f(p_2)$, and hence $f(p_1) \leq_Q f(p_2)$ by reflexivity.

^solution-167

## Exercise 1.69

Choose sets $X, Y$ with at least three elements, a surjective non-identity $f : X \twoheadrightarrow Y$, two partitions $P, Q$ of $Y$, and compute $f^*(P), f^*(Q)$.

> See [[Pushforward and Pullback of Partitions]], Example 1.68.

> Sources: 7 Sketches, Exercise 1.69 and Solution A.1.

> [!solution] 1.69
> Let $X = \mathbb{Z}$, $Y = \{n, z, p\}$, $f$ sending negatives to $n$, zero to $z$, positives to $p$. With $P = (nz)(p)$ and $Q = (np)(z)$: $f^*(P) = \{\{x \leq 0\}, \{x \geq 1\}\}$ and $f^*(Q) = \{\{0\}, \{x \neq 0\}\}$.

^solution-169

## Exercise 1.71

Check Proposition 1.70: the identity is monotone, and composites of monotone maps are monotone.

> Sources: 7 Sketches, Exercise 1.71 and Solution A.1.

> [!solution] 1.71
> #proof
>
> 1. $\mathrm{id}_P(p) = p$, so $p_1 \leq p_2$ implies $\mathrm{id}(p_1) \leq \mathrm{id}(p_2)$.
> 2. $p_1 \leq p_2 \Rightarrow f(p_1) \leq f(p_2) \Rightarrow g(f(p_1)) \leq g(f(p_2))$, which is monotonicity of $f \mathbin{;} g$. See [[Category of Preorders]].

^solution-171

## Exercise 1.73

Show that a skeletal [[Dagger Preorder]] is a [[Discrete Preorder]].

> Sources: 7 Sketches, Exercise 1.73 and Solution A.1.

> [!solution] 1.73
> #proof
>
> Skeletal: $p_1 \leq p_2$ and $p_2 \leq p_1$ imply $p_1 = p_2$. Dagger: $p_1 \leq p_2$ implies $p_2 \leq p_1$. Hence $p_1 \leq p_2$ implies $p_1 = p_2$, which is the definition of discrete. So such a preorder "can be identified with" its underlying set.

^solution-173

## Exercise 1.77

Show that $\Phi$ ("is $\bullet$ connected to $\ast$?") is a [[Monotone Map]] $\mathrm{Prt}(\{\ast, \bullet, \circ\}) \to \mathbb{B}$.

> Sources: 7 Sketches, Exercise 1.77 and Solution A.1.

> [!solution] 1.77
> #proof
>
> Let $P \leq Q$ be partitions, i.e. $P$ is finer: $x \sim_P y$ implies $x \sim_Q y$. If $\Phi(P) = \mathsf{true}$ then $\bullet \sim_P \ast$, hence $\bullet \sim_Q \ast$, so $\Phi(Q) = \mathsf{true}$. Thus $\Phi(P) \leq \Phi(Q)$. It nonetheless has a [[Generative Effect]].

^solution-177

## Exercise 1.79

**Exercise 1.79 (Pullback map).** For monotone $f : P \to Q$, the map $f^* : \mathcal{U}(Q) \to \mathcal{U}(P)$, $U \mapsto f^{-1}(U)$, is monotone. Viewing upper sets as monotone maps to $\mathbb{B}$ ([[Upper Sets Classified by Maps to Bool]]), show $f^*$ is $u \mapsto f \mathbin{;} u$.

> Sources: 7 Sketches, Exercise 1.79 and Solution A.1.

> [!solution] 1.79
> #proof
>
> Let $u : Q \to \mathbb{B}$ classify $U$, i.e. $u(q) = \mathsf{true}$ iff $q \in U$. Then $(f \mathbin{;} u)(p) = \mathsf{true}$ iff $f(p) \in U$ iff $p \in f^{-1}(U)$, so $f \mathbin{;} u$ classifies $f^{-1}(U) = f^*(U)$. This is the preorder version of [[Direct Image, Preimage, and Dual Image|preimage as precomposition]] (Kittenlab Lecture 14).

^solution-179

## Exercise 1.80

1. Why is $0$ a lower bound for $S = \{\frac{1}{n+1} \mid n \in \mathbb{N}\} \subseteq \mathbb{R}$? 2. Why is it the greatest lower bound ([[Meet]])?

> Sources: 7 Sketches, Exercise 1.80 and Solution A.1.

> [!solution] 1.80
> #proof
>
> 1. $0 \leq \frac{1}{n+1}$ for all $n$.
> 2. Suppose $b$ is a lower bound with $0 < b$. Pick $n$ with $1/b < n + 1$; then $\frac{1}{n+1} < b$, contradicting that $b$ is a lower bound. So every lower bound is $\leq 0$.

^solution-180

## Exercise 1.85

Let $A = \{p\}$ in a preorder $P$. 1. Show $\bigwedge A \cong p$. 2. Show that if $P$ is a [[Partial Order]] then $\bigwedge A = p$. 3. Do the analogous facts hold for $\bigvee$?

> Sources: 7 Sketches, Exercise 1.85 and Solution A.1.

> [!solution] 1.85
> #proof
>
> 1. $p \leq a$ for the only $a = p$; and if $q \leq p$ then $q \leq p$: so $p$ is a [[Meet]]. Any other meet $q$ satisfies $q \leq p$ and $p \leq q$, so $q \cong p$.
> 2. In a partial order $p \cong q$ implies $p = q$.
> 3. Yes; replace $\leq$ by $\geq$ and "meet" by "[[Join|join]]" throughout.

^solution-185

## Exercise 1.90

In the [[Divisibility Order]] on $\mathbb{N}$, what are the common names of the [[Meet]] and [[Join]] of two numbers?

> Sources: 7 Sketches, Exercise 1.90 and Solution A.1.

> [!solution] 1.90
> $4 \wedge 6 = 2$ and $4 \vee 6 = 12$: the meet is the **greatest common divisor**, the join the **least common multiple**.

^solution-190

## Exercise 1.94

Prove that for any [[Monotone Map]] $f : P \to Q$, if $a \vee b$ and $f(a) \vee f(b)$ exist then $f(a) \vee f(b) \leq f(a \vee b)$.

> Context: [[Generative Effect]] — the effect always produces *more*, never merely *different*.

> Sources: 7 Sketches, Exercise 1.94 and Solution A.1.

> [!solution] 1.94
> #proof
>
> Since $a \leq a \vee b$ and $b \leq a \vee b$, monotonicity gives $f(a) \leq f(a \vee b)$ and $f(b) \leq f(a \vee b)$. So $f(a \vee b)$ is an upper bound of $\{f(a), f(b)\}$, and the join $f(a) \vee f(b)$ is the least one: $f(a) \vee f(b) \leq f(a \vee b)$.

^solution-194

## Exercise 1.98

Find a right adjoint for $(3 \times -) : \mathbb{Z} \to \mathbb{R}$ and show it is correct.

> See [[Galois Connection]], Example 1.97.

> Sources: 7 Sketches, Exercise 1.98 and Solution A.1.

> [!solution] 1.98
> #proof
>
> The right adjoint is $\lfloor -/3 \rfloor : \mathbb{R} \to \mathbb{Z}$; we must show $3z \leq r$ iff $z \leq \lfloor r/3 \rfloor$. If $z \leq \lfloor r/3 \rfloor$ then $3z \leq 3 \lfloor r/3 \rfloor \leq r$. If $3z \leq r$ then $z \leq r/3$, and since $z$ is an integer below $r/3$ it is below the greatest such, $\lfloor r/3 \rfloor$.

^solution-198

## Exercise 1.99

For $P = Q = \underline{3}$ and the two pictured pairs of monotone maps $f : P \to Q$, $g : Q \to P$, decide whether $f \dashv g$.

> Sources: 7 Sketches, Exercise 1.99 and Solution A.1.

> [!solution] 1.99
> 1. $f = (1 \mapsto 1, 2 \mapsto 1, 3 \mapsto 3)$, $g = (1 \mapsto 2, 2 \mapsto 2, 3 \mapsto 3)$. Checking all nine pairs, $f(p) \leq q$ iff $p \leq g(q)$ holds (for $(p,q) = (3,1), (3,2)$ both sides fail; otherwise both hold), so $f \dashv g$.
> 2. Here $f(2) = 1$ but $2 \not\leq g(1)$, so $f$ is *not* left adjoint to $g$. In pictures of [[Total Order|total orders]], adjoint pairs are exactly those whose bent arrows do not cross (Remark 1.100).

^solution-199

## Exercise 1.101

1. Does $\lceil -/3 \rceil : \mathbb{R} \to \mathbb{Z}$ have a left adjoint $L : \mathbb{Z} \to \mathbb{R}$? 2. If not, why?

> Sources: 7 Sketches, Exercise 1.101 and Solution A.1.

> [!solution] 1.101
> #proof
>
> Suppose $L \dashv \lceil -/3 \rceil$. Then $L(z) \leq r$ iff $z \leq \lceil r/3 \rceil$. Take $z = 1$, $r = 0.01$: $\lceil 0.01/3 \rceil = 1 \geq 1$, so $L(1) \leq 0.01$; similarly $L(1) \leq r$ for every $r > 0$, so $L(1) \leq 0$. But then $1 \leq \lceil 0/3 \rceil = 0$, a contradiction. So there is no left adjoint. (Equivalently: $\lceil -/3 \rceil$ does not preserve meets — $\bigwedge_{r > 0} \lceil r/3 \rceil = 1 \neq 0 = \lceil \bigwedge_{r>0} r / 3 \rceil$; see [[Adjoint Functor Theorem for Preorders]].)

^solution-1101

## Exercise 1.103

With $S = \{1,2,3,4\}$, $T = \{12, 3, 4\}$ and $g$ as in Example 1.102, choose six partitions $c$ of $S$ and compute the pushforward $g_!(c)$.

> See [[Pushforward and Pullback of Partitions]].

> Sources: 7 Sketches, Exercise 1.103 and Solution A.1.

> [!solution] 1.103
> $g_!((1)(2)(3)(4)) = (12)(3)(4)$; $g_!((12)(3)(4)) = (12)(3)(4)$; $g_!((13)(2)(4)) = (12\,3)(4)$; $g_!((1)(2)(34)) = (12)(34)$; $g_!((14)(23)) = (12\,3\,4)$; $g_!((1)(234)) = (12\,3\,4)$. In general merge $1, 2$ into $12$ and take the transitive closure.

^solution-1103

## Exercise 1.105

For each of the five partitions $c$ of $T = \{12, 3, 4\}$, determine the pullback $g^*(c)$ on $S = \{1,2,3,4\}$.

> Sources: 7 Sketches, Exercise 1.105 and Solution A.1.

> [!solution] 1.105
> $s_1 \sim s_2$ iff $g(s_1) \sim g(s_2)$; since $g(1) = g(2)$, elements $1, 2$ are always identified: $(12)(3)(4)$, $(12\,3)(4)$, $(12\,4)(3)$, $(12)(34)$, $(1234)$.

^solution-1105

## Exercise 1.106

With $g : S \to T$ as in Example 1.102: choose a nontrivial $c$ on $S$, compute $g_!(c)$; choose $d$ coarser than $g_!(c)$ and $e$ not coarser; compute $g^*(d), g^*(e)$; check $c \leq g^*(d)$ and $c \not\leq g^*(e)$.

> Sources: 7 Sketches, Exercise 1.106 and Solution A.1.

> [!solution] 1.106
> Take $c = (13)(2)(4)$; then $g_!(c) = (12\,3)(4)$. Let $d = (12\,3\,4)$ (coarser) and $e = (12)(34)$ (not coarser). Then $g^*(d) = (1234)$ and $g^*(e) = (12)(34)$. Indeed $c \leq g^*(d)$, but $c \not\leq g^*(e)$ since $1 \sim_c 3$ while $1 \not\sim 3$ in $(12)(34)$ — consistent with the [[Galois Connection]] formula $g_!(c) \leq d \iff c \leq g^*(d)$.

^solution-1106

## Exercise 1.109

Complete the proof of Proposition 1.107: 1. if $f \dashv g$ then $f(g(q)) \leq q$; 2. if $p \leq g(f(p))$ and $f(g(q)) \leq q$ for all $p, q$, then $p \leq g(q)$ iff $f(p) \leq q$.

> See [[Galois Connection]].

> Sources: 7 Sketches, Exercise 1.109 and Solution A.1.

> [!solution] 1.109
> #proof
>
> 1. Apply the definition with $p := g(q)$ to the reflexivity fact $g(q) \leq g(q)$: $f(g(q)) \leq q$.
> 2. If $p \leq g(q)$, apply $f$: $f(p) \leq f(g(q)) \leq q$. If $f(p) \leq q$, apply $g$: $p \leq g(f(p)) \leq g(q)$.

^solution-1109

## Exercise 1.110

1. Show that if $f : P \to Q$ has a right adjoint $g$, it is unique up to isomorphism: any other right adjoint $g'$ has $g(q) \cong g'(q)$. 2. Same for left adjoints?

> Sources: 7 Sketches, Exercise 1.110 and Solution A.1.

> [!solution] 1.110
> #proof
>
> 1. Using $p \leq g'(f(p))$ with $p = g(q)$ and monotonicity of $g'$ applied to $f(g(q)) \leq q$: $g(q) \leq g'(f(g(q))) \leq g'(q)$. Symmetrically $g'(q) \leq g(q)$.
> 2. Yes, by the dual argument. (Categorically: adjoints are unique up to unique [[Natural Isomorphism]].)

^solution-1110

## Exercise 1.112

Complete the proof of Proposition 1.111 by showing that left adjoints preserve [[Join|joins]].

> See [[Right Adjoints Preserve Meets]].

> Sources: 7 Sketches, Exercise 1.112 and Solution A.1.

> [!solution] 1.112
> #proof
>
> Let $f \dashv g$, $A \subseteq P$ with join $j$. Monotonicity gives $f(a) \leq f(j)$ for all $a \in A$, so $f(j)$ is an upper bound of $f(A)$. If $b$ is another upper bound, $f(a) \leq b$ for all $a$, so by adjunction $a \leq g(b)$ for all $a$, hence $j \leq g(b)$, hence $f(j) \leq b$. So $f(j) = \bigvee f(A)$.

^solution-1112

## Exercise 1.114

In Example 1.113 ($P = \{1, 2 \leq 3.9 \leq 4\}$ with $1, 2 \leq 3.9$; $Q = \{1, 2 \leq 4\}$; $g$ the inclusion, $f$ rounding $3.9$ to $4$), check the twelve conditions $f(p) \leq q$ iff $p \leq g(q)$.

> Sources: 7 Sketches, Exercise 1.114 and Solution A.1.

> [!solution] 1.114
> | $p$ | $q$ | $f(p) \leq q$ | $p \leq g(q)$ |
> |---|---|---|---|
> | 1 | 1 | yes | yes |
> | 1 | 2 | no | no |
> | 1 | 4 | yes | yes |
> | 2 | 1 | no | no |
> | 2 | 2 | yes | yes |
> | 2 | 4 | yes | yes |
> | 3.9 | 1 | no | no |
> | 3.9 | 2 | no | no |
> | 3.9 | 4 | yes | yes |
> | 4 | 1 | no | no |
> | 4 | 2 | no | no |
> | 4 | 4 | yes | yes |
>
> All agree, so $f \dashv g$; yet $g$ does not preserve joins ([[Right Adjoints Preserve Meets]] but not joins).

^solution-1114

## Exercise 1.118

Choose small sets $X, Y$, a function $f : X \to Y$, subsets $B_1, B_2 \subseteq Y$ and $A_1, A_2 \subseteq X$; compute $f^*(B_i)$, $f_!(A_i)$, $f_*(A_i)$.

> See [[Direct Image, Preimage, and Dual Image]].

> Sources: 7 Sketches, Exercise 1.118 and Solution A.1.

> [!solution] 1.118
> $X = \{a_1, c_1, c_2\}$, $Y = \{a, b, c\}$, $f$ "projects down" ($a_1 \mapsto a$, $c_i \mapsto c$). 1. $f^*\{a, b\} = \{a_1\}$, $f^*\{c\} = \{c_1, c_2\}$. 2. $f_!\varnothing = \varnothing$, $f_!\{a_1, c_1\} = \{a, c\}$. 3. $f_*\varnothing = \{b\}$, $f_*\{a_1, c_1\} = \{a, b\}$.

^solution-1118

## Exercise 1.119

Suppose $f \dashv g$. Show 1. $p \leq (f \mathbin{;} g)(p)$; 2. $(f \mathbin{;} g \mathbin{;} f \mathbin{;} g)(p) \cong (f \mathbin{;} g)(p)$.

> Hence $f \mathbin{;} g$ is a [[Closure Operator]].

> Sources: 7 Sketches, Exercise 1.119 and Solution A.1.

> [!solution] 1.119
> #proof
>
> 1. This is the unit inequality of Proposition 1.107.
> 2. $\geq$: apply (1) to $g(f(p))$. $\leq$: the counit gives $f(g(f(p))) \leq f(p)$; apply the monotone $g$ to get $g(f(g(f(p)))) \leq g(f(p))$.

^solution-1119

## Exercise 1.124

Draw the Hasse diagram of $\mathrm{Rel}(\{1,2\})$, all binary relations on $\{1, 2\}$.

> See [[Reflexive Transitive Closure]].

> Sources: 7 Sketches, Exercise 1.124 and Solution A.1.

> [!solution] 1.124
> $\mathrm{Rel}(\{1,2\}) = \mathcal{P}(\{1,2\} \times \{1,2\})$ is the [[Power Set]] of a four-element set: a 4-dimensional cube with 16 vertices, from $\varnothing$ at the bottom to the total relation $\{(1,1),(1,2),(2,1),(2,2)\}$ at the top.

^solution-1124

## Exercise 1.125

Let $S = \{1,2,3\}$. 1. Pick a preorder $\leq$ on $S$ and write $U(\leq) \subseteq S \times S$. 2. Pick relations $Q \subseteq U(\leq)$ and $Q' \not\subseteq U(\leq)$. 3. Show concretely $\mathrm{Cl}(Q) \sqsubseteq {\leq}$. 4. Show $\mathrm{Cl}(Q') \not\sqsubseteq {\leq}$.

> Sources: 7 Sketches, Exercise 1.125 and Solution A.1.

> [!solution] 1.125
> 1. Take $1 \leq 2 \leq 3$: $U(\leq) = \{(1,1),(2,2),(3,3),(1,2),(2,3),(1,3)\}$.
> 2. $Q = \{(1,2)\}$, $Q' = \{(2,1)\}$.
> 3. $\mathrm{Cl}(Q) = \{(1,1),(2,2),(3,3),(1,2)\} \subseteq U(\leq)$.
> 4. $\mathrm{Cl}(Q') \ni (2,1) \notin U(\leq)$. This illustrates the adjunction $\mathrm{Cl} \dashv U$ of [[Reflexive Transitive Closure]].

^solution-1125
