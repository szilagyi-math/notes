---
title: "Fogalmak, definíciók"
description: "Komplex számok a Gauss-számsíkon, algebrai, trigonometrikus és exponenciális alak, műveletek és gyökvonás."
---

## Algebrai alak és a Gauss-számsík

<Example>

A könyv kiinduló példája az $x+y=-10$, $xy=40$ egyenletrendszer. Az $x$ és $y$ a
$t^2+10t+40=0$ polinom gyökei. A megoldóképlet szerint
$t=-5\pm\sqrt{-15}$, így a rendszernek nincs valós megoldása. A képzetes
egységet bevezetve a két gyök $-5+\iu\sqrt{15}$ és $-5-\iu\sqrt{15}$. A rendszer
megoldásai a két gyökből képezett rendezett párok, mindkét sorrendben.

</Example>

<BlueBox>

A képzetes egység jele $\iu$, ahol $\iu^2=-1$. Minden komplex szám egyértelműen
felírható $z=a+b\iu$ alakban, ahol $a,b\in\mathbb R$. A valós rész
$\iRe z=a$, a képzetes rész $\iIm z=b$. A komplex számok halmazának jele
$\mathbb C$.

A Gauss-számsíkon a $z=a+b\iu$ számot az $(a,b)$ pont ábrázolja. A vízszintes
tengely a valós, a függőleges tengely a képzetes tengely. Ez kölcsönösen
egyértelmű megfeleltetés $\mathbb C$ és $\mathbb R\times\mathbb R$ között.

![A z pont vetülete a valós tengelyen a, a képzetes tengelyen b.](/static/notes/G1/complex-plane.svg)

</BlueBox>

<Definition title="Két komplex szám egyenlősége" id="definition.2.1">

Ha $z_j=a_j+b_j\iu$, akkor $z_1=z_2$ pontosan akkor, ha $a_1=a_2$ és $b_1=b_2$.

</Definition>

<Definition title="Komplex számok összege" id="definition.2.2">

$$
z_1+z_2=(a_1+a_2)+(b_1+b_2)\iu.
$$

A kivonásnál ugyanígy külön vonjuk ki a valós és a képzetes részeket.

</Definition>

<Definition title="Konjugált" id="definition.2.3">

A $z=a+b\iu$ konjugáltja $\overline z=a-b\iu$. A Gauss-síkon ez a valós
tengelyre való tükrözés. A konjugált segítségével
$z+\overline z=2a$ és $z\overline z=a^2+b^2$, tehát mindkét eredmény valós.

</Definition>

<Definition title="Két komplex szám szorzata" id="definition.2.4">

A zárójelek felbontásakor $\iu^2=-1$-et használjuk:

$$
\begin{aligned}
z_1z_2
&=a_1a_2+(a_1b_2+a_2b_1)\iu+b_1b_2\iu^2\\
&=(a_1a_2-b_1b_2)+(a_1b_2+a_2b_1)\iu.
\end{aligned}
$$

</Definition>

<Example>

$(2+3\iu)+(1-2\iu)=3+\iu$, míg $(2+3\iu)(1-2\iu)=8-\iu$.
Az utóbbi szorzásnál a $(3\iu)(-2\iu)=-6\iu^2=6$ tag a valós részhez adódik.

</Example>

## Polárkoordináták és a komplex szám alakjai

<BlueBox>

A $z=a+b\iu$ abszolút értéke $r=|z|=\sqrt{a^2+b^2}$. Ha $z\ne0$, az
argumentum a pozitív valós féltengely és az origóból $z$-be mutató vektor
irányított szöge, a szokásos pozitív forgásirány szerint. Egy argumentumot
$\varphi$-vel jelölünk, a többi érték $\varphi+2k\pi$, ahol $k\in\mathbb Z$.

![A polárrácson az origótól mért távolság r, a pozitív valós féltengelyhez mért szög φ.](/static/notes/G1/polar-coordinates.svg)

</BlueBox>

A trigonometrikus, exponenciális és algebrai alak kapcsolata:

$$
\begin{aligned}
z&=a+b\iu=r(\cos\varphi+\iu\sin\varphi)=r e^{\iu\varphi},\\
a&=r\cos\varphi,\qquad b=r\sin\varphi.
\end{aligned}
$$

