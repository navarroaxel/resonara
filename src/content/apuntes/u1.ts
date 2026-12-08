import type { Unit } from "./types";

export const unit: Unit = {
  slug: "unidad-1",
  n: 1,
  title: "Circuitos de corriente continua",
  summary:
    "Elementos activos y pasivos, fuentes independientes y dependientes, ley de Ohm, leyes de Kirchhoff y los métodos sistemáticos de resolución: mallas, nodos, supernodo y supermalla.",
  sources: ["UNIDAD N°1 CIRCUITOS EN CORRIENTE CONTINUA versión 06.pdf"],
  sections: [
    {
      id: "introduccion",
      title: "Introducción: elementos activos y pasivos",
      blocks: [
        {
          type: "p",
          text: "Consideremos el esquema de la figura: una fuente conectada a una carga a través de una llave $LL$. Al cerrar la llave se establece una interconexión entre el elemento activo y el elemento pasivo, y a través de esta trayectoria cerrada fluye una corriente eléctrica $I$. Dicha configuración representa un **circuito eléctrico**.",
        },
        {
          type: "fig",
          src: "/apuntes/u1/intro.svg",
          alt: "Fuente de tensión E conectada a una resistencia R mediante una llave LL; F indica el lado de la fuente y C el de la carga.",
          caption:
            "Circuito elemental: fuente o elemento activo (F) y carga o elemento pasivo (C).",
        },
        {
          type: "box",
          kind: "def",
          title: "Elementos activos y pasivos",
          body: [
            {
              type: "ul",
              items: [
                "**Elementos activos**: son las fuentes, que suministran energía al circuito.",
                "**Elementos pasivos**: absorben energía. En corriente continua la transforman totalmente en calor, y esa transformación es irreversible: se representa mediante la **resistencia eléctrica** $R$.",
              ],
            },
          ],
        },
        {
          type: "p",
          text: "Otros elementos pasivos, que aparecen en corriente alterna, son el inductor y el capacitor: almacenan energía en forma de campo magnético y de campo eléctrico, respectivamente. De ellos nos ocuparemos más adelante.",
        },
      ],
    },
    {
      id: "fuentes-independientes",
      title: "Fuentes independientes e ideales y reales",
      blocks: [
        { type: "h3", text: "Fuente de tensión ideal independiente" },
        {
          type: "p",
          text: "Se dice que entre los terminales $a$-$b$ existe una fuente de tensión ideal si la onda de tensión especificada $e(t)$ es independiente del valor o naturaleza de los elementos conectados en $a$-$b$. Es decir, la tensión en bornes $a$-$b$ es independiente de la carga conectada y de la corriente que atraviesa a la fuente.",
        },
        { type: "h3", text: "Fuente de corriente ideal independiente" },
        {
          type: "p",
          text: "Se dice que entre los terminales $a$-$b$ existe una fuente de corriente ideal si la onda de corriente especificada $i(t)$ es independiente del valor o naturaleza de los elementos conectados en $a$-$b$. Es decir, la corriente en bornes $a$-$b$ es independiente de la carga conectada y de la tensión que aparezca entre ambos.",
        },
        { type: "h3", text: "Fuente de tensión real" },
        {
          type: "p",
          text: "Una fuente real se modela con una fuente ideal $E$ en serie con una resistencia interna $r_i$. Al conectarle una carga en los extremos se establece una corriente $I$ y en $r_i$ aparece una caída de tensión:",
        },
        { type: "eq", tex: String.raw`U_{r_i} = r_i \, I` },
        {
          type: "fig",
          src: "/apuntes/u1/fuente-real.svg",
          alt: "Fuente de tensión real: fuente E en serie con la resistencia interna r_i; la tensión U se mide entre los bornes a y b.",
          caption: "Fuente de tensión real con resistencia interna $r_i$.",
        },
        { type: "p", text: "Por lo tanto la tensión $U_{ab}$ será:" },
        { type: "eq", tex: String.raw`U_{ab} = E - r_i \, I`, label: "1" },
        {
          type: "p",
          text: "En las fuentes reales, entonces, la tensión sobre la carga conectada difiere de la tensión medida en los bornes $a$-$b$ sin carga. Sin carga no hay circulación de corriente, esto es:",
        },
        {
          type: "eq",
          tex: String.raw`I = 0 \quad\Rightarrow\quad U_{ab} = E`,
          label: "2",
        },
        {
          type: "box",
          kind: "def",
          title: "Régimen de carga y de vacío",
          body: [
            {
              type: "ul",
              items: [
                "A la condición del circuito con la carga conectada se la denomina **régimen de trabajo** o de **funcionamiento en carga** (ecuación 1).",
                "A la condición del circuito sin la carga conectada se la denomina **régimen de vacío** o de **funcionamiento en vacío** (ecuación 2).",
              ],
            },
          ],
        },
        {
          type: "p",
          text: "Si $r_i \\to 0$, la fuente de tensión real se transforma en ideal.",
        },
      ],
    },
    {
      id: "fuentes-dependientes",
      title: "Fuentes dependientes",
      blocks: [
        {
          type: "p",
          text: "Son generadores de tensión o de corriente cuya magnitud varía en función de otra variable del circuito. Su utilidad resulta en electrónica, para describir y analizar circuitalmente dispositivos como transistores, amplificadores y sistemas de control.",
        },
        {
          type: "p",
          text: "Cada fuente dependiente consta de dos partes: una **de control** y otra **controlada**. La parte de control puede ser una tensión o una corriente; la parte controlada puede ser una fuente de tensión o una fuente de corriente. Por lo tanto existen cuatro tipos, de acuerdo con su configuración.",
        },
        {
          type: "table",
          caption:
            "Los cuatro tipos de fuentes dependientes. $U_x$ e $I_x$ son la tensión o corriente de control, medidas en alguna parte del circuito; $U_F$ e $I_F$ son la tensión o corriente que entrega la fuente.",
          head: ["Sigla", "Fuente", "Relación", "Ganancia", "Unidad"],
          rows: [
            [
              "FVCV",
              "Tensión controlada por tensión",
              String.raw`$U_F = \alpha \, U_x$`,
              String.raw`$\alpha$ (adimensional)`,
              String.raw`$[\mathrm{V/V}]$`,
            ],
            [
              "FCCI",
              "Corriente controlada por corriente",
              String.raw`$I_F = \beta \, I_x$`,
              String.raw`$\beta$ (adimensional)`,
              String.raw`$[\mathrm{A/A}]$`,
            ],
            [
              "FVCI",
              "Tensión controlada por corriente",
              String.raw`$U_F = \gamma \, I_x$`,
              String.raw`$\gamma$: resistencia o impedancia`,
              String.raw`$[\mathrm{V/A}] = [\Omega]$`,
            ],
            [
              "FCCV",
              "Corriente controlada por tensión",
              String.raw`$I_F = g \, U_x$`,
              String.raw`$g$: conductancia o admitancia`,
              String.raw`$[\mathrm{A/V}] = [\mathrm{S}]$`,
            ],
          ],
        },
      ],
    },
    {
      id: "ley-de-ohm",
      title: "Ley de Ohm y convención consumidora",
      blocks: [
        {
          type: "p",
          text: "La tensión a través de muchos tipos de materiales conductores es directamente proporcional a la corriente que circula por el material:",
        },
        { type: "eq", tex: String.raw`U = R \, I \qquad [\mathrm{V}]` },
        {
          type: "p",
          text: "donde $R$ es constante y representa un elemento lineal, con unidad $[\\Omega]$ (ohm).",
        },
        {
          type: "fig",
          src: "/apuntes/u1/ohm.svg",
          alt: "Resistencia R recorrida por la corriente I, con la tensión U entre sus bornes.",
          caption: "Resistencia lineal: $U = R\\,I$.",
        },
        {
          type: "p",
          text: "Cuando una corriente atraviesa una resistencia lo hace del punto de mayor potencial al de menor potencial en dicha resistencia, independientemente del sentido asignado en el circuito. A esto se lo llama **convención consumidora**: la corriente entra por el borne $+$ de la caída de tensión $U_R$.",
        },
        {
          type: "box",
          kind: "note",
          title: "Energía en la resistencia",
          body: [
            {
              type: "p",
              text: "Una resistencia eléctrica siempre consume energía y la transforma en calor, por efecto Joule, en forma irreversible.",
            },
          ],
        },
      ],
    },
    {
      id: "primera-ley-kirchhoff",
      title: "Primera ley de Kirchhoff (nodos)",
      blocks: [
        {
          type: "p",
          text: "Un **nodo** es la unión de más de dos conductores. La primera ley de Kirchhoff establece que la sumatoria de las corrientes que concurren a un nodo es igual a cero:",
        },
        { type: "eq", tex: String.raw`\sum_{i=1}^{n} I_i = 0` },
        {
          type: "p",
          text: "Dicha suma es algebraica: las corrientes tendrán signo $+$ o $-$ según su sentido con respecto al nodo. Debemos asignar una convención de signos. Adoptamos:",
        },
        {
          type: "ul",
          items: [
            "$(+)$ si la corriente es entrante al nodo.",
            "$(-)$ si la corriente es saliente del nodo.",
          ],
        },
        {
          type: "fig",
          src: "/apuntes/u1/nodo.svg",
          alt: "Nodo con cinco corrientes: I1, I4 e I5 entrantes; I2 e I3 salientes.",
          caption:
            "Nodo con corrientes entrantes ($I_1$, $I_4$, $I_5$) y salientes ($I_2$, $I_3$).",
        },
        { type: "p", text: "Para este ejemplo tenemos:" },
        { type: "eq", tex: String.raw`I_1 - I_2 - I_3 + I_4 + I_5 = 0` },
        {
          type: "p",
          text: "Resulta ser una ecuación de equilibrio de corrientes. Otra forma de escribirla:",
        },
        { type: "eq", tex: String.raw`I_1 + I_4 + I_5 = I_2 + I_3` },
        {
          type: "box",
          kind: "thm",
          title: "Primera ley de Kirchhoff (forma de equilibrio)",
          body: [
            {
              type: "eq",
              tex: String.raw`\sum I_E = \sum I_S`,
            },
            {
              type: "p",
              text: "En un nodo, la sumatoria de las corrientes entrantes ($I_E$) es igual a la sumatoria de las corrientes salientes ($I_S$).",
            },
          ],
        },
      ],
    },
    {
      id: "segunda-ley-kirchhoff",
      title: "Segunda ley de Kirchhoff y circuito serie",
      blocks: [
        {
          type: "box",
          kind: "thm",
          title: "Segunda ley de Kirchhoff",
          body: [
            {
              type: "p",
              text: "La suma algebraica de las tensiones alrededor de cualquier camino cerrado en un circuito es cero:",
            },
            { type: "eq", tex: String.raw`\sum_{i=1}^{n} U_i = 0` },
          ],
        },
        {
          type: "p",
          text: "Analicemos la siguiente malla simple, compuesta por elementos activos (fuentes) y pasivos. En corriente continua el único elemento pasivo es la resistencia eléctrica.",
        },
        {
          type: "fig",
          src: "/apuntes/u1/malla-simple.svg",
          alt: "Malla simple con las fuentes E1 y E2 y las resistencias R1, R2, R3 y R4, con la corriente I en sentido horario y las caídas de tensión indicadas.",
          caption: "Malla simple con dos fuentes y cuatro resistencias.",
        },
        {
          type: "p",
          text: "Previo al análisis del circuito, para las fuentes debemos adoptar una **convención de signos** respecto de la polaridad de la tensión en cada fuente y el sentido de la corriente preestablecido en la malla. Si $E_1 > E_2$ el sentido de la corriente $I$ será horario.",
        },
        {
          type: "fig",
          src: "/apuntes/u1/convenciones-fuente.svg",
          alt: "Dos fuentes E: en la primera la corriente sale por el borne positivo (convención generadora); en la segunda entra por el borne positivo (convención consumidora).",
          caption:
            "Convención generadora y convención consumidora para una fuente.",
        },
        {
          type: "ul",
          items: [
            "**Convención generadora**: la corriente sale por el borne $(+)$. La fuente suministra energía al sistema.",
            "**Convención consumidora**: la corriente entra por el borne $(+)$. La fuente absorbe energía del sistema.",
          ],
        },
        { type: "p", text: "Al recorrer el circuito resulta:" },
        {
          type: "eq",
          tex: String.raw`\begin{aligned}
E_1 - U_{R1} - U_{R2} - U_{R3} - E_2 - U_{R4} &= 0 \\
E_1 - R_1 I - R_2 I - R_3 I - E_2 - R_4 I &= 0 \\
E_1 - E_2 - (R_1 + R_2 + R_3 + R_4)\, I &= 0 \\
(R_1 + R_2 + R_3 + R_4)\, I &= E_1 - E_2
\end{aligned}`,
        },
        {
          type: "eq",
          tex: String.raw`\left(\sum_{i=1}^{n} R_i\right) I = \sum_{i=1}^{n} E_i`,
        },
        {
          type: "p",
          text: "Además vemos que en este circuito todas las resistencias están recorridas por la misma corriente, lo que nos permite sumarlas algebraicamente. Este circuito se denomina **circuito serie**.",
        },
      ],
    },
    {
      id: "circuito-paralelo",
      title: "Circuito paralelo y conductancia",
      blocks: [
        {
          type: "p",
          text: "Sea la siguiente configuración: tres resistencias conectadas a una misma fuente $E_1$.",
        },
        {
          type: "fig",
          src: "/apuntes/u1/paralelo.svg",
          alt: "Fuente E1 alimentando tres resistencias R1, R2 y R3 en paralelo, con las corrientes I1, I2 e I3 y la corriente total I.",
          caption: "Tres resistencias en paralelo.",
        },
        {
          type: "p",
          text: "Este circuito se denomina **circuito paralelo** porque todas las resistencias están sometidas a la misma tensión. Aplicando la primera ley de Kirchhoff en el nodo:",
        },
        { type: "eq", tex: String.raw`I = I_1 + I_2 + I_3` },
        { type: "p", text: "Por ley de Ohm resulta:" },
        {
          type: "eq",
          tex: String.raw`I = \frac{E_1}{R_1} + \frac{E_1}{R_2} + \frac{E_1}{R_3} = \left(\frac{1}{R_1} + \frac{1}{R_2} + \frac{1}{R_3}\right) E_1`,
        },
        {
          type: "box",
          kind: "def",
          title: "Conductancia",
          body: [
            {
              type: "eq",
              tex: String.raw`G = \frac{1}{R} \qquad [\mathrm{S}]`,
            },
            {
              type: "p",
              text: "La conductancia se mide en siemens $[\\mathrm{S}]$.",
            },
          ],
        },
        {
          type: "eq",
          tex: String.raw`I = (G_1 + G_2 + G_3)\, E_1 = \left(\sum_{i=1}^{3} G_i\right) E_1`,
        },
        {
          type: "p",
          text: "El circuito paralelo nos permite sumar las conductancias algebraicamente y obtener la conductancia total del circuito, ya que todas las resistencias están sometidas a la misma diferencia de potencial.",
        },
        {
          type: "link",
          href: "/simulators/dc",
          label: "Simulador de Kirchhoff en CC",
          hint: "Probá circuitos de varias mallas y verificá las leyes de Kirchhoff y la ley de Ohm.",
        },
      ],
    },
    {
      id: "metodo-de-mallas",
      title: "Resolución por el método de las mallas",
      blocks: [
        {
          type: "p",
          text: "Sea el siguiente circuito, formado por tres mallas independientes. Tiene cinco ramas, por lo tanto hay cinco incógnitas de corriente.",
        },
        {
          type: "fig",
          src: "/apuntes/u1/tres-mallas.svg",
          alt: "Circuito de tres mallas con fuentes E1 a E4, resistencias R1 a R6, nodos 1, 2 y 3 y corrientes de rama I1 a I5.",
          caption:
            "Circuito de cinco ramas y tres mallas independientes (también se usa en el método de nodos).",
        },
        {
          type: "p",
          text: "Aplicando la segunda ley de Kirchhoff a cada malla independiente:",
        },
        {
          type: "eq",
          tex: String.raw`\begin{cases}
E_1 - R_1 I_1 - R_4 I_4 - E_2 = 0 & \text{(malla 1)}\\
E_2 + R_4 I_4 - R_2 I_2 + E_3 - R_5 I_5 = 0 & \text{(malla 2)}\\
R_5 I_5 - R_3 I_3 - R_6 I_3 - E_4 = 0 & \text{(malla 3)}
\end{cases}`,
        },
        {
          type: "p",
          text: "Queremos expresar el sistema como producto de una matriz de resistencias por una matriz de corrientes, igualado a una matriz de tensiones. Esto se conoce como **ley de Ohm matricial**:",
        },
        { type: "eq", tex: String.raw`[R]\,[I] = [E]` },
        {
          type: "p",
          text: "Pasando los productos $R \\cdot I$ al otro lado de la igualdad:",
        },
        {
          type: "eq",
          tex: String.raw`\begin{aligned}
R_1 I_1 + R_4 I_4 &= E_1 - E_2 &&(4)\\
-R_4 I_4 + R_2 I_2 + R_5 I_5 &= E_2 + E_3 &&(5)\\
-R_5 I_5 + R_3 I_3 + R_6 I_3 &= -E_4 &&(6)
\end{aligned}`,
        },
        {
          type: "p",
          text: "Aplicando la primera ley de Kirchhoff en los nodos 1 y 2:",
        },
        { type: "eq", tex: String.raw`I_1 = I_2 + I_4 \qquad I_2 = I_3 + I_5` },
        {
          type: "p",
          text: "Hasta aquí, la aplicación de la 1.ª y la 2.ª ley de Kirchhoff da un sistema de cinco ecuaciones con cinco incógnitas. Despejando $I_4$ e $I_5$:",
        },
        {
          type: "eq",
          tex: String.raw`I_4 = I_1 - I_2 \quad (7) \qquad\qquad I_5 = I_2 - I_3 \quad (8)`,
        },
        {
          type: "p",
          text: "Reemplazando (7) y (8) en las ecuaciones de malla (4), (5) y (6), sacando factor común y ordenando:",
        },
        {
          type: "eq",
          tex: String.raw`\begin{aligned}
(R_1 + R_4)\, I_1 - R_4\, I_2 &= E_1 - E_2 &&(9)\\
-R_4\, I_1 + (R_2 + R_4 + R_5)\, I_2 - R_5\, I_3 &= E_2 + E_3 &&(10)\\
-R_5\, I_2 + (R_3 + R_5 + R_6)\, I_3 &= -E_4 &&(11)
\end{aligned}`,
        },
        {
          type: "p",
          text: "Los coeficientes $(R_1+R_4)$, $(R_2+R_4+R_5)$ y $(R_3+R_5+R_6)$, asociados a $I_1$, $I_2$ e $I_3$, representan la **resistencia total de cada una de las mallas independientes**. El coeficiente $R_4$ que multiplica a $I_2$ en la malla 1 (y a $I_1$ en la malla 2) es la resistencia total de la **rama común** entre las mallas 1 y 2; análogamente $R_5$ lo es entre las mallas 2 y 3.",
        },
        {
          type: "p",
          text: "Con la notación de coeficientes, el ejemplo se escribe:",
        },
        {
          type: "eq",
          tex: String.raw`\begin{aligned}
R_{11} I_1 - R_{12} I_2 - 0\cdot I_3 &= E_1 - E_2\\
-R_{21} I_1 + R_{22} I_2 - R_{23} I_3 &= E_2 + E_3\\
-0\cdot I_1 - R_{32} I_2 + R_{33} I_3 &= -E_4
\end{aligned}`,
        },
        { type: "h3", text: "Sistema general de n mallas" },
        {
          type: "eq",
          tex: String.raw`\begin{aligned}
R_{11} I_1 - R_{12} I_2 - R_{13} I_3 - \dots - R_{1n} I_n &= \sum_{i=1}^{m} E_{1i}\\
-R_{21} I_1 + R_{22} I_2 - R_{23} I_3 - \dots - R_{2n} I_n &= \sum_{i=1}^{m} E_{2i}\\
&\;\;\vdots\\
-R_{n1} I_1 - R_{n2} I_2 - R_{n3} I_3 - \dots + R_{nn} I_n &= \sum_{i=1}^{m} E_{ni}
\end{aligned}`,
        },
        {
          type: "p",
          text: "Aquí $I_1, I_2, \\dots, I_n$ son las **corrientes de malla** (o de bucle): corrientes asignadas a razón de una por malla (o ventana) independiente, consideradas como una corriente total encerrada en cada bucle. El sentido de las corrientes de malla es el mismo en todas las mallas; generalmente se adopta el horario, aunque podrían adoptarse todas en sentido antihorario.",
        },
        {
          type: "box",
          kind: "thm",
          title: "Reglas para armar la matriz de resistencias",
          body: [
            {
              type: "p",
              text: "Para los coeficientes $R_{ij}$ ($i$ = fila, $j$ = columna):",
            },
            {
              type: "ul",
              items: [
                "$R_{ii}$ (diagonal, signo $+$): resistencia total de la malla $i$.",
                "$R_{ij}$ con $i \\neq j$ (signo $-$): resistencia de la rama común entre las mallas $i$ y $j$.",
                "El término $\\sum_{i=1}^{m} E_{ki}$ es la suma algebraica de las fuentes de tensión presentes al recorrer toda la malla $k$. Una fuente lleva signo $(+)$ si respecto de la corriente de malla está en convención generadora, y $(-)$ si está en convención consumidora.",
              ],
            },
          ],
        },
        {
          type: "p",
          text: "El sistema (9), (10) y (11) puede expresarse matricialmente en forma genérica y, para el ejemplo, como:",
        },
        {
          type: "eq",
          tex: String.raw`\begin{bmatrix}
R_{11} & -R_{12} & -R_{13}\\
-R_{21} & R_{22} & -R_{23}\\
-R_{31} & -R_{32} & R_{33}
\end{bmatrix}
\begin{bmatrix} I_1\\ I_2\\ I_3 \end{bmatrix}
=
\begin{bmatrix}
\sum E_{1i}\\ \sum E_{2i}\\ \sum E_{3i}
\end{bmatrix}`,
        },
        {
          type: "eq",
          tex: String.raw`\begin{bmatrix}
R_1 + R_4 & -R_4 & 0\\
-R_4 & R_2 + R_4 + R_5 & -R_5\\
0 & -R_5 & R_3 + R_5 + R_6
\end{bmatrix}
\begin{bmatrix} I_1\\ I_2\\ I_3 \end{bmatrix}
=
\begin{bmatrix}
E_1 - E_2\\ E_2 + E_3\\ -E_4
\end{bmatrix}`,
        },
        {
          type: "box",
          kind: "note",
          title: "Simetría de la matriz",
          body: [
            {
              type: "p",
              text: "La matriz $[R]$ es simétrica: $[R] = [R]^T$, es decir, igual a su traspuesta. Esto es de suma utilidad al plantear las ecuaciones de malla o al escribir los coeficientes de $[R]$:",
            },
            {
              type: "eq",
              tex: String.raw`R_{12} = R_{21},\quad R_{13} = R_{31},\quad R_{23} = R_{32}`,
            },
            {
              type: "p",
              text: "En el ejemplo $R_{13} = 0$, porque no hay vínculo a través de una rama común entre las mallas 1 y 3; por simetría, también $R_{31} = 0$.",
            },
          ],
        },
        {
          type: "box",
          kind: "warn",
          title: "Nota sobre el original",
          body: [
            {
              type: "p",
              text: "En la matriz del ejemplo, el apunte original escribe el elemento $(3,3)$ como $R_3+R_4+R_5$; lo correcto, de acuerdo con la ecuación (11), es $R_3+R_5+R_6$, que es el que se usa aquí.",
            },
          ],
        },
        {
          type: "link",
          href: "/simulators/dc",
          label: "Simulador de Kirchhoff en CC (3 mallas)",
          hint: "Variá fuentes y resistencias y compará las corrientes de malla con el sistema matricial.",
        },
      ],
    },
    {
      id: "metodo-de-nodos",
      title: "Resolución por el método de los nodos",
      blocks: [
        {
          type: "p",
          text: "Para el mismo circuito de cinco ramas, aplicando la primera ley de Kirchhoff en los nodos 1 y 2:",
        },
        {
          type: "eq",
          tex: String.raw`I_1 = I_2 + I_4 \quad(1) \qquad\qquad I_2 = I_3 + I_5 \quad(2)`,
        },
        {
          type: "p",
          text: "El método se basa en calcular estas cinco corrientes incógnita a partir de suponer conocidos los potenciales $V_1$, $V_2$ y $V_3$. Aplicando la segunda ley de Kirchhoff a cada rama, cada corriente resulta:",
        },
        {
          type: "eq",
          tex: String.raw`\begin{aligned}
V_1 + R_1 I_1 - E_1 = V_3 &\;\Rightarrow\; I_1 = \frac{V_3 - V_1 + E_1}{R_1} = \frac{1}{R_1}V_3 - \frac{1}{R_1}V_1 + \frac{1}{R_1}E_1 &&(3)\\[4pt]
V_1 - R_2 I_2 + E_3 = V_2 &\;\Rightarrow\; I_2 = \frac{V_1 - V_2 + E_3}{R_2} = -\frac{1}{R_2}V_2 + \frac{1}{R_2}V_1 + \frac{1}{R_2}E_3 &&(4)\\[4pt]
V_2 - R_3 I_3 - R_6 I_3 - E_4 = V_3 &\;\Rightarrow\; I_3 = \frac{V_2 - E_4 - V_3}{R_3 + R_6} = \frac{1}{R_3 + R_6}V_2 - \frac{1}{R_3 + R_6}E_4 - \frac{1}{R_3 + R_6}V_3 &&(5)\\[4pt]
V_1 - R_4 I_4 - E_2 = V_3 &\;\Rightarrow\; I_4 = \frac{V_1 - E_2 - V_3}{R_4} = \frac{1}{R_4}V_1 - \frac{1}{R_4}E_2 - \frac{1}{R_4}V_3 &&(6)\\[4pt]
V_2 - R_5 I_5 = V_3 &\;\Rightarrow\; I_5 = \frac{V_2 - V_3}{R_5} = \frac{1}{R_5}V_2 - \frac{1}{R_5}V_3 &&(7)
\end{aligned}`,
        },
        {
          type: "p",
          text: "Reemplazando (3) a (7) en (1) y (2), y pasando al otro lado los términos $\\frac{1}{R}V$ (ley de Ohm matricial $[G]\\,[V]=[I]$), se obtiene tras sacar factor común:",
        },
        {
          type: "eq",
          tex: String.raw`\begin{aligned}
\left(\frac{1}{R_1} + \frac{1}{R_2} + \frac{1}{R_4}\right) V_1 - \frac{1}{R_2} V_2 - \left(\frac{1}{R_1} + \frac{1}{R_4}\right) V_3 &= \frac{1}{R_1}E_1 + \frac{1}{R_4}E_2 - \frac{1}{R_2}E_3 &&(8)\\[4pt]
-\frac{1}{R_2} V_1 + \left(\frac{1}{R_2} + \frac{1}{R_5} + \frac{1}{R_3 + R_6}\right) V_2 - \left(\frac{1}{R_5} + \frac{1}{R_3 + R_6}\right) V_3 &= \frac{1}{R_2}E_3 + \frac{1}{R_3 + R_6}E_4 &&(9)
\end{aligned}`,
        },
        {
          type: "p",
          text: "Como para el cálculo de las corrientes necesitamos solo las diferencias de potencial entre nodos, podemos asignar arbitrariamente un valor cualquiera a un nodo: las diferencias se mantienen. Por simplicidad, $V_3 = 0$. Usando $G = 1/R$ y llamando $G_{3,6} = 1/(R_3+R_6)$:",
        },
        {
          type: "eq",
          tex: String.raw`\begin{aligned}
(G_1 + G_2 + G_4)\, V_1 - G_2\, V_2 &= G_1 E_1 + G_4 E_2 - G_2 E_3 &&(10)\\
-G_2\, V_1 + (G_2 + G_5 + G_{3,6})\, V_2 &= G_2 E_3 + G_{3,6} E_4 &&(11)
\end{aligned}`,
        },
        {
          type: "p",
          text: "Los coeficientes $(G_1+G_2+G_4)$ y $(G_2+G_5+G_{3,6})$, asociados a $V_1$ y $V_2$, son la suma de las conductancias de las ramas que concurren a los nodos 1 y 2. El coeficiente $G_2$ asociado a $V_2$ en la ecuación del nodo 1 es la conductancia total de la rama de unión entre los nodos 1 y 2. Con la notación de coeficientes:",
        },
        {
          type: "eq",
          tex: String.raw`\begin{aligned}
G_{11} V_1 - G_{12} V_2 &= G_1 E_1 + G_4 E_2 - G_2 E_3 &&(12)\\
-G_{21} V_1 + G_{22} V_2 &= G_2 E_3 + G_{3,6} E_4 &&(13)
\end{aligned}`,
        },
        { type: "h3", text: "Sistema general de n nodos" },
        {
          type: "eq",
          tex: String.raw`\begin{aligned}
G_{11} V_1 - G_{12} V_2 - G_{13} V_3 - \dots - G_{1n} V_n &= \sum_{i=1}^{m} G_{1i} E_{1i}\\
-G_{21} V_1 + G_{22} V_2 - G_{23} V_3 - \dots - G_{2n} V_n &= \sum_{i=1}^{m} G_{2i} E_{2i}\\
&\;\;\vdots\\
-G_{n1} V_1 - G_{n2} V_2 - G_{n3} V_3 - \dots + G_{nn} V_n &= \sum_{i=1}^{m} G_{ni} E_{ni}
\end{aligned}`,
        },
        {
          type: "p",
          text: "Donde $V_1, V_2, \\dots, V_n$ son los potenciales absolutos de todos los nodos, a excepción del igualado a cero.",
        },
        {
          type: "box",
          kind: "thm",
          title: "Reglas para armar la matriz de conductancias",
          body: [
            {
              type: "ul",
              items: [
                "$G_{ii}$ (diagonal, signo $+$): suma de las conductancias de todas las ramas que concurren al nodo $i$.",
                "$G_{ij}$ con $i \\neq j$ (signo $-$): conductancia de la rama común entre los nodos $i$ y $j$.",
                "El término $\\sum G_{ki} E_{ki}$ es el producto de la conductancia de cada rama que concurre al nodo $k$ por la fuente de tensión presente en esa rama; si hay varias ramas con fuentes, se suman algebraicamente. Estos productos $G_i E_i$ son corrientes que entran o salen del nodo. Signo $(+)$ si la fuente, por sí sola, genera una corriente **entrante** al nodo cuya ecuación se plantea; $(-)$ si genera una corriente **saliente**.",
                "Si en las ramas que concurren al nodo no hay fuentes, el término vale $0$.",
              ],
            },
          ],
        },
        {
          type: "p",
          text: "El sistema (12) y (13) se escribe matricialmente como:",
        },
        {
          type: "eq",
          tex: String.raw`\begin{bmatrix}
G_{11} & -G_{12}\\
-G_{21} & G_{22}
\end{bmatrix}
\begin{bmatrix} V_1\\ V_2 \end{bmatrix}
=
\begin{bmatrix}
G_1 E_1 + G_4 E_2 - G_2 E_3\\
G_2 E_3 + G_{3,6} E_4
\end{bmatrix}`,
        },
        {
          type: "p",
          text: "Aquí también, como en el método de mallas, la matriz de conductancias es simétrica. Además, para esta configuración la resolución analítica resulta matemáticamente más sencilla por nodos (dos incógnitas) que por mallas (tres incógnitas).",
        },
        {
          type: "link",
          href: "/simulators/dc",
          label: "Simulador de Kirchhoff en CC",
          hint: "Observá los potenciales de nodo y las corrientes de rama del circuito.",
        },
      ],
    },
    {
      id: "supernodo",
      title: "Supernodo o nodo generalizado",
      blocks: [
        {
          type: "box",
          kind: "def",
          title: "Supernodo",
          body: [
            {
              type: "p",
              text: "Un **supernodo** consiste en dos nodos conectados entre sí a través de una fuente de tensión, independiente o dependiente.",
            },
          ],
        },
        {
          type: "fig",
          src: "/apuntes/u1/supernodo.svg",
          alt: "Circuito con la fuente E1, R1, los nodos A y B unidos por la fuente E2 (supernodo), R2, R3 y una fuente de corriente de 2 A.",
          caption:
            "Los nodos $A$ y $B$, unidos por la fuente $E_2$, forman un supernodo (línea punteada).",
        },
        {
          type: "p",
          text: "El supernodo es el área delimitada por la línea punteada. Este recinto cerrado está interconectado con el resto del circuito a través de cuatro ramas. Como en todo nodo, es válida la primera ley de Kirchhoff:",
        },
        { type: "eq", tex: String.raw`I_1 - I_3 + I_4 - I_5 = 0`, label: "1" },
        {
          type: "p",
          text: "Cada una de estas corrientes debe expresarse en función de los potenciales presentes en cada rama:",
        },
        {
          type: "eq",
          tex: String.raw`\begin{aligned}
I_1:&\quad U_A + R_1 I_1 - E_1 = 0 \;\Rightarrow\; I_1 = \frac{E_1 - U_A}{R_1} = \frac{E_1}{R_1} - \frac{U_A}{R_1}\\[4pt]
I_3:&\quad I_3 = -I = -2 \;\Rightarrow\; I_3 = -2\\[4pt]
I_4:&\quad U_A + R_2 I_4 = 0 \;\Rightarrow\; I_4 = -\frac{U_A}{R_2}\\[4pt]
I_5:&\quad U_B - R_3 I_5 = 0 \;\Rightarrow\; I_5 = \frac{U_B}{R_3}
\end{aligned}`,
        },
        { type: "p", text: "Reemplazando en la ecuación (1):" },
        {
          type: "eq",
          tex: String.raw`\frac{E_1}{R_1} - \frac{U_A}{R_1} - (-2) - \frac{U_A}{R_2} - \frac{U_B}{R_3} = 0`,
        },
        {
          type: "p",
          text: "Ordenando, tenemos la segunda ecuación del sistema:",
        },
        {
          type: "eq",
          tex: String.raw`\left(\frac{1}{R_1} + \frac{1}{R_2}\right) U_A + \frac{1}{R_3}\, U_B = \frac{1}{R_1}\, E_1 + 2`,
          label: "2",
        },
        {
          type: "p",
          text: "Y la tercera ecuación, que vincula los dos nodos del supernodo a través de la fuente $E_2$, es:",
        },
        {
          type: "eq",
          tex: String.raw`U_A + E_2 = U_B \;\Rightarrow\; U_A - U_B = -E_2`,
          label: "3",
        },
        {
          type: "p",
          text: "Como $E_1$, $E_2$, $R_1$, $R_2$ y $R_3$ son datos del circuito, resolviendo el sistema formado por (2) y (3) obtenemos los potenciales absolutos $U_A$ y $U_B$.",
        },
      ],
    },
    {
      id: "supermalla",
      title: "Supermalla o malla generalizada",
      blocks: [
        {
          type: "box",
          kind: "def",
          title: "Supermalla",
          body: [
            {
              type: "p",
              text: "Una **supermalla** consiste en una malla mayor creada a partir de dos mallas que tienen en común una fuente de corriente, independiente o dependiente.",
            },
          ],
        },
        {
          type: "fig",
          src: "/apuntes/u1/supermalla.svg",
          alt: "Circuito con la fuente E, R1, R2, R y una fuente de corriente dependiente I = U_R/4 entre los nodos A y B, compartida por las mallas I1 e I2 (supermalla).",
          caption:
            "Las mallas $I_1$ e $I_2$ comparten una fuente de corriente dependiente $I = \\tfrac{1}{4}U_R$: forman una supermalla (línea punteada).",
        },
        {
          type: "p",
          text: "La línea de puntos representa la supermalla. En ella se plantea la segunda ley de Kirchhoff según el recorrido marcado, sin pasar por la fuente de corriente:",
        },
        { type: "eq", tex: String.raw`E_1 - R_1 I_1 - R_2 I_2 - R\, I_2 = 0` },
        { type: "p", text: "Operando y ordenando resulta:" },
        {
          type: "eq",
          tex: String.raw`R_1 I_1 + (R_2 + R)\, I_2 = E_1`,
          label: "1",
        },
        {
          type: "p",
          text: "La segunda ecuación se obtiene aplicando la primera ley de Kirchhoff en el nodo $A$:",
        },
        {
          type: "eq",
          tex: String.raw`I_1 + I = I_2 \;\Rightarrow\; I_1 - I_2 = -I`,
          label: "2",
        },
        {
          type: "p",
          text: "Como la fuente es dependiente, $I = \\tfrac{1}{4} U_R = \\tfrac{1}{4} R\\, I_2$. Reemplazando en (2) eliminamos $I$, ya que queda escrita en función de $I_2$:",
        },
        {
          type: "eq",
          tex: String.raw`I_1 - I_2 + \frac{R}{4}\, I_2 = 0 \;\Rightarrow\; I_1 + \left(\frac{R}{4} - 1\right) I_2 = 0`,
          label: "3",
        },
        {
          type: "p",
          text: "Resolviendo el sistema formado por (1) y (3) obtenemos las corrientes de malla $I_1$ e $I_2$ buscadas.",
        },
        {
          type: "box",
          kind: "note",
          title: "Idea clave",
          body: [
            {
              type: "p",
              text: "Una fuente de corriente impone la corriente de su rama pero su tensión es desconocida. Con una **supermalla** se evita esa incógnita: la 2.ª ley se plantea por el contorno exterior y la restricción de la fuente de corriente aporta la ecuación que falta. El **supernodo** es el dual: una fuente de tensión entre dos nodos fija su diferencia de potencial, y la corriente de esa rama (incógnita) se elimina sumando ambos nodos.",
            },
          ],
        },
        {
          type: "link",
          href: "/simulators/rc-dc",
          label: "Simulador de transitorio RC en CC",
          hint: "Cuando se agrega un capacitor a un circuito de CC aparece el régimen transitorio.",
        },
      ],
    },
  ],
};
