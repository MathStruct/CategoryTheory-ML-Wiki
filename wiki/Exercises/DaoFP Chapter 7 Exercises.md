---
aliases:
  - "Solutions/DaoFP Chapter 7 Solutions"
items: [exercise]
edges:
  - { to: "[[DaoFP Chapter 6 Exercises]]", type: requires }
  - { to: "[[Natural Numbers Object]]", type: requires }
  - { to: "[[List]]", type: requires }
---

#exercise #solution

Exercises from DaoFP, Chapter 7. Each has its solution under it, folded. Index: [[Map of Content]].

## Exercise 7.1.1

Implement a function turning a `Nat` into an `Int` using the recursor ([[Natural Numbers Object]]).

> Sources: DaoFP Exercise 7.1.1.

> [!solution] 7.1.1
> #program
>
> ```haskell
> natToInt :: Nat -> Int
> natToInt = rec 0 (+ 1)         -- init = 0, step = successor on Int
> ```

^solution-711

## Exercise 7.1.2

Implement curried addition as a mapping out of $N$ into the function object $N^N$, using `init :: Nat -> Nat` and `step :: (Nat -> Nat) -> (Nat -> Nat)` in the recursor ([[Natural Numbers Object]], [[Exponential Object]]).

> Sources: DaoFP Exercise 7.1.2.

> [!solution] 7.1.2
> #program
>
> ```haskell
> plusC :: Nat -> (Nat -> Nat)
> plusC = rec init step
>   where
>     init = id                  -- 0 + m = m
>     step f = S . f             -- (n+1) + m = S (n + m)
> ```
>
> Here the target of the recursor is the exponential $N^N$; `init` is the element $\mathrm{id} \in N^N$ and `step` post-composes with $S$.

^solution-712

## Exercise 7.2.1

What happens when $a$ is replaced by the terminal object in the definition of a [[List]]?

> Sources: DaoFP Exercise 7.2.1.

> [!solution] 7.2.1
> #annotation
>
> $L_1$ has constructors $\mathsf{Nil} : 1 \to L_1$ and $\mathsf{Cons} : 1 \times L_1 \cong L_1 \to L_1$ — exactly $Z$ and $S$ of the [[Natural Numbers Object]]. A list of units is a natural number in base-one (unary) encoding: its length.

^solution-721

## Exercise 7.2.2

How many mappings $h : L_a \to 1 + a$ are there? Can we get all of them with the list recursor? What about Haskell functions `h :: [a] -> Maybe a`?

> Sources: DaoFP Exercise 7.2.2.

> [!solution] 7.2.2
> #annotation
>
> In $\mathbf{Set}$ there are uncountably many functions $L_a \to 1 + a$ (any assignment of `Nothing` or an element to each list), and only countably many are folds built from finitely describable `init` and `step`, so the recursor does not reach them all — an arbitrary mapping out of a recursive type contains infinite information. Haskell functions `[a] -> Maybe a` that are *parametric* in `a` are far fewer: they can only return `Nothing` or one of the list's elements chosen by position, and each such function (e.g. `safeHead`, `last`, the third element) is a fold.

^solution-722

## Exercise 7.2.3

Implement a function extracting the third element of a [[List]], if it is long enough, with result type `Maybe a`.

> Sources: DaoFP Exercise 7.2.3.

> [!solution] 7.2.3
> #program
>
> ```haskell
> third :: [a] -> Maybe a
> third (_ : _ : x : _) = Just x
> third _               = Nothing
> -- pattern matching is the idiomatic elimination rule; as a fold one would thread a counter
> -- through the accumulator, which is far less readable.
> ```

^solution-723
