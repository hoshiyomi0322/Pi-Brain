# Page Fault
- ### [Demand Paging](../../memory-allocation/non-contiguous-allocation/paging.md#demand-paging)
- ### [Copy-on-Write (CoW)](../../memory-allocation/non-contiguous-allocation/paging.md#copy-on-write-cow)
- ### Victim Page

# Page Fault Handling
<div align="center"><img src="./image/page-fault-handling.png" width="50%"></div>

# Page Fault Rate
- ### Page Fault Rate (p) = $\frac{\text{Number of Page Faults}}{\text{Total Number of Memory References}}$
- ### Range：$0 \le p \le 1$
    |Page Fault Rate|Description|
    |:---:|:---:|
    |$p=0$|No page faults|
    |$p=1$|Every reference causes a fault|

# Belady's Anomaly (Bélády's Anomaly)

# [Frame Allocation Algorithm](frame-allocation-algorithm.md)
- ### [Fixed Allocation](frame-allocation-algorithm.md#fixed-allocation)
    - #### [Equal Allocation](frame-allocation-algorithm.md#equal-allocation)
    - #### [Proportional Allocation](frame-allocation-algorithm.md#proportional-allocation)
- ### [Priority Allocation](frame-allocation-algorithm.md#priority-allocation)
- ### [Local Allocation and Global Allocation](frame-allocation-algorithm.md#local-allocation-and-global-allocation)
    - #### [Local Allocation](frame-allocation-algorithm.md#local-allocation)
    - #### [Global Allocation](frame-allocation-algorithm.md#global-allocation)

# [Page Replacement Algorithm](page-replacement-algorithm.md)
- ### [First-In-First-Out (FIFO) Algorithm](page-replacement-algorithm.md#first-in-first-out-fifo-algorithm)
- ### [Optimal Algorithm (Bélády's Algorithm)](page-replacement-algorithm.md#optimal-algorithm-béládys-algorithm)
- ### [Least Recently Used (LRU) Algorithm](page-replacement-algorithm.md#least-recently-used-lru-algorithm)
- ### [LRU Approximation Algorithm](page-replacement-algorithm.md#lru-approximation-algorithm)
    - #### [Second-Chance Algorithm (Clock Algorithm)](page-replacement-algorithm.md#second-chance-algorithm-clock-algorithm)
    - #### [Enhanced Second-Chance Algorithm](page-replacement-algorithm.md#enhanced-second-chance-algorithm)
- ### [Counter Algorithm](page-replacement-algorithm.md#counter-algorithm)
    - #### [Lease Frequently Used (LFU) Algorithm](page-replacement-algorithm.md#lease-frequently-used-lfu-algorithm)
    - #### [Most Frequently Used (MFU) Algorithm](page-replacement-algorithm.md#most-frequently-used-mfu-algorithm)

# Page Buffering Algorithm
- ### Free Frame Pool

