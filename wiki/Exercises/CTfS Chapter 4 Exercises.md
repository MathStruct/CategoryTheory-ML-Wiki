---
aliases:
  - "Solutions/CTfS Chapter 4 Solutions"
items: [exercise]
edges:
  - { to: "[[CTfS Chapter 3 Exercises]]", type: requires }
  - { to: "[[Category]]", type: requires }
  - { to: "[[Functor]]", type: requires }
  - { to: "[[Natural Transformation]]", type: requires }
  - { to: "[[Categories and Schemas are Equivalent]]", type: requires }
  - { to: "[[Full and Faithful Functor]]", type: requires }
  - { to: "[[Equivalence of Categories]]", type: requires }
  - { to: "[[Yoneda Lemma]]", type: requires }
  - { to: "[[Limit]]", type: requires }
  - { to: "[[Cone Category]]", type: requires }
---

#exercise #solution

Exercises from Category Theory for Scientists (CTfS), Chapter 4 ("Basic category theory"). CTfS gives no solutions; the solutions here are the wiki's own. This is a selection: the exercises referenced from concept notes. Each has its solution under it, folded. Index: [[Map of Content]].

## Exercise 4.1.1.8

(The category $\mathbf{FLin}$ of finite linear orders.) Let $\mathbf{FLin}$ be the full subcategory of $\mathbf{PrO}$ spanned by the finite nonempty linear orders, and let $[n] = \{0 < 1 < \cdots < n\}$. What are the cardinalities of

- **a.** $\mathrm{Hom}_{\mathbf{FLin}}([0], [3])$;
- **b.** $\mathrm{Hom}_{\mathbf{FLin}}([3], [0])$;
- **c.** $\mathrm{Hom}_{\mathbf{FLin}}([2], [3])$;
- **d.** $\mathrm{Hom}_{\mathbf{FLin}}([1], [n])$;
- **e.** (Challenge) $\mathrm{Hom}_{\mathbf{FLin}}([m], [n])$?

> CTfS §4.1.1; context: [[Map of Content]], [[Monotone Map]], [[Simplex Category]].

> Sources: CTfS, Exercise 4.1.1.8.

> [!solution] 4.1.1.8
> A monotone map $[m] \to [n]$ is a non-decreasing sequence $f(0) \leq \cdots \leq f(m)$ in $\{0, \dots, n\}$, i.e. a multiset of size $m + 1$ from $n + 1$ values.
>
> - **a.** $4$ (any point).
> - **b.** $1$ ($[0]$ is terminal).
> - **c.** $\binom{6}{3} = 20$.
> - **d.** $\binom{n+2}{2} = \frac{(n+1)(n+2)}{2}$ (pairs $i \leq j$).
> - **e.** $\binom{m + n + 1}{m + 1}$ by "stars and bars".
>
> See [[Simplex Category]], [[Monotone Map]].

^solution-4118

## Exercise 4.1.2.29

Let $G$ be the graph whose vertices are all cities in the US and whose arrows are airplane flights connecting cities. What idea is captured by the free category on $G$?

> CTfS §4.1.2; context: [[Free Category]], [[Map of Content]].

> Sources: CTfS, Exercise 4.1.2.29.

> [!solution] 4.1.2.29
> *Itineraries*. A morphism from city $A$ to city $B$ is a finite sequence of connecting flights (each landing where the next departs), composition is concatenation of trips, and the identity at $A$ is "stay at $A$". Different itineraries between the same cities are different morphisms, since no equations are imposed ([[Free Category]], [[Path in a Graph]]). Real itineraries also need compatible *times*; modelling that requires a richer graph, e.g. with (city, time) vertices.

^solution-41229

## Exercise 4.2.1.10

Let $S = \{1, 2, 3, 4\} \in \mathrm{Ob}(\mathbf{Set})$.

- **a.** What is the automorphism group of $S$, and how many elements does it have?
- **b.** What is the endomorphism monoid of $S$, and how many elements does it have?
- **c.** Is the endomorphism monoid of $S$ the underlying monoid of the automorphism group?

> CTfS §4.2.1; context: [[Endomorphism Monoid]], [[Map of Content]].

> Sources: CTfS, Exercise 4.2.1.10.

> [!solution] 4.2.1.10
> - **a.** The symmetric group $\Sigma_4$ of permutations, $4! = 24$ elements.
> - **b.** All functions $S \to S$ under composition, $4^4 = 256$ elements.
> - **c.** No. $U(\mathrm{Aut}(S))$ is a proper submonoid (24 of 256) of $\mathrm{End}(S)$; non-bijective endomorphisms such as constant maps have no inverse ([[Endomorphism Monoid]]).

^solution-42110

## Exercise 4.2.1.11

Consider the graph $G$ with vertices $1, 2, 3, 4$ and arrows $12, 21, 13, 31, 24, 42, 34, 43$ (arrow $ij$ goes from $i$ to $j$): a square $1 - 2 - 4 - 3 - 1$ with both directions on each side. What is its group of automorphisms? (Hint: every automorphism of $G$ induces an automorphism of $\{1, 2, 3, 4\}$; which ones preserve the arrows?)

