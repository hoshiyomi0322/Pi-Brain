# Types of Pipelines
- ### Instruction Pipeline
- ### Arithmetic Pipeline

# Non-pipelined (Single-Cycle)
- ### [CPU Time](/stem/it/computer-science/computer-organization-and-architecture/system-clock/system-clock.md#cpu-time)$_{\text{non-pipeline}}$ = $\text{Clock Cycle}_{\text{non-pipeline}} \times \text{Clock Period}_{\text{non-pipeline}}$
- ### [Clock Period](/stem/it/computer-science/computer-organization-and-architecture/system-clock/system-clock.md#clock-period)$_{\text{non-pipeline}}$ = $\sum \text{Stage Delay}$
    - Stage Delay：execution time of a single stage
- ### [Clock Cycle](/stem/it/computer-science/computer-organization-and-architecture/system-clock/system-clock.md#clock-cycle)$_{\text{non-pipeline}}$ = $n$
    - $n$ = [Instruction Count](/stem/it/computer-science/computer-organization-and-architecture/system-clock/system-clock.md#instruction-count)

# Pipelined
- ### [CPU Time](/stem/it/computer-science/computer-organization-and-architecture/system-clock/system-clock.md#cpu-time)$_{\text{pipeline}}$ = $\text{Clock Cycle}_{\text{pipeline}} \times \text{Clock Period}_{\text{pipeline}}$
- ### [Clock Period](/stem/it/computer-science/computer-organization-and-architecture/system-clock/system-clock.md#clock-period)$_{\text{pipeline}}$ = $\max{\left(\text{Stage Delay}_1,~ \dots,~ \text{Stage Delay}_k\right)} + \text{Pipeline Register Overhead}$
    - Pipeline Register Overhead：latency of inter-stage pipeline registers
- ### [Clock Cycle](/stem/it/computer-science/computer-organization-and-architecture/system-clock/system-clock.md#clock-cycle)$_{\text{pipeline}}$ = $k+\left(n-1\right) + \text{Stall Cycles}$
    - $k$ = Number of Stages
    - Stall Cycles：extra cycles caused by [pipeline hazards](#pipeline-hazard)
- ### [Speedup](/stem/it/computer-science/computer-organization-and-architecture/system-clock/system-clock.md#speedup) = $\frac{\text{CPU Time}_{\text{non-pipeline}}}{\text{CPU Time}_{\text{pipeline}}}$

# Five-Stage Pipeline
<div align="center"><img src="./image/five-stage-pipeline.png" width="50%"></div>

- ### Five-Stage
    <img src="./image/five-stage.png" width="30%">

    - #### Instruction Fetch (IF)
    - #### Instruction Decode & Register Read (ID)
    - #### Execution or Address Calculation (EX)
    - #### Memory Access (MEM)
    - #### Write Back (WB)
- ### Pipeline Register：register between stages
    - #### IF/ID, ID/EX, EX/MEM, MEM/WB

# [Pipeline Hazard](./pipeline-hazard/pipeline-hazard.md)
- ### [Pipeline Hazard Solution](./pipeline-hazard/pipeline-hazard.md#pipeline-hazard-solution)

