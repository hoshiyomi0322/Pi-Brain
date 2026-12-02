# Frequency Response
|Filter|Definition|Bandwidth ($BW$)|
|:---:|:---:|:---:|
|**Low-Pass Filter**|<img src="./image/low-pass-filter.png" width="70%"><br>Allows low frequencies ($ω<ω_c$) to pass|$BW=ω_c$|
|**High-Pass Filter**|<img src="./image/high-pass-filter.png" width="70%"><br>Allows high frequencies ($ω>ω_c$) to pass|$BW=\infty-ω_c$|
|**Band-Pass Filter**|<img src="./image/band-pass-filter.png" width="70%"><br>Allows frequencies within a specific band ($ω_{cH}<ω<ω_{cL}$) to pass|$BW=ω_{cH}-ω_{cL}$|
|**Band-Stop Filter**|<img src="./image/band-stop-filter.png" width="70%"><br>Attenuates or blocks frequencies within a specific band ($ω_{cH}<ω<ω_{cL}$)|$BW=ω_{cH}-ω_{cL}$|
|**All-Pass Filter**|Passes all frequencies equally in gain ($|H\left(jω\right)|$)|$BW=\infty$|
- ### Frequency：$f=\frac{ω}{2π}$

# Transfer Function
- ### Transfer Function：$H\left(s\right)=H\left(jω\right)=\frac{V_o}{V_i}$
- ### $H\left(jω\right)=a+bj$
    - $H\left(jω\right)=|H\left(jω\right)| \times \left(\cos⁡{θ} + j\sin{θ}\right)=|H\left(jω\right)|×e^{jθ}$
    - [Magnitude](/stem/math/algebra/complex-analysis/complex-analysis.md#magnitude)：$|H\left(jω\right)|=\sqrt{a^2+b^2}$
    - [Phase](/stem/math/algebra/complex-analysis/complex-analysis.md#argument)：$\angle H\left(jω\right)=θ=\arctan{⁡(\frac{b}{a})}$
- ### $s=jω$

# Low-Pass Filter and High-Pass Filter ([First-Order Circuit](../../electronic-circuit/analog-electronics/analog-circuit/linear-circuit/first-order-circuit.md))
- ### Cutoff Frequency：$ω_c=\frac{1}{τ}$
    - $τ$ = <a href="../../electronic-circuit/analog-electronics/analog-circuit/linear-circuit/first-order-circuit.md#time-constant">Time constant</a>

# Band-Pass Filter and Band-Stop Filter ([Second-Order Circuit](../../electronic-circuit/analog-electronics/analog-circuit/linear-circuit/second-order-circuit.md))
- ### Cutoff Frequency
    - #### Lower Cutoff Frequency：$ω_{cL}$
    - #### Upper Cutoff Frequency：$ω_{cH}$
    - #### Center Frequency：$ω_0=\sqrt{ω_{cL} \times ω_{cH}}$

# Digital Filter
- ### Impulse Response
    - #### Finite Impulse Response (FIR)
    - #### Infinite Impulse Response (IIR)
- ### Recursive Filter
    - #### Kalman Filter
