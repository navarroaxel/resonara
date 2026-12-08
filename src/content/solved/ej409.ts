import type { Doc } from "../apuntes/types";

export const doc: Doc = {
  slug: "ej-409",
  title: "Ejercicio 409 — Resonancia en paralelo con capacitor variable",
  summary:
    "Circuito paralelo R-L con capacitor variable: diagramas de admitancia e impedancia y reactancia capacitiva que lo hace resonante.",
  sources: [
    "Guía de problemas, Unidad Temática 4 — Resonancia (2020), ejercicio 409",
  ],
  sections: [
    {
      id: "enunciado",
      title: "Enunciado",
      blocks: [
        {
          type: "box",
          kind: "def",
          title: "Ejercicio Nº 409",
          body: [
            {
              type: "p",
              text: String.raw`En el circuito de la figura trazar el diagrama de impedancia, de admitancia y determinar el valor de $X_C$ que lo hace resonante.`,
            },
          ],
        },
        {
          type: "fig",
          src: "/solved/ej-409/circuito.svg",
          alt: "Fuente U en paralelo con una rama R=10 ohm en serie con XL=j20 ohm y con un capacitor variable C",
          caption: String.raw`Fuente $U$ con la rama $R=10\ \Omega$, $X_L=j20\ \Omega$ en paralelo con el capacitor variable $C$ (recorte de la guía).`,
        },
      ],
    },
    {
      id: "planteo",
      title: "Planteo: qué lugar describe cada plano",
      blocks: [
        {
          type: "p",
          text: String.raw`Se resuelve por el **método de los lugares geométricos** (Unidad 4): se identifica qué elemento varía, se traza el lugar que describe el afijo de la inmitancia en el plano complejo y la condición de resonancia se lee directamente sobre el dibujo. Aquí varía $X_C$ y está **en paralelo** con la rama $R$-$X_L$, así que conviene empezar por el plano de admitancia, donde las ramas en paralelo se suman como vectores.`,
        },
        {
          type: "p",
          text: String.raw`Resonancia significa $\underline U$ e $\underline I$ en fase, es decir, el afijo de $\underline Y_{eq}$ sobre el **eje real** del plano $Y$ (y, por inversión, el de $\underline Z_{eq}$ sobre el eje real del plano $Z$).`,
        },
      ],
    },
    {
      id: "plano-y",
      title: "Lugar geométrico en el plano de admitancia",
      blocks: [
        {
          type: "h3",
          text: "1.° Punto inicial: la rama $R$-$X_L$",
        },
        {
          type: "p",
          text: String.raw`Es el punto de partida (sin capacitor, $X_C=\infty$). Se lo obtiene invirtiendo $\underline Z_{RL}=10+j20\ \Omega$, de módulo $22{,}36\ \Omega$ y argumento $63{,}4^\circ$:`,
        },
        {
          type: "eq",
          tex: String.raw`\underline Y_{RL}=\frac1{\underline Z_{RL}}=\frac{1}{22{,}36\angle 63{,}4^\circ}=0{,}0447\angle -63{,}4^\circ=0{,}02-j0{,}04\ \mathrm S`,
        },
        {
          type: "h3",
          text: "2.° Recta del lugar",
        },
        {
          type: "p",
          text: String.raw`El capacitor en paralelo suma $\underline Y_C=jB_C=j/X_C$, un vector **vertical** (sobre el eje imaginario, hacia arriba) cuya longitud crece al disminuir $X_C$. Por lo tanto, el extremo de $\underline Y_{eq}=\underline Y_{RL}+\underline Y_C$ se desplaza por una **recta paralela al eje imaginario** que pasa por el extremo de $\underline Y_{RL}$, es decir, $G=0{,}02\ \mathrm S$:`,
        },
        {
          type: "fig",
          src: "/solved/ej-409/plano-y.svg",
          alt: "Plano de admitancia: vector Y_RL = 0,02 - j0,04, y recta vertical G = 0,02 S sobre la que se suman los vectores jB_C; la recta corta al eje real en 0,02 S, punto de resonancia con X_C = 25 ohm",
          caption: String.raw`Plano $Y$: la recta $G=0{,}02\ \mathrm S$ es el lugar de $\underline Y_{eq}$. Parte de $\underline Y_{RL}$ (con $X_C=\infty$) y sube a medida que disminuye $X_C$.`,
        },
        {
          type: "h3",
          text: "3.° Condición de resonancia",
        },
        {
          type: "p",
          text: String.raw`La recta corta al eje real en $\underline Y_{eq}=0{,}02\ \mathrm S$: ése es el punto de resonancia. El tramo vertical que hay que sumar para llegar a él, medido en el dibujo, es el opuesto de la parte imaginaria de $\underline Y_{RL}$:`,
        },
        {
          type: "eq",
          tex: String.raw`B_C=|B_{RL}|=0{,}04\ \mathrm S\ \Rightarrow\ X_C=\frac1{B_C}=\frac1{0{,}04}`,
        },
        {
          type: "eq",
          tex: String.raw`\boxed{X_C=25\ \Omega}`,
        },
        {
          type: "p",
          text: String.raw`Coincide con la respuesta de la guía. En resonancia la fuente entrega sólo $\underline I=0{,}02\,\underline U$ (en fase con $\underline U$). Si se conoce la frecuencia, $C=1/(\omega X_C)$: a $50\ \mathrm{Hz}$, $C\approx127{,}3\ \mu\mathrm F$.`,
        },
        {
          type: "table",
          head: ["$X_C$", "$B_C$ [S]", "$\\underline Y_{eq}$ [S]", "Carácter"],
          rows: [
            ["$\\infty$ (sin $C$)", "0", "$0{,}02-j0{,}04$", "inductivo"],
            ["$50\\ \\Omega$", "0,02", "$0{,}02-j0{,}02$", "inductivo"],
            ["$25\\ \\Omega$", "0,04", "$0{,}02$", "**resonancia**"],
            ["$20\\ \\Omega$", "0,05", "$0{,}02+j0{,}01$", "capacitivo"],
            ["$10\\ \\Omega$", "0,10", "$0{,}02+j0{,}06$", "capacitivo"],
          ],
          caption:
            "Puntos marcados sobre la recta del plano $Y$ (debajo del eje real el circuito es inductivo; encima, capacitivo).",
        },
      ],
    },
    {
      id: "plano-z",
      title: "Lugar geométrico en el plano de impedancia",
      blocks: [
        {
          type: "p",
          text: String.raw`Se obtiene por **inversión** del lugar de admitancia. La recta $G=0{,}02\ \mathrm S$ **no pasa por el origen**, de modo que su inversa es una **circunferencia que sí pasa por el origen**, con centro sobre el eje real y diámetro $1/G$ (Unidad 4, rectas paralelas al eje imaginario):`,
        },
        {
          type: "eq",
          tex: String.raw`\text{diámetro}=\frac1G=\frac1{0{,}02}=50\ \Omega,\qquad C\left(\tfrac{1}{2G};0\right)=C(25;0),\qquad r=25\ \Omega`,
        },
        {
          type: "p",
          text: String.raw`Cada punto de la recta se invierte a su homólogo en la circunferencia: $\underline Y_{RL}\to\underline Z_{RL}=10+j20$ (partida, $X_C=\infty$); el punto de resonancia $0{,}02\ \mathrm S$ sobre el eje real $\to 50\ \Omega$ (extremo del diámetro); $B\to\infty$ ($X_C\to0$) $\to$ el origen. Los puntos con $B_{eq}<0$ (inductivos) quedan en el semiplano superior y los capacitivos en el inferior.`,
        },
        {
          type: "fig",
          src: "/solved/ej-409/plano-z.svg",
          alt: "Plano de impedancia: circunferencia de centro 25 ohm y radio 25 ohm que pasa por el origen; el punto de resonancia es 50 ohm sobre el eje real",
          caption: String.raw`Plano $Z$: circunferencia de diámetro $50\ \Omega$ sobre el eje real. La resonancia ($X_C=25\ \Omega$) es el extremo derecho, $\underline Z_{eq}=50\ \Omega$.`,
        },
        {
          type: "table",
          head: ["$X_C$", "$\\underline Z_{eq}$ [$\\Omega$]"],
          rows: [
            ["$\\infty$", "$10+j20$"],
            ["$50\\ \\Omega$", "$25+j25$"],
            ["$25\\ \\Omega$", "$50$ (resonancia)"],
            ["$20\\ \\Omega$", "$40-j20$"],
            ["$10\\ \\Omega$", "$5-j15$"],
            ["$0$", "$0$"],
          ],
          caption: "Puntos de la circunferencia de impedancia.",
        },
        {
          type: "box",
          kind: "note",
          title: "Verificación",
          body: [
            {
              type: "p",
              text: String.raw`Los puntos de las tablas se comprobaron numéricamente con $\underline Z_{eq}=\underline Z_{RL}\,(-jX_C)/(\underline Z_{RL}-jX_C)$; por ejemplo, para $X_C=25\ \Omega$: $\dfrac{(10+j20)(-j25)}{10-j5}=50\ \Omega$.`,
            },
          ],
        },
      ],
    },
    {
      id: "ver-tambien",
      title: "Ver también",
      blocks: [
        {
          type: "link",
          href: "/notes/unidad-4",
          label: "Apuntes: Unidad 4 — Resonancia",
          hint: "Condición de resonancia y lugares geométricos.",
        },
        {
          type: "link",
          href: "/simulators/loci",
          label: "Simulador: lugares geométricos",
          hint: "Recorrido paso a paso de la resonancia paralelo.",
        },
      ],
    },
  ],
};
