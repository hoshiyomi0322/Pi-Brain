# Stochastic Oscillator (KD)
- ### $\%K = \frac{\text{Price}-\text{Low}_N}{\text{High}_N-\text{Low}_N} \times 100$
    - $\text{Price}$ = the last closing price
    - $\text{Low}_N$ = the lowest price over the last N periods
    - $\text{High}_N$ = the highest price over the last N periods
- ### $\%D = \frac{\%K_1+\%K_2\%K_3}{3}$
    - $\%D$ is a 3-period simple moving average of $\%K$
- ### [Momentum](../../price-action/market-structure/trend.md)
    |State|[Momentum](../../price-action/market-structure/trend.md) (Short-term)|Trading Action|
    |:---:|:---:|:---:|
    |$\%K > \%D$|Bullish|Go long|
    |$\%K < \%D$|Bearish|Go short|

# Fast Stochastic Oscillator

# Slow Stochastic Oscillator

# Raw Stochastic Value (RSV, Raw %K) {#rsv}
- ### Formula：$RSV = \frac{C-L_n}{H_n-L_n} \times 100\%$
    - $n$ = Lookback period (usually 9 days)
    - $C$ = Current <a href="../../../trading/trading.md#closing-price">Closing price</a>
    - $H_n$ = <a href="../../../trading/trading.md#highest-price">Highest Price</a> of the past n days
    - $L_n$ = <a href="../../../trading/trading.md#lowest-price">Lowest Price</a> of the past n days

# Stochastic Crossover
|Stochastic Crossover|Description|Trading Action|
|:---:|:---:|:---:|
|Golden Cross|$\%K$ crosses above $\%D$|Go long|
|Death Cross|$\%K$ crosses below $\%D$|Go short|

# [Overbought and Oversold](oscillators.md#overbought-and-oversold)
|[Overbought and Oversold](oscillators.md#overbought-and-oversold)|Description|
|:---:|:---:|
|[Overbought](oscillators.md#overbought)|$\%K > 80$ and $\%D > 80$|
|[Oversold](oscillators.md#oversold)|$\%K < 20$ and $\%D < 20$|

# KDJ Indicator

