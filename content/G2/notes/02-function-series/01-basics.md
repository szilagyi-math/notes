---
title: Alapfogalmak
description: Alapfogalmak
---

<Definition title="Függvénysorozat" id="definition.2.1" >
  Az $f_n : I \subset \mathbb R \to \mathbb R$ sorozatot függvénysorozatnak
  nevezzük.
</Definition>

<Example>
  - $f_n : \mathbb R \to [-1; 1], \quad f_n(x) = \sin nx$
  - $g_n: [0; \infty) \to \mathbb R, \quad g_n(x) = x^n$
  - $h_n(x)=e^{nx}$ az egész valós számegyenesen.
</Example>

<Definition title="Függvénysorozat pontbeli konvergenciája" id="definition.2.2" >
  Ha az $x_0 \in I$ pontban az $(f_n(x_0))$ számsorozat konvergens, akkor azt
  mondjuk, hogy az $(f_n)$ függvénysorozat konvergens az $x_0$-ban. A
  konvergenciahalmaz:
  $$
    H := \big\{\;
    x \mid x \in I \land (f_n) \text{ konvergens az } x \text{ pontban}
    \;\big\}
    \text.
  $$
</Definition>

<Example>
  - $f_n(x) = \sin nx, \quad H_{f_n} = \{ k\pi; k \in \mathbb Z \}$,
  - $g_n(x) = x^n, \quad H_{g_n} = [0; 1]$,
  - $h_n(x)=e^{nx}, \quad H_{h_n}=(-\infty,0]$. Ha $x<0$, a határérték $0$, míg $x=0$-ban $1$.
</Example>
  
<Definition title="Függvénysorozat határfüggvénye" id="definition.2.3" >
  Az $f$ függvényt az $(f_n)$ függvénysorozat határfüggvényének nevezzük:
  $$
    f(x) := \lim_{n \to \infty} f_n(x)
    \text,\quad
    x \in H
    \text.
  $$
  Azt mondjuk, hogy az $(f_n)$ függvénysorozat pontonként konvergál az $f$
  határfüggvényhez a $H$-n, ha $\forall \varepsilon > 0$ esetén
  $\exists N(\varepsilon; x)$, hogy $|f_n(x) - f(x)| < \varepsilon$, ha
  $n > N(\varepsilon; x)$.
</Definition>

<Definition title="Függvénysorozat egyenletes konvergenciája" id="definition.2.4" >
  Az  $(f_n)$ egyenletesen konvergens az $E \subset H$ halmazon, ha
  $\forall\varepsilon > 0$ esetén létezik $N(\varepsilon)$ úgy, hogy
  $|f_n(x) - f(x)| < \varepsilon$, ha $n > N(\varepsilon)$ minden $x \in E$
  esetén.
</Definition>

<Note>
  Az egyenletes konvergenciából következik a pontonkénti konvergencia.
  A megfordításra ellenpélda az $x^n$ sorozat a $[0,1]$ intervallumon. A
  határfüggvény $[0,1)$-en nulla, $1$-ben pedig egy, így a folytonos tagok
  pontonkénti konvergenciája itt nem egyenletes.
</Note>

<Theorem title="Cauchy-kritérium függvénysorozatok konvergenciájára" id="theorem.2.1" >
  - Az $(f_n)$ akkor és csak akkor konvergens az $x_0 \in H$ pontban,
    ha $\forall \varepsilon > 0$ esetén $\exists N(\varepsilon)$, hogy
    $|f_n(x_0) - f_m(x_0)| < \varepsilon$, ha $n; m > N(\varepsilon)$.

  - Az $(f_n)$ akkor és csak akkor konvergens az $H \subset I$ halmazon,
    ha $\forall \varepsilon > 0$ esetén $\exists N(\varepsilon, x)$, hogy
    ha $n; m > N(\varepsilon, x)$, akkor $\forall x \in H$ esetén
    $|f_n(x) - f_m(x)| < \varepsilon$.

  - Az $(f_n)$ akkor és csak akkor egyenletesen konvergens az
    $E \subset H$ halmazon, ha $\forall \varepsilon > 0$ esetén
    $\exists N(\varepsilon)$, hogy ha $n; m > N(\varepsilon)$, akkor
    $\forall x \in E$ esetén ${|f_n(x) - f_m(x)| < \varepsilon}$.
<Proof>

Az első két eset a valós számsorozatok Cauchy-kritériumából következik.
Egyenletes konvergencia esetén a háromszög-egyenlőtlenség alapján
$|f_n(x)-f_m(x)|\le |f_n(x)-f(x)|+|f_m(x)-f(x)|$, így mindkét tag kisebb
$\varepsilon/2$-nál ugyanattól az indextől kezdve. Fordítva, az egyenletes
Cauchy-feltételből minden $x$-re létezik egy pontonkénti $f(x)$ határérték.
A $|f_n(x)-f_m(x)|<\varepsilon/2$ becslésben $m\to\infty$ mellett megkapjuk
az egyenletes $|f_n(x)-f(x)|\le\varepsilon/2$ becslést.

