#definition #theorem #example

A **quasi-Borel space** (Heunen, Kammar, Staton & Yang, Definition 7) is a set $X$ together with a set $M_X \subseteq [\mathbb R \to X]$ of **random elements** such that

- $\alpha \circ f \in M_X$ whenever $\alpha \in M_X$ and $f : \mathbb R \to \mathbb R$ is measurable (reparametrising the randomness);
- every constant $\alpha : \mathbb R \to X$ is in $M_X$ (deterministic values are random elements);
- if $\mathbb R = \biguplus_{i \in \mathbb N} S_i$ with each $S_i$ Borel and $\alpha_1, \alpha_2, \ldots \in M_X$, then $\beta$ with $\beta(r) = \alpha_i(r)$ for $r \in S_i$ is in $M_X$ (gluing along a countable Borel partition).

A **morphism** $(X, M_X) \to (Y, M_Y)$ (Definition 11) is a function $f$ with $f \circ \alpha \in M_Y$ for every $\alpha \in M_X$: it takes random elements to random elements. These form the category $\mathbf{QBS}$. Where measure theory starts from the measurable *sets* of $X$, a quasi-Borel space starts from the *random variables* into $X$, all defined on one sample space $\mathbb R$; the choice of $\mathbb R$ does not matter, any uncountable standard Borel space gives the same notion (remark after Example 8).

