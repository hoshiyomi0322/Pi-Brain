# Clock Signal
<div align="center"><img src="./image/clock-signal.png" width="30%"></div>

- ### Base Clock Frequency (BCLK) = Bus Speed {#bclk}
    - [Unit](/stem/unit.md)：$Hz$ (Hertz)

# CPU Clock
- ### CPU Execution Time (CPU Time) {#cpu-time}
    - $\text{CPU Time} = \text{Clock Cycle} \times \text{Clock Period} = \frac{\text{Clock Cycle}}{\text{Clock Rate}}$
- ### Clock Cycle
    - $\text{Clock Cycle} = \text{Instruction Count} \times \text{CPI}$
- ### Clock Rate (Clock Speed, Clock Frequency) {#clock-rate}
    - $\text{Clock Rate} = \frac{\text{Clock Cycle}}{\text{CPU Time}} = \text{BCLK} \times \text{CPU Multiplier}$
    - [Unit](/stem/unit.md)：$Hz$ (Hertz)
- ### Clock Period (Clock Cycle Time) {#clock-period}
    - $\text{Clock Period} = \frac{\text{CPU Time}}{\text{Clock Cycle}} = \frac{1}{\text{Clock Rate}}$
    - [Unit](/stem/unit.md)：$s$ (Second)
- ### Instruction Count
- ### Cycles Per Instruction (CPI) {#cpi}
    - $\text{CPI} = \frac{\text{Clock Cycle}}{\text{Instruction Count}}$
- ### CPU Multiplier (CPU Core Ratio)
- ### Performance = $\frac{1}{\text{CPU Time}}$
    - #### Benchmark
- ### Speedup = $\frac{\text{old CPU Time}}{\text{new CPU Time}}$ {#speedup}
- ### Million Instructions Per Second (MIPS)
    - $\text{MIPS} = \frac{\text{Instruction Count}}{\text{CPU Time} \times 10^6} = \frac{\text{Clock Rate}}{\text{CPI} \times 10^6}$
    - Instruction Count does not affect MIPS
- ### Elapsed Time = CPU Time + Wait Time
- ### Influencing Factor
    |Influencing Factor|[Instruction Count](#instruction-count)|[CPI](#cpi)|[Clock Rate](#clock-rate), [Clock Period](#clock-period)|
    |:---:|:---:|:---:|:---:|
    |[ISA](../isa/isa.md)|✓|✓|✓|
    |[Compiler](/stem/it/software-development/software-engineering/build-process/build-process.md#compiler)|✓|✓||
    |[Programming Language](/stem/it/coding/programming-language/programming-language.md)|✓|✓||
    |[Algorithm](/stem/it/coding/programming-language/data-structures-and-algorithms/algorithm/algorithm.md)|✓|✓||

# Memory Clock
- ### Memory Timing
    - [Unit](/stem/unit.md)：[Clock Cycle](#clock-cycle)
- ### Memory Frequency = [BCLK](#bclk) $\times$ Memory Multiplier
    - [Unit](/stem/unit.md)：$Hz$ (Hertz)
- ### Memory Multiplier