</Proof>

</Theorem>

## Függvénysorok

<Definition title="Függvénysor" id="definition.2.5">

Legyenek $f_n:I\to\mathbb R$ függvények. Az $s_n(x)=\sum_{k=1}^n f_k(x)$
részletösszegek sorozatát függvénysornak nevezzük, és $\sum f_n$-nel jelöljük.

</Definition>

<Definition title="Függvénysor pontbeli konvergenciája" id="definition.2.6">

A $\sum f_n$ függvénysor konvergens az $x_0\in I$ pontban, ha az
$(s_n(x_0))$ számsorozat konvergens.

</Definition>

<Definition title="Függvénysor konvergenciahalmaza" id="definition.2.7">

A konvergenciahalmaz azokból az $x\in I$ pontokból áll, ahol a sor
konvergens. Ezt a halmazt $H$-val jelöljük.

</Definition>

<Definition title="Függvénysor egyenletes konvergenciája" id="definition.2.8">

A sor egyenletesen konvergens az $E\subseteq H$ halmazon, ha az $(s_n)$
részletösszeg-sorozat egyenletesen konvergens $E$-n.

</Definition>

<Definition title="Függvénysor összegfüggvénye" id="definition.2.9">

Az összegfüggvény $s(x)=\lim_{n\to\infty}s_n(x)$, ahol $x\in H$.

</Definition>

<Theorem title="Cauchy-kritérium függvénysorokra" id="theorem.2.2">

A függvénysor pontosan akkor konvergens egyenletesen $E$-n, ha minden
$\varepsilon>0$-hoz van olyan $N$, hogy $|s_n(x)-s_m(x)|<\varepsilon$ minden
$x\in E$ és minden $m,n>N$ esetén. Ez a függvénysorozatok Cauchy-kritériuma az
$(s_n)$ részletösszegekre alkalmazva.

</Theorem>

<Theorem title="Weierstrass-tétel" id="theorem.2.3">

Ha $|f_n(x)|\le a_n$ minden $x\in I$-re az elegendően nagy $n$-ektől kezdve,
és $\sum a_n$ konvergens numerikus sor, akkor $\sum f_n$ egyenletesen és
pontonként abszolút konvergens $I$-n.

<Proof>

A háromszög-egyenlőtlenség szerint
$|s_m(x)-s_n(x)|\le\sum_{k=n+1}^m a_k$ minden $m>n$ esetén. A jobb oldal
független $x$-től, és a numerikus sor Cauchy-kritériuma szerint tetszőlegesen
kicsi. Ugyanez a majoráns alkalmazható a $\sum |f_n(x)|$ sorra is.

</Proof>

</Theorem>

<Definition title="Függvénysor abszolút konvergenciája" id="definition.2.10">

A $\sum f_n$ sor egy pontban abszolút konvergens, ha $\sum |f_n|$ ott
konvergens. Egy halmazon abszolút konvergens, ha ez a halmaz minden pontjában
teljesül.

</Definition>

## Folytonosság, integrálás és differenciálás

<Theorem title="Az összegfüggvény folytonossága" id="theorem.2.4">

Ha $\sum f_n$ az $x_0$ egy környezetében egyenletesen konvergens, és minden
$f_n$ folytonos $x_0$-ban, akkor az összegfüggvény is folytonos $x_0$-ban.
Ugyanez az állítás érvényes függvénysorozat egyenletes határfüggvényére.

<Proof>

Válasszunk olyan $n$-et, amelyre az egyenletes közelítés hibája a környezetben
kisebb, mint $\varepsilon/3$. Ekkor

$$
|s(x)-s(x_0)|
\le |s(x)-s_n(x)|+|s_n(x)-s_n(x_0)|+|s_n(x_0)-s(x_0)|.
$$

Az első és harmadik tag kisebb $\varepsilon/3$-nál. Rögzített $n$ mellett a
középső tag is ilyen kicsi lesz $x_0$ kellően kis környezetében, mert $s_n$
folytonos $x_0$-ban.

</Proof>

</Theorem>

<Theorem title="Tagonkénti integrálhatóság" id="theorem.2.5">

Ha az $f_n$ tagok Riemann-integrálhatók az $[a,b]$ intervallumon, és
a sor ott egyenletesen konvergál az $s$ függvényhez, akkor $s$ is
Riemann-integrálható, és

$$
\int_a^b s(x)\,\dd x=\sum_{n=1}^{\infty}\int_a^b f_n(x)\,\dd x.
$$