> Sources: Heunen, Kammar, Staton & Yang [arXiv:1701.02547](https://arxiv.org/abs/1701.02547) ([[A Convenient Category for Higher-Order Probability Theory|notes]]) Proposition 6, Definitions 7, 10, 11, Example 8, Propositions 15–18, Theorem 21, Proposition 22, §VI, Theorem 29; Karwowski, Nielsen & Staton [arXiv:2610.17886](https://arxiv.org/abs/2610.17886) ([[Compositional Information Geometry of Probabilistic Programs|notes]]) Definition 33, Theorem 4.

## Why not measurable spaces: no space of functions

> [!proposition] 6 (Aumann)
> $\mathbf{Meas}$ is not cartesian closed: no $\sigma$-algebra on $\mathbf{Meas}(\mathbb R, \mathbb R)$ makes evaluation $\varepsilon(f, r) = f(r)$ measurable.

So a measurable space of functions $\mathbb R \to \mathbb R$ does not exist, and a probabilistic program that samples a *function* (a prior over regression curves, a random neural network, a stochastic process passed as an argument) has no measure-theoretic type. $\mathbf{QBS}$ repairs this:

- **Function spaces** (Proposition 18): $Y^X = \mathbf{QBS}(X, Y)$ with $\alpha \in M_{Y^X}$ iff $\mathrm{uncurry}(\alpha) \in \mathbf{QBS}(\mathbb R \times X, Y)$. Evaluation is a morphism, so $\mathbf{QBS}$ is **cartesian closed** ([[Cartesian Closed Category]]). Products and coproducts exist too (Propositions 16–17).
- **Measurable spaces sit inside** (Example 8, Proposition 15): every measurable space $(X, \Sigma_X)$ is a quasi-Borel space with $M_{\Sigma_X}$ its random variables $\mathbb R \to X$. This gives an [[Adjunction]] $L \dashv R$ between $\mathbf{QBS}$ and $\mathbf{Meas}$, and $R$ is full and faithful on standard Borel spaces: for the spaces of ordinary statistics nothing changes.

## Probability measures and the monad

A **probability measure** on $(X, M_X)$ (Definition 10) is a pair $(\alpha, \mu)$ of a random element $\alpha \in M_X$ and a probability measure $\mu$ on $\mathbb R$: a law on the sample space, pushed forward along a random element. Pairs with the same pushforward are identified, giving $P(X)$.

> [!theorem] 21
> $(P, \eta, \gg\!=)$ is a strong monad on $\mathbf{QBS}$.

> [!proposition] 22
> This monad is commutative, its functorial action is $[\alpha, \mu] \mapsto [f \circ \alpha, \mu]$, and the forgetful $L$ extends to a faithful functor from its [[Kleisli Category]] to that of the [[Giry Monad]].

Commutativity is what makes $\mathrm{Kl}(P)$ a [[Markov Category]]: independent samples can be reordered, as in the Giry monad. The new thing is that $X$ can now be a function space. §VI of the paper gives Bayesian linear regression: the prior is a probability measure on $\mathbb R^{\mathbb R}$, the random line $x \mapsto s x + b$ with $s, b \sim \mathcal N(0, 3^2)$, and the posterior is obtained by `observe` statements, all as morphisms of $\mathbf{QBS}$. De Finetti's theorem holds for quasi-Borel spaces in a weak form (Theorem 29).

## Relatives

| setting | spaces of functions | probability monad | used for |
|---|---|---|---|
| $\mathbf{Meas}$ | no (Proposition 6) | [[Giry Monad]] | first-order programs, $\mathbf{Stoch}$ |
| $\mathbf{QBS}$ | yes (Proposition 18) | $P$ (Theorem 21) | higher-order probabilistic programs |
| [[Diffeological Space\|diffeological spaces]] | yes | — | higher-order *differentiable* programs |
| DQBS (diffeological quasi-Borel spaces) | yes (Karwowski et al., Theorem 4) | open problem (their Remark 16) | programs that are both; [[Information Geometry of Probabilistic Programs]] |

A DQBS (Karwowski et al., Definition 33) carries a diffeology and a quasi-Borel structure on the same set, compatibly; the category is complete, cocomplete and cartesian closed (their Theorem 4), which is what lets the information geometry of probabilistic programs reach continuous random variables.

````tabs
tab: Julia
**Docs:** [Julia manual: functions and closures](https://docs.julialang.org/en/v1/manual/functions/) — a probability measure is a random element (a closure over the sample) plus a base law.
```julia
# A probability measure on a quasi-Borel space is (α, μ): a random element α : Ω → X and a law μ
# on Ω (Definition 10). Ω is a stream of uniforms (any uncountable standard Borel space will do),
# and splitting it in two is the Borel isomorphism Ω ≅ Ω × Ω that bind needs.
using Random
struct QMeasure{F}; α::F; end                      # μ is fixed: i.i.d. uniforms
sample(m::QMeasure, ω) = m.α(ω)
halves(ω) = (ω[1:2:end], ω[2:2:end])
ret(x) = QMeasure(ω -> x)                          # η: a constant random element
bind(m::QMeasure, k) = QMeasure(ω -> ((ω1, ω2) = halves(ω); sample(k(sample(m, ω1)), ω2)))
normal(μ, σ) = QMeasure(ω -> μ + σ * sqrt(-2log(ω[1])) * cos(2π * ω[2]))   # Box–Muller

# §VI: a prior on the FUNCTION SPACE ℝ^ℝ, the random line x ↦ s·x + b, s, b ~ N(0, 3²)
prior = bind(normal(0, 3), s -> bind(normal(0, 3), b -> ret(x -> s * x + b)))
rng = MersenneTwister(1)
lines = [sample(prior, rand(rng, 64)) for _ in 1:100_000]   # each draw is a function
var_at_2 = sum(f(2.0)^2 for f in lines) / length(lines)     # Var[2s + b] = 4·9 + 9 = 45
isapprox(var_at_2, 45; rtol = 0.02)                         # true
f = lines[1]; f(1.0) - f(0.0) ≈ f(3.0) - f(2.0)             # a line: true
```
tab: Lean
```lean
import Mathlib

/-- Heunen–Kammar–Staton–Yang, Definition 7: a quasi-Borel space on `X`. -/
structure QBS (X : Type*) where
  M : Set (ℝ → X)
  comp_mem : ∀ α ∈ M, ∀ f : ℝ → ℝ, Measurable f → α ∘ f ∈ M
  const_mem : ∀ x : X, (fun _ => x) ∈ M
  glue_mem : ∀ (S : ℕ → Set ℝ) (α : ℕ → ℝ → X), (∀ i, MeasurableSet (S i)) →
    Pairwise (Function.onFun Disjoint S) → (⋃ i, S i) = Set.univ → (∀ i, α i ∈ M) →
    ∀ β : ℝ → X, (∀ i, ∀ r ∈ S i, β r = α i r) → β ∈ M

/-- Definition 11: a morphism takes random elements to random elements. -/
def QBS.IsHom {X Y : Type*} (A : QBS X) (B : QBS Y) (f : X → Y) : Prop :=
  ∀ α ∈ A.M, f ∘ α ∈ B.M

/-- Example 8: a measurable space is a quasi-Borel space whose random elements are its
random variables. -/
def QBS.ofMeasurableSpace (X : Type*) [MeasurableSpace X] : QBS X where
  M := {α | Measurable α}
  comp_mem := fun _ hα _ hf => hα.comp hf
  const_mem := fun _ => measurable_const
  glue_mem := by
    intro S α hS _ hcov hα β hβ t ht
    have h : β ⁻¹' t = ⋃ i, S i ∩ α i ⁻¹' t := by
      ext r
      simp only [Set.mem_preimage, Set.mem_iUnion, Set.mem_inter_iff]
      constructor
      · intro hr
        obtain ⟨i, hi⟩ := Set.mem_iUnion.1 (hcov ▸ Set.mem_univ r)
        exact ⟨i, hi, by rwa [← hβ i r hi]⟩
      · rintro ⟨i, hi, hr⟩
        rwa [hβ i r hi]
    rw [h]
    exact MeasurableSet.iUnion fun i => (hS i).inter (hα i ht)

/-- Proposition 15(1) in one direction: a measurable map is a morphism. -/
theorem QBS.isHom_of_measurable {X Y : Type*} [MeasurableSpace X] [MeasurableSpace Y]
    {f : X → Y} (hf : Measurable f) :
    (QBS.ofMeasurableSpace X).IsHom (QBS.ofMeasurableSpace Y) f :=
  fun _ hα => hf.comp hα
```
tab: Haskell
```haskell
-- Probability measures on quasi-Borel spaces as random elements of one sample space
-- (Definition 10); bind splits the sample space, Ω ≅ Ω × Ω. Functions are ordinary values.
data Omega = Omega Double Omega                  -- an infinite stream of uniforms

newtype P x = P { runP :: Omega -> x }

splitO :: Omega -> (Omega, Omega)
splitO (Omega a (Omega b rest)) = let (l, r) = splitO rest in (Omega a l, Omega b r)

instance Functor P where fmap f (P a) = P (f . a)              -- [α, μ] ↦ [f ∘ α, μ]
instance Applicative P where
  pure x = P (const x)
  pf <*> px = pf >>= \f -> fmap f px
instance Monad P where
  P a >>= k = P (\w -> let (w1, w2) = splitO w in runP (k (a w1)) w2)

uniform :: P Double
uniform = P (\(Omega u _) -> u)

normal :: Double -> Double -> P Double                         -- Box–Muller
normal m s = do
  u <- uniform
  v <- uniform
  return (m + s * sqrt (-2 * log u) * cos (2 * pi * v))

prior :: P (Double -> Double)                                  -- §VI: a measure on ℝ^ℝ
prior = do
  s <- normal 0 3
  b <- normal 0 3
  return (\x -> s * x + b)

-- a deterministic stream of pseudo-uniforms, to run it without a random library
stream :: Int -> Omega
stream seed = go seed
  where go k = let k' = (1103515245 * k + 12345) `mod` 2147483648
               in Omega ((fromIntegral k' + 0.5) / 2147483648) (go k')

main :: IO ()
main = do
  let fs = [ runP prior (stream k) | k <- [1 .. 20000] ]
  print (sum [ f 2 ^ 2 | f <- fs ] / 20000)                   -- ≈ 45 = Var[2s + b]
```
````
