# Complexity Class
- $\text{L} \subseteq \text{NL} \subseteq \text{P} \subseteq \text{NP} \subseteq \text{PSPACE} \subseteq \text{EXPTIME} \subseteq \text{EXPSPACE}$
- ### [Time Complexity Classes](#time-complexity-classes-1)
- ### [Space Complexity Classes](#space-complexity-classes-1)

# Time Complexity Classes
<div align="center"><img src="./image/time-complexity-class.png" width="30%"></div>

- ### [P and NP](#p-and-np-1)
- ### Deterministic Time (DTIME)
- ### Nondeterministic Time (NTIME)
- ### Exponential Time (EXPTIME)
- ### Bounded-error Quantum Polynomial Time (BQP)

# P and NP
<div align="center"><img src="./image/p-and-np.png" width="40%"></div>

- ### Polynomial Time (P)
- ### Nondeterministic Polynomial Time (NP)
- ### NP-Hard
    - NP-Hard problem：[Halting Problem](../computability-theory/computability-theory.md#halting-problem)
- ### NP-Complete (NPC)
    - $\text{NP-Complete}=\text{NP}\cap \text{NP-Hard}$
    - NP-Complete problem：[Boolean Satisfiability Problem (SAT)](/stem/math/discrete-mathematics/mathematical-logic/propositional-logic.md#sat), [Travelling Salesman Problem (TSP)](/stem/it/computer-science/theory-of-computation/computational-problem/combinatorial-problem/combinatorial-optimization-problem.md#travelling-salesman-problem-tsp)
- ### P versus NP problem

# Space Complexity Classes
- ### Polynomial Space (PSPACE)
- ### Nondeterministic Polynomial Space (NPSPACE)
- ### Deterministic Space (DSPACE)
- ### Logarithmic Space (LOGSPACE, L)
- ### Nondeterministic Logarithmic Space (NLOGSPACE, NL)
- ### Exponential Space (EXPSPACE)

# Hierarchy Theorem
- ### Space Hierarchy Theorem
- ### Time Hierarchy Theorem

# Savitch's Theorem
- $\text{NSPACE}\Bigl( f\left(n\right) \Bigr) \subseteq \text{DSPACE}\Bigl( f\left(n\right)^2 \Bigr)$

# [Polynomial-time Reduction (Karp Reduction)](polynomial-time-reduction.md)
- ### [Many-one Reduction](polynomial-time-reduction.md#many-one-reduction)
- ### [Truth-table Reduction](polynomial-time-reduction.md#truth-table-reduction)
- ### [Turing Reduction](polynomial-time-reduction.md#turing-reduction)