Az integrálok különbségét $(b-a)\sup_{[a,b]}|s-s_n|$ becsüli felül. Nem
korlátos intervallumon az egyenletes konvergencia önmagában nem elég.

</Theorem>

<Theorem title="Tagonkénti differenciálhatóság" id="theorem.2.6">

Ha $f_n$ folytonosan differenciálható, és mind $\sum f_n$, mind $\sum f_n'$
egyenletesen konvergens a $J$ intervallumon, akkor az $s=\sum f_n$ összegfüggvény
differenciálható, és $s'(x)=\sum_{n=1}^{\infty}f_n'(x)$.

<Proof>

Jelölje $g$ a deriváltak sorának összegét. Ez folytonos az egyenletes
konvergencia miatt. Egy rögzített $c\in J$ ponttal az analízis alaptétele
szerint $s_n(x)-s_n(c)=\int_c^x s_n'(t)\,\dd t$. A tagonkénti integrálhatóság
alapján határértéket véve $s(x)-s(c)=\int_c^x g(t)\,\dd t$, amiből $s'=g$.

</Proof>

</Theorem>

## Hatványsorok

<Definition title="Hatványsor" id="definition.2.11">

A $\sum_{n=0}^{\infty}a_n(x-x_0)^n$ alakú függvénysor hatványsor. Az $x_0$
a sorfejtés centruma, az $a_n$ számok a hatványsor együtthatói. Ha $x_0=0$,
a sor alakja $\sum a_n x^n$.

</Definition>

<Definition title="Hatványsor konvergenciasugara" id="definition.2.12">

A konvergenciasugár

$$
r=\frac{1}{\limsup_{n\to\infty}\sqrt[n]{|a_n|}}.
$$

A képletben $1/0=\infty$ és $1/\infty=0$. Ha a gyökök sorozatának
határértéke létezik, a limesz szuperior helyett ezt is használhatjuk.

</Definition>

<Theorem title="Hatványsor konvergenciája" id="theorem.2.7">

Ha a $\sum a_n x^n$ sor egy $x_1\ne0$ pontban konvergens, akkor minden
$|x|<|x_1|$ esetén abszolút konvergens, és minden $[-\rho,\rho]$ intervallumon
egyenletesen konvergens, ahol $0<\rho<|x_1|$.

![Számegyenes a nullával és a mínusz x₀ és plusz x₀ közötti nyílt intervallummal.](/static/notes/G2/inside-convergence-interval.svg)

<Proof>

A konvergencia miatt $a_nx_1^n\to0$, így $|a_nx_1^n|\le K$ alkalmas $K$-val.
Ha $|x|\le\rho$, akkor $|a_nx^n|\le K(\rho/|x_1|)^n$. A jobb oldal konvergens
mértani sor tagja, ezért alkalmazható a Weierstrass-tétel.

</Proof>

</Theorem>

<Theorem title="Cauchy–Hadamard-tétel" id="theorem.2.8">

Ha $r=0$, a sor csak a centrumban konvergens. Ha $r=\infty$, minden valós
$x$-re abszolút konvergens. Ha $0<r<\infty$, a sor $|x-x_0|<r$ esetén
abszolút konvergens, $|x-x_0|>r$ esetén divergens. A két végpontot külön kell
vizsgálni.

![Nulla középpontú hatványsor konvergenciaintervalluma, a mínusz r és plusz r végpontokkal.](/static/notes/G2/radius-of-convergence.svg)

<Proof>

$x\ne x_0$ esetén
$\limsup_{n\to\infty}\sqrt[n]{|a_n(x-x_0)^n|}
=|x-x_0|\limsup_{n\to\infty}\sqrt[n]{|a_n|}$.
A gyökkritérium szerint az egyik esetben ez egynél kisebb, a másikban egynél
nagyobb. A centrumban csak az állandó tag marad.

</Proof>

</Theorem>

<Theorem title="Abel második tétele" id="theorem.2.9">

Ha $\sum a_nx^n$ konvergenciasugara a véges $r>0$, és a sor $x=r$-ben
konvergens, akkor $[0,r]$-en egyenletesen konvergens, az összegfüggvény pedig
folytonos ott. Ha a sor $x=-r$-ben konvergens, ugyanez igaz a $[-r,0]$
intervallumra.

</Theorem>

A konvergenciaintervallum belsejében a hatványsor összege folytonos, és a
sort tagonként integrálhatjuk és differenciálhatjuk. Ha $[a,b]\subset(-r,r)$,
és $s(x)=\sum_{n=0}^{\infty}a_nx^n$, akkor

$$
\begin{aligned}
\int_a^b s(x)\,\dd x&=\sum_{n=0}^{\infty}\int_a^b a_nx^n\,\dd x,\\
s'(x)&=\sum_{n=1}^{\infty}n\,a_nx^{n-1}\qquad (|x|<r).
\end{aligned}
$$
