---
aliases:
  - "Solutions/DaoFP Chapter 8 Solutions"
items: [exercise]
edges:
  - { to: "[[DaoFP Chapter 5 Exercises]]", type: requires }
  - { to: "[[Functor]]", type: requires }
  - { to: "[[Bifunctor]]", type: requires }
  - { to: "[[Contravariant Functor]]", type: requires }
---

#exercise #solution

Exercises from DaoFP, Chapter 8. Each has its solution under it, folded. Index: [[Map of Content]].

## Exercise 8.2.1

Describe a functor out of the [[Walking Arrow]] category $a \xrightarrow{f} b$.

> Sources: DaoFP Exercise 8.2.1.

> [!solution] 8.2.1
> It picks two objects $F(a), F(b)$ and an arrow $F(f) : F(a) \to F(b)$ (identities go to identities). Functors $\underline{\mathbf{2}} \to \mathcal{C}$ *are* the arrows of $\mathcal{C}$.

^solution-821

## Exercise 8.2.2

Show a functor from the "walking iso" ($a \rightleftarrows b$ with $g \circ f = \mathrm{id}_a$, $f \circ g = \mathrm{id}_b$) picks an isomorphism.

> Sources: DaoFP Exercise 8.2.2.

> [!solution] 8.2.2
> $F(g) \circ F(f) = F(g \circ f) = F(\mathrm{id}_a) = \mathrm{id}_{F a}$ and likewise $F(f) \circ F(g) = \mathrm{id}_{Fb}$, so $F(f)$ is an [[Isomorphism]] with inverse $F(g)$.

^solution-822

## Exercise 8.3.1

Show `data WithInt a = WithInt a Int` is a [[Functor]].

> Sources: DaoFP Exercise 8.3.1.

> [!solution] 8.3.1
> #program
>
> ```haskell
> instance Functor WithInt where
>   fmap f (WithInt a n) = WithInt (f a) n
> ```
> `fmap id = id` and `fmap (g . f) = fmap g . fmap f` hold since `n` is untouched.

^solution-831

## Exercise 8.3.2

Show `Identity` is a `Functor`.

> Sources: DaoFP Exercise 8.3.2.

> [!solution] 8.3.2
> #program
>
> ```haskell
> newtype Identity a = Identity a
> instance Functor Identity where
>   fmap f (Identity a) = Identity (f a)
> ```

^solution-832

## Exercise 8.3.3

Show `Constant c` is a `Functor` (in its second argument).

> Sources: DaoFP Exercise 8.3.3.

> [!solution] 8.3.3
> #program
>
> ```haskell
> data Constant c a = Constant c
> instance Functor (Constant c) where
>   fmap _ (Constant c) = Constant c
> ```
> It is the [[Constant Functor]] $\Delta_c$: every arrow goes to the identity on $c$.

^solution-833

## Exercise 8.3.4

Show `data MoreThanA a b = More a (Maybe b)` is a [[Bifunctor]].

> Sources: DaoFP Exercise 8.3.4.

> [!solution] 8.3.4
> #program
>
> ```haskell
> instance Bifunctor MoreThanA where
>   bimap g h (More a mb) = More (g a) (fmap h mb)
> ```

^solution-834

## Exercise 8.5.1

Define the composition of a `Functor` after a `Contravariant` functor.

> Sources: DaoFP Exercise 8.5.1.

> [!solution] 8.5.1
> #program
>
> The composite is contravariant:
> ```haskell
> instance (Functor g, Contravariant f) => Contravariant (Compose g f) where
>   contramap h (Compose gfa) = Compose (fmap (contramap h) gfa)
> ```
> See [[Contravariant Functor]].

^solution-851
