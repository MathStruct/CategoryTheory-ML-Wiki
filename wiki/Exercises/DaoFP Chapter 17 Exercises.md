---
aliases:
  - "Solutions/DaoFP Chapter 17 Solutions"
items: [exercise]
edges:
  - { to: "[[DaoFP Chapter 9 Exercises]]", type: requires }
  - { to: "[[Profunctor]]", type: requires }
  - { to: "[[Collage]]", type: requires }
  - { to: "[[End]]", type: requires }
  - { to: "[[Coend]]", type: requires }
  - { to: "[[Ninja Yoneda Lemma]]", type: requires }
  - { to: "[[Day Convolution]]", type: requires }
---

#exercise #solution

Exercises from DaoFP, Chapter 17. Each has its solution under it, folded. Index: [[Map of Content]].

## Exercise 17.1.1

Show that there is a functor from a [[Collage]] of two categories to the [[Walking Arrow]] category $0 \to 1$.

> Sources: DaoFP Exercise 17.1.1.

> [!solution] 17.1.1
> #proof
>
> Send every object of $\mathcal{C}$ to $0$ and every object of $\mathcal{D}$ to $1$; send morphisms of $\mathcal{C}$ to $\mathrm{id}_0$, morphisms of $\mathcal{D}$ to $\mathrm{id}_1$, and heteromorphisms (elements of $P\langle c, d\rangle$) to the unique arrow $0 \to 1$. Composition is preserved: composing a heteromorphism with a $\mathcal{C}$- or $\mathcal{D}$-morphism is again a heteromorphism, mapped to $0 \to 1 = \mathrm{id}_1 \circ (0 \to 1) = (0 \to 1) \circ \mathrm{id}_0$; there are no composable pairs of heteromorphisms since none go from $\mathcal{D}$ to $\mathcal{C}$.

^solution-1711

## Exercise 17.1.2

Show that if there is a functor $F : \mathcal{E} \to \mathbf{2}$ (the [[Walking Arrow]]) then $\mathcal{E}$ splits into a [[Collage]] of two categories.

> Sources: DaoFP Exercise 17.1.2.

> [!solution] 17.1.2
> #proof
>
> Let $\mathcal{C} = F^{-1}(0)$ and $\mathcal{D} = F^{-1}(1)$ be the full subcategories on the objects sent to $0$ and $1$. Since $\mathbf{2}$ has no arrow $1 \to 0$, there are no morphisms from $\mathcal{D}$-objects to $\mathcal{C}$-objects. Define $P\langle c, d\rangle := \mathcal{E}(c, d)$; it is a [[Profunctor]] $\mathcal{C}^{\mathrm{op}} \times \mathcal{D} \to \mathbf{Set}$ by pre- and post-composition. Then $\mathcal{E}$ is exactly the collage of $P$: objects the disjoint union, hom-sets as in $\mathcal{C}$, $\mathcal{D}$, or $P$, and composition inherited from $\mathcal{E}$.

^solution-1712

## Exercise 17.2.1

Verify that for an extranatural transformation $P \to \Delta_d$ the first extranaturality diamond is the cowedge condition and the second is trivial ([[Coend]]).

> Sources: DaoFP Exercise 17.2.1.

