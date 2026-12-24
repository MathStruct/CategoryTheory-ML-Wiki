---
aliases:
  - "Solutions/DaoFP Chapter 12 Solutions"
items: [exercise]
edges:
  - { to: "[[DaoFP Chapter 7 Exercises]]", type: requires }
  - { to: "[[DaoFP Chapter 8 Exercises]]", type: requires }
  - { to: "[[Algebra of an Endofunctor]]", type: requires }
  - { to: "[[Initial Algebra]]", type: requires }
---

#exercise #solution

Exercises from DaoFP, Chapter 12. Each has its solution under it, folded. Index: [[Map of Content]].

## Exercise 12.2.1

Show that `show :: Int -> String` is not an [[Algebra of an Endofunctor|algebra morphism]] from `eval` to `pretty`.

> Sources: DaoFP Exercise 12.2.1.

> [!solution] 12.2.1
> #proof
>
> A morphism must satisfy `show . eval = pretty . fmap show`. On the node `PlusF 2 3 :: ExprF Int`: the left side gives `show (2 + 3) = "5"`, the right side gives `pretty (PlusF "2" "3") = "2 + 3"`. They differ, so the square does not commute.

^solution-1221

## Exercise 12.2.2

For `data FloatF x = Num Float | Op x x` with `addAlg (Num x) = log x; addAlg (Op x y) = x + y` and `mulAlg (Num x) = x; mulAlg (Op x y) = x * y`, argue that `log` is an [[Algebra of an Endofunctor|algebra morphism]] from `mulAlg` to `addAlg`.

> Sources: DaoFP Exercise 12.2.2.

> [!solution] 12.2.2
> #proof
>
> Check `log . mulAlg = addAlg . fmap log` on both constructors. `Num x`: `log (mulAlg (Num x)) = log x` and `addAlg (fmap log (Num x)) = addAlg (Num x) = log x`. `Op x y`: `log (x * y) = log x + log y = addAlg (Op (log x) (log y))`. The square commutes (up to floating-point rounding), so `log` is a morphism $(\mathtt{Float}, \mathtt{mulAlg}) \to (\mathtt{Float}, \mathtt{addAlg})$ — the classical fact that the logarithm turns products into sums.

^solution-1222

## Exercise 12.5.1

Write a test that converts a list of integers to the `Mu` form and sums it with `cataMu` ([[Initial Algebra]]).

> Sources: DaoFP Exercise 12.5.1.

> [!solution] 12.5.1
> #program
>
> ```haskell
> {-# LANGUAGE RankNTypes, ScopedTypeVariables #-}
> data ListF a x = NilF | ConsF a x
> newtype Mu f = Mu (forall a. (f a -> a) -> a)
> cataMu :: (f a -> a) -> Mu f -> a
> cataMu alg (Mu h) = h alg
>
> fromList :: forall a. [a] -> Mu (ListF a)
> fromList as = Mu h
>   where h :: forall x. (ListF a x -> x) -> x
>         h alg = go as where go [] = alg NilF
>                             go (n : ns) = alg (ConsF n (go ns))
>
> sumAlg :: ListF Int Int -> Int
> sumAlg NilF = 0
> sumAlg (ConsF n s) = n + s
>
> test :: Bool
> test = cataMu sumAlg (fromList [1 .. 10]) == 55
> ```

^solution-1251
