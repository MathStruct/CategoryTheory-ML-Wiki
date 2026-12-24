---
aliases:
  - "Solutions/DaoFP Chapter 3 Solutions"
items: [exercise]
edges:
  - { to: "[[DaoFP Chapter 2 Exercises]]", type: requires }
  - { to: "[[Isomorphism]]", type: requires }
  - { to: "[[Terminal Object]]", type: requires }
  - { to: "[[Natural Transformation]]", type: requires }
---

#exercise #solution

Exercises from DaoFP, Chapter 3. Each has its solution under it, folded. Index: [[Map of Content]].

## Exercise 3.1.1

Argue that there is a bijection between arrows *outgoing* from two isomorphic objects.

> Sources: DaoFP Exercise 3.1.1.

> [!solution] 3.1.1
> For $f : a \cong b$, pre-composition $(- \circ f) : \mathcal{C}(b, x) \to \mathcal{C}(a, x)$ has inverse $(- \circ f^{-1})$, since $(h \circ f) \circ f^{-1} = h$ and $(k \circ f^{-1}) \circ f = k$. See [[Isomorphism]].

^solution-311

## Exercise 3.1.2

Show every object is isomorphic to itself.

> Sources: DaoFP Exercise 3.1.2.

> [!solution] 3.1.2
> $\mathrm{id}_a$ is its own inverse: $\mathrm{id}_a \circ \mathrm{id}_a = \mathrm{id}_a$.

^solution-312

## Exercise 3.1.3

If there are two terminal objects, show they are isomorphic.

> Sources: DaoFP Exercise 3.1.3.

> [!solution] 3.1.3
> #proof
>
> Let $1, 1'$ be terminal with unique $a : 1 \to 1'$, $b : 1' \to 1$. Then $b \circ a : 1 \to 1$ is an arrow into the terminal $1$, hence equals $\mathrm{id}_1$; likewise $a \circ b = \mathrm{id}_{1'}$. See [[Terminal Object]].

^solution-313

## Exercise 3.1.4

Show the isomorphism of the previous exercise is unique.

> Sources: DaoFP Exercise 3.1.4.

> [!solution] 3.1.4
> #proof
>
> Any isomorphism $1 \to 1'$ is an arrow into a terminal object, of which there is exactly one. "Unique up to unique isomorphism."

^solution-314

## Exercise 3.2.1

Show that both sides of the naturality condition $(- \circ f^{-1}) \circ (g \circ -) = (g \circ -) \circ (- \circ f^{-1})$, acting on $h : a \to x$, reduce to $g \circ h \circ f^{-1} : b \to y$.

> Sources: DaoFP Exercise 3.2.1.

> [!solution] 3.2.1
> Left: $(g \circ h) \circ f^{-1}$; right: $g \circ (h \circ f^{-1})$; equal by associativity — the naturality is automatic here. See [[Isomorphism]], [[Natural Transformation]].

^solution-321

## Exercise 3.3.1

Given a natural family of bijections $\beta_x : \mathcal{C}(a, x) \to \mathcal{C}(b, x)$ (with $(g \circ -) \circ \beta_x = \beta_y \circ (g \circ -)$), recover $f^{-1}$ using the identity trick.

> Sources: DaoFP Exercise 3.3.1.

> [!solution] 3.3.1
> #proof
>
> Set $f^{-1} := \beta_a(\mathrm{id}_a) : b \to a$. Naturality with $x = a$, $h = \mathrm{id}_a$, $g : a \to y$ gives $\beta_y(g) = \beta_y(g \circ \mathrm{id}_a) = g \circ \beta_a(\mathrm{id}_a) = g \circ f^{-1}$, so $\beta_y = (- \circ f^{-1})$ ([[DaoFP Chapter 3 Exercises#Exercise 3.3.2|DaoFP Exercise 3.3.2]]); with $f := \beta_b^{-1}(\mathrm{id}_b)$ one checks the two are inverse. See [[Isomorphism]], [[Yoneda Lemma]].

^solution-331

## Exercise 3.3.2

Using $f^{-1}$ from the previous exercise, evaluate $\beta_y(g)$ for $g : a \to y$.

> Sources: DaoFP Exercise 3.3.2.

> [!solution] 3.3.2
> $\beta_y(g) = g \circ f^{-1}$: the whole family is determined by its value on $\mathrm{id}_a$.

^solution-332
