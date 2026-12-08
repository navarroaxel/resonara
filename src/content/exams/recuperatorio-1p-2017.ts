import type { Doc } from "../apuntes/types";

export const doc: Doc = {
  slug: "recuperatorio-1p-2017",
  title: "Recuperatorio 1P 2017 (05/02/2017)",
  summary:
    "Tres ejercicios: lugar geométrico de un circuito $R$–$L$ serie con $L$ variable (inversión, $I$ y $S$, con un ejemplo numérico), teoría de la representación fasorial y circuito con bobinas acopladas en serie (impedancia equivalente, $|I|$ y circuito equivalente sin acoplamiento).",
  sources: [
    "Recuperatorio Primer Parcial, Electrotecnia I (05/02/2017), foto del enunciado",
  ],
  sections: [
    {
      id: "ej1",
      title: "Ejercicio 1 — Lugar geométrico de un circuito R–L con L variable",
      blocks: [
        {
          type: "box",
          kind: "def",
          title: "Enunciado",
          body: [
            {
              type: "p",
              text: String.raw`Dado el circuito de la figura (una resistencia $R$ en serie con una inductancia variable $0\le L\le\infty$, tensión $U=\text{cte}$), para la impedancia que ve la fuente aplicar la transformación inversión y obtener la expresión matemática del lugar geométrico que permite calcular $I$ y $S$ para todas las variaciones de la inductancia $L$ entre cero e infinito. A través de un ejemplo, mostrar la metodología de cálculo.`,
            },
          ],
        },
        {
          type: "box",
          kind: "warn",
          title: "Interpretación del enunciado",
          body: [
            {
              type: "ul",
              items: [
                String.raw`La foto es de baja resolución: el dato "$U=\text{cte}$" se lee como "$\bar U=\text{cte}$". Se toma $\bar U$ constante en módulo y fase, y se adopta como referencia ($\bar U=U\angle0^\circ$).`,
                String.raw`**El enunciado no da valores numéricos.** El ejemplo numérico es **elegido por nosotros**: $R=10\ \Omega$, $U=100\ \mathrm{V}$ y $\omega=100\ \mathrm{rad/s}$ (de modo que $X=\omega L=100\,L$). No es un dato del examen.`,
                String.raw`"Lugar geométrico de $I$ y $S$" se interpreta como las curvas que describen $\bar I$ y $\bar S=\bar U\,\bar I^{*}$ al variar $L$; se usa la convención de los apuntes (Unidad 4), con $S=P+jQ$, $Q>0$ inductivo.`,
              ],
            },
          ],
        },
        { type: "h3", text: "1) Lugar geométrico de la impedancia" },
        {
          type: "p",
          text: String.raw`La impedancia que ve la fuente es:`,
        },
        {
          type: "eq",
          tex: String.raw`\bar Z=R+jX_L=R+j\omega L,\qquad 0\le L\le\infty`,
        },
        {
          type: "p",
          text: String.raw`Con $\omega$ fija, la parte real es constante e igual a $R$ y la imaginaria crece con $L$ desde $0$ hasta $\infty$. El lugar de $\bar Z$ es una **recta vertical** $\mathrm{Re}\{\bar Z\}=R$, semirrecta que parte del punto $(R,0)$ (para $L=0$) y sube hasta el infinito.`,
        },
        { type: "h3", text: "2) Inversión: lugar geométrico de la admitancia" },
        {
          type: "p",
          text: String.raw`Se aplica la transformación inversión $\bar Y=1/\bar Z$:`,
        },
        {
          type: "eq",
          tex: String.raw`\bar Y=\frac{1}{R+jX}=\frac{R}{R^2+X^2}-j\frac{X}{R^2+X^2}=G-jB`,
        },
        {
          type: "p",
          text: String.raw`Para eliminar el parámetro $X$ se observa que $G^2+B^2=\dfrac{R^2+X^2}{(R^2+X^2)^2}=\dfrac{1}{R^2+X^2}=\dfrac{G}{R}$, es decir $G^2-\dfrac{G}{R}+B^2=0$. Completando cuadrados:`,
        },
        {
          type: "eq",
          tex: String.raw`\Big(G-\frac{1}{2R}\Big)^2+B^2=\Big(\frac{1}{2R}\Big)^2`,
          label: "1",
        },
        {
          type: "p",
          text: String.raw`Es una **circunferencia** de centro $\big(\tfrac{1}{2R},0\big)$ y radio $\tfrac{1}{2R}$ (diámetro $1/R$ sobre el eje real, tangente al eje imaginario en el origen). Como $G=R/(R^2+X^2)>0$ y $\mathrm{Im}\{\bar Y\}=-X/(R^2+X^2)\le0$, sólo se recorre la **semicircunferencia inferior** (carga inductiva). Esto es la inversión de una recta que no pasa por el origen: una circunferencia que pasa por el origen. Los extremos son:`,
        },
        {
          type: "ul",
          items: [
            String.raw`$L=0$: $\bar Y=1/R$ (punto de la derecha, sobre el eje real).`,
            String.raw`$L\to\infty$: $\bar Y\to0$ (el origen).`,
            String.raw`El punto de mínimo $\mathrm{Im}\{\bar Y\}$ se da cuando $X=R$: $\bar Y=\dfrac{1}{2R}(1-j)$.`,
          ],
        },
        {
          type: "h3",
          text: "3) Lugares geométricos de la corriente y de la potencia",
        },
        {
          type: "p",
          text: String.raw`Con $\bar U$ constante, $\bar I=\bar U\,\bar Y$: el lugar de la corriente es la misma circunferencia multiplicada por el módulo $U$ (y girada el ángulo de $\bar U$, que aquí es cero). Y la potencia compleja es $\bar S=\bar U\,\bar I^{*}=U^2\,\bar Y^{*}$, es decir, la circunferencia de la admitancia **reflejada** respecto del eje real y escalada por $U^2$:`,
        },
        {
          type: "eq",
          tex: String.raw`\Big(I_r-\frac{U}{2R}\Big)^2+I_i^2=\Big(\frac{U}{2R}\Big)^2\quad(I_i\le0)\qquad\qquad \Big(P-\frac{U^2}{2R}\Big)^2+Q^2=\Big(\frac{U^2}{2R}\Big)^2\quad(Q\ge0)`,
        },
        {
          type: "p",
          text: String.raw`De modo que $\bar I$ describe una semicircunferencia inferior de diámetro $U/R$ y $\bar S$ una semicircunferencia **superior** de diámetro $U^2/R$ (ya que $P=RI^2$ y $Q=X I^2$ con $Q\ge0$). Para un valor cualquiera de $L$ basta ubicar en la circunferencia el punto que corresponde a $X=\omega L$: su módulo y ángulo dan $I$ y $\varphi$, y sus coordenadas $P$ y $Q$ (mediante el factor de escala). Valores notables: $L=0$ da $I=U/R$ y $S=P=U^2/R$ (máxima potencia activa, $\varphi=0$); $X=R$ da $\varphi=45^\circ$ y la **máxima potencia reactiva** $Q_{max}=U^2/(2R)$; $L\to\infty$ da $I\to0$ y $S\to0$.`,
        },
        {
          type: "box",
          kind: "example",
          title: "Metodología de cálculo (ejemplo elegido por nosotros)",
          body: [
            {
              type: "p",
              text: String.raw`Datos del ejemplo: $R=10\ \Omega$, $U=100\ \mathrm{V}\angle0^\circ$, $\omega=100\ \mathrm{rad/s}$. **Pasos:** (1) dibujar el lugar de $\bar Z$; (2) invertir para obtener el de $\bar Y$ (diámetro $1/R=0{,}1\ \mathrm{S}$); (3) escalar por $U$ para obtener el de $\bar I$ (diámetro $10\ \mathrm{A}$); (4) reflejar y escalar por $U^2$ para obtener el de $\bar S$ (diámetro $1000\ \mathrm{VA}$); (5) para cada $L$, ubicar el punto y leer los valores.`,
            },
            {
              type: "fig",
              src: "/exams/recuperatorio-1p-2017/lugar-z-y.svg",
              alt: "A la izquierda, el plano Z con la semirrecta vertical Re Z = 10 ohm desde L=0 hacia arriba. A la derecha, el plano Y con la semicircunferencia inferior de diámetro 0,1 S sobre el eje real, de L=0 (Y = 0,1 S) a L infinito (Y = 0), con el punto X = 10 ohm en Y = 0,05 - j0,05 S.",
              caption: String.raw`Lugar de $\bar Z$ (recta) y su inversión, lugar de $\bar Y$ (semicircunferencia), para $R=10\ \Omega$.`,
            },
            {
              type: "fig",
              src: "/exams/recuperatorio-1p-2017/lugar-i-s.svg",
              alt: "A la izquierda, el plano I con la semicircunferencia inferior de diámetro 10 A y el punto I = 5 - j5 A. A la derecha, el plano S con la semicircunferencia superior de diámetro 1000 VA y el punto S = 500 + j500 VA.",
              caption: String.raw`Lugares de $\bar I$ (semicircunferencia inferior) y de $\bar S$ (superior), para $U=100\ \mathrm{V}$ y $R=10\ \Omega$. Se marca el punto $L=0{,}1\ \mathrm{H}$ ($X=10\ \Omega$).`,
            },
            { type: "h3", text: "Punto de trabajo L = 0,1 H" },
            {
              type: "eq",
              tex: String.raw`X=\omega L=100\cdot0{,}1=10\ \Omega\ \Rightarrow\ \bar Z=10+j10=14{,}14\angle45^\circ\ \Omega`,
            },
            {
              type: "eq",
              tex: String.raw`\bar Y=\frac{1}{\bar Z}=0{,}05-j0{,}05\ \mathrm{S}\quad(\text{verifica }(1):\ 0^2+0{,}05^2=0{,}05^2)`,
            },
            {
              type: "eq",
              tex: String.raw`\bar I=\bar U\bar Y=5-j5=7{,}071\angle-45^\circ\ \mathrm{A}\qquad \bar S=\bar U\bar I^{*}=100\,(5+j5)=500+j500\ \mathrm{VA}`,
            },
            {
              type: "p",
              text: String.raw`Es decir, $I=7{,}07\ \mathrm{A}$, $P=500\ \mathrm{W}$, $Q=500\ \mathrm{VAr}$, $S=707{,}1\ \mathrm{VA}$, $\cos\varphi=0{,}707$ inductivo. (Control: $P=RI^2=10\cdot50=500\ \mathrm{W}$.) Para otros valores de $L$:`,
            },
            {
              type: "table",
              head: [
                "$L$ [H]",
                "$X$ [$\\Omega$]",
                "$\\bar Z$ [$\\Omega$]",
                "$\\bar Y$ [S]",
                "$\\bar I$ [A]",
                "$\\bar S$ [VA]",
              ],
              rows: [
                [
                  "0",
                  "0",
                  "$10$",
                  "$0{,}1$",
                  String.raw`$10\angle0^\circ$`,
                  "$1000+j0$",
                ],
                [
                  "0,05",
                  "5",
                  "$10+j5$",
                  "$0{,}08-j0{,}04$",
                  String.raw`$8{,}944\angle-26{,}57^\circ$`,
                  "$800+j400$",
                ],
                [
                  "0,1",
                  "10",
                  "$10+j10$",
                  "$0{,}05-j0{,}05$",
                  String.raw`$7{,}071\angle-45^\circ$`,
                  "$500+j500$",
                ],
                [
                  "0,2",
                  "20",
                  "$10+j20$",
                  "$0{,}02-j0{,}04$",
                  String.raw`$4{,}472\angle-63{,}43^\circ$`,
                  "$200+j400$",
                ],
                [
                  String.raw`$\infty$`,
                  String.raw`$\infty$`,
                  String.raw`$\infty$`,
                  "$0$",
                  "$0$",
                  "$0$",
                ],
              ],
              caption:
                "Todos los puntos están sobre las circunferencias de $\\bar I$ y $\\bar S$.",
            },
          ],
        },
        {
          type: "link",
          href: "/notes/unidad-4",
          label: "Unidad 4: lugares geométricos e inversión",
          hint: "Circuito $(R,L)$ con $R$ variable o con $X$ variable",
        },
        {
          type: "link",
          href: "/simulators/loci",
          label: "Simulador de lugares geométricos",
          hint: "Recorrido paso a paso de la inversión recta–circunferencia",
        },
      ],
    },
    {
      id: "ej2",
      title: "Ejercicio 2 — Representación fasorial de funciones senoidales",
      blocks: [
        {
          type: "box",
          kind: "def",
          title: "Enunciado",
          body: [
            {
              type: "p",
              text: String.raw`Representación de funciones senoidales. Explique y justifique el uso de la representación fasorial de las magnitudes (por ejemplo tensión y corriente). Metodología de cálculo en estado estable (régimen permanente senoidal).`,
            },
          ],
        },
        { type: "h3", text: "Por qué es válida la representación fasorial" },
        {
          type: "ul",
          items: [
            String.raw`En un circuito **lineal** con fuentes senoidales de la misma frecuencia, en régimen permanente todas las tensiones y corrientes son también senoidales **de la misma frecuencia** $\omega$ (la derivada y la integral de una senoide de pulsación $\omega$ son senoides de igual $\omega$, y las ecuaciones son lineales). Por lo tanto, de cada magnitud sólo hay que determinar dos datos: **módulo** (amplitud o valor eficaz) y **fase**.`,
            String.raw`Una senoide se escribe como la parte imaginaria de un complejo que gira: $u(t)=\hat U\operatorname{sen}(\omega t+\varphi)=\mathrm{Im}\{\hat U\,e^{j\varphi}e^{j\omega t}\}$. El factor $e^{j\omega t}$ es común a todas las magnitudes del circuito y se puede factorizar; queda el número complejo $\bar U=U\angle\varphi$ (**fasor**), con módulo el valor eficaz (o el máximo, según convenga) y argumento la fase inicial.`,
            String.raw`Operar con fasores es operar con números complejos (álgebra compleja) en lugar de resolver con funciones trigonométricas: la **suma** de senoides de igual frecuencia es la suma de los fasores, y las ecuaciones diferenciales del circuito pasan a ser **ecuaciones algebraicas**.`,
          ],
        },
        {
          type: "table",
          head: ["Dominio del tiempo", "Dominio de la frecuencia (fasores)"],
          rows: [
            [
              String.raw`$u(t)=\sqrt2\,U\operatorname{sen}(\omega t+\varphi)$`,
              String.raw`$\bar U=U\angle\varphi$`,
            ],
            [
              String.raw`$\dfrac{d}{dt}$`,
              String.raw`multiplicar por $j\omega$`,
            ],
            [
              String.raw`$\displaystyle\int dt$`,
              String.raw`dividir por $j\omega$`,
            ],
            [
              String.raw`$u_R=Ri,\ u_L=L\,\dfrac{di}{dt},\ u_C=\dfrac1C\displaystyle\int i\,dt$`,
              String.raw`$\bar Z_R=R,\ \ \bar Z_L=j\omega L=jX_L,\ \ \bar Z_C=\dfrac{1}{j\omega C}=-jX_C$`,
            ],
            [
              String.raw`$\sum u(t)=0,\ \sum i(t)=0$ (Kirchhoff)`,
              String.raw`$\sum\bar U=0,\ \sum\bar I=0$`,
            ],
          ],
        },
        {
          type: "p",
          text: String.raw`Como la ley de Ohm y las leyes de Kirchhoff mantienen su forma ($\bar U=\bar Z\,\bar I$), valen todos los métodos del régimen continuo (mallas, nodos, superposición, Thevenin, Norton, divisor de tensión y corriente), usando **impedancias complejas** en lugar de resistencias.`,
        },
        { type: "h3", text: "Metodología de cálculo en régimen permanente" },
        {
          type: "ol",
          items: [
            String.raw`Verificar las hipótesis: circuito lineal, régimen permanente (ya extinguido el transitorio) y una única frecuencia (con varias fuentes de distinta frecuencia se resuelve por superposición, una frecuencia a la vez).`,
            String.raw`Pasar las fuentes al dominio fasorial: $u(t)\to\bar U=U\angle\varphi$, con una referencia de fase común.`,
            String.raw`Reemplazar cada elemento por su impedancia: $R$, $j\omega L$, $1/(j\omega C)$ (y las inductancias mutuas $jX_M$ en circuitos acoplados).`,
            String.raw`Resolver el circuito como un circuito de corriente continua pero con números complejos: impedancia equivalente, $\bar I=\bar U/\bar Z$, tensiones por rama, etc.`,
            String.raw`Calcular las potencias: $\bar S=\bar U\,\bar I^{*}=P+jQ$, $\cos\varphi=P/S$.`,
            String.raw`Volver al dominio del tiempo si se pide: $i(t)=\sqrt2\,I\operatorname{sen}(\omega t+\varphi_i)$.`,
          ],
        },
        {
          type: "box",
          kind: "note",
          title: "Alcance y limitaciones",
          body: [
            {
              type: "p",
              text: String.raw`El fasor no es un vector del espacio sino la representación de una función del tiempo que gira con velocidad angular $\omega$; sólo representa funciones senoidales y sólo tiene sentido comparar fasores de la misma frecuencia. Para formas de onda periódicas no senoidales se descompone en serie de Fourier y se aplica superposición armónico a armónico (Unidad 7).`,
            },
          ],
        },
        {
          type: "link",
          href: "/notes/unidad-3",
          label: "Unidad 3: régimen senoidal y fasores",
        },
        {
          type: "link",
          href: "/simulators/ac",
          label: "Simulador AC: fasores en RLC serie y paralelo",
        },
      ],
    },
    {
      id: "ej3",
      title: "Ejercicio 3 — Bobinas acopladas en serie con R y C",
      blocks: [
        {
          type: "box",
          kind: "def",
          title: "Enunciado",
          body: [
            {
              type: "p",
              text: String.raw`Dado el siguiente circuito, calcular: A) la impedancia equivalente que ve la fuente; B) $|\bar I|$; C) realizar el circuito equivalente eléctrico del mismo.`,
            },
            {
              type: "fig",
              src: "/exams/recuperatorio-1p-2017/circuito-3.svg",
              alt: "Fuente de 50 V a 0 grados en serie con una bobina de X_L1 = j5 ohm, una resistencia de 10 ohm, una bobina de X_L2 = j3 ohm y un capacitor de X_C = -j8 ohm; las dos bobinas comparten un núcleo con k = 0,65.",
              caption: String.raw`Circuito del enunciado (redibujado en SVG). Las bobinas comparten el núcleo; la foto no marca los puntos homólogos, y el sentido de arrollamiento se deduce del dibujo. En el dibujo se ve el sentido de arrollamiento de cada bobina sobre el núcleo (las espiras inclinadas): con la corriente entrando por el extremo superior, el flujo en esa pierna va hacia arriba.`,
            },
          ],
        },
        {
          type: "box",
          kind: "warn",
          title: "Interpretación del enunciado",
          body: [
            {
              type: "ul",
              items: [
                String.raw`**Valores leídos en una foto de baja resolución:** $\bar U=50\angle0^\circ\ \mathrm{V}$, $X_{L1}=j5\ \Omega$, $X_{L2}=j3\ \Omega$, $k=0{,}65$, $R=10\ \Omega$, $X_C=-j8\ \Omega$. El valor de $X_C$ ("$-j8$") y el de $X_{L1}$ ("$j5$") son los menos nítidos; conviene verificarlos con el original.`,
                String.raw`**Topología:** es un único lazo en serie: fuente $\to$ bobina 1 $\to$ $R$ $\to$ bobina 2 $\to$ $C$ $\to$ fuente. Por las dos bobinas circula la misma corriente $\bar I$. El $R=10\ \Omega$ (dibujado debajo del núcleo) está entre el extremo inferior de la bobina 1 y el inferior de la bobina 2.`,
                String.raw`**Sentido del acoplamiento (el dato más incierto):** el dibujo no muestra puntos homólogos. La corriente entra a la bobina 1 por arriba y a la bobina 2 por abajo; como ambas parecen arrolladas en el mismo sentido sobre un núcleo común, sus flujos se **suman** (conexión **aditiva**, $X_{eq}=X_{L1}+X_{L2}+2X_M$). Se resuelve con ese supuesto. Si en el original hubiera puntos que indiquen conexión sustractiva, cambia el signo de $X_M$: el **módulo** de la corriente da **igual** ($|\bar I|=4{,}466\ \mathrm{A}$) porque $X_{L1}+X_{L2}-X_C=0$; sólo cambia el signo del ángulo (la corriente pasaría a adelantar a la tensión $26{,}72^\circ$).`,
                String.raw`Se toma $\bar U$ como valor eficaz y $M=k\sqrt{L_1L_2}$, es decir $X_M=k\sqrt{X_{L1}X_{L2}}$ (a la misma frecuencia).`,
              ],
            },
          ],
        },
        { type: "h3", text: "Reactancia de acoplamiento" },
        {
          type: "eq",
          tex: String.raw`X_M=k\sqrt{X_{L1}X_{L2}}=0{,}65\sqrt{5\cdot3}=0{,}65\cdot3{,}873=2{,}517\ \Omega`,
        },
        { type: "h3", text: "A) Impedancia equivalente que ve la fuente" },
        {
          type: "p",
          text: String.raw`Con la corriente común $\bar I$, en cada bobina cae la tensión propia más la inducida por la otra: $\bar U_{1}=j(X_{L1}+X_M)\bar I$ y $\bar U_{2}=j(X_{L2}+X_M)\bar I$ (conexión aditiva). Entonces, aplicando la segunda ley de Kirchhoff a la malla:`,
        },
        {
          type: "eq",
          tex: String.raw`\bar Z_{eq}=R+j\big(X_{L1}+X_{L2}+2X_M\big)-jX_C=10+j\,(5+3+5{,}035-8)=10+j\,5{,}035\ \Omega`,
        },
        {
          type: "eq",
          tex: String.raw`\bar Z_{eq}=11{,}196\angle26{,}72^\circ\ \Omega`,
        },
        { type: "h3", text: "B) Corriente" },
        {
          type: "eq",
          tex: String.raw`\bar I=\frac{\bar U}{\bar Z_{eq}}=\frac{50\angle0^\circ}{11{,}196\angle26{,}72^\circ}=4{,}466\angle-26{,}72^\circ\ \mathrm{A}\ \Rightarrow\ \boxed{|\bar I|=4{,}466\ \mathrm{A}}`,
        },
        {
          type: "p",
          text: String.raw`Controles: $P=RI^2=10\cdot19{,}95=199{,}4\ \mathrm{W}=U\,I\cos\varphi=50\cdot4{,}466\cdot0{,}8941$ y $Q=5{,}035\cdot19{,}95=100{,}4\ \mathrm{VAr}$ (inductivo), $S=223{,}3\ \mathrm{VA}$. Las caídas de tensión en los elementos son: $U_R=44{,}66\ \mathrm{V}$, $U_C=35{,}73\ \mathrm{V}$, $U_{bob1}=7{,}517\cdot4{,}466=33{,}57\ \mathrm{V}$ y $U_{bob2}=5{,}517\cdot4{,}466=24{,}64\ \mathrm{V}$ (suman fasorialmente a $50\ \mathrm{V}$).`,
        },
        {
          type: "h3",
          text: "C) Circuito equivalente eléctrico (sin acoplamiento)",
        },
        {
          type: "p",
          text: String.raw`Como por ambas bobinas circula la misma corriente, el acoplamiento se elimina reemplazando cada bobina por una autoinductancia **aumentada** en $M$ (conexión aditiva); se obtiene un circuito conductivo con las mismas ecuaciones:`,
        },
        {
          type: "table",
          head: ["Elemento del circuito equivalente", "Valor"],
          rows: [
            [
              String.raw`Bobina 1: $X_1'=X_{L1}+X_M$`,
              String.raw`$j\,7{,}517\ \Omega$`,
            ],
            [
              String.raw`Bobina 2: $X_2'=X_{L2}+X_M$`,
              String.raw`$j\,5{,}517\ \Omega$`,
            ],
            [String.raw`Resistencia`, String.raw`$10\ \Omega$`],
            [String.raw`Capacitor`, String.raw`$-j\,8\ \Omega$`],
          ],
          caption:
            "Cuatro elementos en serie con la fuente de 50 V, sin acoplamiento magnético.",
        },
        {
          type: "p",
          text: String.raw`Aún más simple, las dos bobinas se reducen a una sola inductancia equivalente $X_{eq}=X_{L1}+X_{L2}+2X_M=j\,13{,}035\ \Omega$ (es decir $L_{eq}=L_1+L_2+2M$), de modo que el circuito equivalente es un **$R$–$L$–$C$ serie**: $R=10\ \Omega$, $X_L=13{,}035\ \Omega$, $X_C=8\ \Omega$ ($X_{neta}=+5{,}035\ \Omega$, inductivo). Con la conexión sustractiva se reemplazarían $X_M$ por $-X_M$ en las expresiones anteriores.`,
        },
        {
          type: "box",
          kind: "example",
          title: "Resultados",
          body: [
            {
              type: "table",
              head: ["Magnitud", "Valor"],
              rows: [
                [
                  String.raw`$X_M=k\sqrt{X_{L1}X_{L2}}$`,
                  String.raw`$2{,}517\ \Omega$`,
                ],
                [
                  String.raw`A) $\bar Z_{eq}$`,
                  String.raw`$10+j5{,}035=11{,}196\angle26{,}72^\circ\ \Omega$`,
                ],
                [
                  String.raw`B) $\bar I$`,
                  String.raw`$4{,}466\angle-26{,}72^\circ\ \mathrm{A}$ (y $|\bar I|=4{,}466\ \mathrm{A}$)`,
                ],
                [
                  String.raw`C) Equivalente`,
                  String.raw`$R=10\ \Omega$ en serie con $j7{,}517$, $j5{,}517$ y $-j8\ \Omega$`,
                ],
              ],
            },
          ],
        },
        {
          type: "link",
          href: "/notes/unidad-5",
          label: "Unidad 5: circuitos acoplados",
          hint: "Inductancia mutua, puntos homólogos y circuito conductivo equivalente",
        },
        {
          type: "link",
          href: "/simulators/magnetic",
          label: "Simulador de acoplamiento magnético",
        },
      ],
    },
  ],
};
