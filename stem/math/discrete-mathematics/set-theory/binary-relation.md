# Binary Relation
<div align="center"><img src="./image/binary-relation.png" width="40%"></div>

- ### Binary Relation：a subset of a [cartesian product](set-theory.md#cartesian-product)
    - $A=\set{a_1 ,~ \cdots ,~ a_m},~B=\set{b_1 ,~ \cdots ,~ b_n}$
    - $R \subseteq A \times B$
        - $\left( \forall r \in R \right)\left( \exists a \in A \right)\left( \exists b \in B \right)\left[r=\left( a,~b \right)\right]$
    - Relation on a Set：$R \subseteq A \times A$
- ### $a$ is related to $b$ by relation $R$
    - $aRb \equiv (a,~b)\in R$
- ### Example
    - $A=\set{x,~y},~B=\set{1,~2,~3}$
    - $R \subseteq A \times B$
        - $A\times B = \set{ (x,~1),~(x,~2),~(x,~3),~(y,~1),~(y,~2),~(y,~3) }$
        - $R=\set{ (x,~2),~(y,~1),~(y,~3) }$
        - $xR2,~yR1,~yR3$
    - $S \subseteq A \times A$
        - $A \times A = \set{ (x,~x),~(x,~y),~(y,~x),~(y,~y) }$
        - $S=\set{ (x,~x),~(y,~x) }$
        - $xSx,~ySx$

# Representation of Relations
- $R \subseteq A \times B$
    - $A=\set{a_1 ,~ \cdots ,~ a_m},~B=\set{b_1 ,~ \cdots ,~ b_n}$
- ### Set of Ordered Pairs
    - List every pair $(x,~y)$ that satisfies the relation directly.
- ### Arrow Diagram
    <img src="./image/arrow-diagram.png" width="20%">

    - Draw two disjoint ovals representing sets $A$ (on the left) and $B$ (on the right)
    - Draw a directed arrow from $a_i \in A$ to $b_j \in B$ if and only if $(a_i,~b_j) \in R$
- ### Relation Matrix (Zero-One Matrix) {#relation-matrix}
    - $M_R = \begin{bmatrix} r_{ij} \end{bmatrix}_{m×n} = \begin{bmatrix} r_{11}  & \cdots & r_{1n} \\ \vdots & \ddots & \vdots \\ r_{m1} & \cdots & r_{mn} \end{bmatrix}$
    - $r_{ij}=\begin{cases} 1 & \text{if }(a_i,~b_j) \in R \\ 0 & \text{if }(a_i,~b_j) \not\in R \end{cases}$
