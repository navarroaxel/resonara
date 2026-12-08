import type { Doc } from "../apuntes/types";

export const doc: Doc = {
  slug: "recuperatorio-1p-2016-12a",
  title: "Recuperatorio 1P 2016 (03/12/2016)",
  summary:
    "Tres ejercicios resueltos: lugar geométrico de una impedancia $R+jX_L$ con $L$ variable (inversión, lugares de $Y$, $I$ y $S$ con un ejemplo numérico), representación fasorial de magnitudes senoidales y equivalente de Thevenin con fuente dependiente aplicando el concepto de límite.",
  sources: [
    "Recuperatorio Primer Parcial Electrotecnia I (03/12/2016), foto del enunciado",
  ],
  sections: [
    {
      id: "ej1",
      title: "Ejercicio 1 — Lugar geométrico de Z, Y, I y S con L variable",
      blocks: [
        {
          type: "box",
          kind: "def",
          title: "Enunciado",
          body: [
            {
              type: "p",
              text: String.raw`Dado el siguiente circuito, para la impedancia que ve la fuente, aplicar la transformación por inversión y obtener la expresión matemática del lugar geométrico que permita calcular $I$ y $S$ para todas las variaciones de la inductancia $L$ entre cero e infinito. A través de un ejemplo muestre la metodología de cálculo.`,
            },
            {
              type: "fig",
              src: "/exams/recuperatorio-1p-2016-12a/circuito-1.svg",
              alt: "Resistor R en serie con una inductancia variable L (0 menor o igual que L menor o igual que infinito) alimentados con una tensión U constante; la corriente I sale del terminal superior",
              caption: String.raw`Circuito del enunciado (redibujado en SVG): $R$ en serie con $L$ variable, $U=\text{cte}$.`,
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
                String.raw`El enunciado no da valores: el ejemplo numérico es **elegido por nosotros**: $R=10\ \Omega$, $U=100\ \mathrm{V}$ (referencia de fase, $\underline U=100\angle0^\circ$), $\omega=1000\ \mathrm{rad/s}$ (de modo que $L=5,\,10,\,20\ \mathrm{mH}$ dan $X_L=5,\,10,\,20\ \Omega$). El método no depende de estos valores.`,
                String.raw`Se supone $\omega$ constante: la variación de $L$ entre $0$ e $\infty$ equivale a variar $X_L=\omega L$ entre $0$ e $\infty$.`,
                String.raw`Convención de potencia compleja: $\underline S=\underline U\,\underline I^{*}=P+jQ$, con $Q>0$ para carga inductiva.`,
              ],
            },
          ],
        },
        { type: "h3", text: "1) Lugar de la impedancia" },
        {
          type: "p",
          text: String.raw`La impedancia que ve la fuente es $\underline Z=R+jX_L=R+j\omega L$. Con $R$ constante y $X_L\in[0,\infty)$ el lugar es una **semirrecta vertical** de abscisa $R$, que nace en el punto $L=0$ ($\underline Z=R$) y se aleja hacia $+j\infty$.`,
        },
        { type: "h3", text: "2) Transformación por inversión" },
        {
          type: "p",
          text: String.raw`La admitancia es la inversa de la impedancia, $\underline Y=1/\underline Z$. La inversión transforma una recta que **no pasa por el origen** en una **circunferencia que pasa por el origen**, con diámetro sobre el eje perpendicular a la recta (el eje real) de longitud $1/R$ (inverso de la distancia de la recta al origen). Como $\operatorname{Im}\underline Z>0$ y $\operatorname{Im}(1/\underline Z)=-X/|\underline Z|^2<0$, sólo se recorre la **semicircunferencia inferior**. Demostración analítica:`,
        },
        {
          type: "eq",
          tex: String.raw`\underline Y=\frac{1}{R+jX_L}=\underbrace{\frac{R}{R^2+X_L^2}}_{G}\;-\;j\underbrace{\frac{X_L}{R^2+X_L^2}}_{|B|}\ \Rightarrow\ G^2+B^2=\frac{1}{R^2+X_L^2}=\frac{G}{R}`,
        },
        {
          type: "eq",
          tex: String.raw`\boxed{\Big(G-\frac{1}{2R}\Big)^2+B^2=\Big(\frac{1}{2R}\Big)^2,\qquad B=\operatorname{Im}\underline Y\le0}`,
          label: "lugar de Y",
        },
        {
          type: "p",
          text: String.raw`Es una circunferencia de centro $(1/2R,\,0)$ y radio $1/2R$. Sus puntos extremos: $L=0\to\underline Y=1/R$ y $L\to\infty\to\underline Y=0$ (el origen).`,
        },
        { type: "h3", text: "3) Lugares de $I$ y de $S$" },
        {
          type: "p",
          text: String.raw`Como $U$ es constante y se toma como referencia, $\underline I=\underline U\,\underline Y$: el lugar de la corriente es **el mismo lugar de $Y$ cambiando la escala** por $U$ (diámetro $U/R$, la corriente atrasa a la tensión, semicircunferencia inferior). La potencia compleja es $\underline S=\underline U\,\underline I^{*}=U^2\,\underline Y^{*}$: el conjugado refleja el lugar respecto del eje real, de modo que el lugar de $S$ es una **semicircunferencia superior** de diámetro $U^2/R$:`,
        },
        {
          type: "eq",
          tex: String.raw`\boxed{\Big(P-\frac{U^2}{2R}\Big)^2+Q^2=\Big(\frac{U^2}{2R}\Big)^2,\qquad Q\ge0}\qquad\Big(P=U^2G=I^2R,\ \ Q=U^2|B|=I^2X_L\Big)`,
          label: "lugar de S",
        },
        {
          type: "p",
          text: String.raw`En cada punto, el módulo del vector desde el origen da directamente $|\underline I|=U|\underline Y|$ y $S=|\underline S|=U^2|\underline Y|$; su ángulo da el desfasaje $\varphi=\arctan(X_L/R)$ (la corriente atrasa $\varphi$). El módulo se puede leer también geométricamente: el vector desde el origen a la circunferencia tiene longitud $(1/R)\cos\varphi$ (ángulo inscrito sobre el diámetro).`,
        },
        {
          type: "h3",
          text: "4) Ejemplo numérico ($R=10\\ \\Omega$, $U=100\\ \\mathrm{V}$, $\\omega=1000\\ \\mathrm{rad/s}$)",
        },
        {
          type: "p",
          text: String.raw`Circunferencia de $Y$: centro $0{,}05\ \mathrm{S}$, radio $0{,}05\ \mathrm{S}$ (diámetro $0{,}1\ \mathrm{S}$). Circunferencia de $I$: centro $5\ \mathrm{A}$, radio $5\ \mathrm{A}$ (diámetro $U/R=10\ \mathrm{A}$). Circunferencia de $S$: centro $500\ \mathrm{VA}$, radio $500\ \mathrm{VA}$ (diámetro $U^2/R=1000\ \mathrm{VA}$). Puntos particulares:`,
        },
        {
          type: "table",
          head: [
            "$L$ [mH]",
            "$X_L$ [Ω]",
            String.raw`$\underline Z$ [Ω]`,
            String.raw`$\underline Y$ [S]`,
            String.raw`$\underline I$ [A]`,
            String.raw`$\underline S$ [VA]`,
          ],
          rows: [
            [
              "0",
              "0",
              String.raw`$10\angle0^\circ$`,
              "$0{,}1$",
              String.raw`$10\angle0^\circ$`,
              "$1000+j0$ (1000)",
            ],
            [
              "5",
              "5",
              String.raw`$11{,}18\angle26{,}57^\circ$`,
              String.raw`$0{,}08-j0{,}04$`,
              String.raw`$8{,}944\angle-26{,}57^\circ$ $=8-j4$`,
              String.raw`$800+j400$ (894,4)`,
            ],
            [
              "10",
              "10",
              String.raw`$14{,}14\angle45^\circ$`,
              String.raw`$0{,}05-j0{,}05$`,
              String.raw`$7{,}071\angle-45^\circ$ $=5-j5$`,
              String.raw`$500+j500$ (707,1)`,
            ],
            [
              "20",
              "20",
              String.raw`$22{,}36\angle63{,}43^\circ$`,
              String.raw`$0{,}02-j0{,}04$`,
              String.raw`$4{,}472\angle-63{,}43^\circ$ $=2-j4$`,
              String.raw`$200+j400$ (447,2)`,
            ],
            ["$\\infty$", "$\\infty$", "$\\infty$", "0", "0", "0"],
          ],
          caption: String.raw`Cada fila se verifica que pertenece al lugar: p. ej. para $X_L=5$: $(0{,}08-0{,}05)^2+0{,}04^2=0{,}0025=0{,}05^2$.`,
        },
        {
          type: "fig",
          src: "/exams/recuperatorio-1p-2016-12a/lugares.svg",
          alt: "Tres planos: la recta vertical de abscisa 10 ohm en el plano Z; la semicircunferencia inferior de diámetro 0,1 S sobre el eje real en el plano Y; la semicircunferencia superior de diámetro 1000 VA en el plano S, con los puntos L=0, X=5, X=R, X=20 y L tendiendo a infinito",
          caption: String.raw`Lugares geométricos del ejemplo: $\underline Z$ (recta), $\underline Y$ (semicircunferencia inferior) y $\underline S=U^2\underline Y^{*}$ (semicircunferencia superior). El de $\underline I$ es el de $\underline Y$ con escala $U=100$ ($0{,}1\ \mathrm{S}\to10\ \mathrm{A}$).`,
        },
        {
          type: "box",
          kind: "example",
          title: "Resultados",
          body: [
            {
              type: "ul",
              items: [
                String.raw`Lugar de $Z$: recta $\operatorname{Re}\underline Z=R$, $X_L\ge0$.`,
                String.raw`Lugar de $Y$: $\big(G-\tfrac{1}{2R}\big)^2+B^2=\big(\tfrac{1}{2R}\big)^2$, $B\le0$.`,
                String.raw`Lugar de $I$: $\big(I_r-\tfrac{U}{2R}\big)^2+I_x^2=\big(\tfrac{U}{2R}\big)^2$ (con $I_x\le0$); lugar de $S$: $\big(P-\tfrac{U^2}{2R}\big)^2+Q^2=\big(\tfrac{U^2}{2R}\big)^2$, $Q\ge0$.`,
                String.raw`$I$ máxima ($10\ \mathrm{A}$) y $Q=0$ para $L=0$; $Q$ es máxima ($500\ \mathrm{VAr}$) para $X_L=R$ ($\varphi=45^\circ$, $P=Q=500$, $S=707{,}1\ \mathrm{VA}$, $I=7{,}071\ \mathrm{A}$); cuando $L\to\infty$ tanto $I$ como $P$ y $Q$ tienden a cero.`,
              ],
            },
          ],
        },
        {
          type: "link",
          href: "/notes/unidad-4",
          label: "Unidad 4: lugares geométricos e inversión",
        },
        {
          type: "link",
          href: "/simulators/loci",
          label: "Simulador de lugares geométricos",
          hint: "Recorrido paso a paso de recta, circunferencia e inversión",
        },
      ],
    },
    {
      id: "ej2",
      title: "Ejercicio 2 — Representación fasorial de magnitudes senoidales",
      blocks: [
        {
          type: "box",
          kind: "def",
          title: "Enunciado",
          body: [
            {
              type: "p",
              text: String.raw`Representación de funciones senoidales. Explique y justifique el uso de la representación fasorial de las magnitudes (por ejemplo tensión o corriente). Metodología de cálculo en estado estable (régimen permanente senoidal).`,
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
                String.raw`Es una pregunta teórica: se contesta con la definición de fasor, su justificación matemática y el procedimiento de resolución. Se usa la convención de valor eficaz ($\underline U=U\angle\alpha$ con $U$ eficaz) y se pasa al dominio del tiempo con $u(t)=\sqrt2\,U\operatorname{sen}(\omega t+\alpha)$; con valor de pico sólo cambia el factor $\sqrt2$.`,
              ],
            },
          ],
        },
        { type: "h3", text: "Representación de una función senoidal" },
        {
          type: "p",
          text: String.raw`Una magnitud senoidal $x(t)=X_m\operatorname{sen}(\omega t+\alpha)$ queda determinada por tres datos: amplitud $X_m=\sqrt2\,X$ (o valor eficaz $X$), pulsación $\omega=2\pi f$ y fase inicial $\alpha$. En un circuito lineal alimentado por fuentes de la misma frecuencia, $\omega$ es común a todas las magnitudes, de modo que **sólo quedan dos datos por magnitud: módulo y fase**. Eso es un número complejo, el **fasor**:`,
        },
        {
          type: "eq",
          tex: String.raw`x(t)=\sqrt2\,X\operatorname{sen}(\omega t+\alpha)=\operatorname{Im}\!\big\{\sqrt2\,\underline X\,e^{j\omega t}\big\},\qquad \underline X=X\,e^{j\alpha}=X\angle\alpha`,
        },
        { type: "h3", text: "Justificación" },
        {
          type: "ul",
          items: [
            String.raw`**Cerradura.** La suma de senoides de igual $\omega$ es otra senoide de igual $\omega$, y también lo son su derivada y su integral. Las leyes de Kirchhoff ($\sum i=0$, $\sum u=0$) y las relaciones $u=Ri$, $u=L\,di/dt$, $i=C\,du/dt$ son entonces ecuaciones entre senoides de la misma $\omega$.`,
            String.raw`**Correspondencia biunívoca y lineal.** $x(t)\leftrightarrow\underline X$ es lineal: suma de funciones $\leftrightarrow$ suma de fasores; $a\,x(t)\leftrightarrow a\,\underline X$. Además la derivada se transforma en producto y la integral en cociente: $\dfrac{dx}{dt}\leftrightarrow j\omega\underline X$, $\displaystyle\int x\,dt\leftrightarrow\dfrac{\underline X}{j\omega}$.`,
            String.raw`**Resultado.** El sistema de ecuaciones integro-diferenciales en el tiempo se convierte en un sistema de ecuaciones **algebraicas** de coeficientes complejos, con la misma estructura que en corriente continua: $\underline U_R=R\,\underline I$, $\underline U_L=j\omega L\,\underline I$, $\underline U_C=\underline I/(j\omega C)$. Se define la impedancia $\underline Z=\underline U/\underline I$ y valen la ley de Ohm, Kirchhoff, divisores, mallas, nudos y los teoremas de Thevenin, Norton y superposición.`,
            String.raw`**Interpretación gráfica.** El fasor es la posición, en $t=0$, de un vector que gira con velocidad angular $\omega$; $x(t)$ es su proyección sobre el eje imaginario. Se pueden sumar vectores como en el plano, y ver el desfasaje como el ángulo entre ellos.`,
          ],
        },
        { type: "h3", text: "Metodología de cálculo en régimen permanente" },
        {
          type: "ol",
          items: [
            String.raw`Verificar que el circuito es lineal y que todas las fuentes son senoidales de igual $\omega$ (si hay varias frecuencias, resolver cada una y superponer en el tiempo).`,
            String.raw`Pasar las fuentes a fasores: $u(t)=\sqrt2\,U\operatorname{sen}(\omega t+\alpha)\to\underline U=U\angle\alpha$.`,
            String.raw`Reemplazar cada elemento por su impedancia: $R$, $j\omega L=jX_L$, $\dfrac{1}{j\omega C}=-jX_C$.`,
            String.raw`Resolver con las técnicas conocidas (mallas, nudos, equivalentes, divisores) en aritmética compleja; se obtienen los fasores incógnita $\underline I=I\angle\beta$, $\underline U$.`,
            String.raw`Volver al tiempo: $i(t)=\sqrt2\,I\operatorname{sen}(\omega t+\beta)$. Calcular potencias con $\underline S=\underline U\,\underline I^{*}=P+jQ$.`,
          ],
        },
        {
          type: "box",
          kind: "note",
          title: "Alcance",
          body: [
            {
              type: "p",
              text: String.raw`El método da **sólo la respuesta forzada** (régimen permanente): la parte transitoria, que depende de las condiciones iniciales y decae con la constante de tiempo del circuito, no está incluida. Para excitaciones no senoidales (poliarmónicas) se descompone en armónicos y se aplica superposición con $\omega\to n\omega$.`,
            },
          ],
        },
        {
          type: "link",
          href: "/notes/unidad-3",
          label: "Unidad 3: representación fasorial",
        },
        {
          type: "link",
          href: "/simulators/ac",
          label: "Simulador de circuitos RLC en corriente alterna",
        },
      ],
    },
    {
      id: "ej3",
      title:
        "Ejercicio 3 — Equivalente de Thevenin con fuente dependiente (concepto de límite)",
      blocks: [
        {
          type: "box",
          kind: "def",
          title: "Enunciado",
          body: [
            {
              type: "p",
              text: String.raw`Dado el siguiente circuito, aplicando el concepto de límite determinar el circuito equivalente de Thevenin en los terminales A–B del dipolo.`,
            },
            {
              type: "fig",
              src: "/exams/recuperatorio-1p-2016-12a/circuito-3.svg",
              alt: "Fuente de corriente Is hacia el nodo C; resistor de 10 ohm entre C y tierra con tensión U_x (positivo arriba); fuente de tensión dependiente 3 U_x en serie con una inductancia j10 ohm hacia el terminal A; resistor variable R entre A y B; B conectado a tierra (V_B = 0)",
              caption: String.raw`Circuito del enunciado (redibujado en SVG). $U_x$ es la tensión sobre el resistor de $10\ \Omega$; el terminal B está a tierra.`,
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
                String.raw`**Fuente de corriente ilegible.** La foto es de baja resolución y se lee $\underline I_s=7-2e^{j\,?}\ \mathrm{A}$ con un exponente de dos signos que no se distingue (podría ser $j\pi$ u otro ángulo). Se resuelve en forma **literal en función de $\underline I_s$** y luego se evalúan tres lecturas posibles: $\theta=\pi$ ($\underline I_s=9\ \mathrm{A}$, elegida como principal), $\theta=\pi/2$ ($\underline I_s=7-j2\ \mathrm{A}$) y $\theta=0$ ($\underline I_s=5\ \mathrm{A}$). **Verificar el valor real en el enunciado.** La impedancia de Thevenin no depende de ese valor.`,
                String.raw`La fuente dependiente se lee como $3\,U_x$ (rótulo "3 V"), donde $U_x=V_C$ es la tensión sobre el resistor de $10\ \Omega$ (la flecha $V$ del dibujo, positiva arriba). Polaridad leída: $+$ a la derecha, $-$ a la izquierda (hacia el nodo C). Con la polaridad opuesta resultaría $\underline Z_{th}=-20+j10\ \Omega$ (resistencia negativa), poco plausible para un examen; por eso se adopta la primera.`,
                String.raw`El resistor variable $R$ entre A y B es la carga: el equivalente se pide en los terminales A–B con $R$ retirado (visto como dipolo); $R$ se usa solamente para aplicar el límite. El terminal B (y la referencia $V_B=0$) es el nodo inferior de la red.`,
                String.raw`La foto tiene anotaciones manuscritas de un alumno (ecuaciones de malla): no se usan.`,
              ],
            },
          ],
        },
        { type: "h3", text: "Planteo con $R$ genérico" },
        {
          type: "p",
          text: String.raw`Sea $\underline I_2$ la corriente que sale del nodo C hacia la rama de la fuente dependiente, la inductancia y $R$. Con $V_B=0$: $U_x=V_C=10\,(\underline I_s-\underline I_2)$. La rama del lazo de salida:`,
        },
        {
          type: "eq",
          tex: String.raw`V_C+3U_x=(j10+R)\,\underline I_2\ \Rightarrow\ 40\,(\underline I_s-\underline I_2)=(j10+R)\,\underline I_2\ \Rightarrow\ \underline I_2=\frac{40\,\underline I_s}{40+j10+R}`,
        },
        {
          type: "eq",
          tex: String.raw`\underline U_{AB}(R)=R\,\underline I_2=\frac{40\,\underline I_s\,R}{(40+j10)+R}`,
        },
        { type: "h3", text: "Concepto de límite" },
        {
          type: "p",
          text: String.raw`Como el dipolo es lineal, $\underline U_{AB}(R)=\underline U_{th}\,R/(\underline Z_{th}+R)$. Los parámetros se obtienen de los casos límite de la carga:`,
        },
        {
          type: "ul",
          items: [
            String.raw`**$R\to\infty$ (circuito abierto):** $\underline I_2\to0$, $U_x=10\,\underline I_s$, y la tensión entre A y B es la de la fuente dependiente más $U_x$:`,
          ],
        },
        {
          type: "eq",
          tex: String.raw`\underline U_{th}=\lim_{R\to\infty}\underline U_{AB}=\lim_{R\to\infty}\frac{40\,\underline I_s}{1+\dfrac{40+j10}{R}}=\boxed{40\,\underline I_s}\ [\mathrm{V}]`,
        },
        {
          type: "ul",
          items: [
            String.raw`**$R\to0$ (cortocircuito en A–B):** la corriente es la de Norton:`,
          ],
        },
        {
          type: "eq",
          tex: String.raw`\underline I_{N}=\lim_{R\to0}\underline I_2=\frac{40\,\underline I_s}{40+j10}\ [\mathrm{A}]`,
        },
        {
          type: "eq",
          tex: String.raw`\boxed{\underline Z_{th}=\frac{\underline U_{th}}{\underline I_N}=40+j10\ \Omega=41{,}23\angle14{,}04^\circ\ \Omega}`,
        },
        {
          type: "p",
          text: String.raw`Control directo (fuente independiente anulada, es decir, rama de corriente abierta): al inyectar $\underline I$ en A resulta $U_x=10\,\underline I$ en el resistor de $10\ \Omega$, la fuente dependiente suma $3U_x$ y la inductancia $j10\,\underline I$: $\underline Z_{th}=10+30+j10=40+j10\ \Omega$ (coincide). Además $\underline I_R=\underline U_{th}/(\underline Z_{th}+R)$ reproduce el planteo general.`,
        },
        {
          type: "box",
          kind: "example",
          title: "Resultados",
          body: [
            {
              type: "table",
              head: [
                String.raw`Lectura de $\underline I_s$`,
                String.raw`$\underline U_{th}=40\,\underline I_s$ [V]`,
                String.raw`$\underline I_N$ [A]`,
                String.raw`$\underline Z_{th}$ [Ω]`,
              ],
              rows: [
                [
                  String.raw`$\theta=\pi$: $9\ \mathrm{A}$ (principal)`,
                  String.raw`$360\angle0^\circ$`,
                  String.raw`$8{,}731\angle-14{,}04^\circ$ $=8{,}471-j2{,}118$`,
                  String.raw`$40+j10$`,
                ],
                [
                  String.raw`$\theta=\pi/2$: $7-j2\ \mathrm{A}$`,
                  String.raw`$280-j80=291{,}2\angle-15{,}95^\circ$`,
                  String.raw`$7{,}063\angle-29{,}98^\circ$ $=6{,}118-j3{,}529$`,
                  String.raw`$40+j10$`,
                ],
                [
                  String.raw`$\theta=0$: $5\ \mathrm{A}$`,
                  String.raw`$200\angle0^\circ$`,
                  String.raw`$4{,}851\angle-14{,}04^\circ$ $=4{,}706-j1{,}176$`,
                  String.raw`$40+j10$`,
                ],
              ],
              caption: String.raw`Equivalente de Thevenin entre A y B: una fuente $\underline U_{th}=40\,\underline I_s$ en serie con $\underline Z_{th}=40\,\Omega$ (resistencia) $+\,j10\,\Omega$ (inductancia), con el borne positivo en A.`,
            },
            {
              type: "p",
              text: String.raw`Con la lectura principal ($\underline I_s=9\ \mathrm{A}$) y por ejemplo $R=10\ \Omega$: $\underline I_R=360/(50+j10)=6{,}923-j1{,}385\ \mathrm{A}$ ($7{,}06\ \mathrm{A}$), $\underline U_{AB}=69{,}23-j13{,}85\ \mathrm{V}$ (verificado resolviendo directamente el circuito original). Para $R\to\infty$ la tensión tiende a $360\ \mathrm{V}$ y para $R\to0$ la corriente a $8{,}73\ \mathrm{A}$, como indican los límites.`,
            },
          ],
        },
        {
          type: "link",
          href: "/notes/unidad-2",
          label: "Unidad 2: Thevenin, Norton y fuentes dependientes",
        },
      ],
    },
  ],
};