> [!solution] 17.2.1
> #proof
>
> With $Q = \Delta_d$ constant, $Q\langle d', d'\rangle = d$ for all $d'$ and $Q\langle \mathrm{id}, g\rangle = Q\langle g, \mathrm{id}\rangle = \mathrm{id}_d$. The first diamond, for $f : c \to c'$, reads $\alpha_{c'} \circ P\langle \mathrm{id}, f\rangle = \alpha_c \circ P\langle f, \mathrm{id}\rangle$ on $P\langle c', c\rangle$ — exactly the cowedge condition. The second diamond, for $g : d \to d'$, reads $\mathrm{id}_d \circ \alpha_{c} = \mathrm{id}_d \circ \alpha_{c}$, trivially true (the components do not depend on the second index).

^solution-1721

## Exercise 17.2.2

Define a `Profunctor` instance for `newtype ProPair q p a b x y = ProPair (q a y, p x b)` keeping `a b` fixed ([[Coend]]).

> Sources: DaoFP Exercise 17.2.2.

> [!solution] 17.2.2
> #program
>
> ```haskell
> newtype ProPair q p a b x y = ProPair (q a y, p x b)
> instance (Profunctor p, Profunctor q) => Profunctor (ProPair q p a b) where
>   dimap f g (ProPair (qay, pxb)) = ProPair (dimap id g qay, dimap f id pxb)
> ```
> `x` is contravariant (it is the source of `p x b`), `y` covariant (the target of `q a y`).

^solution-1722

## Exercise 17.2.3

Define a `Profunctor` instance for `newtype CoEndCompose p q a b = CoEndCompose (Coend (ProPair q p a b))` ([[Coend]], profunctor composition).

> Sources: DaoFP Exercise 17.2.3.

> [!solution] 17.2.3
> #program
>
> ```haskell
> newtype CoEndCompose p q a b = CoEndCompose (Coend (ProPair q p a b))
> instance (Profunctor p, Profunctor q) => Profunctor (CoEndCompose p q) where
>   dimap l r (CoEndCompose (Coend (ProPair (qax, pxb)))) =
>     CoEndCompose (Coend (ProPair (dimap l id qax, dimap id r pxb)))
> ```
> Extending on the left acts on `q`, extending on the right on `p`; the hidden middle type `x` is untouched — the same as for `Procompose`.

^solution-1723

## Exercise 17.3.1

Show that a [[Product]] (a limit over the two-object discrete category $\mathbf{2}$) can be defined as an [[End]].

> Sources: DaoFP Exercise 17.3.1.

> [!solution] 17.3.1
> #proof
>
> Let $F : \mathbf{2} \to \mathcal{C}$ pick $a, b$, and $P\langle x, y\rangle := F y$. A wedge is an object $d$ with $\pi_1 : d \to a$, $\pi_2 : d \to b$; since $\mathbf{2}$ has only identity arrows the wedge condition is vacuous. The universal wedge is therefore an object with two projections through which every such pair factors uniquely — the product $a \times b$. So $\int_{x : \mathbf{2}} F x = a \times b$.

^solution-1731

## Exercise 17.6.1

Prove the contravariant co-Yoneda lemma $\int^{x} \mathcal{C}(a, x) \times G x \cong G a$ for a presheaf $G$ ([[Ninja Yoneda Lemma]]).

> Sources: DaoFP Exercise 17.6.1.

> [!solution] 17.6.1
> #proof
>
> For an arbitrary set $S$: $\mathbf{Set}(\int^x \mathcal{C}(a, x) \times G x, S) \cong \int_x \mathbf{Set}(\mathcal{C}(a, x) \times G x, S) \cong \int_x \mathbf{Set}(\mathcal{C}(a, x), S^{G x})$. The functor $x \mapsto S^{G x}$ is covariant (contravariant twice), so the covariant ninja Yoneda lemma gives $S^{G a} \cong \mathbf{Set}(G a, S)$. By the Yoneda corollary (objects with isomorphic mapping-outs are isomorphic), $\int^x \mathcal{C}(a, x) \times G x \cong G a$.

^solution-1761

## Exercise 17.7.1

Define the `Functor` instance for [[Day Convolution|`Day`]].

> Sources: DaoFP Exercise 17.7.1.

> [!solution] 17.7.1
> #program
>
> ```haskell
> instance Functor (Day f g) where
>   fmap h (Day abx fa gb) = Day (h . abx) fa gb
> ```

^solution-1771

## Exercise 17.7.2

Implement the associator `assoc :: Day f (Day g h) x -> Day (Day f g) h x` ([[Day Convolution]]).

> Sources: DaoFP Exercise 17.7.2.

> [!solution] 17.7.2
> #program
>
> ```haskell
> assoc :: Day f (Day g h) x -> Day (Day f g) h x
> assoc (Day abx fa (Day cdb gc hd)) =
>   Day (\((a, c), d) -> abx (a, cdb (c, d))) (Day (,) fa gc) hd
> ```
> The new inner existential type is the pair `(a, c)`; the combining function re-associates.

^solution-1772

## Exercise 17.7.3

Define the `Functor` instance for the free applicative `FreeA` ([[Day Convolution]]).

> Sources: DaoFP Exercise 17.7.3.

> [!solution] 17.7.3
> #program
>
> ```haskell
> instance Functor f => Functor (FreeA f) where
>   fmap h (DoneA x)          = DoneA (h x)
>   fmap h (MoreA abx fa frb) = MoreA (h . abx) fa frb
> ```
> Only the combining function at the head changes; the tail is untouched.

^solution-1773

## Exercise 17.9.1

Show that $\mathcal{C}(s, y \times a) \times \mathcal{C}(x \times b, t)$ is a [[Profunctor]] in $\langle x, y\rangle$ ([[Existential Lens]]).

> Sources: DaoFP Exercise 17.9.1.

> [!solution] 17.9.1
> #proof
>
> Given $f : x' \to x$ and $g : y \to y'$, map $(l, r) \mapsto ((g \times \mathrm{id}_a) \circ l,\ r \circ (f \times \mathrm{id}_b))$: the first factor is covariant in $y$ (post-composition), the second contravariant in $x$ (pre-composition). Functoriality follows from that of composition and of $\times$. So it is a functor $\mathcal{C}^{\mathrm{op}} \times \mathcal{C} \to \mathbf{Set}$ in $\langle x, y\rangle$ with $\langle s, t\rangle, \langle a, b\rangle$ fixed, and its coend is the existential lens.

^solution-1791
