# Permutations and Combinations
||Permutations|Combinations|
|:---:|:---:|:---:|
|No Repetition|$P\left(n,~k\right) = \frac{n!}{(n-k)!} = C\left(n,~k\right) \times k!$|$C\left(n,~k\right) = \frac{n!}{k!\left(n-k\right)!} = \frac{P\left(n,~k\right)}{k!}$|
|With Repetition|$n^k$|$H\left(n,~k\right) = \frac{\left(n+k-1\right)!}{k!\left(n-1\right)!} = C\left(\left(n+k+1\right),~k\right)$|
- ### Notation：$P\left(n,~k\right),~P^n_k,~_nP_k$
    - $n$ = size of items
    - $k$ = how many item you select
- ### Full Permutation
    - $P\left(n,~n\right) = n!$
- ### Permutations with identical items
    - $\frac{P\left(n,~n\right)}{n_1!n_2! \cdots n_r!} = \frac{n!}{n_1!n_2! \cdots n_r!} = C\left(n,~n_1\right) \times \cdots \times C\left(n-\left(n_1+\cdots+n_{i-1}\right),~n_i\right) \times \cdots \times C\left(n_r,~n_r\right)$
    - $n_1,~n_2,~\cdots,~n_r$ = the counts of each group of identical items
        - $n_1+n_2+\cdots+n_r=n$
- ### Example
    - Permutations of $abc$：$3! = C\left(3,~1\right) \times C\left(2,~1\right) \times C\left(1,~1\right)$
    - Permutations of $abbccc$：$\frac{6!}{1!2!3!} = C\left(6,~1\right) \times C\left(5,~2\right) \times C\left(3,~3\right)$

# Pigeonhole Principle

# Ramsey's Theorem