Az exponenciális alak alapja az Euler-formula:
$e^{\iu\varphi}=\cos\varphi+\iu\sin\varphi$. Algebrai alakból indulva a
$\cos\varphi=a/r$ és $\sin\varphi=b/r$ együttesen választja ki a helyes
síknegyedet. A $\arctan(b/a)$ önmagában csak $a>0$ esetén ad mindig megfelelő
argumentumot. A nullához nem tartozik kitüntetett irány, ezért argumentuma
nincs definiálva.

## Szorzás és osztás poláris alakban

A szögösszegképletek alapján szorzáskor az abszolút értékeket összeszorozzuk,
az argumentumokat összeadjuk:

$$
z_1z_2=r_1r_2
\bigl(\cos(\varphi_1+\varphi_2)+\iu\sin(\varphi_1+\varphi_2)\bigr).
$$

Osztáskor, ha $z_1,z_2\ne0$, a hosszakat elosztjuk, az argumentumokat kivonjuk:

$$
\frac{z_1}{z_2}=\frac{r_1}{r_2}
\bigl(\cos(\varphi_1-\varphi_2)+\iu\sin(\varphi_1-\varphi_2)\bigr).
$$

Ha $z_1=0$ és $z_2\ne0$, a hányados $0$. Algebrai alakban a nevező
konjugáltjával bővíthetünk: $z_1/z_2=z_1\overline{z_2}/|z_2|^2$.

## Hatványozás és gyökvonás

<Statement>

A **Moivre–Laplace-képlet** szerint, ha $n$ pozitív egész, akkor

$$
\bigl(r(\cos\varphi+\iu\sin\varphi)\bigr)^n
=r^n\bigl(\cos(n\varphi)+\iu\sin(n\varphi)\bigr).
$$

<Proof title="Teljes indukció">

Az $n=1$ eset közvetlen. Ha a képlet $n=k$-ra igaz, szorozzuk meg
$r(\cos\varphi+\iu\sin\varphi)$-vel. A szorzás szabálya szerint az új hossz
$r^k r=r^{k+1}$, az argumentum $k\varphi+\varphi=(k+1)\varphi$. Ez az
$n=k+1$ eset, így a képlet minden pozitív egészre igaz.

</Proof>

</Statement>

Ha $z=r e^{\iu\varphi}\ne0$, akkor a $w^n=z$ egyenletnek pontosan $n$
különböző megoldása van:

$$
w_k=\sqrt[n]{r}
\left(\cos\frac{\varphi+2k\pi}{n}
+\iu\sin\frac{\varphi+2k\pi}{n}\right),
\qquad k=0,1,\ldots,n-1.
$$

A gyökök az origó körüli, $\sqrt[n]{r}$ sugarú körön vannak, szögtávolságuk
$2\pi/n$. Ha $n\ge3$, egy szabályos $n$-szög csúcsait adják. A $0$ egyetlen
$n$-edik gyöke $0$.

![Egy nem nulla komplex szám ötödik gyökei szabályos ötszög csúcsain.](/static/notes/G1/complex-roots.svg)

<Example>

Az $n$-edik egységgyökök az $1$ gyökei, vagyis $e^{2k\pi\iu/n}$, ahol
$k=0,\ldots,n-1$. A negyedik egységgyökök rendre $1,\iu,-1,-\iu$.

</Example>

## A komplex számtest és az algebra alaptétele

<Note>

A $(\mathbb C,+,\cdot)$ test. Az összeadás és a szorzás kommutatív és
asszociatív, a szorzás disztributív az összeadásra nézve. A műveletek
egységelemei $0$ és $1$. Minden számnak van additív inverze, és $0$ kivételével
multiplikatív inverze is. A testet nem lehet a műveletekkel összeegyeztethetően
rendezni, mert ilyen rendezésben minden négyzet nemnegatív volna, miközben
$\iu^2=-1$.

</Note>

<Theorem title="Az algebra alaptétele" id="theorem.2.1">

Minden $n\ge1$ fokú, komplex együtthatós polinomnak pontosan $n$ gyöke van
$\mathbb C$-ben, multiplicitással számolva.

</Theorem>

Valós együtthatók esetén a nem valós gyökök konjugált párokban jelennek meg.
Ezért egy valós együtthatós polinom valós első- és másodfokú tényezők
szorzataként is felírható.
