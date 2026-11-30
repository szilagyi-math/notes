---
title: Fourier-sorok
description: Trigonometrikus sorok, Fourier-együtthatók, konvergencia és az x² periodikus kiterjesztésének sora.
---

## Trigonometrikus polinom és sor

<Definition title="Trigonometrikus polinom" id="definition.2.15">

Az $a_0+\sum_{k=1}^n(a_k\cos kx+b_k\sin kx)$ alakú függvényt
trigonometrikus polinomnak nevezzük.

</Definition>

<Definition title="Trigonometrikus sor" id="definition.2.16">

A trigonometrikus polinomok fenti alakját végtelen összegre kiterjesztve
kapjuk az $a_0+\sum_{k=1}^{\infty}(a_k\cos kx+b_k\sin kx)$
trigonometrikus sort.

</Definition>

Ha az összeg létezik, $2\pi$ szerint periodikus. Ha a sor egyenletesen
konvergens, az összegfüggvény folytonos, mert a részletösszegek folytonosak.

## Fourier-együtthatók

<Definition title="Fourier-sor" id="definition.2.17">

Legyen $p>0$, és legyen $f$ egy $2p$ szerint periodikus, egy perióduson
Riemann-integrálható függvény. A Fourier-sora

$$
a_0+\sum_{k=1}^{\infty}
\left(a_k\cos\frac{k\pi x}{p}+b_k\sin\frac{k\pi x}{p}\right).
$$

Az együtthatók:

$$
\begin{aligned}
a_0&=\frac{1}{2p}\int_0^{2p} f(x)\,\dd x,\\
a_k&=\frac1p\int_0^{2p}f(x)\cos\frac{k\pi x}{p}\,\dd x,\\
b_k&=\frac1p\int_0^{2p}f(x)\sin\frac{k\pi x}{p}\,\dd x.
\end{aligned}
$$

</Definition>

Az integrálás bármely teljes perióduson elvégezhető. Az együtthatók képlete a
szinusz- és koszinuszfüggvények egy perióduson vett ortogonalitásából adódik.
Ha az $f$-et előállító trigonometrikus sor tagonként integrálható, az
együtthatói megegyeznek a Fourier-együtthatókkal.

<Statement>

Páros függvénynél $b_k=0$ minden $k$-ra. Páratlan függvénynél $a_0=0$ és
$a_k=0$ minden $k$-ra. Ez abból következik, hogy $[-p,p]$-n a páratlan
integrandus integrálja nulla.

</Statement>

## Pontbeli konvergencia

<Theorem title="A Fourier-sor összege egy pontban" id="theorem.2.12">

Ha az integrálható periodikus $f$-nek létezik véges bal és jobb oldali
határértéke $x_0$-ban, és a Fourier-sora ott konvergens, akkor az összege

$$
\frac{f(x_0-)+f(x_0+)}{2}.
$$

Folytonossági pontban ez $f(x_0)$.

</Theorem>

<Theorem title="Elégséges feltétel a konvergenciára" id="theorem.2.13">

Ha az integrálható, $2\pi$ szerint periodikus $f$ egy perióduson szakaszonként
monoton, és az $x_0$ pontban differenciálható, akkor a Fourier-sora $x_0$-ban
konvergens, és összege $f(x_0)$.

</Theorem>

## Kidolgozott példa: $x^2$ periodikus kiterjesztése

<Example>

Legyen $f(x)=x^2$ a $[-\pi,\pi]$ intervallumon, majd terjesszük ki
$2\pi$-periodikusan. A függvény páros, így $b_k=0$. Az állandó tag

$$
a_0=\frac1{2\pi}\int_{-\pi}^{\pi}x^2\,\dd x
=\frac1{2\pi}\left[\frac{x^3}{3}\right]_{-\pi}^{\pi}
=\frac{\pi^2}{3}.
$$

A koszinuszos együtthatóhoz kétszer parciálisan integrálunk. Mivel a szinusz
a két végponton nulla, marad

$$
\begin{aligned}
a_k
&=\frac1{\pi}\int_{-\pi}^{\pi}x^2\cos(kx)\,\dd x\\
&=\frac1{\pi}\left[\frac{2x\cos(kx)}{k^2}\right]_{-\pi}^{\pi}
=\frac{4(-1)^k}{k^2}.
\end{aligned}
$$

Így a Fourier-sor

$$
F(x)=\frac{\pi^2}{3}+\sum_{k=1}^{\infty}\frac{4(-1)^k}{k^2}\cos(kx).
$$

A konvergenciatétel szerint a periódusok belsejében $F(x)=f(x)$. Az
$1/k^2$ majoráns miatt a sor egyenletesen konvergens, ezért $F$ folytonos.
Mivel a periodikus kiterjesztés a periódushatárokon is folytonos, ott is
$F(x)=f(x)$.

</Example>
