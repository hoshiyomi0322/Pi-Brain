# Continuous Uniform Distribution
|Property|Description|
|:---:|:---:|
|Notation|$X\sim U_c\left(a,~b\right)$|
|[Random Variable](../../probability-theory.md#random-variable)|$X \in \left[a,~b\right]$|
|Parameters|$a\le b$|
|[PDF](../distribution-function.md#probability-function)|$\begin{cases} {\frac{1}{b-a}} & {\text{for }x \in \left[a,~b\right]} \\ 0&\text{otherwise} \end{cases}$|
|[CDF](../distribution-function.md#cumulative-distribution-function-cdf)|$\begin{cases} 0&{\text{for }x<a} \\ {\frac{x-a}{b-a}} & {\text{for }x \in \left[a,~b\right]} \\ 1&{\text{for }x>b} \end{cases}$|
|[Mean](../../expected-value.md)|$\frac{a+b}{2}$|
|[Variance](../../../statistics/variance.md#variance)|$\frac{\left(b-a\right)^2}{12}$|

# Normal Distribution (Gaussian Distribution)
|Property|Description|
|:---:|:---:|
|Notation|$X\sim N\left(μ,~σ^2\right)$|
|[Random Variable](../../probability-theory.md#random-variable)||
|Parameters|$\begin{cases}{μ=\text{Mean}}\\{σ^2=\text{Variance}}\end{cases}$||
|[PDF](../distribution-function.md#probability-function)|$\frac{1}{σ\sqrt{2π}}\cdot \exp{\left(-\frac{1}{2}\frac{\left(x-μ\right)^2}{σ^2}\right)}$|
|[CDF](../distribution-function.md#cumulative-distribution-function-cdf)|
|[Mean](../../expected-value.md)|$μ$|
|[Variance](../../../statistics/variance.md#variance)|$σ^2$|
- ### Standard Normal Distribution ($μ=0,~σ^2=1$)
    - ### [Standardization](../../../statistics/descriptive-statistics.md#standardization)：$X\sim N\left(μ,~σ^2\right) \xrightarrow{Standardize} Z\sim N\left(0,~1\right)$
    - ### [Z-score](../../../statistics/descriptive-statistics.md#standard-score-z-score)：$Z=\frac{X-μ}{σ}$
- ### 68–95–99.7 Rule (Empirical Rule)
    <img src="../image/empirical-rule.png" width="55%">

# Log-Normal Distribution
|Property|Description|
|:---:|:---:|
|Notation|$X\sim Lognormal\left(μ,~σ^2\right)$|
|[Random Variable](../../probability-theory.md#random-variable)||
|Parameters||
|[PDF](../distribution-function.md#probability-function)|$\frac{1}{xσ\sqrt{2π}}\cdot \exp{\left(-\frac{\left(\ln{\left(x\right)}-μ\right)^2}{2σ^2}\right)}$|
|[CDF](../distribution-function.md#cumulative-distribution-function-cdf)||
|[Mean](../../expected-value.md)|$\exp{\left(μ+\frac{σ^2}{2}\right)}$|
|[Variance](../../../statistics/variance.md#variance)|$\left(\exp{\left(σ^2\right)}-1\right)\cdot\exp{\left(2μ+σ^2\right)}$|

# [Distributions related to the Gamma Function](distributions-related-to-the-gamma-function.md)
- ### [Gamma Distribution (scale)](distributions-related-to-the-gamma-function.md#gamma-distribution-scale)
- ### [Gamma Distribution (rate)](distributions-related-to-the-gamma-function.md#gamma-distribution-rate)
- ### [Exponential Distribution](distributions-related-to-the-gamma-function.md#exponential-distribution)
- ### [Erlang Distribution](distributions-related-to-the-gamma-function.md#erlang-distribution)
- ### [Weibull Distribution](distributions-related-to-the-gamma-function.md#weibull-distribution)
- ### [Beta Distribution](distributions-related-to-the-gamma-function.md#beta-distribution)

