---
title: Taylor-sorok
description: Taylor-polinomok, a Lagrange-féle maradéktag és nevezetes Maclaurin-sorok.
---

## A hatványsor együtthatói

Ha $f(x)=\sum_{k=0}^{\infty}a_kx^k$ egy origó körüli intervallumon, a
hatványsor tagonként differenciálható. Az $x=0$ helyen sorra
$f(0)=a_0$, $f'(0)=a_1$, $f''(0)=2!a_2$, $f'''(0)=3!a_3$, általában
$f^{(k)}(0)=k!a_k$. Ebből $a_k=f^{(k)}(0)/k!$.

<Definition title="Taylor-polinom" id="definition.2.13">

Ha $f$ legalább $p$-szer differenciálható az $x_0$ pontban, akkor az
$x_0$ középpontú, legfeljebb $p$-edfokú Taylor-polinomja

$$
T_p(x)=\sum_{k=0}^{p}\frac{f^{(k)}(x_0)}{k!}(x-x_0)^k,
\qquad f^{(0)}=f.
$$

Értéke és első $p$ deriváltja az $x_0$ pontban megegyezik $f$-ével.

</Definition>

<Example>

Legyen $f(x)=x^3+3x^2+2$ és $x_0=1$. Ekkor $f(1)=6$, $f'(1)=9$,
$f''(1)=12$, $f'''(1)=6$, tehát

$$
T_3(x)=6+9(x-1)+6(x-1)^2+(x-1)^3.
$$

</Example>

<Theorem title="Taylor-formula Lagrange-féle maradéktaggal" id="theorem.2.10">

Tegyük fel, hogy $f$ az $x_0$ és $x$ közötti zárt intervallumon $r$-szer
folytonosan differenciálható, a nyílt intervallumon pedig létezik az
$(r+1)$-edik deriváltja. Ha $x\ne x_0$, van a két pont között olyan $\xi$, hogy

$$
f(x)=\sum_{k=0}^{r}\frac{f^{(k)}(x_0)}{k!}(x-x_0)^k
+\underbrace{\frac{f^{(r+1)}(\xi)}{(r+1)!}(x-x_0)^{r+1}}_{R_r(x)}.
$$

<Proof>

Legyen

$$
F(t)=\sum_{k=0}^{r}\frac{f^{(k)}(t)}{k!}(x-t)^k+
\frac{c}{(r+1)!}(x-t)^{r+1}.
$$

Úgy választjuk $c$-t, hogy $F(x_0)=f(x)$. Mivel $F(x)=f(x)$ is teljesül,
a Rolle-tétel szerint van olyan $\xi$ a két pont között, ahol $F'(\xi)=0$.
Deriváláskor az összeg szomszédos tagjai kiesnek, és
$F'(t)=(f^{(r+1)}(t)-c)(x-t)^r/r!$. Innen $c=f^{(r+1)}(\xi)$.

</Proof>

</Theorem>

## A Taylor-sor és a függvény kapcsolata

<Definition title="Taylor-sor" id="definition.2.14">

Ha $f$ akárhányszor differenciálható $x_0$-ban, akkor a függvény
$x_0$ körüli Taylor-sora

$$
\sum_{k=0}^{\infty}\frac{f^{(k)}(x_0)}{k!}(x-x_0)^k.
$$

Ha $x_0=0$, ezt Maclaurin-sornak nevezzük.

</Definition>

<Theorem title="A Taylor-sor összege" id="theorem.2.11">

A Taylor-sor pontosan azokban az $x$ pontokban állítja elő $f(x)$-et,
ahol az $R_r(x)=f(x)-T_r(x)$ maradéktag $r\to\infty$ esetén nullához tart.

</Theorem>

## Nevezetes Maclaurin-sorok

| Függvény | Maclaurin-sor | Konvergencia |
| --- | --- | --- |
| $e^x$ | $\displaystyle\sum_{k=0}^\infty \frac{x^k}{k!}$ | $\mathbb R$ |
| $\sin x$ | $\displaystyle\sum_{k=0}^\infty(-1)^k\frac{x^{2k+1}}{(2k+1)!}$ | $\mathbb R$ |
| $\cos x$ | $\displaystyle\sum_{k=0}^\infty(-1)^k\frac{x^{2k}}{(2k)!}$ | $\mathbb R$ |
| $\arctan x$ | $\displaystyle\sum_{k=0}^\infty(-1)^k\frac{x^{2k+1}}{2k+1}$ | $[-1,1]$ |
| $\sinh x$ | $\displaystyle\sum_{k=0}^\infty\frac{x^{2k+1}}{(2k+1)!}$ | $\mathbb R$ |
| $\cosh x$ | $\displaystyle\sum_{k=0}^\infty\frac{x^{2k}}{(2k)!}$ | $\mathbb R$ |
| $\arctanh x$ | $\displaystyle\sum_{k=0}^\infty\frac{x^{2k+1}}{2k+1}$ | $(-1,1)$ |
| $\ln(1+x)$ | $\displaystyle\sum_{k=0}^\infty(-1)^k\frac{x^{k+1}}{k+1}$ | $(-1,1]$ |
| $(1+x)^\alpha$ | $\displaystyle\sum_{k=0}^\infty\binom{\alpha}{k}x^k$ | $(-1,1)$ biztosan |

A binomiális sornál a végpontok az $\alpha$ értékétől függnek. Ha $\alpha$
nemnegatív egész, az összeg véges polinom, így minden valós $x$-re értelmezett.
