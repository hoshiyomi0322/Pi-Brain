# Memory Allocation
- ### [Contiguous Allocation](./memory-management-scheme/contiguous-memory-management-scheme.md)
- ### [Non-Contiguous Allocation](./memory-management-scheme/non-contiguous-memory-management-scheme.md)

# Memory Hierarch
- ### [Memory Hierarchy](../../computer-hardware/memory/memory.md#memory-hierarchy)

# Address
<div align="center"><img src="./image/address.png" width="50%"></div>

- ### Logical Address
- ### Physical Address
- ### Memory-Management Unit (MMU)

# Address Binding
<div align="center"><img src="./image/address-binding.png" width="35%"></div>

- ### Compile Time
- ### Load Time
- ### Execution Time

# Register
- ### Base Register：holds the first logical address
- ### Bound Register
- ### Limit Register

# Address Translation
- ### physical address = base + logical address
- ### logical address < bound
- ### bound = base + limit

# Fragmentation
- ### Internal Fragmentation (Fixed-size)
- ### External Fragmentation (Variable-size)

# Process Memory Layout
<div align="center"><img src="./image/process-memory-layout.png" width="35%"></div>

- ### Kernel Space
    - Content：Command-Line Arguments, Environment Variables
- ### Stack
    - Characteristic：Grows Downward
    - Content：Local Variables, Parameters, Return Address, Stack Frame
- ### Heap
    - Characteristic：Grows Upward
    - Content：Dynamic Memory Allocation
- ### Uninitialized Data (Block Started by Symbol, BSS)
- ### Initialized Data
    - Content：Global Variables, Static Variables
- ### Text Segment (Code Segment)
    - Characteristics：Read-Only
    - Contents：Compiled Machine Instructions ([Executable Code](../../computer-organization-and-architecture/build-process/build-process.md#executable-code))

# Out of Memory (OOM)


# Virtual memory
- ### Thrashing
    <img src="./image/thrashing.png" width="50%">
- ### Virtual Address Space
    - #### User Space
    - #### Kernel Space
- ### Page Fault
    - #### Frame Allocation Algorithm
    - #### Page Replacement Algorithm
        - First-In-First-Out (FIFO) Algorithm
        - Optimal Algorithm
        - Least Recently Used (LRU) Algorithm
            - Second-Chance Algorithm (Clock Algorithm)
            - Enhanced Second-Chance Algorithm
        - Counter Algorithm
            - Lease Frequently Used (LFU) Algorithm
            - Most Frequently Used (MFU) Algorithm
        - Page Buffering Algorithm

# Swapping
<div align="center"><img src="./image/swapping.png" width="50%"></div>

# Locality
- ### Temporal Locality
- ### Spatial Locality

# Cache Miss
- ### Compulsory Miss
- ### Capacity Miss
- ### Conflict Miss

# Memory Leak

