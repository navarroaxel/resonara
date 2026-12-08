import type { Doc } from "../apuntes/types";

export const doc: Doc = {
  slug: "recuperatorio-1p-2016-12b",
  title: "Recuperatorio 1P 2016 (15/12/2016)",
  summary:
    "Recuperatorio del primer parcial (Unidades 1 a 5): circuito RL con compensación del factor de potencia al 100 % e indicación de instrumentos, el mismo tipo de problema resuelto con lugares geométricos (admitancia de dos ramas en paralelo, máximo factor de potencia y capacitor para no tener recargo) y una pregunta de teoría sobre potencia en régimen senoidal.",
  sources: [
    "Recuperatorio Primer Parcial, Electrotecnia I (15/12/2016), foto del enunciado",
  ],
  sections: [
    {
      id: "ej1",
      title: "Ejercicio 1 — Circuito RL con compensación y fasorial",
      blocks: [
        {
          type: "box",
          kind: "def",
          title: "Enunciado",
          body: [
            {
              type: "fig",
              src: "/exams/recuperatorio-1p-2016-12b/circuito-1.svg",
              alt: "Fuente senoidal con voltímetro V1 en bornes, amperímetro en la línea, rama con llave L y capacitor C en paralelo con una rama R-L en serie; V2 mide la tensión en R y V3 en L.",
              caption:
                "Circuito del ejercicio 1 (redibujado). Datos: $P=1000\\ \\mathrm{W}$, $\\cos\\varphi=0{,}5$.",
            },
            {
              type: "p",
              text: String.raw`Sabiendo que $i(t)=14{,}142\operatorname{sen}(100\pi t+30^\circ)\ \mathrm{A}$:`,
            },
            {
              type: "ol",
              items: [
                "Calcular las indicaciones de los instrumentos V1, V2 y V3.",
                "Calcular la indicación del amperímetro con L abierta y con L cerrada para un valor de $C$ tal que se logre una compensación del 100 %.",
                "Calcular los parámetros $R$ y $L$.",
                "Escribir los valores instantáneos de $u(t)$, $u_R(t)$, $u_L(t)$, $i_C(t)$.",
                "Realizar el fasorial de tensiones y corrientes con L cerrada.",
              ],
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
                String.raw`La letra "L" junto a la llave es el **nombre de la llave** (la que conecta el capacitor), no un inductor; "L abierta / cerrada" significa llave abierta / cerrada. El inductor de la carga es el de la derecha (también rotulado L).`,
                String.raw`La corriente $i(t)$ con $I=14{,}142/\sqrt2=10\ \mathrm{A}$ se toma como la que indica el amperímetro **con la llave abierta**, es decir, la corriente de la carga R-L; $P=1000\ \mathrm{W}$ y $\cos\varphi=0{,}5$ son los de esa carga. (Con la llave cerrada la corriente cambia por el capacitor.)`,
                String.raw`$V_1$ mide la tensión de la fuente, $V_2$ la tensión en $R$ y $V_3$ la tensión en el inductor (el punto medio de los dos voltímetros va a la unión R-L). En el dibujo $R$ lleva una flecha de resistencia variable, pero como se dan $P$ y $\cos\varphi$ se trabaja con un valor fijo.`,
                String.raw`Hay anotaciones manuscritas en verde sobre la hoja ("100 V" junto a la fuente, "$V_1=100\ \mathrm{V}$", "$\rho=60$", un "10" junto al amperímetro y un "0" en el borde inferior). **No se usan como solución** y son dudosas: con $I=10\ \mathrm{A}$ y $P=1000\ \mathrm{W}$ a $\cos\varphi=0{,}5$ la tensión de fuente es $200\ \mathrm{V}$, no $100\ \mathrm{V}$; el $100\ \mathrm{V}$ anotado coincide en cambio con la indicación de $V_2$ ($=RI$). El "10" coincide con la corriente de $10\ \mathrm{A}$.`,
                String.raw`$\omega=100\pi\simeq314{,}16\ \mathrm{rad/s}$ ($f=50\ \mathrm{Hz}$), dato de $i(t)$. Los instrumentos indican valores eficaces.`,
              ],
            },
          ],
        },
        { type: "h3", text: "a) Indicaciones de V1, V2 y V3" },
        {
          type: "p",
          text: String.raw`Con la llave abierta, el amperímetro y la carga conducen $I=10\ \mathrm{A}$. De $P=UI\cos\varphi$:`,
        },
        {
          type: "eq",
          tex: String.raw`U=\frac{P}{I\cos\varphi}=\frac{1000}{10\cdot0{,}5}=200\ \mathrm{V}\ \Rightarrow\ \boxed{V_1=200\ \mathrm{V}}`,
        },
        {
          type: "p",
          text: String.raw`La carga es $R$ y $L$ en serie, con $\varphi=\arccos0{,}5=60^\circ$ (inductiva). Entonces $R=P/I^2=10\ \Omega$ y $|Z|=U/I=20\ \Omega$. Los voltímetros miden:`,
        },
        {
          type: "eq",
          tex: String.raw`V_2=RI=10\cdot10=\boxed{100\ \mathrm{V}}\qquad V_3=X_LI=17{,}32\cdot10=\boxed{173{,}2\ \mathrm{V}}`,
        },
        {
          type: "p",
          text: String.raw`Control: $V_2^2+V_3^2=100^2+173{,}2^2=200^2=V_1^2$ (las tensiones están a $90^\circ$, no se suman aritméticamente: $V_2+V_3\neq V_1$).`,
        },
        { type: "h3", text: "c) Parámetros R y L" },
        {
          type: "eq",
          tex: String.raw`R=\frac{P}{I^2}=10\ \Omega,\qquad X_L=\sqrt{Z^2-R^2}=\sqrt{20^2-10^2}=17{,}32\ \Omega=Z\operatorname{sen}\varphi`,
        },
        {
          type: "eq",
          tex: String.raw`L=\frac{X_L}{\omega}=\frac{17{,}32}{100\pi}=\boxed{55{,}13\ \mathrm{mH}}`,
        },
        {
          type: "h3",
          text: "b) Amperímetro con la llave abierta y cerrada (C al 100 %)",
        },
        {
          type: "p",
          text: String.raw`Con la llave abierta el amperímetro indica $\boxed{I=10\ \mathrm{A}}$. Compensación del 100 % significa que el capacitor aporta toda la reactiva de la carga y la fuente ve $\cos\varphi'=1$:`,
        },
        {
          type: "eq",
          tex: String.raw`Q_C=P\tan\varphi=1000\sqrt3=1732\ \mathrm{VAr},\qquad C=\frac{Q_C}{\omega U^2}=\frac{1732}{314{,}16\cdot200^2}=\boxed{137{,}8\ \mu\mathrm{F}}`,
        },
        {
          type: "p",
          text: String.raw`La corriente del capacitor es $I_C=\omega CU=Q_C/U=8{,}66\ \mathrm{A}$, que anula la componente reactiva $I\operatorname{sen}\varphi=8{,}66\ \mathrm{A}$ de la carga. Queda solo la componente activa:`,
        },
        {
          type: "eq",
          tex: String.raw`I'=\frac{P}{U}=\frac{1000}{200}=\boxed{5\ \mathrm{A}}\qquad(=10\cos60^\circ)`,
        },
        { type: "h3", text: "d) Valores instantáneos" },
        {
          type: "p",
          text: String.raw`$i(t)$ está a $+30^\circ$ y atrasa $60^\circ$ a la tensión (carga inductiva), por lo que $u(t)$ está a $30^\circ+60^\circ=90^\circ$. $u_R$ está en fase con $i$; $u_L$ adelanta $90^\circ$ a $i$; $i_C$ adelanta $90^\circ$ a $u$ (se escribe con las amplitudes $\sqrt2$ veces los valores eficaces):`,
        },
        {
          type: "eq",
          tex: String.raw`\begin{aligned}u(t)&=200\sqrt2\operatorname{sen}(100\pi t+90^\circ)=282{,}8\operatorname{sen}(100\pi t+90^\circ)\ \mathrm{V}\\ u_R(t)&=100\sqrt2\operatorname{sen}(100\pi t+30^\circ)=141{,}4\operatorname{sen}(100\pi t+30^\circ)\ \mathrm{V}\\ u_L(t)&=173{,}2\sqrt2\operatorname{sen}(100\pi t+120^\circ)=244{,}9\operatorname{sen}(100\pi t+120^\circ)\ \mathrm{V}\\ i_C(t)&=8{,}66\sqrt2\operatorname{sen}(100\pi t+180^\circ)=12{,}25\operatorname{sen}(100\pi t+180^\circ)\ \mathrm{A}\end{aligned}`,
        },
        {
          type: "p",
          text: String.raw`Verificación: $u_R+u_L$ en fasores: $100\angle30^\circ+173{,}2\angle120^\circ=200\angle90^\circ$. Con la llave cerrada la corriente total es $i'(t)=5\sqrt2\operatorname{sen}(100\pi t+90^\circ)=7{,}07\operatorname{sen}(100\pi t+90^\circ)\ \mathrm{A}$, en fase con $u(t)$, y se verifica $\bar I_{RL}+\bar I_C=10\angle30^\circ+8{,}66\angle180^\circ=5\angle90^\circ$.`,
        },
        { type: "h3", text: "e) Fasorial con la llave cerrada" },
        {
          type: "fig",
          src: "/exams/recuperatorio-1p-2016-12b/fasorial-1.svg",
          alt: "Diagrama fasorial: U a 90 grados, UR a 30, UL a 120, corriente de la carga a 30, corriente del capacitor a 180 y corriente total a 90 grados, en fase con U.",
          caption:
            "Fasorial con la llave cerrada ($C=137{,}8\\ \\mu\\mathrm{F}$): $\\bar U=\\bar U_R+\\bar U_L$ e $\\bar I=\\bar I_{RL}+\\bar I_C$ en fase con $\\bar U$.",
        },
        {
          type: "p",
          text: String.raw`Se toma como referencia el eje real con las fases anteriores. Las tensiones forman el triángulo $\bar U=\bar U_R+\bar U_L$ ($\bar U_R$ en fase con $\bar I_{RL}$, $\bar U_L$ a $90^\circ$ de ella). La corriente del capacitor $\bar I_C$ está a $90^\circ$ adelantada respecto de $\bar U$ y la suma con $\bar I_{RL}$ da $\bar I'$, **en fase con $\bar U$** ($\cos\varphi'=1$).`,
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
                  String.raw`$V_1$, $V_2$, $V_3$`,
                  String.raw`$200\ \mathrm{V}$, $100\ \mathrm{V}$, $173{,}2\ \mathrm{V}$`,
                ],
                [
                  String.raw`$R$, $X_L$, $L$`,
                  String.raw`$10\ \Omega$, $17{,}32\ \Omega$, $55{,}13\ \mathrm{mH}$`,
                ],
                [
                  String.raw`$C$ (100 %)`,
                  String.raw`$137{,}8\ \mu\mathrm{F}$ ($Q_C=1732\ \mathrm{VAr}$, $I_C=8{,}66\ \mathrm{A}$)`,
                ],
                [
                  "Amperímetro, llave abierta / cerrada",
                  String.raw`$10\ \mathrm{A}$ / $5\ \mathrm{A}$`,
                ],
              ],
            },
          ],
        },
        {
          type: "link",
          href: "/notes/unidad-3",
          label: "Unidad 3: potencias y corrección del factor de potencia",
        },
      ],
    },
    {
      id: "ej2",
      title: "Ejercicio 2 — Lugares geométricos: máximo cos φ y capacitor",
      blocks: [
        {
          type: "box",
          kind: "def",
          title: "Enunciado",
          body: [
            {
              type: "fig",
              src: "/exams/recuperatorio-1p-2016-12b/circuito-2.svg",
              alt: "Fuente de 200 V con amperímetro y vatímetro en la línea; la carga está formada por una llave con capacitor, una rama R1 con inductor y una rama R2 variable con inductor, todas en paralelo.",
              caption:
                "Circuito del ejercicio 2 (redibujado). $\\bar U=200\\ \\mathrm{V}$.",
            },
            {
              type: "p",
              text: String.raw`Dado el circuito, aplicando lugares geométricos calcular:`,
            },
            {
              type: "ol",
              items: [
                "Con la llave L abierta obtener un valor de $R_2$ tal que la carga que ve la fuente tenga el mayor factor de potencia posible.",
                "Con la llave L cerrada, para el valor de $R_2$ obtenido en el punto anterior, calcular la capacidad necesaria de manera tal de no sufrir recargo en la facturación para dicha carga.",
                "Calcular la indicación del amperímetro y vatímetro para la llave cerrada y con el valor de $C$ obtenido.",
              ],
            },
            {
              type: "p",
              text: String.raw`Adoptar escalas $\bar Z=10\ \Omega/\mathrm{cm}$ e $\bar Y=0{,}005\ \mathrm{S/cm}$.`,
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
                String.raw`Valores leídos de una foto de baja resolución: $R_1=20\ \Omega$, $X_{L1}=j55\ \Omega$, $X_{L2}=j20\ \Omega$ (el "55" podría ser 35 o 65 y el "20" de la segunda rama podría ser otro valor). Se resolvió con 55 y 20. Si el valor real fuera otro, el método y los pasos son idénticos.`,
                String.raw`Ambas reactancias se dibujan como bobinas, por lo que se toman inductivas. $R_2$ es la resistencia variable (flecha) en serie con $X_{L2}$.`,
                String.raw`El enunciado no da la frecuencia: se supone $f=50\ \mathrm{Hz}$, $\omega=100\pi\ \mathrm{rad/s}$ (la misma que en el ejercicio 1). Solo influye en el valor de $C$.`,
                String.raw`"Sin recargo en la facturación": se supone el límite reglamentario $\cos\varphi\ge0{,}85$ ($\tan\varphi\le0{,}62$). Si la cátedra usa otro valor ($0{,}9$, $0{,}95$) se cambia solo el ángulo de llegada (tabla al final del punto b).`,
                String.raw`La "L" junto a la llave es el nombre de la llave. El capacitor está del lado de la carga de la línea punteada; el amperímetro y el vatímetro (bobina de tensión en bornes de la fuente) miden la corriente y la potencia de todo el conjunto.`,
                String.raw`La escala de $\bar Y$ está escrita "$0{,}0055/1\mathrm{cm}$"; se lee $0{,}005\ \mathrm{S/cm}$ (el último símbolo es la unidad S).`,
              ],
            },
          ],
        },
        {
          type: "fig",
          src: "/exams/recuperatorio-1p-2016-12b/lugares-2.svg",
          alt: "Plano Y con el círculo de la rama 2, el círculo de la admitancia total, la tangente desde el origen y el desplazamiento vertical j omega C; a la derecha el plano Z con la recta de R2.",
          caption:
            "Lugares geométricos: escala $\\bar Y=0{,}005\\ \\mathrm{S/cm}$ (izquierda) y $\\bar Z=10\\ \\Omega/\\mathrm{cm}$ (derecha). Rojo: máximo $\\cos\\varphi$; verde: con $C$.",
        },
        {
          type: "h3",
          text: "a) R2 para el máximo factor de potencia (llave abierta)",
        },
        {
          type: "p",
          text: String.raw`La carga es $Z_1$ en paralelo con $Z_2=R_2+jX_{L2}$. La admitancia de la rama 1 es fija:`,
        },
        {
          type: "eq",
          tex: String.raw`\bar Y_1=\frac{1}{20+j55}=5{,}84-j16{,}06\ \mathrm{mS}\quad(=1{,}17-j3{,}21\ \mathrm{cm})`,
        },
        {
          type: "p",
          text: String.raw`**Lugar de $\bar Y_2$.** En el plano Z, $\bar Z_2=R_2+j20$ es una **recta horizontal** a $20\ \Omega$ (2 cm). Su inversa en el plano Y es una **circunferencia que pasa por el origen** ($R_2\to\infty$), con diámetro $1/X_{L2}=50\ \mathrm{mS}$ ($=10\ \mathrm{cm}$) sobre el eje imaginario negativo: centro $-j25\ \mathrm{mS}$ y radio $25\ \mathrm{mS}$ (5 cm). El punto $R_2=0$ es $-j50\ \mathrm{mS}$.`,
        },
        {
          type: "p",
          text: String.raw`**Lugar de $\bar Y=\bar Y_1+\bar Y_2$.** Sumar un vector fijo traslada la circunferencia: centro $\bar Y_1-j25\ \mathrm{mS}=5{,}84-j41{,}06\ \mathrm{mS}$ ($1{,}17-j8{,}21\ \mathrm{cm}$), radio $5\ \mathrm{cm}$.`,
        },
        {
          type: "p",
          text: String.raw`**Condición.** El factor de potencia es $\cos\varphi=\cos(\angle\bar Y)$: es máximo cuando el ángulo del vector $\bar Y$ es mínimo, es decir, para la **tangente a la circunferencia trazada desde el origen** (punto en que el vector $\bar Y$ más se acerca al eje real). Con $d=|\text{centro}|=41{,}47\ \mathrm{mS}$ y $\angle(\text{centro})=-81{,}91^\circ$:`,
        },
        {
          type: "eq",
          tex: String.raw`\varphi_{\min}=81{,}91^\circ-\operatorname{arcsen}\frac{25}{41{,}47}=81{,}91^\circ-37{,}07^\circ=44{,}83^\circ\ \Rightarrow\ \cos\varphi_{\max}=0{,}7092`,
        },
        {
          type: "p",
          text: String.raw`El punto de tangencia es $\bar Y=23{,}47-j23{,}33\ \mathrm{mS}$ ($|\bar Y|=33{,}09\ \mathrm{mS}$). La rama 2 aporta $\bar Y_2=\bar Y-\bar Y_1=17{,}63-j7{,}27\ \mathrm{mS}$; pasando al plano Z (inversa), $\bar Z_2=1/\bar Y_2=48{,}48+j20\ \Omega$ (se lee en el gráfico: $4{,}85\ \mathrm{cm}\times10=48{,}5\ \Omega$):`,
        },
        {
          type: "eq",
          tex: String.raw`\boxed{R_2\simeq48{,}5\ \Omega}\qquad \bar Z_{carga}=\frac1{\bar Y}=21{,}43+j21{,}31\ \Omega`,
        },
        {
          type: "p",
          text: String.raw`Verificación numérica: barriendo $R_2$ de $0$ a $500\ \Omega$ el mínimo de $\varphi$ está en $R_2=48{,}48\ \Omega$; en los extremos $\cos\varphi=0{,}088$ ($R_2=0$) y $\cos\varphi=0{,}342$ ($R_2\to\infty$, solo queda la rama 1). El máximo es interior y vale $0{,}709$ (inductivo).`,
        },
        {
          type: "h3",
          text: "b) Capacitor para no tener recargo (llave cerrada)",
        },
        {
          type: "p",
          text: String.raw`Sin capacitor, el factor de potencia $0{,}709$ está por debajo del límite $0{,}85$ y habría recargo. El capacitor es una admitancia $+j\omega C$ en paralelo: en el plano Y es un **desplazamiento vertical hacia arriba** que no cambia $G$. Se debe llegar a $\varphi'=\arccos0{,}85=31{,}79^\circ$ ($\tan\varphi'=0{,}6197$):`,
        },
        {
          type: "eq",
          tex: String.raw`B'=G\tan\varphi'=23{,}47\cdot0{,}6197=14{,}54\ \mathrm{mS}`,
        },
        {
          type: "eq",
          tex: String.raw`\omega C=B-B'=23{,}33-14{,}54=8{,}787\ \mathrm{mS}\ (=1{,}76\ \mathrm{cm})\ \Rightarrow\ \boxed{C=\frac{8{,}787\cdot10^{-3}}{100\pi}=27{,}97\ \mu\mathrm{F}\simeq28\ \mu\mathrm{F}}`,
        },
        {
          type: "table",
          head: [
            String.raw`$\cos\varphi'$ buscado`,
            String.raw`$C$ necesaria [$\mu\mathrm{F}$]`,
          ],
          rows: [
            ["0,85 (adoptado)", "27,97"],
            ["0,90", "38,08"],
            ["0,95", "49,71"],
            ["1,00", "74,26"],
          ],
          caption: "Capacitor para otros valores de llegada (50 Hz).",
        },
        { type: "h3", text: "c) Amperímetro y vatímetro con la llave cerrada" },
        {
          type: "p",
          text: String.raw`La admitancia total es $\bar Y'=G-jB'=23{,}47-j14{,}54\ \mathrm{mS}$ ($|\bar Y'|=27{,}61\ \mathrm{mS}$, $\angle-31{,}79^\circ$). Con $U=200\ \mathrm{V}$:`,
        },
        {
          type: "eq",
          tex: String.raw`I=|\bar Y'|\,U=27{,}61\cdot10^{-3}\cdot200=\boxed{5{,}52\ \mathrm{A}}\qquad P=U^2G=200^2\cdot23{,}47\cdot10^{-3}=\boxed{938{,}6\ \mathrm{W}}`,
        },
        {
          type: "p",
          text: String.raw`El vatímetro indica $P=UI\cos\varphi'=200\cdot5{,}521\cdot0{,}85=938{,}6\ \mathrm{W}$: es la misma potencia activa que sin capacitor (el capacitor no consume $P$). La corriente baja de $6{,}62\ \mathrm{A}$ (llave abierta, $S=1324\ \mathrm{VA}$) a $5{,}52\ \mathrm{A}$ ($S=1104\ \mathrm{VA}$), un $16{,}6\ \%$ menos; la reactiva pasa de $933{,}2$ a $581{,}7\ \mathrm{VAr}$ y el capacitor aporta $Q_C=\omega CU^2=351{,}5\ \mathrm{VAr}$ ($I_C=1{,}757\ \mathrm{A}$).`,
        },
        {
          type: "box",
          kind: "example",
          title: "Resultados",
          body: [
            {
              type: "table",
              head: ["Magnitud", "Llave abierta", "Llave cerrada"],
              rows: [
                [String.raw`$\cos\varphi$`, "0,709 (máximo)", "0,85"],
                [
                  String.raw`$I$ (amperímetro)`,
                  String.raw`$6{,}62\ \mathrm{A}$`,
                  String.raw`$5{,}52\ \mathrm{A}$`,
                ],
                [
                  String.raw`$P$ (vatímetro)`,
                  String.raw`$938{,}6\ \mathrm{W}$`,
                  String.raw`$938{,}6\ \mathrm{W}$`,
                ],
                [
                  String.raw`$Q$`,
                  String.raw`$933{,}2\ \mathrm{VAr}$`,
                  String.raw`$581{,}7\ \mathrm{VAr}$`,
                ],
                [String.raw`$R_2$`, String.raw`$48{,}5\ \Omega$`, "—"],
                [String.raw`$C$`, "—", String.raw`$28\ \mu\mathrm{F}$`],
              ],
            },
          ],
        },
        {
          type: "link",
          href: "/notes/unidad-4",
          label:
            "Unidad 4: lugares geométricos y corrección del factor de potencia",
        },
        {
          type: "link",
          href: "/simulators/loci",
          label: "Simulador de lugares geométricos (RLC paralelo)",
        },
      ],
    },
    {
      id: "ej3",
      title: "Ejercicio 3 — Teoría: potencia en régimen senoidal, $Z=f(R;L)$",
      blocks: [
        {
          type: "box",
          kind: "def",
          title: "Enunciado",
          body: [
            {
              type: "p",
              text: String.raw`Potencia en régimen permanente senoidal. Tomar para el análisis una $\bar Z=f(R;L)$.`,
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
              text: String.raw`Se interpreta $\bar Z=f(R;L)$ como una carga serie $R$-$L$, $\bar Z=R+j\omega L$, con $\varphi>0$ (inductiva), con $u=\sqrt2\,U\operatorname{sen}\omega t$.`,
            },
          ],
        },
        {
          type: "box",
          kind: "note",
          title: "Fuente",
          body: [
            {
              type: "p",
              text: String.raw`Desarrollo según el apunte de la cátedra (Unidad 3: «Potencia instantánea y potencia activa», carga resistiva-inductiva), que es el criterio esperado en el examen.`,
            },
          ],
        },
        { type: "h3", text: "Potencia instantánea" },
        {
          type: "p",
          text: String.raw`Es la característica más frecuente y representativa de las instalaciones y cargas conectadas a la red. Con $u=\hat{U}\operatorname{sen}\omega t$, $i=\hat{I}\operatorname{sen}(\omega t-\varphi)$ y $\bar Z_C=R+jX_L$ (con $p(t)=u(t)\,i(t)$ y $P=\frac1T\int_0^T p\,dt$):`,
        },
        {
          type: "eq",
          tex: String.raw`p(t)=\hat{U}\hat{I}\operatorname{sen}\omega t\,(\operatorname{sen}\omega t\cos\varphi-\cos\omega t\operatorname{sen}\varphi)`,
        },
        {
          type: "eq",
          tex: String.raw`p(t)=\frac{\hat{U}\hat{I}}{2}\left[\cos\varphi-(\cos 2\omega t\cos\varphi+\operatorname{sen}2\omega t\operatorname{sen}\varphi)\right]=\frac{\hat{U}\hat{I}}{2}\left[\cos\varphi-\cos(2\omega t-\varphi)\right]`,
        },
        {
          type: "p",
          text: String.raw`Hay un término constante y otro fluctuante de frecuencia doble. La potencia media es:`,
        },
        {
          type: "eq",
          tex: String.raw`P=\frac{1}{T}\int_0^T p(t)\,dt=\frac{\hat{U}\hat{I}}{2T}\cos\varphi\int_0^T dt-\underbrace{\frac{\hat{U}\hat{I}}{2T}\int_0^T\cos(2\omega t-\varphi)\,dt}_{0}\;\Rightarrow\;\boxed{\,P=U\,I\cos\varphi\,}`,
        },
        {
          type: "fig",
          src: "/apuntes/u3/potencia-rl.png",
          alt: "Tensión, corriente y potencia instantánea en una carga resistiva-inductiva",
          caption:
            "Figura de los apuntes (Unidad 3): carga R-L, $p(t)$ oscila alrededor de $P=UI\\cos\\varphi$ con frecuencia doble.",
        },
        {
          type: "p",
          text: String.raw`La potencia instantánea cambia cuatro veces de signo, es decir que el sentido del flujo de energía también se invierte en el período. Respecto de un eje $t'$ desplazado en $P$, $p(t)$ es una función senoidal de frecuencia doble. Cuando $p>0$ la energía pasa de la fuente a la carga y cuando $p<0$ el flujo se invierte.`,
        },
        {
          type: "box",
          kind: "note",
          title: "Significado físico de P y Q",
          body: [
            {
              type: "p",
              text: String.raw`La velocidad del proceso de transformación irreversible queda caracterizada por la potencia media o activa $P$. La velocidad del proceso de intercambio entre la fuente y la bobina queda caracterizada por la potencia reactiva $Q$.`,
            },
          ],
        },
        { type: "h3", text: "Potencias activa, reactiva y aparente" },
        {
          type: "eq",
          tex: String.raw`P=\frac1T\!\int_0^Tp\,dt=UI\cos\varphi=RI^2\ \mathrm{[W]}\qquad Q=UI\operatorname{sen}\varphi=\omega L\,I^2\ \mathrm{[VAr]}\qquad S=UI=ZI^2\ \mathrm{[VA]}`,
        },
        {
          type: "eq",
          tex: String.raw`\bar S=\bar U\,\bar I^{*}=P+jQ,\qquad S^2=P^2+Q^2,\qquad \cos\varphi=\frac PS=\frac RZ`,
        },
        {
          type: "p",
          text: String.raw`Los lados del triángulo de impedancias $(R,\ \omega L,\ Z)$ multiplicados por $I^2$ dan el triángulo de potencias $(P,\ Q,\ S)$, y multiplicados por $I$ el de tensiones $(U_R,\ U_L,\ U)$. Si hay reactancia, $p(t)$ toma valores negativos durante parte del ciclo: la carga devuelve energía a la fuente.`,
        },
        { type: "h3", text: "Efecto de R y de L (con U fija)" },
        {
          type: "eq",
          tex: String.raw`P=\frac{U^2R}{R^2+\omega^2L^2},\qquad Q=\frac{U^2\omega L}{R^2+\omega^2L^2},\qquad \cos\varphi=\frac{R}{\sqrt{R^2+\omega^2L^2}}`,
        },
        {
          type: "ul",
          items: [
            String.raw`Si $L$ crece ($R$ fijo): $Z$ aumenta, $I$ baja, $\varphi$ tiende a $90^\circ$, $\cos\varphi\to0$ y $P\to0$ (casi toda la potencia es reactiva).`,
            String.raw`$Q$ tiene un **máximo** para $\omega L=R$: $Q_{max}=U^2/(2R)$, con $\varphi=45^\circ$ y $\cos\varphi=0{,}707$.`,
            String.raw`$L=0$: carga resistiva, $Q=0$, $\cos\varphi=1$, $P=S=U^2/R$ y $p(t)\ge0$.`,
            String.raw`$R=0$: inductor ideal, $P=0$ y $p(t)=-UI\operatorname{sen}2\omega t$ (solo intercambio de energía).`,
          ],
        },
        {
          type: "p",
          text: String.raw`**Ejemplo (ejercicio 1):** $R=10\ \Omega$, $\omega L=17{,}32\ \Omega$, $U=200\ \mathrm{V}$ dan $Z=20\ \Omega$, $I=10\ \mathrm{A}$, $P=1000\ \mathrm{W}$, $Q=1732\ \mathrm{VAr}$, $S=2000\ \mathrm{VA}$, $\cos\varphi=0{,}5$. La reactiva se compensa con un capacitor en paralelo ($Q_C=\omega CU^2$) sin alterar $P$.`,
        },
        {
          type: "link",
          href: "/notes/unidad-3",
          label: "Unidad 3: potencia en régimen senoidal",
        },
        {
          type: "link",
          href: "/simulators/loci",
          label: "Simulador de lugares geométricos",
        },
      ],
    },
  ],
};