> CTfS §4.2.1; context: [[Endomorphism Monoid]], [[Map of Content]].

> Sources: CTfS, Exercise 4.2.1.11.

> [!solution] 4.2.1.11
> Since there is at most one arrow between any ordered pair of vertices, an automorphism is determined by its vertex permutation. That permutation must preserve adjacency in the 4-cycle $1 - 2 - 4 - 3 - 1$. These are the symmetries of a square: 4 rotations (e.g. $1 \mapsto 2 \mapsto 4 \mapsto 3 \mapsto 1$) and 4 reflections (e.g. swap $2 \leftrightarrow 3$ fixing $1, 4$). So the automorphism group is the dihedral group $D_4$ of order 8 ([[Endomorphism Monoid]], [[Group Action]]).

^solution-42111

## Exercise 4.2.1.13

A preorder can be considered as a category $P$. A partial order is a preorder with an additional property (antisymmetry). Phrase this property in terms of isomorphisms in $P$.

> CTfS §4.2.1; context: [[Map of Content]], [[Partial Order]].

> Sources: CTfS, Exercise 4.2.1.13.

> [!solution] 4.2.1.13
> In a preorder, $x \cong y$ iff $x \leq y$ and $y \leq x$ (the unique arrows compose to identities automatically). Antisymmetry says this forces $x = y$. So a preorder is a partial order iff *the only isomorphisms in $P$ are identities*, i.e. $P$ is a skeletal category ([[Partial Order]], [[Skeleton]]).

^solution-42113

## Exercise 4.2.1.22

Which of the following graphs are symmetric (admit an arrow-reversing involution $\rho$)? (a) a pictured graph; (b) the graph $G$ of (3.3); (c) the graph of Exercise 3.3.1.8; (d) the graph $G'$ of (3.6); (e) the graph $\mathrm{Loop}$ with one vertex and one arrow; (f) the graph of Exercise 4.2.1.11.

> CTfS §4.2.1; context: [[Map of Content]], [[Symmetric Graph]].

> Sources: CTfS, Exercise 4.2.1.22.

> [!solution] 4.2.1.22
> Test: a graph admits a symmetric structure iff for all vertices $x, y$ the number of arrows $x \to y$ equals the number $y \to x$. Loops can be fixed by $\rho$.
>
> - (b) No. In (3.3), $f : v \to w$ has no reverse, nor do $g, h : w \to x$. The part $y \rightleftarrows z$ with the loop $i$ would be symmetric on its own.
> - (e) Yes, with $\rho = \mathrm{id}$.
> - (f) Yes: $\rho(ij) = ji$.
> - (a), (c), (d): apply the same count to the pictures. Any arrow without a partner in the opposite direction rules symmetry out.
>
> Note that symmetry is *structure*, not just a property. A graph with two loops at a vertex admits several $\rho$ (swap them, or fix both). See [[Symmetric Graph]].

^solution-42122

## Exercise 4.2.1.23

Let $\mathcal C$ be the graph indexing category ($\mathrm{src}, \mathrm{tgt} : A \rightrightarrows V$) and $\mathcal D$ the symmetric graph indexing category (additionally $\rho : A \to A$ with $\rho\rho = \mathrm{id}$, $\rho \mathbin{;} \mathrm{src} = \mathrm{tgt}$, $\rho \mathbin{;} \mathrm{tgt} = \mathrm{src}$).

- **a.** How many functors $\mathcal C \to \mathcal D$ are there?
- **b.** Is one more "reasonable" than the others?
- **c.** Choose the most reasonable one, $i : \mathcal C \to \mathcal D$. For a symmetric graph $S : \mathcal D \to \mathbf{Set}$, $S \circ i$ is a graph; which graph? What has changed?

> CTfS §4.2.1; context: [[Map of Content]], [[Symmetric Graph]].

> Sources: CTfS, Exercise 4.2.1.23.

> [!solution] 4.2.1.23
> The hom-sets of $\mathcal D$ are $\mathcal D(A, A) = \{\mathrm{id}, \rho\}$, $\mathcal D(A, V) = \{\mathrm{src}, \mathrm{tgt}\}$, $\mathcal D(V, V) = \{\mathrm{id}\}$, and $\mathcal D(V, A) = \varnothing$.
>
> - **a.** $\mathcal C$ is free on the two arrows, so a functor is an object assignment plus two parallel morphisms. $(A, V) \mapsto (A, V)$: $2 \cdot 2 = 4$. $(A, V) \mapsto (A, A)$: $2 \cdot 2 = 4$. $(A, V) \mapsto (V, V)$: $1$. $(A, V) \mapsto (V, A)$: $0$. Total $9$.
> - **b.** Yes: $\mathrm{src} \mapsto \mathrm{src}$, $\mathrm{tgt} \mapsto \mathrm{tgt}$, the inclusion.
> - **c.** $S \circ i$ is the underlying graph: the same vertices and arrows, where every arrow appears together with its reverse, but $\rho$ is forgotten. The graph no longer "knows" which arrows are reverses of each other ([[Symmetric Graph]], [[Data Migration Functor]]: this is $\Delta_i$).

