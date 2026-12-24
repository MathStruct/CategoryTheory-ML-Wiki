---
aliases:
  - "Solutions/DaoFP Chapter 4 Solutions"
items: [exercise]
edges:
  - { to: "[[DaoFP Chapter 3 Exercises]]", type: requires }
  - { to: "[[Sum Type]]", type: requires }
  - { to: "[[Initial Object]]", type: requires }
---

#exercise #solution

Exercises from DaoFP, Chapter 4. Each has its solution under it, folded. Index: [[Map of Content]].

## Exercise 4.1.1

Write the implementations of the three other functions `Bool -> Bool` (besides `not`). ([[Sum Type]], [[Booleans]])

> Sources: DaoFP Exercise 4.1.1.

> [!solution] 4.1.1
> #program
>
> A function out of `Bool` is a pair of elements of the target; the four pairs of booleans give four functions:
>
> ```haskell
> idB, constTrue, constFalse, notB :: Bool -> Bool
> idB b        = if b then True  else False    -- (True, False)
> constTrue b  = if b then True  else True     -- (True, True)
> constFalse b = if b then False else False    -- (False, False)
> notB b       = if b then False else True     -- (False, True)
> ```

^solution-411

## Exercise 4.4.1

Implement in Haskell the two functions forming the isomorphism `Either a Void ≅ a` ([[Sum Type]], [[Initial Object]]).

> Sources: DaoFP Exercise 4.4.1.

> [!solution] 4.4.1
> #program
>
> ```haskell
> import Data.Void (Void, absurd)
> f :: Either a Void -> a
> f (Left a)  = a
> f (Right v) = absurd v          -- unreachable: Void has no terms
>
> f_1 :: a -> Either a Void
> f_1 = Left
> ```
>
> `f . f_1 = id` by the computation rule; `f_1 . f = id` because the `Right` case never occurs. Categorically: arrows out of $a + 0$ are pairs $(x, \text{¡})$ with $\text{¡}$ unique, hence in natural bijection with arrows out of $a$.

^solution-441

## Exercise 4.4.2

Show that the bijection $\beta_x : \mathcal{C}(a + b, x) \to \mathcal{C}(b + a, x)$, $h = [f, g] \mapsto h' = [g, f]$, is natural ([[Sum Type]], [[Natural Transformation]]).

> Sources: DaoFP Exercise 4.4.2.

> [!solution] 4.4.2
> #proof
>
> Change focus along $k : x \to y$. Post-composing $h = [f, g]$ with $k$ gives $k \circ h = [k \circ f, k \circ g]$ (by uniqueness of copairing); applying $\beta_y$ yields $[k \circ g, k \circ f]$. Alternatively apply $\beta_x$ first, getting $[g, f]$, then post-compose: $k \circ [g, f] = [k \circ g, k \circ f]$. Both routes agree, so $\beta$ is natural; by the [[Yoneda Lemma]] $a + b \cong b + a$.

^solution-442

## Exercise 4.4.3

Implement the function witnessing `Either a b ≅ Either b a`; note it is its own inverse ([[Sum Type]]).

> Sources: DaoFP Exercise 4.4.3.

> [!solution] 4.4.3
> #program
>
> ```haskell
> swapE :: Either a b -> Either b a
> swapE (Left a)  = Right a
> swapE (Right b) = Left b
> -- swapE . swapE = id, so swapE is an involution (point-free: swapE = either Right Left)
> ```

^solution-443

## Exercise 4.4.4

Show that functoriality of the sum preserves composition: for $g : b \to b'$ and $g' : b' \to b''$, applying $g' \circ g$ equals applying $g$ (to get $a + b \to a + b'$) and then $g'$ ([[Sum Type]], [[Functor]]).

> Sources: DaoFP Exercise 4.4.4.

> [!solution] 4.4.4
> #proof
>
> The lifted arrows are $\langle \mathrm{id}, g \rangle = [\mathsf{Left}, \mathsf{Right} \circ g]$ and $\langle \mathrm{id}, g' \rangle = [\mathsf{Left}, \mathsf{Right} \circ g']$. Their composite, precomposed with the injections, gives $\mathsf{Left} \mapsto \mathsf{Left}$ and $\mathsf{Right} \mapsto \mathsf{Right} \circ g' \circ g$; so does $\langle \mathrm{id}, g' \circ g \rangle$. By uniqueness of the copairing they are equal. In Haskell: `bimap id g' . bimap id g = bimap id (g' . g)`, checked on both constructors.

^solution-444

## Exercise 4.4.5

Show that functoriality of the sum preserves identity: $\langle \mathrm{id}_a, \mathrm{id}_b \rangle = \mathrm{id}_{a+b}$ ([[Sum Type]]).

> Sources: DaoFP Exercise 4.4.5.

> [!solution] 4.4.5
> #proof
>
> $\langle \mathrm{id}, \mathrm{id} \rangle = [\mathsf{Left} \circ \mathrm{id}, \mathsf{Right} \circ \mathrm{id}] = [\mathsf{Left}, \mathsf{Right}]$, and $\mathrm{id}_{a+b}$ also satisfies $\mathrm{id} \circ \mathsf{Left} = \mathsf{Left}$, $\mathrm{id} \circ \mathsf{Right} = \mathsf{Right}$; uniqueness of copairing gives equality. (Same as [[7S Chapter 6 Exercises#Exercise 6.17|7S Exercise 6.17]] (4).)

^solution-445
