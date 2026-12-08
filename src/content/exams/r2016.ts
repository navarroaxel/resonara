import type { Doc } from "../apuntes/types";

export const doc: Doc = {
  slug: "recuperatorio-2016",
  title: "Recuperatorio 2P 2016 (15/12/2016)",
  summary:
    "Recuperatorio del segundo parcial de Electrotecnia I: sistema ABC de 4 hilos con carga asimétrica en estrella (corrientes de línea y de neutro, fasorial), carga equilibrada medida con un vatímetro y un amperímetro (P, Q, S) y teoría de circuitos alineales.",
  sources: ["Recuperatorio Electrotecnia I (15/12/2016), foto del enunciado"],
  sections: [
    // ------------------------------------------------------------------
    // EJERCICIO 1
    // ------------------------------------------------------------------
    {
      id: "ej1",
      title: "Ejercicio 1: carga asimétrica en estrella con neutro (4 hilos)",
      blocks: [
        {
          type: "box",
          kind: "def",
          title: "Enunciado",
          body: [
            {
              type: "p",
              text: String.raw`Sea el siguiente sistema ABC de 4 hilos con una tensión de línea $\bar U_{BC}=294{,}2\angle 0^\circ$ V y la carga indicada conectada en estrella, calcular las corrientes de línea y de neutro. Realizar el fasorial de tensiones de fase, de línea y de corrientes.`,
            },
            {
              type: "p",
              text: String.raw`Cargas: $\underline Z_1=10\angle 0^\circ\ \Omega$, $\underline Z_2=10\angle -30^\circ\ \Omega$, $\underline Z_3=15\angle 30^\circ\ \Omega$.`,
            },
          ],
        },
        {
          type: "fig",
          src: "/exams/r2016/circuito-1.svg",
          alt: "Sistema de cuatro hilos A, B, C y N con una carga en estrella formada por Z1, Z2 y Z3",
          caption: String.raw`Circuito del enunciado (redibujado en SVG): conductores A, B, C y N; carga en estrella.`,
        },
        {
          type: "box",
          kind: "warn",
          title: "Interpretación del enunciado",
          body: [
            {
              type: "ul",
              items: [
                String.raw`**Asignación de impedancias.** En el dibujo, $\underline Z_1=10\angle 0^\circ$ está en la rama vertical que sale del centro de la estrella hacia la línea **A**; $\underline Z_2=10\angle -30^\circ$ está rotulada junto a la rama inferior izquierda, cuyo conductor llega a **C**; y $\underline Z_3=15\angle 30^\circ$ está junto a la rama inferior derecha, que baja hasta **B**. Entonces: **A–$\underline Z_1$, B–$\underline Z_3$, C–$\underline Z_2$.**`,
                String.raw`**Secuencia.** "Sistema ABC" se toma como secuencia directa (A, B, C), con la misma convención de la cátedra para R, S, T: $\bar U_B$ atrasa $120^\circ$ respecto de $\bar U_A$ y $\bar U_C$ atrasa $240^\circ$.`,
                String.raw`**Neutro.** Con 4 hilos y neutro de impedancia nula, el centro de la carga queda al potencial del centro del generador: $\bar U_{0'}=0$, y cada impedancia soporta la tensión de fase completa.`,
                String.raw`**Alternativa.** Si la asignación fuera A–$\underline Z_1$, B–$\underline Z_2$, C–$\underline Z_3$ (leyendo los rótulos al revés), cambian $\bar I_B$, $\bar I_C$ e $\bar I_N$; se da el resultado al final del ejercicio. Las potencias totales no cambian.`,
              ],
            },
          ],
        },
        { type: "h3", text: "Paso 1: tensiones de fase y de línea" },
        {
          type: "p",
          text: String.raw`Con secuencia directa, la tensión de línea que adelanta $30^\circ$ a la tensión de fase correspondiente es $\bar U_{BC}=\bar U_B-\bar U_C=\sqrt3\,\bar U_B\angle 30^\circ$. Como $\bar U_{BC}$ está a $0^\circ$, la fase B queda a $-30^\circ$:`,
        },
        {
          type: "eq",
          tex: String.raw`|\bar U_F|=\frac{|\bar U_{BC}|}{\sqrt3}=\frac{294{,}2}{\sqrt3}=169{,}86\ \mathrm{V}`,
        },
        {
          type: "eq",
          tex: String.raw`\bar U_A=169{,}86\angle 90^\circ\ \mathrm{V},\qquad \bar U_B=169{,}86\angle -30^\circ\ \mathrm{V},\qquad \bar U_C=169{,}86\angle -150^\circ\ \mathrm{V}`,
        },
        {
          type: "p",
          text: String.raw`Las otras tensiones de línea giran $120^\circ$ entre sí:`,
        },
        {
          type: "eq",
          tex: String.raw`\bar U_{AB}=\bar U_A-\bar U_B=294{,}2\angle 120^\circ\ \mathrm{V},\qquad \bar U_{BC}=294{,}2\angle 0^\circ\ \mathrm{V},\qquad \bar U_{CA}=\bar U_C-\bar U_A=294{,}2\angle -120^\circ\ \mathrm{V}`,
        },
        { type: "h3", text: "Paso 2: corrientes de línea" },
        {
          type: "p",
          text: String.raw`Cada rama está sometida a la tensión de fase ($\bar U_{0'}=0$) y la corriente de línea es la de fase ($|\bar I_F|=|\bar I_L|$ en estrella):`,
        },
        {
          type: "eq",
          tex: String.raw`\bar I_A=\frac{\bar U_A}{\underline Z_1}=\frac{169{,}86\angle 90^\circ}{10\angle 0^\circ}=16{,}99\angle 90^\circ\ \mathrm{A}`,
        },
        {
          type: "eq",
          tex: String.raw`\bar I_B=\frac{\bar U_B}{\underline Z_3}=\frac{169{,}86\angle -30^\circ}{15\angle 30^\circ}=11{,}32\angle -60^\circ\ \mathrm{A}`,
        },
        {
          type: "eq",
          tex: String.raw`\bar I_C=\frac{\bar U_C}{\underline Z_2}=\frac{169{,}86\angle -150^\circ}{10\angle -30^\circ}=16{,}99\angle -120^\circ\ \mathrm{A}`,
        },
        { type: "h3", text: "Paso 3: corriente de neutro" },
        {
          type: "p",
          text: String.raw`Por la primera ley de Kirchhoff en el centro de la estrella (carga asimétrica con neutro ideal, $\bar I_N=\bar I_A+\bar I_B+\bar I_C$). Pasando a forma binómica:`,
        },
        {
          type: "table",
          head: ["Corriente", "Parte real [A]", "Parte imaginaria [A]"],
          rows: [
            [String.raw`$\bar I_A$`, "0", "16,986"],
            [String.raw`$\bar I_B$`, "5,662", "−9,807"],
            [String.raw`$\bar I_C$`, "−8,493", "−14,711"],
            [String.raw`$\bar I_N$ (suma)`, "−2,831", "−7,533"],
          ],
        },
        {
          type: "eq",
          tex: String.raw`\bar I_N=-2{,}831-j\,7{,}533=8{,}046\angle -110{,}6^\circ\ \mathrm{A}`,
        },
        {
          type: "p",
          text: String.raw`Verificación de coherencia: si la carga fuera equilibrada, $\bar I_N$ sería nula; acá las tres corrientes tienen distinto módulo y fase, por eso $\bar I_N\neq 0$ y circula por el hilo neutro.`,
        },
        { type: "h3", text: "Paso 4: potencias (control)" },
        {
          type: "p",
          text: String.raw`La potencia total es la suma de las potencias de las fases, $\underline S_k=\bar U_k\,\bar I_k^{*}$:`,
        },
        {
          type: "table",
          head: ["Fase", "$S$ [VA]", "$P$ [W]", "$Q$ [var]"],
          rows: [
            ["A ($\\underline Z_1$)", "2885", "2885", "0"],
            ["B ($\\underline Z_3$)", "1923", "1666", "962"],
            ["C ($\\underline Z_2$)", "2885", "2499", "−1443"],
            ["Total", "7066", "7049", "−481"],
          ],
          caption: String.raw`El total sale de sumar $P$ y $Q$ de las fases; $S_{total}=\sqrt{P^2+Q^2}$, no la suma aritmética de las $S$.`,
        },
        { type: "h3", text: "Paso 5: diagrama fasorial" },
        {
          type: "fig",
          src: "/exams/r2016/fasorial-1.svg",
          alt: "Diagrama fasorial con las tensiones de fase UA, UB, UC, las tensiones de línea y las corrientes IA, IB, IC e IN",
          caption: String.raw`Fasorial del ejercicio 1. Tensiones de fase desde el origen (azul), tensiones de línea como lados del triángulo (trazo), corrientes de línea (rojo) y corriente de neutro (gris). Escalas distintas para tensiones y corrientes.`,
        },
        {
          type: "table",
          head: ["Fasor", "Módulo", "Ángulo"],
          rows: [
            [String.raw`$\bar U_A$`, "169,86 V", "90°"],
            [String.raw`$\bar U_B$`, "169,86 V", "−30°"],
            [String.raw`$\bar U_C$`, "169,86 V", "−150°"],
            [String.raw`$\bar U_{AB}$`, "294,2 V", "120°"],
            [String.raw`$\bar U_{BC}$`, "294,2 V", "0°"],
            [String.raw`$\bar U_{CA}$`, "294,2 V", "−120°"],
            [
              String.raw`$\bar I_A$`,
              "16,99 A",
              String.raw`90° (en fase con $\bar U_A$, $\underline Z_1$ resistiva)`,
            ],
            [
              String.raw`$\bar I_B$`,
              "11,32 A",
              String.raw`−60° (atrasa $\bar U_B$ $30^\circ$: $\underline Z_3$ inductiva)`,
            ],
            [
              String.raw`$\bar I_C$`,
              "16,99 A",
              String.raw`−120° (adelanta $\bar U_C$ $30^\circ$: $\underline Z_2$ capacitiva)`,
            ],
            [String.raw`$\bar I_N$`, "8,046 A", "−110,6°"],
          ],
        },
        {
          type: "box",
          kind: "example",
          title: "Resultados del ejercicio 1",
          body: [
            {
              type: "table",
              head: ["Magnitud", "Valor"],
              rows: [
                [
                  String.raw`$\bar I_A$`,
                  String.raw`$16{,}99\angle 90^\circ$ A`,
                ],
                [
                  String.raw`$\bar I_B$`,
                  String.raw`$11{,}32\angle -60^\circ$ A`,
                ],
                [
                  String.raw`$\bar I_C$`,
                  String.raw`$16{,}99\angle -120^\circ$ A`,
                ],
                [
                  String.raw`$\bar I_N$`,
                  String.raw`$8{,}046\angle -110{,}6^\circ$ A`,
                ],
                [
                  "Potencia total",
                  String.raw`$P=7049$ W, $Q=-481$ var, $S=7066$ VA`,
                ],
              ],
            },
            {
              type: "p",
              text: String.raw`Con la asignación alternativa (B–$\underline Z_2$, C–$\underline Z_3$): $\bar I_B=16{,}99\angle 0^\circ$ A, $\bar I_C=11{,}32\angle 180^\circ$ A e $\bar I_N=17{,}90\angle 71{,}6^\circ$ A; $\bar I_A$ y las potencias totales no cambian.`,
            },
          ],
        },
        {
          type: "link",
          href: "/notes/unidad-6",
          label: "Unidad 6: cargas asimétricas con neutro",
          hint: "corriente de neutro $\\bar I_N=\\bar I_R+\\bar I_S+\\bar I_T$",
        },
      ],
    },

    // ------------------------------------------------------------------
    // EJERCICIO 2
    // ------------------------------------------------------------------
    {
      id: "ej2",
      title: "Ejercicio 2: carga equilibrada medida con un vatímetro",
      blocks: [
        {
          type: "box",
          kind: "def",
          title: "Enunciado",
          body: [
            {
              type: "p",
              text: String.raw`Dado el siguiente circuito, si el amperímetro indica 10 A y el vatímetro 2193,93, deducir qué representa la indicación de $W_1$. Calcular para la carga equilibrada $\underline Z=f(R,L)$ la $P$, $Q$ y $S$ total demandada a la red. Realizar el diagrama fasorial de tensiones y corrientes.`,
            },
            {
              type: "p",
              text: String.raw`Tensiones: $\bar U_R=220e^{j0}$ V, $\bar U_S=220e^{-j2\pi/3}$ V, $\bar U_T=220e^{-j4\pi/3}$ V.`,
            },
          ],
        },
        {
          type: "fig",
          src: "/exams/r2016/circuito-2.svg",
          alt: "Alimentación R, S, T con amperímetro y vatímetro W1 en la línea R, voltimétrica de W1 entre S y T, y carga equilibrada",
          caption: String.raw`Circuito del enunciado (redibujado en SVG): amperímetro y bobina amperométrica de $W_1$ en la línea R; bobina voltimétrica entre las líneas S y T.`,
        },
        {
          type: "box",
          kind: "warn",
          title: "Interpretación del enunciado",
          body: [
            {
              type: "ul",
              items: [
                String.raw`**Conexión de $W_1$.** La bobina amperométrica está en serie en la línea **R** (después del amperímetro). Los dos bornes de la bobina voltimétrica bajan, uno a la línea **S** y el otro a la línea **T**: la voltimétrica mide $\bar U_{ST}$ (o $\bar U_{TS}$ según la polaridad). La polaridad (borne "generador") no está marcada en la foto; se toma la lectura positiva con $\bar U_{ST}$ aplicada, que es la que da potencia reactiva positiva (inductiva), coherente con $\underline Z=f(R,L)$. Con la polaridad contraria la indicación sería $-2193{,}93$ y el resto del desarrollo no cambia en módulo.`,
                String.raw`**Secuencia.** $\bar U_S$ atrasa $120^\circ$ y $\bar U_T$ atrasa $240^\circ$ ($=$ adelanta $120^\circ$): secuencia directa R, S, T.`,
                String.raw`**Tensión de línea.** Se usan las tensiones de fase dadas (220 V), de modo que $U_L=220\sqrt3=381{,}05$ V. Se observa que $\sqrt3\cdot 2193{,}93=3800{,}0$: el dato fue armado con $Q=3800$ var.`,
              ],
            },
          ],
        },
        { type: "h3", text: "Paso 1: qué mide W1" },
        {
          type: "p",
          text: String.raw`Con la amperométrica en R y la voltimétrica entre S y T (las otras dos fases), el vatímetro mide $W_1=\mathrm{Re}\{\bar U_{ST}\,\bar I_R^{*}\}=U_{ST}\,I_R\cos(\widehat{\bar U_{ST},\bar I_R})$. Las tensiones de línea resultan:`,
        },
        {
          type: "eq",
          tex: String.raw`\bar U_{ST}=\bar U_S-\bar U_T=220\angle -120^\circ-220\angle -240^\circ=381{,}05\angle -90^\circ\ \mathrm{V}`,
        },
        {
          type: "p",
          text: String.raw`Para carga equilibrada, $\bar I_R=I\angle-\varphi$ con $\varphi$ el argumento de $\underline Z$ ($\bar I_R$ atrasa $\varphi$ a $\bar U_R=220\angle 0^\circ$). El ángulo entre $\bar U_{ST}$ ($-90^\circ$) e $\bar I_R$ ($-\varphi$) es $90^\circ-\varphi$ y entonces:`,
        },
        {
          type: "eq",
          tex: String.raw`W_1=U_L\,I\cos(90^\circ-\varphi)=U_L\,I\,\operatorname{sen}\varphi`,
        },
        {
          type: "box",
          kind: "thm",
          title: "Qué representa W1",
          body: [
            {
              type: "p",
              text: String.raw`El vatímetro con la amperométrica en una fase y la voltimétrica entre las **otras dos** mide una cantidad proporcional a la **potencia reactiva** trifásica de la carga equilibrada (la tensión voltimétrica está en cuadratura con la tensión de la fase en que está la corriente):`,
            },
            {
              type: "eq",
              tex: String.raw`Q=\sqrt3\,U_L\,I\operatorname{sen}\varphi=\sqrt3\,W_1`,
            },
          ],
        },
        { type: "h3", text: "Paso 2: potencia reactiva, aparente y activa" },
        {
          type: "eq",
          tex: String.raw`Q=\sqrt3\,W_1=\sqrt3\cdot 2193{,}93=3800\ \mathrm{var}`,
        },
        {
          type: "eq",
          tex: String.raw`S=3\,U_F\,I=\sqrt3\,U_L\,I=3\cdot 220\cdot 10=6600\ \mathrm{VA}`,
        },
        {
          type: "eq",
          tex: String.raw`P=\sqrt{S^2-Q^2}=\sqrt{6600^2-3800^2}=5396\ \mathrm{W}`,
        },
        { type: "h3", text: "Paso 3: ángulo, factor de potencia e impedancia" },
        {
          type: "eq",
          tex: String.raw`\operatorname{sen}\varphi=\frac{W_1}{U_L I}=\frac{2193{,}93}{381{,}05\cdot 10}=0{,}5758\ \Rightarrow\ \varphi=35{,}15^\circ,\qquad \cos\varphi=\frac{P}{S}=0{,}8176\ (\text{inductivo})`,
        },
        {
          type: "eq",
          tex: String.raw`\underline Z=\frac{\bar U_R}{\bar I_R}=\frac{220}{10}\angle 35{,}15^\circ=22\angle 35{,}15^\circ=(17{,}99+j\,12{,}67)\ \Omega`,
        },
        {
          type: "p",
          text: String.raw`Control: $P=3I^2R=3\cdot 100\cdot 17{,}99=5396$ W y $Q=3I^2X=3\cdot 100\cdot 12{,}67=3800$ var.`,
        },
        {
          type: "h3",
          text: "Paso 4: fasores de corriente y diagrama fasorial",
        },
        {
          type: "p",
          text: String.raw`Como la carga es equilibrada, las tres corrientes tienen el mismo módulo y atrasan $\varphi$ a su tensión de fase:`,
        },
        {
          type: "table",
          head: ["Fasor", "Módulo", "Ángulo"],
          rows: [
            [String.raw`$\bar U_R$`, "220 V", "0°"],
            [String.raw`$\bar U_S$`, "220 V", "−120°"],
            [String.raw`$\bar U_T$`, "220 V", "−240° (= +120°)"],
            [
              String.raw`$\bar U_{ST}$ (voltimétrica de $W_1$)`,
              "381,05 V",
              "−90°",
            ],
            [String.raw`$\bar I_R$`, "10 A", "−35,15°"],
            [String.raw`$\bar I_S$`, "10 A", "−155,15°"],
            [String.raw`$\bar I_T$`, "10 A", "−275,15° (= +84,85°)"],
          ],
          caption: String.raw`Para dibujar: las tres tensiones de fase a $120^\circ$ entre sí; $\bar U_{ST}$ a $-90^\circ$ (en cuadratura con $\bar U_R$); cada corriente $35{,}15^\circ$ en atraso respecto de su tensión de fase. El ángulo entre $\bar U_{ST}$ e $\bar I_R$ es $54{,}85^\circ$ y $\cos 54{,}85^\circ=0{,}5758$, que es el $\operatorname{sen}\varphi$ hallado.`,
        },
        {
          type: "box",
          kind: "example",
          title: "Resultados del ejercicio 2",
          body: [
            {
              type: "table",
              head: ["Magnitud", "Valor"],
              rows: [
                [
                  String.raw`Indicación $W_1$`,
                  String.raw`$W_1=U_L I\operatorname{sen}\varphi=Q/\sqrt3$`,
                ],
                [String.raw`$Q$`, "3800 var"],
                [String.raw`$S$`, "6600 VA"],
                [String.raw`$P$`, "5396 W"],
                [
                  String.raw`$\varphi$, $\cos\varphi$`,
                  "35,15°, 0,8176 inductivo",
                ],
                [
                  String.raw`$\underline Z$`,
                  String.raw`$22\angle 35{,}15^\circ\ \Omega=(17{,}99+j12{,}67)\ \Omega$`,
                ],
              ],
            },
            {
              type: "p",
              text: String.raw`Si en cambio se tomara $U_L=380$ V (nominal), $S=6582$ VA, $\varphi=35{,}26^\circ$ y $P=5374$ W; $Q=3800$ var no cambia.`,
            },
          ],
        },
        {
          type: "link",
          href: "/notes/unidad-6",
          label: "Unidad 6: vatímetro y potencia reactiva en trifásicos",
          hint: "$Q=\\sqrt3\\,W$ con voltimétrica en cuadratura",
        },
        {
          type: "link",
          href: "/simulators/three-phase",
          label: "Simulador trifásico",
          hint: "verificar $P$, $Q$ y $S$ de una carga equilibrada",
        },
      ],
    },

    // ------------------------------------------------------------------
    // EJERCICIO 3
    // ------------------------------------------------------------------
    {
      id: "ej3",
      title: "Ejercicio 3: circuitos alineales con tensión senoidal (teoría)",
      blocks: [
        {
          type: "box",
          kind: "def",
          title: "Enunciado",
          body: [
            {
              type: "p",
              text: String.raw`Circuitos alineales con tensión senoidal. Concepto, descripción y características. Metodología de estudio y análisis. Medición. Consecuencias en las instalaciones eléctricas.`,
            },
          ],
        },
        {
          type: "p",
          text: String.raw`Este tema está desarrollado completo en la hoja de teoría del 2.º parcial. Resumen de los puntos:`,
        },
        {
          type: "ul",
          items: [
            String.raw`**Concepto:** una carga alineal (rectificadores, balastos, variadores, núcleos saturados) alimentada con tensión senoidal toma una corriente periódica no senoidal, es decir, poliarmónica.`,
            String.raw`**Descripción:** se descompone en serie de Fourier, con valor medio, fundamental y armónicas $n\omega_1$; se identifican simetrías y espectro.`,
            String.raw`**Metodología:** superposición de armónicas; valor eficaz $I=\sqrt{I_1^2+I_2^2+\cdots}$, potencia activa por armónica y distorsión armónica total.`,
            String.raw`**Medición:** instrumentos de verdadero valor eficaz, analizadores de armónicas; el vatímetro mide la potencia activa solo con la fundamental si la tensión es senoidal.`,
            String.raw`**Consecuencias:** potencia de distorsión $D$ ($S^2=P^2+Q^2+D^2$), caída del factor de potencia, sobrecarga del neutro por armónicas múltiplos de 3, calentamiento y resonancias con capacitores.`,
          ],
        },
        {
          type: "link",
          href: "/exams/teoria-2p",
          label: "Teoría del 2.º parcial",
          hint: "desarrollo completo de circuitos alineales",
        },
        {
          type: "link",
          href: "/notes/unidad-7",
          label: "Unidad 7",
          hint: "circuitos con corrientes no senoidales",
        },
      ],
    },
  ],
};
