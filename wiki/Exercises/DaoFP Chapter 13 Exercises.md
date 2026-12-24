---
aliases:
  - "Solutions/DaoFP Chapter 13 Solutions"
items: [exercise]
edges:
  - { to: "[[DaoFP Chapter 12 Exercises]]", type: requires }
  - { to: "[[Terminal Coalgebra]]", type: requires }
  - { to: "[[Initial Algebra]]", type: requires }
---

#exercise #solution

Exercises from DaoFP, Chapter 13. Each has its solution under it, folded. Index: [[Map of Content]].

## Exercise 13.2.1

Lambek's lemma for coalgebras: show that the structure map $\tau : t \to F t$ of the [[Terminal Coalgebra]] is an isomorphism.

> Sources: DaoFP Exercise 13.2.1.

> [!solution] 13.2.1
> #proof
>
> $(F t, F \tau)$ is a coalgebra, so terminality gives a unique coalgebra morphism $h : F t \to t$, i.e. $\tau \circ h = F h \circ F \tau$. Pasting this square with the (trivially commuting) square of $\tau$ shows $h \circ \tau : t \to t$ is a coalgebra morphism $(t, \tau) \to (t, \tau)$; so is $\mathrm{id}_t$; by uniqueness $h \circ \tau = \mathrm{id}_t$. Then $\tau \circ h = F h \circ F \tau = F(h \circ \tau) = \mathrm{id}_{F t}$. Hence $\tau^{-1} = h$ and $F t \cong t$.

^solution-1321

## Exercise 13.2.2

For the identity functor on $\mathbf{Set}$, show every object is a fixed point, $\varnothing$ is the least and $1$ the greatest fixed point ([[Initial Algebra]], [[Terminal Coalgebra]]).

> Sources: DaoFP Exercise 13.2.2.

> [!solution] 13.2.2
> #proof
>
> $\mathrm{Id}(X) = X$ for every $X$, so every set is a fixed point. The least fixed point must have an arrow to every fixed point: only $\varnothing$ has a (unique) map to every set. The greatest fixed point must receive an arrow from every fixed point: only the singleton $1$ receives a (unique) map from every set. (Any nonempty set receives maps from all sets, but not uniquely; the terminal one is $1$.)

^solution-1322

## Exercise 13.2.3

Show that $\varnothing$ carries the [[Initial Algebra]] of the identity functor on $\mathbf{Set}$, and $1$ its [[Terminal Coalgebra]].

> Sources: DaoFP Exercise 13.2.3.

> [!solution] 13.2.3
> #proof
>
> $(\varnothing, \mathrm{id}_\varnothing)$ is an $\mathrm{Id}$-algebra. For any algebra $(a, \alpha : a \to a)$ the unique function $¡ : \varnothing \to a$ satisfies $¡ \circ \mathrm{id} = \alpha \circ ¡$ (both sides are the empty function), so it is an algebra morphism, and it is the only one. Dually, $(1, \mathrm{id}_1)$ is a coalgebra and for any $(a, \alpha)$ the unique $! : a \to 1$ satisfies $\mathrm{id}_1 \circ ! = ! \circ \alpha$ (both are the unique map $a \to 1$), so it is the unique coalgebra morphism. This is the "impedance mismatch": $\mu \mathrm{Id} = \varnothing \subsetneq 1 = \nu \mathrm{Id}$.

^solution-1323
