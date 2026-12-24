---
aliases:
  - "Solutions/DaoFP Chapter 9 Solutions"
items: [exercise]
edges:
  - { to: "[[DaoFP Chapter 8 Exercises]]", type: requires }
  - { to: "[[Natural Transformation]]", type: requires }
  - { to: "[[Limit]]", type: requires }
  - { to: "[[Colimit]]", type: requires }
  - { to: "[[Yoneda Lemma]]", type: requires }
  - { to: "[[Representable Functor]]", type: requires }
---

#exercise #solution

Exercises from DaoFP, Chapter 9. Each has its solution under it, folded. Index: [[Map of Content]].

## Exercise 9.3.1

Prove naturality of the vertical composite $\gamma = \beta \cdot \alpha$: $\gamma_y \circ Ff = Hf \circ \gamma_x$.

> Sources: DaoFP Exercise 9.3.1.

> [!solution] 9.3.1
> #proof
>
> $\gamma_y \circ Ff = \beta_y \circ \alpha_y \circ Ff = \beta_y \circ Gf \circ \alpha_x = Hf \circ \beta_x \circ \alpha_x = Hf \circ \gamma_x$, using naturality of $\alpha$ then $\beta$. See [[Natural Transformation]].

^solution-931

## Exercise 9.3.2

Implement two versions of the horizontal composition of `safeHead` after `reverse` and compare.

> Sources: DaoFP Exercise 9.3.2.

> [!solution] 9.3.2
> #program
>
> `safeHead . fmap reverse` and `fmap reverse . safeHead`, both of type `[[a]] -> Maybe [a]`; e.g. on `[[1,2],[3]]` both give `Just [2,1]`, on `[]` both give `Nothing`. Equal by naturality of `safeHead`.

^solution-932

## Exercise 9.3.3

Same for `reverse` after `safeHead`: `reverse . fmap safeHead` vs `fmap safeHead . reverse` of type `[[a]] -> [Maybe a]`.

> Sources: DaoFP Exercise 9.3.3.

> [!solution] 9.3.3
> #program
>
> Both send `[[1,2],[],[3]]` to `[Just 3, Nothing, Just 1]`; equal by naturality of `reverse`.

^solution-933

## Exercise 9.5.1

Show the limit of a diagram of shape the [[Walking Arrow]] ($D_1 \xrightarrow{D f} D_2$) has the same elements as $D_1$.

> Sources: DaoFP Exercise 9.5.1.

> [!solution] 9.5.1
> A cone with apex $x$ is $c_1 : x \to D_1$, $c_2 : x \to D_2$ with $c_2 = Df \circ c_1$, so it is determined by $c_1$: $\mathrm{Lim}\,D \cong D_1$ with legs $\mathrm{id}$ and $Df$. Elements $1 \to \mathrm{Lim}\,D$ are elements of $D_1$.

^solution-951

## Exercise 9.5.2

Check that `(h q') . q == q'` for `q' x = testBit x 0` (with `q n = even n`, `h q' True = q' 0`, `h q' False = q' 1`).

> Sources: DaoFP Exercise 9.5.2.

> [!solution] 9.5.2
> #program
>
> `q' x` is `True` iff `x` is odd; `h q' (q x)` returns `q' 0 = False` when `x` is even and `q' 1 = True` when odd. Equal for all `x`. See [[Coequalizer]].

^solution-952

## Exercise 9.6.1

Fill the gap in the Yoneda proof when $F a = \varnothing$.

> Sources: DaoFP Exercise 9.6.1.

> [!solution] 9.6.1
> If $F a = \varnothing$ there are no natural transformations $\mathcal{C}(a, -) \Rightarrow F$ either: $\alpha_a : \mathcal{C}(a, a) \to F a$ would have to send $\mathrm{id}_a$ somewhere. Both sides are empty, so the bijection holds. See [[Yoneda Lemma]].

^solution-961

## Exercise 9.6.2

Show that $\alpha_x(h) := (F h)(p)$ is natural in $x$.

> Sources: DaoFP Exercise 9.6.2.

> [!solution] 9.6.2
> #proof
>
> For $f : x \to y$ and $h : a \to x$: $\alpha_y(f \circ h) = F(f \circ h)(p) = F f (F h (p)) = F f(\alpha_x(h))$ by functoriality of $F$; that is $\alpha_y \circ (f \circ -) = Ff \circ \alpha_x$.

^solution-962

## Exercise 9.6.3

Derive $\alpha_x(h) = (Fh)(p)$ from $\alpha_a(\mathrm{id}_a) = p$ and naturality.

> Sources: DaoFP Exercise 9.6.3.

> [!solution] 9.6.3
> #proof
>
> Naturality for $h : a \to x$ applied to $\mathrm{id}_a$: $\alpha_x(\mathcal{C}(a, h)(\mathrm{id}_a)) = F h (\alpha_a(\mathrm{id}_a))$, i.e. $\alpha_x(h) = Fh(p)$ since $\mathcal{C}(a, h)$ is post-composition.

^solution-963

## Exercise 9.8.1

Describe [[Limit|limits]] and [[Colimit|colimits]] as representing objects.

> Sources: DaoFP Exercise 9.8.1.

> [!solution] 9.8.1
> $\mathrm{Lim}\,D$ represents the presheaf $x \mapsto [\mathcal{J}, \mathcal{C}](\Delta_x, D)$ (cones with apex $x$); $\mathrm{Colim}\,D$ represents the co-presheaf $x \mapsto [\mathcal{J}, \mathcal{C}](D, \Delta_x)$ (cocones).

^solution-981

## Exercise 9.8.2

The singleton functor $F(c) = \{c\}$ (on arrows, the unique map between singletons): show $F$ representable iff $\mathcal{C}$ has an [[Initial Object]].

> Sources: DaoFP Exercise 9.8.2.

> [!solution] 9.8.2
> #proof
>
> $F \cong \mathcal{C}(a, -)$ means each $\mathcal{C}(a, c)$ is a singleton, i.e. $a$ is initial; conversely if $0$ is initial, $\mathcal{C}(0, -) \cong F$ naturally.

^solution-982

## Exercise 9.8.3

Implement `Representable` for `data Pair x = Pair x x`.

> Sources: DaoFP Exercise 9.8.3.

> [!solution] 9.8.3
> #program
>
> ```haskell
> instance Representable Pair where
>   type Key Pair = Bool
>   tabulate g = Pair (g True) (g False)
>   index (Pair a b) = \k -> if k then a else b
> ```
> $x \times x \cong x^{\mathbf{2}}$; see [[Representable Functor]].

^solution-983

## Exercise 9.8.4

Is the constant functor to the terminal object representable? Implement `Representable` for `data Unit a = U`.

> Sources: DaoFP Exercise 9.8.4.

> [!solution] 9.8.4
> #program
>
> Yes, by the [[Initial Object]] (`Void`): $\mathcal{C}(0, x) \cong 1$ — "the logarithm of 1 is 0".
> ```haskell
> instance Representable Unit where
>   type Key Unit = Void
>   tabulate _ = U
>   index U = absurd
> ```

^solution-984

## Exercise 9.8.5

The list functor is not representable; can it be considered a sum of representables?

> Sources: DaoFP Exercise 9.8.5.

> [!solution] 9.8.5
> Yes: $[a] \cong \sum_{n \in \mathbb{N}} a^n$, a coproduct of the representables $a^{\underline{n}} = \mathcal{C}(\underline{n}, a)$, one for each length. See [[Representable Functor]], [[Free Monoid]].

^solution-985
