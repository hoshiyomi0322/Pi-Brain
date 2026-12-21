# Paging
<div align="center"><img src="./image/paging.png" width="40%"></div>

- ### Page：a portion of logical memory
    - #### Page number (p)
    - #### Page offset (d)
- ### Frame：a portion of physical memory
    - #### Frame number (f)
    - #### Frame offset (d)
- ### Address translation
    - #### [Logical address](../../memory-management.md#logical-address) = $p\times n + d$
    - #### [Physical address](../../memory-management.md#physical-address) = $f\times n + d$
- ### Page size (Frame size) = $n$
- ### Offset (d)
    - [Page offset (d)](#page-offset-d) = [Frame offset (d)](#frame-offset-d)
    - $0 \le d < n$

# Page Table
<div align="center"><img src="./image/page-table-entry.png" width="45%"></div>

- ### [Page number (p)](#page-number-p) → [Frame number (f)](#frame-number-f)
- ### Page Table Entry
    - #### Frame Number
    - #### Valid/Invalid Bit (Present/Absent Bit)
    - #### Protection Bits
    - #### Reference Bit (Accessed Bit)
    - #### Caching Bits
    - #### Dirty Bit (Modified Bit)

# Translation Lookaside Buffer (TLB)
- ### TLB Hit
- ### TLB Miss

# Copy-on-Write (CoW)

# Effective Access Time (EAT)

# Demand Paging
- ### Lazy Swapper (Pager)

# [Page Fault](../../virtual-memory/page-fault/page-fault.md)
- ### [Belady's Anomaly](../../virtual-memory/page-fault/page-fault.md#beladys-anomaly)
- ### [Frame Allocation Algorithm](../../virtual-memory/page-fault/frame-allocation-algorithm.md)
- ### [Page Replacement Algorithm](../../virtual-memory/page-fault/page-replacement-algorithm.md)
- ### [Page Buffering Algorithm](../../virtual-memory/page-fault/page-fault.md#page-buffering-algorithm)
