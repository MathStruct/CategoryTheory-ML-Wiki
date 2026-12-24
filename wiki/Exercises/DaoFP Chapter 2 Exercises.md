---
aliases:
  - "Solutions/DaoFP Chapter 2 Solutions"
items: [exercise]
edges:
  - { to: "[[Category]]", type: requires }
  - { to: "[[Function Composition]]", type: requires }
  - { to: "[[Hom Functor]]", type: requires }
  - { to: "[[Terminal Object]]", type: requires }
  - { to: "[[Monomorphism]]", type: requires }
  - { to: "[[Epimorphism]]", type: requires }
---

#exercise #solution

Exercises from DaoFP, Chapter 2. Each has its solution under it, folded. Index: [[Map of Content]].

## Exercise 2.1.1

For $f : a \to b$, $g : b \to c$, show $((g \circ f) \circ -) = (g \circ -) \circ (f \circ -)$ as maps on arrows $h : x \to a$.

> Sources: DaoFP Exercise 2.1.1.

> [!solution] 2.1.1
> #proof
>
> Both sides send $h$ to $g \circ (f \circ h) = (g \circ f) \circ h$ by associativity. Post-composition is thus a [[Functor]]: the covariant [[Hom Functor]] $\mathcal{C}(x, -)$.

^solution-211

## Exercise 2.1.2

Convince yourself that the composition of post-compositions is associative.

> Sources: DaoFP Exercise 2.1.2.

> [!solution] 2.1.2
> $(h \circ -) \circ ((g \circ -) \circ (f \circ -))$ and $((h \circ -) \circ (g \circ -)) \circ (f \circ -)$ both send $k$ to $h \circ g \circ f \circ k$, by associativity of $\circ$ in the category. See [[Function Composition]].

^solution-212

## Exercise 2.1.3

Show pre-composition is composable with reversed order: $(- \circ (g \circ f)) = (- \circ f) \circ (- \circ g)$.

> Sources: DaoFP Exercise 2.1.3.

> [!solution] 2.1.3
> #proof
>
> Applied to $h : c \to x$: the right side gives $(h \circ g) \circ f$, the left $h \circ (g \circ f)$; equal by associativity. Pre-composition is a [[Contravariant Functor]] — the contravariant [[Hom Functor]] $\mathcal{C}(-, x)$.

^solution-213

## Exercise 2.3.1

What does $(\mathrm{id}_a \circ -)$ do to arrows terminating in $a$? What does $(- \circ \mathrm{id}_a)$ do to arrows originating from $a$?

> Sources: DaoFP Exercise 2.3.1.

> [!solution] 2.3.1
> Nothing: $\mathrm{id}_a \circ h = h$ and $k \circ \mathrm{id}_a = k$ by the identity laws. See [[Identity Function]], [[Category]].

^solution-231

## Exercise 2.4.1

Show that any arrow from the [[Terminal Object]] is a [[Monomorphism]].

> Sources: DaoFP Exercise 2.4.1.

> [!solution] 2.4.1
> #proof
>
> Let $x : 1 \to a$ and $g_1, g_2 : c \to 1$ with $x \circ g_1 = x \circ g_2$. Since $1$ is terminal, $g_1 = g_2 = !_c$ regardless. So $x$ is mono.

^solution-241

## Exercise 2.5.1

Show that any arrow to the [[Terminal Object]] is an [[Epimorphism]].

> Sources: DaoFP Exercise 2.5.1.

> [!solution] 2.5.1
> #proof
>
> Let $! : a \to 1$ and $g_1, g_2 : 1 \to c$ with $g_1 \circ ! = g_2 \circ !$. If $a$ has a [[Global Element]] $s : 1 \to a$ (so $! \circ s = \mathrm{id}_1$, i.e. $s$ is a [[Section and Retraction|section]] of $!$), then $g_1 = g_1 \circ ! \circ s = g_2 \circ ! \circ s = g_2$, so $!$ is epi. This is the intended reading (in $\mathbf{Set}$: every nonempty set surjects onto the point). Caveat: for $a = \varnothing$ the map $\varnothing \to 1$ is *not* epi in $\mathbf{Set}$, since the two maps $1 \to \underline{2}$ agree on $\varnothing$ — so the statement needs $a$ to have an element.

^solution-251
