import type { Doc } from "../apuntes/types";

export const doc: Doc = {
  slug: "primer-parcial-2022",
  title: "1P 2022 (18/08/2022)",
  summary: String.raw`Primer parcial de Electrotecnia I: bobinas acopladas en serie con resistencia y capacitor (impedancia vista por la fuente, corriente y circuito equivalente desacoplado), equivalente de Thevenin con fuente dependiente resuelto por mallas y por el concepto de límite, y teoría del transformador (ecuaciones, $Z_{in}$ y conservación de la potencia aparente).`,
  sources: ["Primer parcial Electrotecnia I (18/08/2022), foto del enunciado"],
  sections: [
    {
      id: "ej1",
      title: "Ejercicio 1 — Bobinas acopladas en serie",
      blocks: [
        {
          type: "box",
          kind: "def",
          title: "Enunciado",
          body: [
            {
              type: "p",
              text: String.raw`Dado el circuito de la figura, con $\bar U=50\angle0^\circ\ \mathrm{V}$, $X_{L1}=j5\ \Omega$, $X_{L2}=j3\ \Omega$, $k=0{,}65$, $R=10\ \Omega$ y $X_C=-j8\ \Omega$, calcular:`,
            },
            {
              type: "ol",
              items: [
                "La impedancia equivalente que ve la fuente.",
                String.raw`El módulo de la corriente, $|\bar I|$.`,
                "Realizar el circuito equivalente eléctrico del mismo.",
              ],
            },
            {
              type: "fig",
              src: "/exams/primer-parcial-2022/circuito-1.svg",
              alt: "Fuente de tensión en serie con la bobina L1, la resistencia de 10 ohm, la bobina L2 y un capacitor de reactancia -j8 ohm; las dos bobinas están sobre un mismo núcleo con k = 0,65",
              caption: String.raw`Circuito del ejercicio 1 (redibujado en SVG). Recorriendo el lazo: fuente, $L_1$ (de arriba hacia abajo), $R=10\ \Omega$, $L_2$ (de abajo hacia arriba), capacitor $X_C$ y vuelta a la fuente. En el dibujo se ve el sentido de arrollamiento de cada bobina sobre el núcleo (las espiras inclinadas): con la corriente entrando por el extremo superior, el flujo en esa pierna va hacia arriba.`,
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
                String.raw`**Conexionado.** Una firma tapa parte de la figura (la cruza sobre $X_{L2}$ y la rama del capacitor). Se interpreta que todo es **un único lazo en serie**: borne $+$ de la fuente, $L_1$ (borne superior a inferior), resistencia de $10\ \Omega$, $L_2$ (de su borne inferior al superior), capacitor $X_C=-j8\ \Omega$ en la rama vertical derecha y retorno al borne $-$. Así circula la misma corriente $\bar I$ por todos los elementos.`,
                String.raw`**Valores.** Se leen $X_{L1}=j5\ \Omega$, $X_{L2}=j3\ \Omega$ y $X_C=-j8\ \Omega$ como **reactancias** (en ohm, no inductancias); por eso $X_M=k\sqrt{X_{L1}X_{L2}}$ ($=\omega M$ a la frecuencia de trabajo).`,
                String.raw`**Puntos homólogos.** El dibujo **no marca puntos**. Se toman las dos bobinas arrolladas en el mismo sentido sobre un núcleo cerrado y la corriente entrando por el borne superior de $L_1$ y por el inferior de $L_2$: ambos flujos circulan en el mismo sentido por el núcleo, es decir conexión serie **aditiva** (flujos que se suman): $X_{eq}=X_{L1}+X_{L2}+2X_M$. Si la intención fuera serie **opuesta** cambiaría el signo de $X_M$; más abajo se muestra que **$|\bar I|$ no cambia** y sólo se invierte el ángulo de la corriente.`,
                String.raw`**"Circuito equivalente eléctrico"** se interpreta como el circuito conductivo equivalente (sin acoplamiento magnético): se reemplaza la mutua por reactancias propias modificadas. Además se da la impedancia única que ve la fuente.`,
              ],
            },
          ],
        },
        { type: "h3", text: "Reactancia mutua" },
        {
          type: "eq",
          tex: String.raw`X_M=\omega M=k\sqrt{X_{L1}\,X_{L2}}=0{,}65\sqrt{5\cdot3}=0{,}65\cdot3{,}873=2{,}517\ \Omega`,
        },
        { type: "h3", text: "a) Impedancia equivalente vista por la fuente" },
        {
          type: "p",
          text: String.raw`Con la misma corriente $\bar I$ en ambas bobinas, cada una tiene, además de su caída propia, una tensión inducida por la otra de valor $jX_M\bar I$ (aditiva):`,
        },
        {
          type: "eq",
          tex: String.raw`\bar U=\big[R+jX_{L1}+jX_{L2}+2\,jX_M+jX_C\big]\bar I`,
        },
        {
          type: "eq",
          tex: String.raw`\bar Z_{eq}=10+j(5+3+5{,}035-8)=10+j5{,}035\ \Omega=11{,}196\angle26{,}72^\circ\ \Omega`,
        },
        { type: "h3", text: "b) Corriente" },
        {
          type: "eq",
          tex: String.raw`\bar I=\frac{\bar U}{\bar Z_{eq}}=\frac{50\angle0^\circ}{11{,}196\angle26{,}72^\circ}=4{,}466\angle-26{,}72^\circ\ \mathrm{A}\ \Rightarrow\ \boxed{|\bar I|\simeq4{,}466\ \mathrm{A}}`,
        },
        {
          type: "p",
          text: String.raw`Verificación de potencias: $P=R|\bar I|^2=199{,}4\ \mathrm{W}$, $Q=X_{eq}|\bar I|^2=100{,}4\ \mathrm{VAr}$ (inductivo), $S=U\,I=223{,}3\ \mathrm{VA}$ y $\sqrt{P^2+Q^2}=223{,}3\ \mathrm{VA}$.`,
        },
        { type: "h3", text: "c) Circuito equivalente eléctrico (desacoplado)" },
        {
          type: "p",
          text: String.raw`Como por ambas bobinas circula la misma corriente, el efecto de la mutua equivale a sumar $X_M$ a la reactancia propia de cada bobina. El circuito conductivo equivalente es un lazo serie con:`,
        },
        {
          type: "eq",
          tex: String.raw`X_{L1}'=X_{L1}+X_M=j7{,}517\ \Omega\qquad X_{L2}'=X_{L2}+X_M=j5{,}517\ \Omega`,
        },
        {
          type: "fig",
          src: "/exams/primer-parcial-2022/circuito-2.svg",
          alt: "Lazo serie con la fuente de 50 V, una reactancia inductiva j7,517 ohm, la resistencia de 10 ohm, una reactancia inductiva j5,517 ohm y el capacitor de -j8 ohm",
          caption: String.raw`Circuito equivalente sin acoplamiento: $\bar Z_{eq}=10+j(7{,}517+5{,}517-8)=10+j5{,}035\ \Omega$, el mismo resultado del punto a).`,
        },
        {
          type: "box",
          kind: "example",
          title: "Resultados y caso de serie opuesta",
          body: [
            {
              type: "table",
              head: [
                "Magnitud",
                "Serie aditiva (adoptada)",
                "Serie opuesta (si así fuera)",
              ],
              rows: [
                [
                  String.raw`$\bar Z_{eq}$`,
                  String.raw`$10+j5{,}035=11{,}196\angle26{,}72^\circ\ \Omega$`,
                  String.raw`$10-j5{,}035=11{,}196\angle-26{,}72^\circ\ \Omega$`,
                ],
                [
                  String.raw`$\bar I$`,
                  String.raw`$4{,}466\angle-26{,}72^\circ\ \mathrm{A}$`,
                  String.raw`$4{,}466\angle+26{,}72^\circ\ \mathrm{A}$`,
                ],
                [
                  String.raw`$\|\bar I\|$`,
                  String.raw`$4{,}466\ \mathrm{A}$`,
                  String.raw`$4{,}466\ \mathrm{A}$`,
                ],
                [
                  String.raw`$X_{L1}',X_{L2}'$`,
                  String.raw`$j7{,}517,\ j5{,}517\ \Omega$`,
                  String.raw`$j2{,}483,\ j0{,}483\ \Omega$`,
                ],
                ["$P,\\ Q$", "199,4 W; +100,4 VAr", "199,4 W; −100,4 VAr"],
              ],
            },
            {
              type: "p",
              text: String.raw`Con la polaridad opuesta la reactancia neta es $5+3-8-2X_M=-5{,}035\ \Omega$: mismo módulo, signo contrario. Por eso $|\bar I|$ y $P$ no dependen de la polaridad; sólo cambia si el circuito resulta inductivo o capacitivo. En el caso adoptado el circuito es inductivo y las tensiones sobre cada elemento son $|\bar U_{L1}|=33{,}6\ \mathrm{V}$, $|\bar U_{L2}|=24{,}6\ \mathrm{V}$ y $|\bar U_{C}|=35{,}7\ \mathrm{V}$ (incluyendo la tensión inducida).`,
            },
          ],
        },
        {
          type: "link",
          href: "/notes/unidad-5",
          label: "Unidad 5: circuitos acoplados",
          hint: "$X_M=k\\sqrt{X_{L1}X_{L2}}$, puntos homólogos y circuito conductivo equivalente",
        },
        {
          type: "link",
          href: "/simulators/magnetic",
          label: "Simulador de acoplamiento magnético",
        },
      ],
    },
    {
      id: "ej2",
      title: "Ejercicio 2 — Equivalente de Thevenin con fuente dependiente",
      blocks: [
        {
          type: "box",
          kind: "def",
          title: "Enunciado",
          body: [
            {
              type: "p",
              text: String.raw`Dado el circuito de la figura, obtener el equivalente de Thevenin visto por la resistencia $R$. Resolver aplicando mallas y el concepto de límite.`,
            },
            {
              type: "fig",
              src: "/exams/primer-parcial-2022/circuito-3.svg",
              alt: "Fuente de 20 V, resistencia de 6 ohm y fuente de tensión dependiente 2 i_x en serie en la rama superior izquierda; rama central de 6 ohm por la que circula i_x hacia abajo; resistencia de 10 ohm y la carga R a la derecha; mallas I1 e I2 en sentido horario",
              caption: String.raw`Circuito del ejercicio 2 (redibujado en SVG). Los bornes $a$ y $b$ son los de la carga $R$.`,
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
                String.raw`La fuente dependiente tiene $-$ a la izquierda y $+$ a la derecha y vale $2\,i_x$. La corriente $i_x$ es la de la resistencia central de $6\ \Omega$ con sentido **hacia abajo**, por lo que $i_x=I_1-I_2$ (con ambas mallas en sentido horario). Se interpreta "$2\,i_x$" como $2\ \Omega\cdot i_x$ (ganancia de transresistencia, $2\ \mathrm{V/A}$).`,
                String.raw`La carga es $R$ (resistencia variable de la malla 2) y los bornes del equivalente son $a$ (arriba de $R$) y $b$ (abajo): se busca el equivalente de lo que queda a la izquierda de $R$, incluida la resistencia de $10\ \Omega$.`,
                String.raw`**"Concepto de límite"** se interpreta como: $V_{th}=\lim_{R\to\infty}R\,I_2$ (circuito abierto, $I_2\to0$) y $I_{N}=\lim_{R\to0}I_2$ (cortocircuito); entonces $R_{th}=V_{th}/I_N$.`,
              ],
            },
          ],
        },
        { type: "h3", text: "Ecuaciones de malla" },
        {
          type: "p",
          text: String.raw`Con $i_x=I_1-I_2$ y mallas horarias (la fuente de $20\ \mathrm{V}$ sube, es decir se atraviesa de $-$ a $+$):`,
        },
        {
          type: "eq",
          tex: String.raw`\text{Malla 1:}\quad 20+2\,(I_1-I_2)-6\,I_1-6\,(I_1-I_2)=0\ \Rightarrow\ 10\,I_1-4\,I_2=20`,
        },
        {
          type: "eq",
          tex: String.raw`\text{Malla 2:}\quad -10\,I_2-R\,I_2-6\,(I_2-I_1)=0\ \Rightarrow\ 6\,I_1-(16+R)\,I_2=0`,
        },
        {
          type: "p",
          text: String.raw`De la segunda, $I_1=\dfrac{16+R}{6}I_2$; reemplazando en la primera se obtiene la corriente por la carga para cualquier $R$:`,
        },
        {
          type: "eq",
          tex: String.raw`I_2(R)=\frac{60}{68+5R}\ \mathrm{A}\qquad I_1(R)=\frac{10\,(16+R)}{68+5R}\ \mathrm{A}`,
        },
        { type: "h3", text: "Concepto de límite" },
        {
          type: "p",
          text: String.raw`**Circuito abierto** ($R\to\infty$, $I_2\to0$): en el límite la tensión en la carga es $V_{ab}=\lim_{R\to\infty}R\,I_2$:`,
        },
        {
          type: "eq",
          tex: String.raw`V_{th}=\lim_{R\to\infty}\frac{60\,R}{68+5R}=\frac{60}{5}=12\ \mathrm{V}`,
        },
        {
          type: "p",
          text: String.raw`Comprobación directa con $I_2=0$: la malla 1 queda $20+2I_1-12I_1=0\Rightarrow I_1=2\ \mathrm{A}$, $i_x=2\ \mathrm{A}$ y $V_{ab}=6\,i_x=12\ \mathrm{V}$ (sin corriente por los $10\ \Omega$).`,
        },
        {
          type: "p",
          text: String.raw`**Cortocircuito** ($R\to0$):`,
        },
        {
          type: "eq",
          tex: String.raw`I_N=\lim_{R\to0}I_2(R)=\frac{60}{68}=\frac{15}{17}=0{,}8824\ \mathrm{A}\qquad(I_1=\tfrac{8}{3}I_2=2{,}353\ \mathrm{A})`,
        },
        {
          type: "eq",
          tex: String.raw`R_{th}=\frac{V_{th}}{I_N}=\frac{12}{15/17}=\frac{68}{5}=13{,}6\ \Omega`,
        },
        {
          type: "p",
          text: String.raw`Verificación por otro método: apagando la fuente independiente de $20\ \mathrm{V}$ (se conserva la dependiente) y aplicando $1\ \mathrm{V}$ en $ab$, las mallas dan $I_2=1/13{,}6=0{,}0735\ \mathrm{A}$, es decir $R_{th}=13{,}6\ \Omega$. Además $I_2(R)=\dfrac{V_{th}}{R_{th}+R}=\dfrac{12}{13{,}6+R}$ coincide con la expresión de mallas.`,
        },
        {
          type: "fig",
          src: "/exams/primer-parcial-2022/circuito-4.svg",
          alt: "Equivalente de Thevenin: fuente de 12 V en serie con una resistencia de 13,6 ohm, entre los bornes a y b",
          caption: String.raw`Equivalente de Thevenin visto por $R$: $V_{th}=12\ \mathrm{V}$, $R_{th}=13{,}6\ \Omega$.`,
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
                  String.raw`$V_{th}=V_{ab}$ (abierto)`,
                  String.raw`$12\ \mathrm{V}$`,
                ],
                [
                  String.raw`$I_N$ (cortocircuito)`,
                  String.raw`$15/17=0{,}8824\ \mathrm{A}$`,
                ],
                [String.raw`$R_{th}$`, String.raw`$68/5=13{,}6\ \Omega$`],
                [
                  String.raw`Ejemplo $R=5\ \Omega$`,
                  String.raw`$I_2=0{,}6452\ \mathrm{A}$, $V_R=3{,}226\ \mathrm{V}$`,
                ],
                [
                  String.raw`Máxima potencia ($R=R_{th}$)`,
                  String.raw`$P_{max}=V_{th}^2/(4R_{th})=2{,}647\ \mathrm{W}$ ($I_2=0{,}4412\ \mathrm{A}$)`,
                ],
              ],
            },
          ],
        },
        {
          type: "link",
          href: "/notes/unidad-2",
          label: "Unidad 2: teoremas de circuitos",
          hint: "Thevenin, Norton y fuentes dependientes",
        },
      ],
    },
    {
      id: "ej3",
      title:
        "Ejercicio 3 (teoría) — Transformador: $Z_{in}$ y potencia aparente",
      blocks: [
        {
          type: "box",
          kind: "def",
          title: "Enunciado",
          body: [
            {
              type: "p",
              text: String.raw`Ecuaciones circuitales del transformador. Obtener $Z_{in}$ y demostrar la propiedad de conservación de la potencia aparente.`,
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
                String.raw`Se toma el modelo de la cátedra: primario ($R_1$, $L_1$) alimentado por $\bar U$, secundario ($R_2$, $L_2$) cargado con $\bar Z_L$, mutua $M$ y corrientes $\bar I_1$ e $\bar I_2$ entrando por los terminales homólogos. La conservación de la potencia **aparente** se demuestra como en los apuntes para el transformador ideal (sin resistencias, $k=1$, $\bar Z_L\ll j\omega L_2$); al final se agrega el balance de potencia compleja para el caso general.`,
              ],
            },
          ],
        },
        { type: "h3", text: "Ecuaciones circuitales" },
        {
          type: "p",
          text: String.raw`Dos mallas acopladas por la mutua (régimen sinusoidal permanente):`,
        },
        {
          type: "eq",
          tex: String.raw`\begin{aligned} (R_1 + j\omega L_1)\,\bar{I}_1 - j\omega M\,\bar{I}_2 &= \bar{U} \\ -j\omega M\,\bar{I}_1 + (R_2 + j\omega L_2 + \bar{Z}_L)\,\bar{I}_2 &= 0 \end{aligned}`,
        },
        { type: "h3", text: "Impedancia de entrada" },
        {
          type: "p",
          text: String.raw`Despejando $\bar I_2=\dfrac{j\omega M\,\bar I_1}{R_2+j\omega L_2+\bar Z_L}$ y reemplazando en la primera ecuación:`,
        },
        {
          type: "eq",
          tex: String.raw`\bar{Z}_{in} = \frac{\bar{U}}{\bar{I}_1} = (R_1 + j\omega L_1) + \frac{(\omega M)^2}{R_2 + j\omega L_2 + \bar{Z}_L}`,
        },
        {
          type: "p",
          text: String.raw`Es la impedancia del primario más la del secundario **reflejada** al primario. Con $R_1=R_2=0$, $k=1$ ($M^2=L_1L_2$) y $\bar Z_L\ll j\omega L_2$:`,
        },
        {
          type: "eq",
          tex: String.raw`\bar Z_{in}=\frac{L_1}{L_2}\,\bar Z_L=\frac{N_1^2}{N_2^2}\,\bar Z_L=a^2\,\bar Z_L\qquad\Big(a=\frac{N_1}{N_2}\Big)`,
        },
        { type: "h3", text: "Conservación de la potencia aparente" },
        {
          type: "p",
          text: String.raw`De la segunda ecuación, con $R_2=0$ y $\bar Z_L\ll j\omega L_2$: $\bar I_1/\bar I_2=L_2/M=N_2/N_1=1/a$. Entonces:`,
        },
        {
          type: "eq",
          tex: String.raw`\frac{U_1}{U_2}=\frac{I_1\,Z_{in}}{I_2\,Z_L}=\frac{1}{a}\cdot a^2=a=\frac{I_2}{I_1}\ \Rightarrow\ U_1\,I_1=U_2\,I_2\ \Rightarrow\ S_1=S_2`,
        },
        {
          type: "p",
          text: String.raw`El transformador (ideal) conserva la potencia aparente: transforma tensión y corriente pero no el producto. Además, $S_1=I_1^2 Z_{in}=I_1^2\,a^2Z_L=I_2^2Z_L$.`,
        },
        {
          type: "box",
          kind: "note",
          title: "Caso general: balance de potencia compleja",
          body: [
            {
              type: "p",
              text: String.raw`Multiplicando la primera ecuación por $\bar I_1^{*}$ y la segunda por $\bar I_2^{*}$ y sumando:`,
            },
            {
              type: "eq",
              tex: String.raw`\bar U\,\bar I_1^{*}=(R_1+jX_1)I_1^2+(R_2+jX_2+\bar Z_L)I_2^2-j\omega M\,\big(\bar I_2\bar I_1^{*}+\bar I_1\bar I_2^{*}\big)`,
            },
            {
              type: "p",
              text: String.raw`El último término es $-2j\omega M\,\mathrm{Re}(\bar I_1\bar I_2^{*})$, **imaginario puro**: la mutua sólo intercambia energía reactiva entre bobinas y no aporta ni consume potencia activa. Por lo tanto $P_1=R_1I_1^2+R_2I_2^2+\mathrm{Re}(\bar Z_L)I_2^2$: la potencia activa entregada por la fuente se reparte en las pérdidas y la carga; sin resistencias en los arrollamientos, $P_1=P_2$ y, con acoplamiento perfecto, también $S_1=S_2$.`,
            },
          ],
        },
        {
          type: "link",
          href: "/notes/unidad-5",
          label:
            "Unidad 5: ecuaciones del transformador y adaptación de impedancias",
          hint: "$\\bar Z_{in}$, $a^2\\bar Z_L$ y $S_1=S_2$",
        },
      ],
    },
  ],
};
