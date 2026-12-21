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
    - Contents：Compiled Machine Instructions ([Executable Code](../../../software-development/software-engineering/build-process/build-process.md#executable-code))

# Swapping
<div align="center"><img src="./image/swapping.png" width="50%"></div>

# [Memory Allocation](./memory-allocation/memory-allocation.md)
- ### [Contiguous Allocation](./memory-allocation/memory-allocation.md#contiguous-allocation)
    - #### [Single Contiguous](./memory-allocation/contiguous-allocation/single-contiguous.md)
    - #### [Multiple Partitioning](./memory-allocation/contiguous-allocation/multiple-partitioning.md)
- ### [Non-Contiguous Allocation](./memory-allocation/memory-allocation.md#non-contiguous-allocation)
    - #### [Paging (fixed-size)](./memory-allocation/non-contiguous-allocation/paging.md)
    - #### [Segmentation (variable-size)](./memory-allocation/non-contiguous-allocation/segmentation.md)
- ### [Fragmentation](./memory-allocation/memory-allocation.md#fragmentation)
- ### [Hole](./memory-allocation/memory-allocation.md#hole)

# [Virtual Memory](./virtual-memory/virtual-memory.md)
- ### [Page Fault](./virtual-memory/page-fault/page-fault.md)
- ### [Thrashing](./virtual-memory/virtual-memory.md#thrashing)
- ### [Virtual Address Space](./virtual-memory/virtual-memory.md#virtual-address-space)

# [Cache](../../computer-organization-and-architecture/cache/cache.md)
- ### [Cache Replacement Policies](../../computer-organization-and-architecture/cache/cache-replacement-policies/cache-replacement-policies.md)

# Locality
- ### Temporal Locality
- ### Spatial Locality

# Out of Memory (OOM)

# Memory Leak

