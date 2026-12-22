# Variable
|Variable|Data Structure|Definition|
|:---:|:---:|:---:|
|$\text{Available}\left[ j \right] = k$|Vector of length $m$|There are $k$ instances of $R_j$ available|
|$\text{Max}\left[ i,~j \right] = k$|$n \times m$ Matrix|$P_i$ may request at most $k$ instances of $R_j$|
|$\text{Allocation}\left[ i,~j \right]= k$|$n \times m$ Matrix|$P_i$ is currently allocated $k$ instances of $R_j$|
|$\text{Need}\left[ i,~j \right] = k$|$n \times m$ Matrix|$P_i$ may need $k$ more instances of $R_j$ to complete its task|
|$\text{Allocation}_i ,~ \text{Need}_i$|Vectors of length $m$|Represent the $i$-th row of the $\text{Allocation}$ and $\text{Need}$ matrices<br>(resources allocated to and needed by $P_i$)|
- **Process**
   - $n$ = number of Processes
   - Process $P_i$ ($0 \le i < n$)
- **Resource Type**
   - $m$ = number of Resource Types
   - Resource Type $R_j$ ($0 \le j < m$)
- $\text{Need}\left[ i,~j \right] = \text{Max}\left[ i,~j \right] - \text{Allocation}\left[ i,~j \right]$

# Safety Algorithm
- ### Variable
   |Variable|Data Structure|Definition|
   |:---:|:---:|:---:|
   |$\text{Work}$|Vector of length $m$|Available resources during the simulation|
   |$\text{Finish}\left[ i \right]$|Vector of length $n$ (Boolean)|Indicates whether process $P_i$ has finished its task|
- ### Step
   1. **Initialize**
      - $\text{Work} = \text{Available}$
      - $\text{Finish}\left[ i \right] = \text{false}$ for $i = 0, 1, \dots, n - 1$
   2. **Find an index $i$ such that both**
      - $\text{Finish}\left[ i \right] == \text{false}$
      - $\text{Need}_i \le \text{Work}$
      - If no such $i$ exists, go to Step 4
   3. **Simulate Execution & Release Resources**
      - $\text{Work} = \text{Work} + \text{Allocation}_i$
      - $\text{Finish}\left[ i \right] = \text{true}$
      - Go to Step 2
   4. **Check Safety**
      - If $\text{Finish}\left[ i \right] == \text{true}$ for all $i$, then the system is in a safe state
      - The order of processes forms a safe sequence
- ### Example

# Resource-Request Algorithm
- ### Variable
   |Variable|Data Structure|Definition|
   |:---:|:---:|:---:|
   |$\text{Request}_i\left[ j \right] = k$|Vector of length $m$|$P_i$ requests $k$ instances of $R_j$|
- ### Steps
   1. **Check Claim Limit**
      - If $\text{Request}_i \le \text{Need}_i$, go to Step 2
      - Otherwise, raise an error condition, since process $P_i$ has exceeded its maximum claim
   2. **Check Resource Availability**
      - If $\text{Request}_i \le \text{Available}$, go to Step 3
      - Otherwise, $P_i$ must wait, since the resources are not available
   3. **Pretend to Allocate Resources**
      - $\text{Available} = \text{Available} - \text{Request}_i$
      - $\text{Allocation}_i = \text{Allocation}_i + \text{Request}_i$
      - $\text{Need}_i = \text{Need}_i - \text{Request}_i$
   4. **Run Safety Algorithm**
      - If the result is safe state, then resources are allocated to $P_i$
      - If the result is unsafe state, then $P_i$ must wait for $\text{Request}_i$, and the old resource-allocation state is restored (undo Step 3)
- ### Example
