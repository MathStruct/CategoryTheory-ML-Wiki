---
aliases:
  - "Solutions/DaoFP Chapter 19 Solutions"
items: [exercise]
edges:
  - { to: "[[DaoFP Chapter 10 Exercises]]", type: requires }
  - { to: "[[DaoFP Chapter 16 Exercises]]", type: requires }
  - { to: "[[DaoFP Chapter 17 Exercises]]", type: requires }
  - { to: "[[Kan Extension]]", type: requires }
  - { to: "[[Codensity Monad]]", type: requires }
  - { to: "[[Day Convolution]]", type: requires }
  - { to: "[[Monoidal Closed Category]]", type: requires }
---

#exercise #solution

Exercises from DaoFP, Chapter 19. Each has its solution under it, folded. Index: [[Map of Content]].

## Exercise 19.1.1

Implement the internal hom for [[Day Convolution]] in Haskell ([[Monoidal Closed Category]]).

> Sources: DaoFP Exercise 19.1.1.

> [!solution] 19.1.1
> #program
>
> From $[G, H]_{\mathrm{Day}}\, a = \int_b [G b, H(a \times b)]$:
> ```haskell
> {-# LANGUAGE RankNTypes #-}
> type DayHom g h a = forall b. g b -> h (a, b)
> ```

^solution-1911

## Exercise 19.1.2

Implement the witnesses of the adjunction $[\mathcal{C}, \mathbf{Set}](F \star G, H) \cong [\mathcal{C}, \mathbf{Set}](F, [G, H]_{\mathrm{Day}})$ ([[Day Convolution]]).

> Sources: DaoFP Exercise 19.1.2.

> [!solution] 19.1.2
> #program
>
> ```haskell
> ltor :: (forall a. Day f g a -> h a) -> (forall a. f a -> DayHom g h a)
> ltor nat fa = \gb -> nat (Day id fa gb)
>
> rtol :: Functor h => (forall a. f a -> DayHom g h a) -> (forall a. Day f g a -> h a)
> rtol nat (Day abx fa gb) = fmap abx (nat fa gb)
> ```
> `ltor` packages `fa` and `gb` into a Day product with the identity combiner; `rtol` applies the curried natural transformation and then maps the combining function over the result.

^solution-1912

## Exercise 19.3.1

Implement the `Functor` instance for `Ran` ([[Kan Extension]]).

> Sources: DaoFP Exercise 19.3.1.

> [!solution] 19.3.1
> #program
>
> ```haskell
> instance Functor (Ran p f) where
>   fmap g (Ran h) = Ran (\k -> h (k . g))     -- k :: b' -> p e, g :: b -> b'
> ```

^solution-1931

## Exercise 19.3.2

Show the factorization $\alpha = \varepsilon \cdot (\sigma \circ R)$ for $\sigma = (\alpha \circ L) \cdot (G \circ \eta)$ in the proof that $L \cong \mathrm{Ran}_R \mathrm{Id}$ ([[Kan Extension]]).

> Sources: DaoFP Exercise 19.3.2.

> [!solution] 19.3.2
> #proof
>
> Whiskering $\sigma$ with $R$: $\sigma \circ R = (\alpha \circ L \circ R) \cdot (G \circ \eta \circ R) : G R \to L R$. Following with the counit $\varepsilon : L R \to \mathrm{Id}$ gives $\varepsilon \cdot (\alpha \circ L R) \cdot (G \circ \eta \circ R)$. By the interchange law, $\varepsilon \cdot (\alpha \circ L R) = \alpha \cdot (G \circ R \varepsilon)$ (slide $\alpha$ past $\varepsilon$: they act on different strings). So we get $\alpha \cdot (G \circ R \varepsilon) \cdot (G \circ \eta R) = \alpha \cdot (G \circ (R\varepsilon \cdot \eta R)) = \alpha \cdot (G \circ \mathrm{id}_R) = \alpha$ by the triangle identity $R \varepsilon \cdot \eta R = \mathrm{id}_R$. In [[String Diagram|string diagrams]]: the zigzag formed by the cup $\eta$ and the cap $\varepsilon$ on the $R$-string is pulled straight.

^solution-1932

## Exercise 19.3.3

Implement the `Functor` instance for [[Codensity Monad|`Codensity`]].

> Sources: DaoFP Exercise 19.3.3.

> [!solution] 19.3.3
> #program
>
> ```haskell
> instance Functor (Codensity f) where
>   fmap g (C h) = C (\k -> h (k . g))
> ```

^solution-1933

## Exercise 19.3.4

Implement the `Applicative` instance for [[Codensity Monad|`Codensity`]].

> Sources: DaoFP Exercise 19.3.4.

> [!solution] 19.3.4
> #program
>
> ```haskell
> instance Applicative (Codensity f) where
>   pure x = C (\k -> k x)
>   C hf <*> C hx = C (\k -> hf (\g -> hx (k . g)))
> ```
> Run the function-producing computation with a continuation that runs the argument computation and feeds `k . g` to it.

^solution-1934

## Exercise 19.4.1

Implement the `Functor` instance for `Lan` ([[Kan Extension]]).

> Sources: DaoFP Exercise 19.4.1.

> [!solution] 19.4.1
> #program
>
> ```haskell
> instance Functor (Lan p f) where
>   fmap g (Lan pe_b fe) = Lan (g . pe_b) fe
> ```

^solution-1941

## Exercise 19.4.2

Implement the [[Comonad]] instance for the density comonad `data Density f c where D :: (f d -> c) -> f d -> Density f c` ($\mathrm{Lan}_F F$, [[Kan Extension]]).

> Sources: DaoFP Exercise 19.4.2.

> [!solution] 19.4.2
> #program
>
> ```haskell
> instance Functor (Density f) where
>   fmap g (D fd_c fd) = D (g . fd_c) fd
> instance Comonad (Density f) where
>   extract (D fd_c fd) = fd_c fd                    -- apply the function to the hidden value
>   duplicate (D fd_c fd) = D (D fd_c) fd            -- keep the same hidden f d, delay the application
> ```
> This is the dual of the [[Codensity Monad]]. With `f = Identity`, `Density Identity c ≅ exists d. (d -> c, d) ≅ c` by co-Yoneda, so it collapses to the identity comonad.

^solution-1942
