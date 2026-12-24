---
aliases:
  - "Solutions/DaoFP Chapter 10 Solutions"
items: [exercise]
edges:
  - { to: "[[DaoFP Chapter 6 Exercises]]", type: requires }
  - { to: "[[DaoFP Chapter 9 Exercises]]", type: requires }
  - { to: "[[Adjunction]]", type: requires }
  - { to: "[[Unit and Counit of an Adjunction]]", type: requires }
  - { to: "[[Free-Forgetful Adjunction]]", type: requires }
---

#exercise #solution

Exercises from DaoFP, Chapter 10. Each has its solution under it, folded. Index: [[Map of Content]].

## Exercise 10.3.1

Draw the naturality square of $\phi_{xy} : \mathcal{D}(Lx, y) \to \mathcal{C}(x, Ry)$ in $x$.

> Sources: DaoFP Exercise 10.3.1.

> [!solution] 10.3.1
> For $f : x' \to x$: $\phi_{x',y} \circ (- \circ Lf) = (- \circ f) \circ \phi_{x,y}$ as maps $\mathcal{D}(Lx, y) \to \mathcal{C}(x', Ry)$ — pre-composition with $Lf$ upstairs corresponds to pre-composition with $f$ downstairs. See [[Adjunction]].

^solution-1031

## Exercise 10.3.2

$Lx$ is a representing object for which co-presheaf?

> Sources: DaoFP Exercise 10.3.2.

> [!solution] 10.3.2
> For $y \mapsto \mathcal{C}(x, Ry)$: $\mathcal{D}(Lx, y) \cong \mathcal{C}(x, Ry)$ naturally in $y$. See [[Representable Functor]].

^solution-1032

## Exercise 10.3.3

$Ry$ represents which presheaf?

> Sources: DaoFP Exercise 10.3.3.

> [!solution] 10.3.3
> $x \mapsto \mathcal{D}(Lx, y)$: $\mathcal{C}(x, Ry) \cong \mathcal{D}(Lx, y)$ naturally in $x$.

^solution-1033

## Exercise 10.5.1

Derive the counit of the coproduct adjunction $(+) \dashv \Delta$ and the unit of the product adjunction $\Delta \dashv (\times)$.

> Sources: DaoFP Exercise 10.5.1.

> [!solution] 10.5.1
> Counit of $(+) \dashv \Delta$: substitute $(a, b) := \Delta x = (x, x)$ in $\mathcal{C}(a + b, x) \cong (\mathcal{C} \times \mathcal{C})((a, b), \Delta x)$ and take the identity on the right: $\varepsilon_x = [\mathrm{id}_x, \mathrm{id}_x] : x + x \to x$, the codiagonal. Unit of $\Delta \dashv (\times)$: $\eta_x = \langle \mathrm{id}_x, \mathrm{id}_x \rangle : x \to x \times x$, the diagonal. See [[Unit and Counit of an Adjunction]].

^solution-1051

## Exercise 10.5.2

Given $g : Lx \to y$, produce $x \to Ry$ using $\eta$ and functoriality of $R$.

> Sources: DaoFP Exercise 10.5.2.

> [!solution] 10.5.2
> $x \xrightarrow{\eta_x} R(Lx) \xrightarrow{Rg} Ry$: the mate of $g$ is $Rg \circ \eta_x$.

^solution-1052

## Exercise 10.5.3

Test the first triangle identity for currying: `triangle (L (2, 'a'))`.

> Sources: DaoFP Exercise 10.5.3.

> [!solution] 10.5.3
> #program
>
> `triangle = counit . fmap unit`: `fmap unit (L (2,'a')) = L (R (\r -> L (2, r)), 'a')`, then `counit` applies the function to `'a'`, giving `L (2, 'a')` — the identity, as required.

^solution-1053

## Exercise 10.5.4

How to test the second triangle identity `triangle' = fmap counit . unit :: R r x -> R r x`?

> Sources: DaoFP Exercise 10.5.4.

> [!solution] 10.5.4
> #program
>
> The result is a function, so call it: `let R f = triangle' (R (+1)) in f 5` gives `6`, agreeing with `(+1) 5`. `unit (R g) = R (\r -> L (R g, r))`, and `fmap counit` turns each `L (R g, r)` into `g r`.

^solution-1054

## Exercise 10.9.1

What are the unit and counit of the free-monoid adjunction $F \dashv U$?

> Sources: DaoFP Exercise 10.9.1.

> [!solution] 10.9.1
> Unit $\eta_X : X \to U F X$, $x \mapsto [x]$ (singleton string). Counit $\varepsilon_m : F U m \to m$, evaluating a string of elements of $m$ by multiplying them (`foldr mappend mempty`, i.e. `mconcat`). See [[Free-Forgetful Adjunction]], [[List Monad]].

^solution-1091

## Exercise 10.9.2

Interpret a list of integers with the additive and with the multiplicative monoid.

> Sources: DaoFP Exercise 10.9.2.

> [!solution] 10.9.2
> #program
>
> ```haskell
> import Data.Monoid (Sum(..), Product(..))
> sumL, prodL :: [Int] -> Int
> sumL  = getSum     . foldMap Sum
> prodL = getProduct . foldMap Product
> -- sumL [1,2,3,4] == 10, prodL [1,2,3,4] == 24
> ```
> The same "program" (the list) run by two interpreters. See [[Free Monoid]].

^solution-1092