- ### [Directed Graph](/stem/it/coding/programming-language/data-structures-and-algorithms/data-structure/graph/graph.md#directed-graph)
    ||Directed Graph|Directed Bipartite Graph|
    |:---:|:---:|:---:|
    |**Graph**|<img src="./image/directed-graph.png" width="33%">|<img src="./image/directed-bipartite-graph.png" width="30%">|
    |**Relation**|Relation on a Set<br>($R \subseteq A \times A$)|Binary Relation<br>($R \subseteq A \times B$)|
    |**Vertex**|Elements of a single set $A$<br>$\left( A=\set{a_1 ,~ \cdots ,~ a_m} \right)$|Partitioned into two disjoint sets $A$ (up) and $B$ (down)<br>$\left( A=\set{a_1 ,~ \cdots ,~ a_m},~B=\set{b_1 ,~ \cdots ,~ b_n} \right)$|
    |**Edge**|Directed edge from $a_i$ to $a_j$ for $(a_i,~a_j) \in R$|Directed edge from $a_i$ to $b_j$ for $(a_i,~b_j) \in R$|
    |**[Self-loops (Loop)](/stem/it/coding/programming-language/data-structures-and-algorithms/data-structure/graph/graph.md#loop)**|Represent $(a_i,~a_i) \in R$|None (edges only go from $A$ to $B$)|
    - #### Vertex
        - Represents each element in the set(s) ($A$, or partitioned into two disjoint sets $A$ and $B$)
        - Directed Bipartite Graph：Represents each element in the set(s)
    - #### Edge
        - A directed edge (arc) from $x$ to $y$ represents an ordered pair $(x,~y) \in R$
        - ：$(x,~x)$ only occur in a Directed Graph when $R \subseteq A \times A$
- ### Example
    - $A=\set{x,~y},~B=\set{1,~2,~3}$
    - **Set of Ordered Pairs**
        - $R=\set{ (x,~2),~(y,~1),~(y,~3) }$
    - **Arrow Diagram**

        <img src="./image/arrow-diagram-example.png" width="20%">
    - **Relation Matrix (Zero-One Matrix)**
        - $M_R = \begin{bmatrix} r_{ij} \end{bmatrix}_{2×3} = \begin{bmatrix} 0&1&0 \\ 1&0&1 \end{bmatrix}$
    - **Directed Graph**

        <img src="./image/directed-graph-example.png" width="20%">

# Operations on Relations
- ### Converse Relation (Inverse Relation)
    - $R^{-1} = \Set{ (b,~a) \mid (a,~b) \in R }$
    - **[Relation Matrix](#relation-matrix)**：$M_{R^{-1}} = (M_R)^T$
    - **Example**
        - $R = \set{ (1,~2),~(1,~3) }$
        - $R^{-1} = \set{ (2,~1),~(3,~1) }$
- ### Composition of Relations
    <img src="./image/composition-of-relations.png" width="25%">

    - $S \circ R = R;S = \set{(a,~c) \in A \times C \mid \exists b \in B ,~ (a,~b) \in R \land (b,~c)\in S}$
        - $R \subseteq A \times B,~S \subseteq B \times C$
    - **[Relation Matrix](#relation-matrix)**：$M_{S \circ R} = M_R \odot M_S$
    - **Properties**
        - $(S \circ R) \circ T = S \circ (R \circ T)$
    - **Example**
        - $A=\set{1,~2} ,~ B=\set{a,~b} ,~ C=\set{x,~y}$
        - $R \subseteq A \times B,~S \subseteq B \times C$
        - $R = \set{ (1,~a) ,~ (1,~b) ,~ (2,~a) }$
        - $S = \set{ (a,~x) ,~ (b,~y) }$
        - $S \circ R = R;S = \set{ (1,~x) ,~ (1,~y) ,~ (2,~x) }$
- ### Powers of a Relation
    - $R^2 = R \circ R$
    - $R^{n} = R^{n-1} \circ R$

# Properties of Relations
|Properties of Relations|Definition<br>($R \subseteq A \times A ,~ \forall a,b,c \in A$)|Relation Matrix|Directed Graph|Example|
|:---:|:---:|:---:|:---:|:---:|
|**Reflexive**|$(a,~a) \in R$|$M_R = \begin{bmatrix} 1  & \cdots & r_{1n} \\ \vdots & \ddots & \vdots \\ r_{n1} & \cdots & 1 \end{bmatrix}$<br>(All entries on the [main diagonal](/stem/math/algebra/linear-algebra/matrix-and-determinant/square-matrix-and-determinant/square-matrix-and-determinant.md#main-diagonal) = 1)|<img src="./image/reflexive.png" width="50%"><br>Every vertex has a [loop](/stem/it/coding/programming-language/data-structures-and-algorithms/data-structure/graph/graph.md#loop)|$=,~\le,~\ge$|
|**Irreflexive**|$(a,~a) \not\in R$|$M_R = \begin{bmatrix} 0  & \cdots & r_{1n} \\ \vdots & \ddots & \vdots \\ r_{n1} & \cdots & 0 \end{bmatrix}$<br>(All entries on the [main diagonal](/stem/math/algebra/linear-algebra/matrix-and-determinant/square-matrix-and-determinant/square-matrix-and-determinant.md#main-diagonal) = 0)|<img src="./image/irreflexive.png" width="50%"><br>No vertex has a [loop](/stem/it/coding/programming-language/data-structures-and-algorithms/data-structure/graph/graph.md#loop)|$\ne,~<,~>$|
|**Symmetric**|$\text{If }(a,~b) \in R ,~\text{then } (b,~a) \in R$|$M_R=(M_R)^T$<br>($r_{ij}=r_{ji} \text{ for all } i,j$)|<img src="./image/symmetric.png" width="50%"><br>Every edge between two distinct vertices goes in both directions|$=,~\ne,~\equiv \pmod{m}$|
|**Antisymmetric**|$\text{If }(a,~b) \in R \text{ and } (b,~a) \in R ,~\text{then } a=b$|$\text{If } i \ne j ,~\text{then }r_{ij} \cdot r_{ji} = 0$|<img src="./image/antisymmetric.png" width="50%"><br>No edges in both directions between two distinct vertices (Loops are allowed)|$\le,~\ge,~\subseteq$|
|**Asymmetric**|$\text{If }(a,~b) \in R ,~\text{then } (b,~a) \not\in R$<br>(Antisymmetric + Irreflexive)|All entries on the [main diagonal](/stem/math/algebra/linear-algebra/matrix-and-determinant/square-matrix-and-determinant/square-matrix-and-determinant.md#main-diagonal) = 0<br>$r_{ij} \cdot r_{ji} = 0$|<img src="./image/asymmetric.png" width="50%"><br>No edges in both directions between two distinct vertices (No vertex has a [loop](/stem/it/coding/programming-language/data-structures-and-algorithms/data-structure/graph/graph.md#loop))|$<,~>,~\subset$|
|**Transitive**|$\text{If }(a,~b) \in R \text{ and } (b,~c) \in R ,~\text{then } (a,~c) \in R$|$(M_R)^2 \le M_R$<br>(Boolean Product)|<img src="./image/transitive.png" width="50%"><br>Whenever there is a directed path of length 2 from $a$ to $c$, there is a direct edge from $a$ to $c$|$=,~<,~>,~\subseteq$|

# Equivalence Relation
- ### Definition：a binary relation that is Reflexive, Symmetric, and Transitive
- ### Notation：${\sim}$
    |Definition<br>($\forall a,b \in A$)|Binary Relation ($R$)|Equivalence Relation ($\sim$)|
    |:---:|:---:|:---:|
    |Relation|$R$<br>$R \subseteq A \times A$|${\sim}$<br>${\sim} \subseteq A \times A$ |
    |$a$ is equivalent to $b$|$aRb$<br>$(a,~b)\in R$|$a \sim b$<br>$(a,~b)\in {\sim}$|
- ### Example：$=,~\equiv \pmod{m}$
- ### Equivalence Class
    - $[a] = \set{ x\in A\mid x \sim a }$

# Partially Ordered Set
- ### Definition：a binary relation that is Reflexive, Antisymmetric, and Transitive
- ### Notation：$\preceq$
    |Definition<br>($\forall a,b \in A$)|Binary Relation ($R$)|Partial Ordering Set ($\preceq$)|
    |:---:|:---:|:---:|
    |Relation|$R \subseteq A \times A$|$\preceq \subseteq A \times A$|
    |$a$ precedes $b$|$aRb$<br>$(a,~b)\in R$|$a \preceq b$<br>$(a,~b)\in {\preceq}$|
    |$\preceq$ ($R$) is a partial ordering on $A$|$(A,~R)$|$(A,~\preceq)$|
- ### Example：$( \mathbb{R},~\leq ) ,~ ( \mathbb{Z}^+,~\mid ) ,~ ( \mathcal{P}(A),~\subseteq )$
- ### Comparability
    |Comparability|Definition|Example|
    |:---:|:---:|:---:|
    |$a$ and $b$ are comparable|$a \preceq b$ or $b \preceq a$|$2 \mid 6 ,~ \set{1} \subseteq \set{1,~2}$|
    |$a$ and $b$ are incomparable|$a \npreceq b$ and $b \npreceq a$|$2 \nmid 3 ,~ \set{1} \nsubseteq \set{2}$|
- ### Hasse Diagram
    - **Purpose**：simplify the [directed graph](#directed-graph) of a finite partially ordered set
    - **Construction Rules**
        1. Remove all self-loops (Reflexivity)
        2. Remove all transitive edges (Transitivity)
        3. Arrange edges upward so arrows can be omitted ($a \prec b \implies b$ is placed above $a$)
- ### Lexicographic Order (Dictionary Order)