^solution-42123

## Exercise 4.2.2.3

Consider the schema $S$ with objects $F$ ("a father"), $C$ ("a child"), arrows $c : F \to C$ ("has as first child"), $f : C \to F$ ("has as father") and the PED $F.c.f = F$. How many morphisms (in total) are there in the category generated by $S$?

> CTfS §4.2.2; context: [[Map of Content]], [[Presentation of a Category]].

> Sources: CTfS, Exercise 4.2.2.3.

> [!solution] 4.2.2.3
> Five. Paths alternate $c$ and $f$. Every occurrence of $c \mathbin{;} f$ reduces to $\mathrm{id}_F$, so the normal forms are $\mathrm{id}_F$, $\mathrm{id}_C$, $c$, $f$ and $f \mathbin{;} c$ ("a child's father's first child"). The last is an idempotent on $C$: $(f \mathbin{;} c) \mathbin{;} (f \mathbin{;} c) = f \mathbin{;} (c \mathbin{;} f) \mathbin{;} c = f \mathbin{;} c$. Longer paths reduce to these ([[Presentation of a Category]], [[Categories and Schemas are Equivalent]]).

^solution-4223

## Exercise 4.2.3.12

Let $T$ be a torus and $p, q \in T$. Since the fundamental groupoid $\Pi_1(T)$ is a category, what does $\mathrm{Hom}_{\Pi_1(T)}(p, q)$ represent?

> CTfS §4.2.3; context: [[Groupoid]], [[Map of Content]].

> Sources: CTfS, Exercise 4.2.3.12.

> [!solution] 4.2.3.12
> The set of paths from $p$ to $q$ up to homotopy (continuous deformation keeping the endpoints fixed): the "essentially different ways" of getting from $p$ to $q$ on the donut's surface. It is a torsor for $\pi_1(T, p) \cong \mathbb Z^2$, recording how many times the path winds around each of the two circles. Choosing one path identifies $\mathrm{Hom}(p, q) \cong \mathbb Z^2$ ([[Groupoid]]).

^solution-42312

## Exercise 4.2.4.4

Take the preorder $J$ of jurisdictions (ordered by inclusion $U \leq V$) and let $R(V)$ be the set of all laws actually being *respected* by all people in $V$.

- **a.** Does $R : \mathrm{Ob}(J) \to \mathrm{Ob}(\mathbf{Set})$ extend to a functor $J \to \mathbf{Set}$?
- **b.** If instead we assign to each jurisdiction the meet (conjunction) of all laws respected there, i.e. the maximal law respected throughout, does this extend to a functor $J \to \mathbf{Prop}$?

> CTfS §4.2.4; context: [[Contravariant Functor]], [[Map of Content]].

> Sources: CTfS, Exercise 4.2.4.4.

> [!solution] 4.2.4.4
> - **a.** Not covariantly. If $U \subseteq V$, a law respected by everyone in $V$ is respected by everyone in $U$, so $R(V) \subseteq R(U)$. We get maps $R(V) \to R(U)$, i.e. a functor $J^{\mathrm{op}} \to \mathbf{Set}$ (a presheaf), not $J \to \mathbf{Set}$. (There is no natural map $R(U) \to R(V)$ in general.)
> - **b.** Yes. Order propositions by implication. If $U \subseteq V$, then $R(V) \subseteq R(U)$, so the conjunction over the larger set $R(U)$ implies the conjunction over $R(V)$: $\bigwedge R(U) \Rightarrow \bigwedge R(V)$. Hence $U \leq V$ gives $\bigwedge R(U) \leq \bigwedge R(V)$, a covariant functor $J \to \mathbf{Prop}$. See [[Contravariant Functor]], [[Presheaf]].

^solution-4244

## Exercise 4.3.1.10

Let $f : X \to Y$ be a function and $C_X, C_Y : \mathbf{Grph} \to \mathbf{Set}$ the constant functors (every graph ↦ $X$, resp. $Y$; every morphism ↦ identity).

- **a.** Use $f$ to construct a natural transformation $C_X \Rightarrow C_Y$.
- **b.** What are its components?

> CTfS §4.3.1; context: [[Constant Functor]], [[Map of Content]].

> Sources: CTfS, Exercise 4.3.1.10.

> [!solution] 4.3.1.10
> - **a.** and b. Take every component equal to $f$: $\alpha_G := f : C_X(G) = X \to Y = C_Y(G)$. The naturality square for $h : G \to G'$ reads $\mathrm{id}_Y \circ f = f \circ \mathrm{id}_X$, which holds trivially. In fact every natural transformation $C_X \Rightarrow C_Y$ has this form, and $f \mapsto \alpha$ embeds $\mathbf{Set}$ into $\mathbf{Set}^{\mathbf{Grph}}$ ([[Constant Functor]], [[Natural Transformation]]).

