#definition

Flashcards on the central definitions, in the order of [[Start Here]]. Try to answer before you open one, or learn them with [MathStruct Learning](https://learning.mathstruct.org), which asks each again when it is due. The words are those of the notes linked under each heading.

## Categories

From [[Category]], [[Isomorphism]], [[Preorder]], [[Monoid]] and [[Galois Connection]].

> [!flashcard] What data make up a category?
> Objects; for each pair of objects $X, Y$ a set $\mathcal{C}(X, Y)$ of morphisms; an identity morphism $\mathrm{id}_X$ for each object; and a composition $g \circ f$ for morphisms $f : X \to Y$, $g : Y \to Z$.

^category-data

> [!flashcard]
> The laws of a category, for $f : X \to Y$: associativity, $(h \circ g) \circ f = \cloze{h \circ (g \circ f)}$, and identity, $f \circ \mathrm{id}_X = f = \cloze{\mathrm{id}_Y \circ f}$.

^category-laws

> [!flashcard] When is a morphism $f : A \to B$ an isomorphism?
> When there is a $g : B \to A$ with $g \circ f = \mathrm{id}_A$ and $f \circ g = \mathrm{id}_B$.

^isomorphism

> [!flashcard]
> Two extremes: a preorder is a category with ==at most one morphism== between any two objects, a monoid is a category with ==exactly one object==.

^preorder-and-monoid

> [!flashcard]
> A Galois connection between preorders $P$ and $Q$ is a pair of monotone maps $f : P \to Q$, $g : Q \to P$ such that $f(p) \leq q$ if and only if $\cloze{p \leq g(q)}$.

^galois-connection

## Functors and natural transformations

From [[Functor]], [[Full and Faithful Functor]] and [[Natural Transformation]].

> [!flashcard] What does a functor $F : \mathcal{C} \to \mathcal{D}$ assign, and to what?
> To every object $c$ of $\mathcal{C}$ an object $F(c)$ of $\mathcal{D}$, and to every morphism $f : c_1 \to c_2$ a morphism $F(f) : F(c_1) \to F(c_2)$.

^functor-data

> [!flashcard]
> A functor preserves identities, $F(\mathrm{id}_c) = \cloze{\mathrm{id}_{F(c)}}$, and composition, $F(g \circ f) = \cloze{F(g) \circ F(f)}$.

^functor-laws

> [!flashcard]
> A functor is faithful if it is ==injective== on each hom-set $\mathcal{C}(c, c')$, and full if it is ==surjective== on each.

^full-and-faithful

> [!flashcard] What is a natural transformation $\alpha : F \Rightarrow G$ made of, for functors $F, G : \mathcal{C} \to \mathcal{D}$?
> A morphism $\alpha_c : F(c) \to G(c)$ in $\mathcal{D}$ for each object $c$ of $\mathcal{C}$, its components, such that every naturality square commutes.

^natural-transformation

> [!flashcard]
> Naturality of $\alpha : F \Rightarrow G$ says that $G(f) \circ \alpha_c = \cloze{\alpha_d \circ F(f)}$ for every $f : c \to d$.

^naturality

## Universal properties

From [[Universal Property]], [[Terminal Object]], [[Initial Object]], [[Product]], [[Coproduct]], [[Limit]], [[Colimit]] and [[Exponential Object]].

> [!flashcard] When is an object $Z$ of a category terminal?
> When for every object $C$ there is a unique morphism $C \to Z$.

^terminal-object

> [!flashcard]
> In $\mathbf{Set}$, the initial object is ==the empty set== and the terminal objects are ==the sets with one element==.

^initial-and-terminal-in-set

> [!flashcard] Why may one say *the* product of two objects?
> An object with a universal property is unique up to a unique isomorphism.

^unique-up-to-isomorphism

> [!flashcard] What is the universal property of the product $X \times Y$ with its projections $p_X, p_Y$?
> For every object $C$ with $f : C \to X$ and $g : C \to Y$ there is a unique $\langle f, g \rangle : C \to X \times Y$ with $p_X \circ \langle f, g \rangle = f$ and $p_Y \circ \langle f, g \rangle = g$.

^product

> [!flashcard]
> A coproduct in $\mathcal{C}$ is a ==product== in $\mathcal{C}^{\mathrm{op}}$; in place of projections it has ==injections==.

^coproduct

> [!flashcard]
> The limit of a diagram $D$ is the ==terminal== object in the category of ==cones== over $D$.

^limit

> [!flashcard]
> The colimit of a diagram $D$ is the ==initial== object in the category of ==cocones== under $D$.

^colimit

> [!flashcard]
> The exponential $b^a$ is defined by a natural isomorphism $\mathcal{C}(x \times a, b) \cong \cloze{\mathcal{C}(x, b^a)}$.

^exponential

## Yoneda, adjunctions and monads

From [[Representable Functor]], [[Yoneda Lemma]], [[Adjunction]] and [[Monad]].

> [!flashcard] When is a functor $F : \mathcal{C} \to \mathbf{Set}$ representable?
> When $F \cong \mathrm{Hom}(x, -)$ for some object $x$ of $\mathcal{C}$, its representing object.

^representable

> [!flashcard]
> The Yoneda lemma: for $F : \mathcal{C} \to \mathbf{Set}$ and an object $X$, the natural transformations $\mathrm{Hom}(X, -) \Rightarrow F$ are in bijection with $\cloze{F(X)}$, naturally in $X$ and $F$.

^yoneda

> [!flashcard] What does $L \dashv R$ mean, for $L : \mathcal{C} \to \mathcal{D}$ and $R : \mathcal{D} \to \mathcal{C}$?
> That there are isomorphisms $\mathcal{C}(c, R(d)) \cong \mathcal{D}(L(c), d)$, natural in $c$ and $d$: $L$ is left adjoint to $R$.

^adjunction

> [!flashcard]
> Left adjoints preserve ==colimits==, right adjoints preserve ==limits==.

^adjoints-preserve

> [!flashcard] Which two natural transformations make an endofunctor $T$ a monad?
> The unit $\eta : \mathrm{Id} \to T$ and the multiplication $\mu : T \circ T \to T$, satisfying the unit laws and associativity.

^monad
