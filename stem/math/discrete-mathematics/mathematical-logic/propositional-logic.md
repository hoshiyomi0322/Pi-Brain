# Conditional Statements
|Name|Symbol|Definition|Venn Diagram|
|:---:|:---:|:---:|:---:|
|Implication (Conditional, If)|$p\to q,~p\Rightarrow q,~p\implies q$|$\text{If }p,~\text{then }q$|<img src="./image/imply.png" width="20%">|
|Converse|$q \to p$|$\text{If }q,~\text{then }p$|<img src="./image/converse.png" width="20%">|
|Inverse|$\neg p \to \neg q$|$\text{If not }p,~\text{then not }q$|<img src="./image/converse.png" width="20%">|
|Contrapositive|$\neg q \to \neg p$|$\text{If not }q,~\text{then not }p$|<img src="./image/imply.png" width="20%">|
- ### [Truth Table](mathematical-logic.md#truth-table)
    |$p$|$q$|$\neg p$|$\neg q$|$p\to q$<br>(Implication)|$q \to p$<br>(Converse)|$\neg p \to \neg q$<br>(Inverse)|$\neg q \to \neg p$<br>(Contrapositive)|
    |:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
    |$T$|$T$|$F$|$F$|$T$|$T$|$T$|$T$|
    |$T$|$F$|$F$|$T$|$F$|$T$|$T$|$F$|
    |$F$|$T$|$T$|$F$|$T$|$F$|$F$|$T$|
    |$F$|$F$|$T$|$T$|$T$|$T$|$T$|$T$|
- ### Equivalences of Conditional Statements
    |Equivalences|Symbol|
    |:---:|:---:|
    |Implication $\equiv$ Contrapositive|$p\to q \equiv \neg q \to \neg p$|
    |Converse $\equiv$ Inverse|$q \to p \equiv \neg p \to \neg q$|

# Tautology, Contradiction, and Contingency
|Name|Definition|Example|
|:---:|:---:|:---:|
|Tautology|A statement that is always True|$p \lor \neg p$|
|Contradiction|A statement that is always False|$p \land \neg p$|
|Contingency|A statement that can be either True or False depending on its variables|$p \lor q,~\neg p$|

# Boolean Satisfiability Problem (Propositional Satisfiability Problem, SAT) {#sat}
- ### Satisfiability
    |Satisfiability|Definition|Example|
    |:---:|:---:|:---:|
    |Satisfiable|There exists at least one assignment of truth values that makes the statement True<br>(= Tautology + Contingency)|$p \lor \neg p,~p \lor q,~\neg p$|
    |Unsatisfiable|Every assignment of truth values makes the statement False<br>(= Contradiction)|$p \land \neg p$|
- ### 3-SAT (3-satisfiability)
- ### SAT Solver
- ### Cook–Levin Theorem
