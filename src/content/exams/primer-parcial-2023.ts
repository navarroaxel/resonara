import type { Doc } from "../apuntes/types";

export const doc: Doc = {
  slug: "primer-parcial-2023",
  title: "1P 2023 (29/08/2023)",
  summary: String.raw`Primer parcial de Electrotecnia I (unidades 1 a 5): equivalente de Thevenin con fuente controlada por el concepto de límite y máxima transferencia de potencia, factor de potencia (teoría), lugar geométrico de un circuito serie $R$-$X$ con $X$ variable y autoinductancia e inductancia mutua a partir de la ley de Ampère.`,
  sources: ["Primer parcial Electrotecnia I (29/08/2023), foto del enunciado"],
  sections: [
    {
      id: "ej1",
      title:
        "Ejercicio 1 — Thevenin, concepto de límite y máxima transferencia",
      blocks: [
        {
          type: "box",
          kind: "def",
          title: "Enunciado",
          body: [
            {
              type: "p",
              text: String.raw`Resolver aplicando el teorema de Thevenin y el concepto de límite. Sabiendo que $0\le R\le5\ \Omega$, determinar su valor para que el circuito sea capaz de obtener la condición de máxima transferencia de potencia.`,
            },
          ],
        },
        {
          type: "fig",
          src: "/exams/primer-parcial-2023/circuito-1.svg",
          alt: "Fuente de 5 V con R1, fuente de corriente de 1 A entre los nodos superior e intermedio, R2 con corriente Ix, R4 y R3, fuente de tensión controlada 2 Ix y resistencia variable R en los bornes a-b, con las corrientes de malla I1, I2 e I3",
          caption: String.raw`Circuito del ejercicio 1 (redibujado en SVG a partir del enunciado). La resistencia variable $R$ es la carga conectada en los bornes $a$-$b$.`,
        },
        {
          type: "box",
          kind: "warn",
          title: "Interpretación del enunciado",
          body: [
            {
              type: "ul",
              items: [
                String.raw`**Fecha.** El encabezado de la hoja dice "Fecha: 29/08/2023" (el archivo de la foto indica otra fecha); se usa la del encabezado.`,
                String.raw`**Valores.** Foto de baja resolución: se leen $E_1=5\ \mathrm{V}$, $I=1\ \mathrm{A}$, $R_1=R_2=R_3=R_4=1\ \Omega$ y $v=2\cdot I_x$. En $R_2$ el símbolo $\Omega$ está parcialmente tapado por un trazo de la hoja; se lee $1\ \Omega$, como el resto.`,
                String.raw`**Fuente controlada.** $v=2\,I_x$ se interpreta como una tensión de $2\ \mathrm{V}$ por cada ampere de $I_x$ (transresistencia de $2\ \Omega$), con el **positivo arriba** (hacia el nodo de la fuente de corriente).`,
                String.raw`**Fuente de corriente.** Su flecha apunta hacia arriba: inyecta $1\ \mathrm{A}$ hacia el nodo superior (unión de $R_1$ y $R_2$).`,
                String.raw`**Corrientes de malla.** Las tres son horarias, como en la figura. $I_x=I_2$ (corriente por $R_2$, de izquierda a derecha). La malla 3 abarca $R_3$, $R_4$, $R$ y la fuente controlada; $R_4$ y $R_3$ son compartidas con la malla 2.`,
                String.raw`**Carga.** La resistencia variable $R$ está a la derecha de la línea punteada $a$-$b$: el dipolo a reemplazar por su equivalente es todo lo que queda a la izquierda. La fuente controlada y su variable de control $I_x$ están dentro del dipolo.`,
              ],
            },
          ],
        },
        { type: "h3", text: "Planteo de las mallas con R genérica" },
        {
          type: "p",
          text: String.raw`**Fuente de corriente.** Por la rama de la fuente circulan hacia arriba $I_2-I_1$ (la malla 2 la recorre hacia arriba y la 1 hacia abajo) y debe valer la corriente de la fuente:`,
        },
        {
          type: "eq",
          tex: String.raw`I_2-I_1=1\quad\Rightarrow\quad I_1=I_2-1`,
          label: "1",
        },
        {
          type: "p",
          text: String.raw`**Malla generalizada** (mallas 1 y 2 juntas, que rodea a la fuente de corriente). Recorriendo el contorno desde $E_1$, con $v=2I_x=2I_2$ y $R_3+R_4=2\ \Omega$ por donde circulan $I_2$ e $I_3$:`,
        },
        {
          type: "eq",
          tex: String.raw`5-1\cdot I_1-1\cdot I_2-2\,(I_2-I_3)-2\,I_2=0\;\Rightarrow\;5-I_1-5\,I_2+2\,I_3=0`,
          label: "2",
        },
        {
          type: "p",
          text: String.raw`**Malla 3.** Recorriéndola por $R_3$, $R_4$, $R$ y la fuente controlada, que se atraviesa de $-$ a $+$ (sube $2I_2$):`,
        },
        {
          type: "eq",
          tex: String.raw`-2\,(I_3-I_2)-R\,I_3+2\,I_2=0\;\Rightarrow\;4\,I_2=(2+R)\,I_3`,
          label: "3",
        },
        {
          type: "p",
          text: String.raw`Reemplazando (1) en (2): $6-6I_2+2I_3=0$, o sea $I_2=1+I_3/3$. Con (3):`,
        },
        {
          type: "eq",
          tex: String.raw`(2+R)\,I_3=4+\tfrac43\,I_3\;\Rightarrow\;I_3(R)=\frac{4}{R+\tfrac23}=\frac{12}{3R+2}`,
        },
        {
          type: "p",
          text: String.raw`y, de paso, $I_2=\dfrac{3R+6}{3R+2}$ e $I_1=\dfrac{4}{3R+2}$ ($I_3$ comprobada con el método de nodos para $R=0{,}1$; $\tfrac23$; $1$ y $5\ \Omega$).`,
        },
        { type: "h3", text: "Concepto de límite: equivalente de Thevenin" },
        {
          type: "p",
          text: String.raw`La tensión de Thevenin es la tensión en vacío ($R\to\infty$) y la corriente de cortocircuito se obtiene con $R\to0$:`,
        },
        {
          type: "eq",
          tex: String.raw`E_{th}=\lim_{R\to\infty}V_{ab}=\lim_{R\to\infty}R\,I_3(R)=\lim_{R\to\infty}\frac{12\,R}{3R+2}=4\ \mathrm{V}`,
        },
        {
          type: "eq",
          tex: String.raw`I_{CC}=\lim_{R\to0}I_3(R)=\frac{12}{2}=6\ \mathrm{A}\qquad R_{th}=\frac{E_{th}}{I_{CC}}=\frac46=\frac23\ \Omega\approx0{,}667\ \Omega`,
        },
        { type: "h3", text: "Máxima transferencia de potencia" },
        {
          type: "p",
          text: String.raw`La potencia en la carga es $P(R)=R\,I_3^2=\dfrac{144\,R}{(3R+2)^2}$. Es máxima para $R=R_{th}$ (se puede verificar con $\mathrm{d}P/\mathrm{d}R=0$). Como $R_{th}=\tfrac23\ \Omega$ está dentro del rango $0\le R\le5\ \Omega$, la condición se puede cumplir:`,
        },
        {
          type: "eq",
          tex: String.raw`R_{opt}=R_{th}=\frac23\ \Omega\qquad P_{max}=\frac{E_{th}^2}{4R_{th}}=\frac{16}{8/3}=6\ \mathrm{W}`,
        },
        {
          type: "table",
          head: [
            String.raw`$R$ [$\Omega$]`,
            String.raw`$I_3$ [A]`,
            String.raw`$P$ [W]`,
          ],
          rows: [
            ["0,25", "4,36", "4,76"],
            ["2/3", "3,00", "**6,00**"],
            ["1", "2,40", "5,76"],
            ["2", "1,50", "4,50"],
            ["5", "0,706", "2,49"],
          ],
          caption: String.raw`Potencia en la carga: máximo en $R=\tfrac23\ \Omega$. En el extremo $R=5\ \Omega$ se entrega sólo $2{,}49\ \mathrm{W}$.`,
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
                [String.raw`$E_{th}$`, "4 V"],
                [String.raw`$I_{CC}=I_N$`, "6 A"],
                [
                  String.raw`$R_{th}$`,
                  String.raw`$\tfrac23\ \Omega\approx0{,}667\ \Omega$`,
                ],
                [
                  String.raw`$R$ para máxima transferencia`,
                  String.raw`$\tfrac23\ \Omega$ (dentro de $0\le R\le5\ \Omega$)`,
                ],
                [String.raw`$P_{max}$`, "6 W"],
                [
                  String.raw`Con $R=\tfrac23\ \Omega$: $I_1$; $I_2=I_x$; $I_3$`,
                  "1 A; 2 A; 3 A",
                ],
              ],
            },
          ],
        },
        {
          type: "link",
          href: "/notes/unidad-2",
          label: "Unidad 2: Thevenin y Norton con fuentes controladas",
          hint: "Concepto de límite: $E_{th}=\\lim_{R\\to\\infty}R\\,I(R)$, $I_{CC}=\\lim_{R\\to0}I(R)$ y máxima transferencia.",
        },
      ],
    },
    {
      id: "ej2",
      title: "Ejercicio 2 — Factor de potencia (teoría)",
      blocks: [
        {
          type: "box",
          kind: "def",
          title: "Enunciado",
          body: [
            {
              type: "p",
              text: "Factor de potencia. Análisis y corrección. Deducción de la expresión de C. Consecuencias en las instalaciones por bajo factor de potencia. Ejemplos.",
            },
          ],
        },
        { type: "h3", text: "Análisis" },
        {
          type: "p",
          text: String.raw`Con excitación senoidal y carga lineal, el factor de potencia es la relación entre la potencia activa y la aparente:`,
        },
        {
          type: "eq",
          tex: String.raw`\lambda=\frac{P}{S}=\frac{U\,I\cos\varphi}{U\,I}=\cos\varphi\qquad Q=U\,I\,\mathrm{sen}\,\varphi=P\tan\varphi`,
        },
        {
          type: "p",
          text: String.raw`Las máquinas se dimensionan por su potencia aparente nominal $S_N=U_NI_N$. La mayoría de las cargas son óhmico-inductivas (motores, balastos, transformadores) y requieren reactiva $Q$ para crear sus campos magnéticos: a igual $P$, cuanto menor es $\cos\varphi$, mayor es la corriente $I=P/(U\cos\varphi)$ que debe suministrar la red.`,
        },
        { type: "h3", text: "Corrección y deducción de C" },
        {
          type: "p",
          text: String.raw`Se conecta en paralelo con la carga un banco de capacitores, que aporta $Q_C$ sin modificar $P$. Del triángulo de potencias, con $\varphi_m$ el ángulo de la carga y $\varphi_{corr}$ el deseado:`,
        },
        {
          type: "eq",
          tex: String.raw`\tan\varphi_m=\frac{Q_L}{P},\quad\tan\varphi_{corr}=\frac{Q_R}{P}\;\Rightarrow\;Q_C=Q_L-Q_R=P\,(\tan\varphi_m-\tan\varphi_{corr})`,
        },
        {
          type: "p",
          text: String.raw`Para el banco monofásico (o por fase, con la tensión que soporta cada capacitor), $Q_C=U\,I_C=U^2/X_C=U^2\omega C$. Despejando:`,
        },
        {
          type: "eq",
          tex: String.raw`C=\frac{P}{U^2\,\omega}\,(\tan\varphi_m-\tan\varphi_{corr})`,
        },
        { type: "h3", text: "Consecuencias del bajo factor de potencia" },
        {
          type: "ul",
          items: [
            String.raw`Mayor corriente para la misma $P$, por lo tanto **mayor caída de tensión** en la red interna y externa.`,
            String.raw`**Mayores pérdidas** por efecto Joule ($I^2R$) en conductores y transformadores.`,
            String.raw`Mayor sección de conductores y **sobredimensionamiento** de transformadores, generadores y equipos de maniobra y protección.`,
            String.raw`Menor capacidad útil de la instalación: se entrega menos $P$ con la misma $S_N$.`,
            String.raw`**Recargo en la factura** por energía reactiva / bajo $\cos\varphi$.`,
          ],
        },
        {
          type: "box",
          kind: "example",
          title: "Ejemplo numérico",
          body: [
            {
              type: "p",
              text: String.raw`Carga monofásica de $P=10\ \mathrm{kW}$ a $220\ \mathrm{V}$, $50\ \mathrm{Hz}$, con $\cos\varphi_m=0{,}6$ inductivo que se corrige a $\cos\varphi_{corr}=0{,}95$:`,
            },
            {
              type: "eq",
              tex: String.raw`I_m=\frac{10\,000}{220\cdot0{,}6}=75{,}8\ \mathrm{A}\;\to\;I_{corr}=\frac{10\,000}{220\cdot0{,}95}=47{,}8\ \mathrm{A}\quad(-37\ \%)`,
            },
            {
              type: "eq",
              tex: String.raw`Q_C=10\,000\,(1{,}3333-0{,}3287)=10{,}05\ \mathrm{kvar}\quad\Rightarrow\quad C=\frac{10\,046}{220^2\cdot314{,}16}=661\ \mu\mathrm{F}`,
            },
            {
              type: "p",
              text: String.raw`Las pérdidas $I^2R$ en el alimentador se reducen a $(0{,}6/0{,}95)^2=0{,}40$ del valor original (60 % menos).`,
            },
          ],
        },
        {
          type: "link",
          href: "/notes/unidad-3",
          label: "Unidad 3: Factor de potencia y su corrección",
          hint: "Deducción completa, diagramas fasorial y de potencias y consecuencias.",
        },
        {
          type: "link",
          href: "/simulators/ac",
          label: "Simulador AC",
          hint: "Agregá un capacitor en paralelo con una carga $R$-$L$ y mirá el cambio del ángulo.",
        },
      ],
    },
    {
      id: "ej3",
      title: "Ejercicio 3 — Lugar geométrico del circuito serie R-X",
      blocks: [
        {
          type: "box",
          kind: "def",
          title: "Enunciado",
          body: [
            {
              type: "p",
              text: String.raw`a) A partir del circuito de la figura ($|\bar U|=220\ \mathrm{V}$), encuentre la expresión matemática representativa del lugar geométrico del mismo.`,
            },
          ],
        },
        {
          type: "fig",
          src: "/exams/primer-parcial-2023/circuito-3.svg",
          alt: "Resistencia R en serie con una bobina de reactancia variable X, alimentadas con una tensión de módulo 220 V",
          caption: String.raw`Circuito del ejercicio 3 (redibujado en SVG a partir del enunciado): $R$ constante y reactancia $X$ variable.`,
        },
        {
          type: "box",
          kind: "warn",
          title: "Interpretación del enunciado",
          body: [
            {
              type: "ul",
              items: [
                String.raw`**Elemento variable.** La flecha de variación atraviesa la bobina, no la resistencia: $R$ es constante y varía $X$ (la reactancia del dibujo es inductiva, $X>0$; se considera además la prolongación a $X<0$).`,
                String.raw`**Qué lugar.** El enunciado no dice cuál; se obtiene el lugar de impedancia $\bar Z$, el de admitancia $\bar Y$ (por inversión) y el de corriente $\bar I=\bar Y\,\bar U$.`,
                String.raw`**Referencia.** Se toma $\bar U=220\angle0^\circ\ \mathrm{V}$. El valor de $R$ no está dado, de modo que el resultado se expresa en función de $R$.`,
              ],
            },
          ],
        },
        { type: "h3", text: "Plano Z" },
        {
          type: "p",
          text: String.raw`Con $\bar Z=R+jX$, $R$ constante y $X$ variable, el afijo de $\bar Z$ recorre una **recta paralela al eje imaginario**, a distancia $R$ del origen:`,
        },
        { type: "eq", tex: String.raw`\mathrm{Re}\{\bar Z\}=R=\text{cte}` },
        { type: "h3", text: "Inversión: plano Y" },
        {
          type: "p",
          text: String.raw`Se aplica $\bar Y=1/\bar Z$ y se racionaliza:`,
        },
        {
          type: "eq",
          tex: String.raw`\bar Y=\frac{1}{R+jX}=\frac{R}{R^2+X^2}-j\,\frac{X}{R^2+X^2}=G-jB`,
        },
        {
          type: "eq",
          tex: String.raw`G=\frac{R}{R^2+X^2}\quad(1),\qquad B=\frac{X}{R^2+X^2}\quad(2),\qquad\frac RG=\frac XB=|\bar Z|^2\quad(3)`,
        },
        {
          type: "p",
          text: String.raw`Se despeja el elemento variable de (3), $X=R\,B/G$, y se reemplaza en (2):`,
        },
        {
          type: "eq",
          tex: String.raw`B=\frac{R\,B/G}{R^2+R^2B^2/G^2}\;\Rightarrow\;1=\frac{G}{R\,(G^2+B^2)}\;\Rightarrow\;G^2+B^2-\frac GR=0`,
        },
        {
          type: "p",
          text: String.raw`Completando cuadrados:`,
        },
        {
          type: "eq",
          tex: String.raw`\left(G-\frac{1}{2R}\right)^2+B^2=\left(\frac{1}{2R}\right)^2`,
        },
        {
          type: "p",
          text: String.raw`Es una **circunferencia de centro $C\left(\dfrac1{2R};0\right)$ y radio $\dfrac1{2R}$**, que pasa por el origen ($X\to\infty$) y por $1/R$ ($X=0$). Para $X>0$ (inductiva) la admitancia es $G-jB$ con $B>0$: se recorre la **semicircunferencia inferior** (corriente en atraso); la superior corresponde a $X<0$.`,
        },
        {
          type: "fig",
          src: "/exams/primer-parcial-2023/lugar-3.svg",
          alt: "Plano Z con la recta vertical de abscisa R y plano Y con la circunferencia de diámetro 1/R que pasa por el origen, con los puntos X = 0, R, 2R e infinito",
          caption: String.raw`Plano $Z$ (recta $\mathrm{Re}\,\bar Z=R$) y su inversión en el plano $Y$ (circunferencia de diámetro $1/R$). Trazo continuo: $X>0$; punteado: $X<0$.`,
        },
        { type: "h3", text: "Lugar de la corriente" },
        {
          type: "p",
          text: String.raw`Como $\bar I=\bar Y\,\bar U$ y $\bar U=220\angle0^\circ$ es constante, el lugar de corriente es el de admitancia con escala $220\ \mathrm{V}$: una circunferencia que pasa por el origen, con centro sobre el eje real y diámetro $U/R$:`,
        },
        {
          type: "eq",
          tex: String.raw`\left(I_{re}-\frac{110}{R}\right)^2+I_{im}^2=\left(\frac{110}{R}\right)^2\qquad(I_{re}\text{ en A, }R\text{ en }\Omega)`,
        },
        {
          type: "table",
          head: [
            String.raw`$X$`,
            String.raw`$\bar I=\dfrac{220}{R+jX}$`,
            "Punto",
          ],
          rows: [
            [
              "0",
              String.raw`$\dfrac{220}{R}\angle0^\circ$ (máximo)`,
              "extremo del diámetro",
            ],
            [
              "$R$",
              String.raw`$\dfrac{220}{R\sqrt2}\angle{-45^\circ}$`,
              "parte inferior de la circunferencia",
            ],
            [String.raw`$\to\infty$`, String.raw`$0$`, "origen"],
          ],
        },
        {
          type: "box",
          kind: "thm",
          title: "Resultado",
          body: [
            {
              type: "p",
              text: String.raw`Una recta $\mathrm{Re}\,\bar Z=R$ del plano $Z$ se transforma, por inversión, en la circunferencia $\left(G-\frac1{2R}\right)^2+B^2=\left(\frac1{2R}\right)^2$ del plano $Y$ (diámetro $1/R$ sobre el eje $G$). Multiplicada por $\bar U$, es el lugar de la corriente, de diámetro $U/R=220/R$.`,
            },
          ],
        },
        {
          type: "link",
          href: "/notes/unidad-4",
          label: "Unidad 4: Circuito (R, X) con reactancia variable",
          hint: "Inversión plano $Z\\to$ plano $Y$ y el método de completar cuadrados.",
        },
        {
          type: "link",
          href: "/simulators/loci",
          label: "Simulador de lugares geométricos",
          hint: "Recorrido paso a paso de la inversión de rectas en circunferencias.",
        },
      ],
    },
    {
      id: "ej4",
      title: "Ejercicio 4 — Autoinductancia, ley de Ampère e inductancia mutua",
      blocks: [
        {
          type: "box",
          kind: "def",
          title: "Enunciado",
          body: [
            {
              type: "p",
              text: String.raw`Autoinductancia, definición. A partir de la ley de Ampère obtener $L_1$, $L_2$ y $M$. Expresar la inductancia mutua en función de las propias.`,
            },
          ],
        },
        {
          type: "box",
          kind: "warn",
          title: "Interpretación del enunciado",
          body: [
            {
              type: "p",
              text: String.raw`No hay figura: se supone el esquema clásico de dos bobinas de $N_1$ y $N_2$ espiras sobre un mismo núcleo de longitud media $l$, sección $S$ y permeabilidad $\mu$, con flujo de dispersión despreciable.`,
            },
          ],
        },
        { type: "h3", text: "Definición" },
        {
          type: "p",
          text: String.raw`La **autoinductancia** es la razón entre el flujo concatenado por una bobina y la corriente que lo produce:`,
        },
        {
          type: "eq",
          tex: String.raw`N_1\,\phi_1=L_1\,i_1\;\Rightarrow\;L_1=\frac{N_1\,\phi_1}{i_1}`,
        },
        { type: "h3", text: "Cálculo con la ley de Ampère" },
        {
          type: "eq",
          tex: String.raw`\oint H\,\mathrm{d}l=N_1\,i_1\;\Rightarrow\;H=\frac{N_1\,i_1}{l}\;\Rightarrow\;B=\mu H\;\Rightarrow\;\phi_1=B\,S=\frac{\mu\,N_1\,i_1\,S}{l}`,
        },
        {
          type: "eq",
          tex: String.raw`L_1=\frac{N_1^2}{R_e}\quad\text{con la reluctancia }R_e=\frac{l}{\mu S}\qquad\text{y análogamente}\qquad L_2=\frac{N_2^2}{R_e}`,
        },
        {
          type: "p",
          text: String.raw`**Inductancia mutua.** La bobina 2 concatena el flujo $\phi_{12}=\phi_1$ producido por la 1: $M_{12}=N_2\,\phi_{12}/i_1$. Reemplazando:`,
        },
        {
          type: "eq",
          tex: String.raw`M_{12}=\frac{N_1N_2}{R_e}=M_{21}=M`,
        },
        { type: "h3", text: "Mutua en función de las propias" },
        {
          type: "p",
          text: String.raw`De $N_1=\sqrt{L_1R_e}$ y $N_2=\sqrt{L_2R_e}$:`,
        },
        {
          type: "eq",
          tex: String.raw`M=\frac{\sqrt{L_1R_e}\sqrt{L_2R_e}}{R_e}=\sqrt{L_1L_2}\quad\text{(acoplamiento perfecto)}\qquad M=k\sqrt{L_1L_2},\ \ k<1\ \text{(con dispersión)}`,
        },
        {
          type: "link",
          href: "/notes/unidad-5",
          label: "Unidad 5: Autoinductancia e inductancia mutua",
          hint: "Ley de Ampère, reluctancia y coeficiente de acoplamiento $k$.",
        },
        {
          type: "link",
          href: "/simulators/magnetic",
          label: "Simulador de acoplamiento magnético",
          hint: "Variá $k$ y las inductancias y mirá la mutua $M$.",
        },
      ],
    },
  ],
};
