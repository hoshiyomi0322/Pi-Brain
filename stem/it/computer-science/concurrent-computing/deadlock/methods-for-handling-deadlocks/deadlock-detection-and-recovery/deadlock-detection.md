# Deadlock Detection
- ### [Single Instance](../../deadlock.md#single-instance)：[Wait-for Graph](#wait-for-graph)
- ### [Multiple Instances](../../deadlock.md#multiple-instances)：[Detection Algorithm](#detection-algorithm)

# Wait-for Graph
- ### Components
    |Component|Symbol / Notation|Definition|
    |:---:|:---:|:---:|
    |Vertices|$P = \set{P_0,~P_1,~\cdots,~P_n}$|Consists of processes in the system|
    |Directed Edges|$P_i \to P_j$|Process $P_i$ is waiting for process $P_j$ to release a resource that $P_i$ needs|
- ### Construction
    - Obtained from a [Resource Allocation Graph](../../deadlock.md#resource-allocation-graph-rag)
    - Remove the resource nodes and collapsing the appropriate edges
    - $P_i \to R_k \text{ and } R_k \to P_j \implies P_i \to P_j$
- ### Deadlock Condition
    - A deadlock exists if and only if the Wait-for Graph contains a cycle
    - Detecting a cycle requires $O(n^2)$ operations

# Detection Algorithm
