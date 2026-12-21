# Instance
- ### Single Instance
- ### Multiple Instances

# Deadlock Characterization
- ### Coffman Conditions：if all four conditions hold, a deadlock may occur
    |Coffman Conditions|Definition|
    |:---:|:---|
    |Mutual Exclusion|At least one resource must be held in a non-sharable mode,<br>only one process at a time can use the resource|
    |Hold and Wait|A process must be holding at least one resource and waiting to acquire additional resources that are currently being held by other processes|
    |No [Preemption](../../operating-system/process-management/process-management.md#preemption)|A resource can be released only voluntarily by the process holding it, after that process has completed its task|
    |Circular Wait|There exists a set $\set{P_0,~P_1,~\cdots,~P_n}$ of waiting processes such that $P_i$ is waiting for a resource held by $P_{i+1}$, and $P_n$ is waiting for a resource held by $P_0$|
- ### Resource Allocation Graph (RAG)
    - #### Vertices
        |Vertices|Notation|Definition|
        |:---:|:---:|:---:|
        |Process|$P = \set{P_0,~P_1,~\cdots,~P_n}$||
        |Resource Type|$R = \set{R_0,~R_1,~\cdots,~R_m}$||
    - #### Directed Edges
        |Directed Edges|Notation|Definition|
        |:---:|:---:|:---:|
        |Request Edge|$P_i \to R_j$||
        |Assignment Edge|$R_j \to P_i$||

# Methods for Handling Deadlocks
- ### Deadlock Prevention
- ### [Deadlock Avoidance](./methods-for-handling-deadlocks/deadlock-avoidance/deadlock-avoidance.md)
    - #### [Single Instance](#single-instance)：[Resource Allocation Graph Algorithm](./methods-for-handling-deadlocks/deadlock-avoidance/deadlock-avoidance.md#resource-allocation-graph-algorithm)
    - #### [Multiple Instances](#multiple-instances)：[Banker's Algorithm](./methods-for-handling-deadlocks/deadlock-avoidance/bankers-algorithm.md)
- ### Deadlock Detection and Recovery
    - ### [Deadlock Detection](./methods-for-handling-deadlocks/deadlock-detection-and-recovery/deadlock-detection.md)
    - ### [Deadlock Recovery](./methods-for-handling-deadlocks/deadlock-detection-and-recovery/deadlock-recovery.md)
- ### Deadlock Ignorance
    - #### Ostrich Algorithm