^solution-43110

## Exercise 4.3.1.11

Let $\mathrm{Ar}, \mathrm{Ve} : \mathbf{Grph} \to \mathbf{Set}$ be the functors taking a graph to its set of arrows, resp. vertices.

- **a.** What natural transformation might "taking source vertices gives a natural transformation from $\mathrm{Ar}$ to $\mathrm{Ve}$" refer to?
- **b.** What are its components?
- **c.** Would "taking target vertices" also be a natural transformation?

> CTfS §4.3.1; context: [[Map of Content]], [[Natural Transformation]].

> Sources: CTfS, Exercise 4.3.1.11.

> [!solution] 4.3.1.11
> - **a.** and b. $\mathrm{src} : \mathrm{Ar} \Rightarrow \mathrm{Ve}$, whose component at a graph $G$ is its source function $\mathrm{src}_G : A_G \to V_G$. Naturality for a graph homomorphism $h = (h_0, h_1)$ is $\mathrm{src}_{G'} \circ h_1 = h_0 \circ \mathrm{src}_G$, exactly the defining condition of a graph homomorphism.
> - **c.** Yes, by the other half of the definition: $\mathrm{tgt} : \mathrm{Ar} \Rightarrow \mathrm{Ve}$. In fact, by the [[Yoneda Lemma]] these are the only two natural transformations $\mathrm{Ar} \Rightarrow \mathrm{Ve}$. $\mathrm{Ar}$ and $\mathrm{Ve}$ are represented by the one-arrow graph and the one-vertex graph, and there are exactly two maps from the one-vertex graph to the one-arrow graph ([[Natural Transformation]], [[Representable Functor]]).

^solution-43111

## Exercise 4.3.2.13

A finite state machine on alphabet $\Sigma$ is a functor $\mathcal M \to \mathbf{Set}$ with $\mathcal M = \mathrm{List}(\Sigma)$. What kinds of changes of state machines are made by natural isomorphisms?

> CTfS §4.3.2; context: [[Finite State Machine]], [[Map of Content]], [[Natural Transformation]].

> Sources: CTfS, Exercise 4.3.2.13.

> [!solution] 4.3.2.13
> Renamings of states. A natural isomorphism $\alpha : X \cong Y$ is a bijection between the state sets that commutes with every input letter, $\alpha(\sigma \cdot s) = \sigma \cdot \alpha(s)$. So $Y$ is $X$ with its states relabelled, and the transition tables are the same up to the relabelling. Nothing observable about the machine's behaviour changes ([[Finite State Machine]], [[Natural Transformation]]).

^solution-43213

## Exercise 4.3.3.3

Recall set-indexed sets (Definition 2.7.6.12). Given a set $A$, come up with a schema $\mathcal A$ whose instances are $A$-indexed sets. Is the notion of morphism between instances (natural transformations) aligned with the definition of "mapping of $A$-indexed sets"?

> CTfS §4.3.3; context: [[C-Set]], [[Map of Content]].

> Sources: CTfS, Exercise 4.3.3.3.

> [!solution] 4.3.3.3
> Take $\mathcal A = \mathrm{Disc}(A)$, the discrete schema with one object per $a \in A$ and no arrows. An instance assigns a set $S_a$ to each $a$, i.e. an $A$-indexed set. A natural transformation is a family of functions $S_a \to T_a$, with no naturality conditions because there are no non-identity arrows. That is exactly a mapping of $A$-indexed sets, so the notions align ([[Indexed Set]], [[C-Set]], [[Discrete Category]]).

^solution-4333

## Exercise 4.3.3.6

Let $Y_A$ be the graph instance with one arrow $a : v_0 \to v_1$. Let $I$ be the graph of Example 4.3.3.4 (arrows $f : v \to w$, $g, h : w \to x$) and $J$ the graph with arrows $i : q \to r$, $j : r \to s$, $k : s \to r$, $l : s \to t$ and an isolated vertex $u$.

- **a.** How many natural transformations $Y_A \Rightarrow I$ are there?
- **b.** How many $Y_A \Rightarrow J$?
- **c.** Any conjecture about natural transformations $Y_A \Rightarrow X$ for arbitrary graphs $X$?

> CTfS §4.3.3; context: [[C-Set]], [[Map of Content]], [[Representable Functor]].

> Sources: CTfS, Exercise 4.3.3.6.

> [!solution] 4.3.3.6
> - **a.** $3$: a graph homomorphism out of $Y_A$ is determined by where the arrow $a$ goes (its endpoints are then forced), and $I$ has 3 arrows.
> - **b.** $4$, the arrows $i, j, k, l$.
> - **c.** $\mathrm{Hom}(Y_A, X) \cong \mathrm{Arrow}(X)$ naturally in $X$. $Y_A$ is the [[Representable Functor|representable]] graph $\mathcal C(A, -)$ on the "arrow" object, and this is the [[Yoneda Lemma]]. Likewise maps from the one-vertex graph pick out vertices ([[C-Set]]).

^solution-4336

## Exercise 4.3.4.5

Let $\mathbf{Fin}$ be the category of finite sets and functions, and $\mathcal S$ the full subcategory on the sets $\underline n = \{1, \dots, n\}$. For every $X \in \mathbf{Fin}$ there is an isomorphism $p_X : X \to \underline n$ for a unique $n$. Find an equivalence of categories $\mathbf{Fin} \simeq \mathcal S$.

> CTfS §4.3.4; context: [[Category of Finite Sets]], [[Map of Content]].

> Sources: CTfS, Exercise 4.3.4.5.

> [!solution] 4.3.4.5
> Choose $p_X$ for each $X$ (with $p_{\underline n} = \mathrm{id}$). Define $F : \mathbf{Fin} \to \mathcal S$ by $F(X) = \underline{|X|}$ and $F(f : X \to Y) = p_Y \circ f \circ p_X^{-1}$. It is a functor: $F(g \circ f) = p_Z g p_Y^{-1} p_Y f p_X^{-1} = F(g) F(f)$. Let $G : \mathcal S \hookrightarrow \mathbf{Fin}$ be the inclusion. Then $F G = \mathrm{id}_{\mathcal S}$, and $p : \mathrm{id}_{\mathbf{Fin}} \Rightarrow G F$ with components $p_X$ is a natural isomorphism, since naturality is $p_Y \circ f = F(f) \circ p_X$ by definition. So $F$ and $G$ form an equivalence, and $\mathcal S$ is a [[Skeleton]] of $\mathbf{Fin}$ ([[Category of Finite Sets]], [[Equivalence of Categories]]).

^solution-4345

## Exercise 4.3.4.13

Let $\mathbf 1$, $\mathbf 2$ be the discrete categories on one and two objects. There is only one functor $\mathbf 2 \to \mathbf 1$. (a) Is it full? (b) Is it faithful?

> CTfS §4.3.4; context: [[Full and Faithful Functor]], [[Map of Content]].

> Sources: CTfS, Exercise 4.3.4.13.

> [!solution] 4.3.4.13
> - **a.** Not full: $\mathrm{Hom}_{\mathbf 2}(a, b) = \varnothing$ cannot map onto $\mathrm{Hom}_{\mathbf 1}(\ast, \ast) = \{\mathrm{id}\}$.
> - **b.** Faithful: each hom-set of $\mathbf 2$ has at most one element, so each map on hom-sets is injective ([[Full and Faithful Functor]]).

^solution-43413

## Exercise 4.3.4.14

Let $\mathbf 0$ be the empty category and $F : \mathbf 0 \to \mathcal C$ the unique functor. For general $\mathcal C$, is $F$ (a) full, (b) faithful, (c) an equivalence?

> CTfS §4.3.4; context: [[Full and Faithful Functor]], [[Map of Content]].

> Sources: CTfS, Exercise 4.3.4.14.

> [!solution] 4.3.4.14
> - **a.** and b. Yes, vacuously: there are no pairs of objects in $\mathbf 0$ to check.
> - **c.** Only if $\mathcal C$ is empty. An equivalence is essentially surjective, and no object of a nonempty $\mathcal C$ is isomorphic to an object in the image. This shows that "fully faithful" alone does not give an equivalence ([[Full and Faithful Functor]], [[Equivalence of Categories]]).

^solution-43414

## Exercise 4.3.4.16

Let $\mathbb Z_2$ be the group with two elements, as a one-object category. Are there any fully faithful functors $\mathbb Z_2 \to \mathbf 1$?

> CTfS §4.3.4; context: [[Full and Faithful Functor]], [[Map of Content]].

> Sources: CTfS, Exercise 4.3.4.16.

> [!solution] 4.3.4.16
> No. The unique functor sends both morphisms $\mathrm{id}, \sigma$ to $\mathrm{id}_\ast$, so it is full but not faithful. Hence $\mathbb Z_2 \not\simeq \mathbf 1$, although both have one object ([[Full and Faithful Functor]]).

^solution-43416

## Exercise 4.4.1.5

Consider the schema $[2]$ ($0 \xrightarrow{f_1} 1 \xrightarrow{f_2} 2$) and the schema $\mathcal C$ with arrows $g : a \to b$, $h : b \to c$, $i : a \to c$, but *without* the PED $[g, h] \simeq [i]$.

- **a.** How many schema morphisms $[2] \to \mathcal C$ send $0$ to $a$?
- **b.** How many schema morphisms $\mathcal C \to [2]$ send $a$ to $0$?

> CTfS §4.4.1; context: [[Categories and Schemas are Equivalent]], [[Map of Content]].

> Sources: CTfS, Exercise 4.4.1.5.

> [!solution] 4.4.1.5
> - **a.** $8$. Choose where $1$ goes and a path for $f_1$, then where $2$ goes and a path for $f_2$. The paths from $a$ are $\mathrm{id}_a$, $g$, $gh$, $i$; from $b$ they are $\mathrm{id}_b$, $h$; from $c$ only $\mathrm{id}_c$.
> - $1 \mapsto a$ ($f_1 \mapsto \mathrm{id}_a$): then $f_2$ is any of the 4 paths from $a$. That gives 4.
> - $1 \mapsto b$ ($f_1 \mapsto g$): then $f_2 \mapsto \mathrm{id}_b$ or $h$. That gives 2.
> - $1 \mapsto c$ ($f_1 \mapsto gh$ or $i$): then $f_2 \mapsto \mathrm{id}_c$. That gives 2.
>
> - **b.** $6$. $[2]$ is a preorder, so a morphism is determined by the images $\beta, \gamma$ of $b, c$ with $0 \leq \beta \leq \gamma$. The pairs are $(0,0), (0,1), (0,2), (1,1), (1,2), (2,2)$, and $i$ is forced to the unique path $0 \to \gamma$.
>
> See [[Categories and Schemas are Equivalent]].

^solution-4415

## Exercise 4.4.1.6

Let $L_n$ be the schema $\mathrm{Loop}$ (one vertex $s$, one arrow $f$) with the PED $f^{n+1} \simeq f^n$, and let $\mathbf 1$ be the schema with one vertex and no arrows. (a) Is $\mathbf 1 \cong L_1$ in $\mathbf{Sch}$? (b) Is it isomorphic to any other $L_n$?

> CTfS §4.4.1; context: [[Categories and Schemas are Equivalent]], [[Map of Content]].

> Sources: CTfS, Exercise 4.4.1.6.

> [!solution] 4.4.1.6
> - **a.** No. $L_1$ presents the monoid $\{\mathrm{id}, f\}$ with $f^2 = f$, which has two morphisms, while $\mathbf 1$ presents the terminal category with one.
> - **b.** Yes, $L_0$: its PED is $f \simeq \mathrm{id}$, so it presents the terminal category, and the schema morphisms $f \mapsto$ (empty path) and back are mutually inverse up to path equivalence. For $n \geq 1$, $L_n$ has $n + 1$ morphisms ([[Categories and Schemas are Equivalent]]).

^solution-4416

## Exercise 4.4.1.7

With $L_n$ as in Exercise 4.4.1.6: what is (a) $|\mathrm{Hom}_{\mathbf{Sch}}(L_3, L_5)|$, (b) $|\mathrm{Hom}_{\mathbf{Sch}}(L_5, L_3)|$? (Hint: $|\mathrm{Hom}_{\mathbf{Sch}}(L_4, L_9)| = 8$.)

> CTfS §4.4.1; context: [[Categories and Schemas are Equivalent]], [[Map of Content]], [[Start Here]].

> Sources: CTfS, Exercise 4.4.1.7.

> [!solution] 4.4.1.7
> A schema morphism $L_m \to L_n$ sends $f$ to a path $f^k$, taken up to path equivalence in $L_n$, where $f^a \simeq f^b$ iff $a = b$ or $a, b \geq n$. So $k \in \{0, \dots, n\}$. It must send the PED to a PED: $f^{k(m+1)} \simeq f^{km}$ in $L_n$. This holds iff $k = 0$ or $km \geq n$.
>
> - **a.** $m = 3$, $n = 5$: $k = 0$ or $3k \geq 5$, i.e. $k \in \{0, 2, 3, 4, 5\}$, giving $5$.
> - **b.** $m = 5$, $n = 3$: $k = 0$ or $5k \geq 3$, i.e. $k \in \{0, 1, 2, 3\}$, giving $4$.
>
> Check against the hint: $m = 4$, $n = 9$ gives $k \in \{0\} \cup \{3, \dots, 9\}$, which is 8 ✓. See [[Categories and Schemas are Equivalent]].

^solution-4417

## Exercise 4.5.1.4

Consider $(\mathbb N, \leq)$ and $(\mathbb N, \mid)$ (divisibility: $a \mid b$ iff $a n = b$ for some $n \in \mathbb N$), and their product order $(X, \preceq) = (\mathbb N, \leq) \times (\mathbb N, \mid)$. Which are true: $(2, 4) \preceq (3, 4)$? $(2, 4) \preceq (3, 5)$? $(2, 4) \preceq (8, 0)$? $(2, 4) \preceq (0, 0)$?

> CTfS §4.5.1; context: [[Divisibility Order]], [[Map of Content]].

> Sources: CTfS, Exercise 4.5.1.4.

> [!solution] 4.5.1.4
> In the product order both coordinates must be related.
> - $(2, 4) \preceq (3, 4)$: true ($2 \leq 3$ and $4 \mid 4$).
> - $(2, 4) \preceq (3, 5)$: false ($4 \nmid 5$).
> - $(2, 4) \preceq (8, 0)$: true ($2 \leq 8$, and $4 \mid 0$ since $4 \cdot 0 = 0$).
> - $(2, 4) \preceq (0, 0)$: false ($2 \not\leq 0$).
>
> See [[Divisibility Order]], [[Product Preorder]].

^solution-4514

## Exercise 4.5.1.15

Let $f : \mathbb R \to \mathbb R$ be a function, e.g. $f(x) = x + 7$. Its graph is a curve in $\mathbb R^2 = \mathbb R \times \mathbb R$, understood as a function $F : \mathbb R \to \mathbb R^2$.

- **a.** Given $x \in \mathbb R$, what are the coordinates of $F(x)$?
- **b.** Obtain $F$ using the universal property of products.

> CTfS §4.5.1; context: [[Map of Content]], [[Product]].

> Sources: CTfS, Exercise 4.5.1.15.

> [!solution] 4.5.1.15
> - **a.** $F(x) = (x, f(x))$, e.g. $(x, x + 7)$.
> - **b.** $F = \langle \mathrm{id}_{\mathbb R}, f \rangle$ is the unique map with $\pi_1 \circ F = \mathrm{id}$ and $\pi_2 \circ F = f$ ([[Product]]).

^solution-45115

## Exercise 4.5.2.5

Let $f : A \to A$ in a category $\mathcal C$. Consider the two diagrams: the infinite chain $A \xrightarrow{f} A \xrightarrow{f} A \xrightarrow{f} \cdots$, and the single loop $f$ at $A$.

- **a.** Should these have the same indexing category?
- **b.** If so, what allows the pictures to look different?
- **c.** If not, what coincidence makes them look so alike?

> CTfS §4.5.2; context: [[Diagram]], [[Map of Content]].

> Sources: CTfS, Exercise 4.5.2.5.

> [!solution] 4.5.2.5
> - **a.** No. The chain is indexed by the linear order $[\mathbb N] = (0 \to 1 \to 2 \to \cdots)$, with infinitely many objects and at most one arrow between any two. The loop is indexed by the monoid $\mathbb N$ (the schema $\mathrm{Loop}$), with one object and arrows $f^n$.
> - **c.** The coincidence is that both diagrams send every generating arrow to the same $f$ and every object to $A$. There is a functor $[\mathbb N] \to \mathbb N$ (all objects ↦ the one object, $i \to j$ ↦ $f^{j-i}$), and the chain diagram factors through it. Their limits and colimits differ: the colimit of the chain is a sequential colimit ("where the iteration of $f$ ends up"), while the colimit of the loop is the coequalizer of $f$ and $\mathrm{id}$, the orbit set. See [[Diagram]].

^solution-4525

## Exercise 4.5.2.9

Let $\mathcal C_0 = \mathbf 0$ be the empty category and $\mathcal C_{n+1} = (\mathcal C_n)^{\triangleleft}$. Draw $\mathcal C_4$.

> CTfS §4.5.2; context: [[Cone Category]], [[Map of Content]], [[Simplex Category]].

> Sources: CTfS, Exercise 4.5.2.9.

> [!solution] 4.5.2.9
> Each cone adds a new initial object below everything. $\mathcal C_1 = [0]$ (a point), $\mathcal C_2 = [1]$, $\mathcal C_3 = [2]$, and $\mathcal C_4 = [3]$: the linear order $\bullet \to \bullet \to \bullet \to \bullet$ with all composites, i.e. 4 objects and $\binom{4}{2} = 6$ non-identity arrows. The newest cone point is the bottom $0$ ([[Cone Category]], [[Simplex Category]]).

^solution-4529

## Exercise 4.5.2.10

Let $\mathcal C$ be the graph indexing schema $A \rightrightarrows V$. What is $\mathcal C^{\triangleleft}$, and how does it compare to the equalizer-like shape (4.18)?

> CTfS §4.5.2; context: [[Cone Category]], [[Map of Content]].

> Sources: CTfS, Exercise 4.5.2.10.

> [!solution] 4.5.2.10
> $\mathcal C^{\triangleleft}$ has objects $-\infty, A, V$ and arrows $\mathrm{src}, \mathrm{tgt} : A \to V$, $a : -\infty \to A$ and $v : -\infty \to V$ (unique), with the forced equations $a \mathbin{;} \mathrm{src} = v = a \mathbin{;} \mathrm{tgt}$. This is the shape of an *equalizer cone*: a diagram of this shape is an object $Z$ with a map to $A$ that equalizes $\mathrm{src}$ and $\mathrm{tgt}$. It is (4.18) plus the path equation, so limits of graphs are equalizers, i.e. sets of loops ([[Cone Category]], [[Equalizer]]).

^solution-45210

## Exercise 4.5.3.12

Let $M = (\mathrm{List}(\{a, b\}), [\,], \mathbin{+\!\!+})$ be the free monoid on $\{a, b\}$, viewed as a one-object category. (a) Does it have an initial object? (b) A terminal object?

> CTfS §4.5.3; context: [[Map of Content]], [[Terminal Object]].

> Sources: CTfS, Exercise 4.5.3.12.

> [!solution] 4.5.3.12
> Neither. The only object $\bullet$ would be initial iff $\mathrm{Hom}(\bullet, \bullet) = M$ had exactly one element, but $M$ is infinite. The same argument applies to terminal objects. A one-object category has an initial or terminal object only if it is the trivial monoid ([[Initial Object]], [[Terminal Object]]).

^solution-45312

## Exercise 4.5.3.13

Let $K_S$ be the indiscrete category on a set $S$ of objects (exactly one morphism between any two objects). (a) Does $K_S$ have an initial object? (b) A terminal object?

> CTfS §4.5.3; context: [[Codiscrete Category]], [[Map of Content]].

> Sources: CTfS, Exercise 4.5.3.13.

> [!solution] 4.5.3.13
> If $S \neq \varnothing$, every object is both initial and terminal: from any $s$ to any $s'$ there is exactly one morphism. If $S = \varnothing$ there are none. That all objects are initial reflects that they are all uniquely isomorphic, and $K_S \simeq \mathbf 1$ ([[Codiscrete Category]]).

^solution-45313

## Exercise 4.5.3.19

Let $I$ be the graph indexing category.

- **a.** What is $I^{\triangleleft}$?
- **b.** Let $G : I \to \mathbf{Set}$ be the graph of Example 3.3.1.2. Give an example of an object of $\mathbf{Set}_{/G}$ (a cone over $G$).
- **c.** What is the name of the limit of $G$?

> CTfS §4.5.3; context: [[Cone Category]], [[Map of Content]].

> Sources: CTfS, Exercise 4.5.3.19.

> [!solution] 4.5.3.19
> - **a.** See Exercise 4.5.2.10: $-\infty \to A \rightrightarrows V$ with $a \mathbin{;} \mathrm{src} = a \mathbin{;} \mathrm{tgt}$.
> - **b.** A cone is a set $Z$ with $p : Z \to A$ and $q : Z \to V$ such that $\mathrm{src} \circ p = q = \mathrm{tgt} \circ p$. For the graph of Example 3.3.1.2 ($f : v \to w$, $g, h : w \to x$, $i : y \to y$, $j : y \to z$, $k : z \to y$), take $Z = \{\ast, \ast'\}$ with both points mapped to the loop $i$ and to $y$.
> - **c.** The limit is the set of *loops* of $G$, here $\{i\}$: the [[Equalizer]] of $\mathrm{src}$ and $\mathrm{tgt}$. The colimit is the set of connected components ([[Cone Category]], [[Limit]]).

^solution-45319

## Exercise 4.6.2.5

A finite state machine is a functor $F : \mathcal M \to \mathbf{Set}$ from the one-object category $\mathcal M = \mathrm{List}(\{a, b\})$ (two loops $a, b$), recorded by the action table of Example 3.1.3.1. What is the category of elements $\int_{\mathcal M} F$? How does it relate to Figure 3.1?

> CTfS §4.6.2; context: [[Category of Elements]], [[Finite State Machine]], [[Map of Content]].

> Sources: CTfS, Exercise 4.6.2.5.

> [!solution] 4.6.2.5
> Its objects are the states $0, 1, 2$ (pairs $(\bullet, s)$). A morphism $s \to s'$ is a word $w$ with $w \cdot s = s'$, and composition is concatenation. It is generated by the arrows $s \xrightarrow{a} a \cdot s$ and $s \xrightarrow{b} b \cdot s$, which are exactly the arrows drawn in Figure 3.1. So $\int F$ is the category presented by the state diagram, with the equations that hold in the action. The projection $\int F \to \mathcal M$ forgets the states and remembers the letters ([[Category of Elements]], [[Finite State Machine]]).

^solution-4625

## Exercise 4.6.4.3

Let $c, c' \in \mathrm{Ob}(\mathcal C)$, considered as functors $\mathbf 1 \to \mathcal C$. What is the comma category $(c \downarrow c')$ of $\mathbf 1 \xrightarrow{c} \mathcal C \xleftarrow{c'} \mathbf 1$?

> CTfS §4.6.4; context: [[Comma Category]], [[Map of Content]].

> Sources: CTfS, Exercise 4.6.4.3.

> [!solution] 4.6.4.3
> Its objects are triples $(\ast, \ast, f : c \to c')$, i.e. the morphisms $f \in \mathcal C(c, c')$. A morphism $(\ast, \ast, f) \to (\ast, \ast, g)$ consists of identity morphisms in $\mathbf 1$ making the square commute, which forces $f = g$. So $(c \downarrow c')$ is the discrete category on the hom-set $\mathcal C(c, c')$ ([[Comma Category]], [[Discrete Category]]).

^solution-4643
