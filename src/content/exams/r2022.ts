import type { Doc } from "../apuntes/types";

export const doc: Doc = {
  slug: "recuperatorio-2022",
  title: "Recuperatorio 2P 2022 (24/11/2022)",
  summary:
    "Dos ejercicios resueltos: potencias y neutro con corriente poliarmónica en una red trifásica con estaciones de trabajo (carga alineal) y medición con Aron más compensación del factor de potencia de una carga equilibrada.",
  sources: ["Recuperatorio Electrotecnia I (24/11/2022), fotos del enunciado"],
  sections: [
    {
      id: "ej1",
      title: "Ejercicio 1 — Estaciones de trabajo: potencias y neutro",
      blocks: [
        {
          type: "box",
          kind: "def",
          title: "Enunciado",
          body: [
            {
              type: "p",
              text: String.raw`En la fase R de una instalación se encuentran conectadas 10 estaciones de trabajo (cargas). Cada estación tiene la siguiente composición armónica:`,
            },
            {
              type: "table",
              head: ["$n$", "$I_{EF}$ (rms) [A]", String.raw`$\Phi_k$ [°]`],
              rows: [
                ["1", "1,2", "−5"],
                ["3", "0,98", "60"],
                ["5", "0,62", "200"],
                ["7", "0,26", "−30"],
                ["9", "0,07", "180"],
                ["11", "0,12", "−60"],
                ["13", "0,09", "0"],
              ],
              caption: "Corriente de la fase R, por estación.",
            },
            {
              type: "eq",
              tex: String.raw`i_R(t)=\sum_{n\in\{1,3,5,7,9,11,13\}}\Big(10\cdot 1{,}2\cdot\sqrt2\;\operatorname{sen}\big(n\cdot 314\,t+n\cdot 30^\circ+\Phi_{k,n}\big)\Big)`,
            },
            {
              type: "p",
              text: String.raw`Siendo las tensiones: $u_R=311{,}12\operatorname{sen}(314t+30^\circ)$, $u_S=311{,}12\operatorname{sen}(314t-90^\circ)$, $u_T=311{,}12\operatorname{sen}(314t-210^\circ)$.`,
            },
            {
              type: "ol",
              items: [
                "En la fase R calcular $P$, $Q$, $S$, $D$ y el factor de potencia.",
                "Suponiendo que en las dos fases restantes están conectadas la misma cantidad de computadoras, calcule las corrientes de fase y de neutro respectivamente.",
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
                String.raw`En la fórmula de $i_R(t)$ el factor "$10\cdot1{,}2\cdot\sqrt2$" está escrito con la amplitud del primer armónico; se interpreta (como indica la llave manuscrita) que es la amplitud genérica $10\cdot I_{EF,n}\cdot\sqrt2$, con $I_{EF,n}$ de la tabla para cada $n$. El 10 es la cantidad de estaciones, todas idénticas y en la misma fase: sus corrientes se suman aritméticamente.`,
                String.raw`El ángulo de la armónica $n$ respecto del origen de tiempos es $\varphi_n=n\cdot30^\circ+\Phi_{k,n}$: el término $n\cdot30^\circ$ es el desplazamiento de la referencia de la fase R (tensión a $30^\circ$) multiplicado por el orden, como anotó el alumno ($\varphi_1=30+(-5)$, $\varphi_3=90+60$, $\varphi_5=150+200$).`,
                String.raw`Para S y T se asume que las corrientes son las de R con $\omega t$ retrasado $120^\circ$ y $240^\circ$ (igual que las tensiones), de modo que la armónica $n$ se retrasa $n\cdot120^\circ$ y $n\cdot240^\circ$ (ver los apuntes, Unidad 7).`,
                String.raw`Se toma $U=311{,}12/\sqrt2\simeq220\ \mathrm{V}$ rms (senoidal pura: sólo existe armónica fundamental de tensión).`,
              ],
            },
          ],
        },
        { type: "h3", text: "Datos y ángulos de cada armónica" },
        {
          type: "p",
          text: String.raw`Valor eficaz de cada armónica de la fase R (10 estaciones): $I_n=10\,I_{EF,n}$. Ángulo de la corriente $\varphi_n=n\cdot30^\circ+\Phi_{k,n}$ (reducido a $\pm180^\circ$ entre paréntesis). La secuencia surge del orden: $n=1,7,13$ directa; $n=5,11$ inversa; $n=3,9$ homopolar (cero).`,
        },
        {
          type: "table",
          head: [
            "$n$",
            "$I_{EF,n}$ por estación [A]",
            "$I_n$ fase R [A]",
            String.raw`Ángulo en R $n\cdot30^\circ+\Phi_k$`,
            "Secuencia",
          ],
          rows: [
            ["1", "1,2", "12,0", String.raw`$30-5=25^\circ$`, "directa"],
            ["3", "0,98", "9,80", String.raw`$90+60=150^\circ$`, "cero"],
            [
              "5",
              "0,62",
              "6,20",
              String.raw`$150+200=350^\circ\ (-10^\circ)$`,
              "inversa",
            ],
            ["7", "0,26", "2,60", String.raw`$210-30=180^\circ$`, "directa"],
            [
              "9",
              "0,07",
              "0,70",
              String.raw`$270+180=450^\circ\ (90^\circ)$`,
              "cero",
            ],
            [
              "11",
              "0,12",
              "1,20",
              String.raw`$330-60=270^\circ\ (-90^\circ)$`,
              "inversa",
            ],
            [
              "13",
              "0,09",
              "0,90",
              String.raw`$390+0=390^\circ\ (30^\circ)$`,
              "directa",
            ],
          ],
        },
        { type: "h3", text: "a) Potencias y factor de potencia en la fase R" },
        {
          type: "p",
          text: String.raw`Valor eficaz de la corriente (Unidad 7: $I_{rms}=\sqrt{\sum I_n^2}$):`,
        },
        {
          type: "eq",
          tex: String.raw`I_{R}=\sqrt{12^2+9{,}8^2+6{,}2^2+2{,}6^2+0{,}7^2+1{,}2^2+0{,}9^2}=\sqrt{288{,}0}\simeq16{,}97\ \mathrm{A}`,
        },
        {
          type: "p",
          text: String.raw`Como la tensión es senoidal pura, sólo el primer armónico produce potencia activa y reactiva ($P=\sum U_nI_n\cos\varphi_n$, $Q=\sum U_nI_n\operatorname{sen}\varphi_n$ con $U_n=0$ para $n>1$). El desfasaje se mide como (ángulo de la tensión) − (ángulo de la corriente), de acuerdo con $i_n=\hat I_n\operatorname{sen}(n\omega t+\varphi_{Vn}-\varphi_{in})$ de los apuntes:`,
        },
        {
          type: "eq",
          tex: String.raw`\varphi_1=\varphi_{V1}-\varphi_{i1\,\text{(ángulo)}}=30^\circ-25^\circ=+5^\circ`,
        },
        {
          type: "p",
          text: String.raw`Es decir, la corriente fundamental está **retrasada $5^\circ$** respecto de la tensión (carga levemente inductiva, $Q>0$). Entonces:`,
        },
        {
          type: "eq",
          tex: String.raw`P=U\,I_1\cos\varphi_1=220\cdot12\cdot\cos5^\circ\simeq2630\ \mathrm{W}`,
        },
        {
          type: "eq",
          tex: String.raw`Q=U\,I_1\operatorname{sen}\varphi_1=220\cdot12\cdot\operatorname{sen}5^\circ\simeq230{,}1\ \mathrm{VAr}`,
        },
        {
          type: "eq",
          tex: String.raw`S=U_{ef}\,I_{ef}=220\cdot16{,}97\simeq3733\ \mathrm{VA}`,
        },
        {
          type: "eq",
          tex: String.raw`D=\sqrt{S^2-P^2-Q^2}=\sqrt{3733^2-2630^2-230{,}1^2}\simeq2640\ \mathrm{VAD}`,
        },
        {
          type: "eq",
          tex: String.raw`\lambda=\frac{P}{S}=\frac{2630}{3733}\simeq0{,}7044\qquad(\text{mientras que }\cos\varphi_1=\cos5^\circ=0{,}9962)`,
        },
        {
          type: "box",
          kind: "note",
          title: "Análisis",
          body: [
            {
              type: "p",
              text: String.raw`El factor de potencia verdadero ($\lambda\simeq0{,}70$) es mucho peor que el desplazamiento de la fundamental ($\cos\varphi_1\simeq1$): casi toda la potencia aparente "perdida" es potencia de deformación, $D\simeq2640\ \mathrm{VAD}\gg Q$. La distorsión de la corriente es enorme: $THD_I=\sqrt{\sum_{n>1}I_n^2}/I_1\simeq100\%$. Es la signatura típica de las fuentes conmutadas de las computadoras.`,
            },
          ],
        },
        { type: "h3", text: "b) Corrientes de fase y de neutro" },
        {
          type: "p",
          text: String.raw`Con la misma cantidad de estaciones en S y T, la carga es equilibrada en valores eficaces: las tres corrientes de fase tienen la misma composición armónica, retrasada $n\cdot120^\circ$ (S) y $n\cdot240^\circ$ (T):`,
        },
        {
          type: "eq",
          tex: String.raw`I_R=I_S=I_T\simeq16{,}97\ \mathrm{A}`,
        },
        {
          type: "p",
          text: String.raw`El neutro lleva $i_N=i_R+i_S+i_T$. Para cada armónica, la suma de las tres fases es:`,
        },
        {
          type: "ul",
          items: [
            String.raw`$n=1,7,13$ (secuencia directa) y $n=5,11$ (inversa): los tres fasores tienen igual módulo y están a $120^\circ$, la suma es **nula**.`,
            String.raw`$n=3,9$ (secuencia cero): $n\cdot120^\circ$ y $n\cdot240^\circ$ son múltiplos de $360^\circ$, las tres armónicas quedan **en fase** y se suman aritméticamente: $\underline I_{N,n}=3\,\underline I_n$.`,
          ],
        },
        {
          type: "eq",
          tex: String.raw`I_{N,3}=3\cdot9{,}8=29{,}4\ \mathrm{A}\qquad I_{N,9}=3\cdot0{,}7=2{,}1\ \mathrm{A}`,
        },
        {
          type: "eq",
          tex: String.raw`I_N=\sqrt{I_{N,3}^2+I_{N,9}^2}=\sqrt{29{,}4^2+2{,}1^2}\simeq29{,}47\ \mathrm{A}`,
        },
        {
          type: "p",
          text: String.raw`(Verificado numéricamente sumando $i_R+i_S+i_T$ en el tiempo.) La frecuencia fundamental del neutro es $3\cdot50=150\ \mathrm{Hz}$ ($n=3$) y $450\ \mathrm{Hz}$ ($n=9$).`,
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
                ["$P$", String.raw`$2630\ \mathrm{W}$`],
                ["$Q$", String.raw`$230{,}1\ \mathrm{VAr}$`],
                ["$S$", String.raw`$3733\ \mathrm{VA}$`],
                ["$D$", String.raw`$2640\ \mathrm{VAD}$`],
                [
                  String.raw`$\lambda=P/S$ (y $\cos\varphi_1$)`,
                  "0,704 (0,996)",
                ],
                [
                  String.raw`$I_R=I_S=I_T$`,
                  String.raw`$16{,}97\ \mathrm{A}$ (eficaz)`,
                ],
                [
                  String.raw`$I_N$`,
                  String.raw`$29{,}47\ \mathrm{A}$ (sólo $n=3$ y $n=9$)`,
                ],
                [String.raw`$I_N/I_R$`, "1,74"],
              ],
            },
            {
              type: "p",
              text: String.raw`La corriente de neutro es **mayor** que la de fase: un neutro dimensionado como los conductores de fase (o más chico) se sobrecarga, a pesar de que la carga es equilibrada. Hay que sobredimensionar el neutro (típicamente al menos igual o 1,5–1,7 veces el de fase) en instalaciones con computadoras.`,
            },
          ],
        },
        {
          type: "link",
          href: "/notes/unidad-7",
          label: "Unidad 7: poliarmónicas",
          hint: "$P$, $Q$, $S$, $D$, $\\lambda$ y neutro con armónicos múltiplos de 3",
        },
        {
          type: "link",
          href: "/labs/poliarmonicas/simulator",
          label: "Simulador poliarmónico",
          hint: "Probá la suma de armónicos y el neutro",
        },
      ],
    },
    {
      id: "ej2",
      title:
        "Ejercicio 2 — Método de Aron y compensación del factor de potencia",
      blocks: [
        {
          type: "box",
          kind: "def",
          title: "Enunciado",
          body: [
            {
              type: "p",
              text: String.raw`Dado el siguiente sistema simétrico con carga equilibrada:`,
            },
            {
              type: "fig",
              src: "/exams/r2022/circuito-2.svg",
              alt: "Circuito trifilar con amperímetros A_R, A_S, A_T, vatímetros W1 (P1 = 6 kW) en la línea R y W2 (P3 = 18 kW) en la línea T con voltimétricas a la fase S, carga trifásica e interruptor I1 con banco de capacitores",
              caption: String.raw`Circuito del enunciado (redibujado en SVG). Los vatímetros están en conexión Aron con fase común S; el banco de capacitores se conecta aguas abajo de los instrumentos mediante el interruptor trifásico $I_1$.`,
            },
            {
              type: "ol",
              items: [
                "Calcular la corriente que indican los amperímetros y el factor de potencia antes de conectar I1.",
                "Realice el diagrama fasorial para este estado.",
                "Compensar dicho factor de potencia para obtener un desfasaje de $31^\\circ$.",
                "Si el banco de capacitores a instalar es ideal, qué corriente soporta el interruptor I1.",
                "Con el banco de capacitores conectado, ¿qué indican los amperímetros? Analice los resultados.",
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
                String.raw`**El enunciado no da la tensión de línea $U_L$.** Los resultados de corriente se expresan en función de $U_L$ y, a modo de ejemplo, se evalúan con $U_L=380\ \mathrm{V}$ (**supuesto**, tensión de línea de la red trifásica usual en Argentina). Los resultados en potencia y ángulos no dependen de $U_L$.`,
                String.raw`En la figura, $W_1$ está en la línea R y $W_2$ en la línea T (en los apuntes, $W_3$), con las voltimétricas conectadas a la fase **S** (común). Se adopta la notación de la cátedra: $W_1=P_1=6\ \mathrm{kW}$ (línea R) y $W_3=P_3=18\ \mathrm{kW}$ (línea T), con $W_1=U_{RS}I_R\cos(30^\circ+\varphi)$ y $W_3=U_{TS}I_T\cos(30^\circ-\varphi)$.`,
                String.raw`Secuencia directa R, S, T. Con $W_3>W_1$, resulta $\varphi>0$: carga **inductiva**.`,
                String.raw`El banco se conecta aguas abajo de los amperímetros y de los vatímetros (los nodos están a la derecha de $W_1$ y $W_2$), de modo que éstos miden la corriente y la potencia de **línea** (carga + banco). La conexión interna del banco (estrella o triángulo) no está indicada; para la corriente del interruptor sólo importa la corriente de línea del banco.`,
                String.raw`"Compensar para obtener un desfasaje de $31^\circ$" se interpreta como llevar el argumento total de la carga (con banco) a $\varphi'=31^\circ$ inductivo ($\cos31^\circ=0{,}857$).`,
              ],
            },
          ],
        },
        {
          type: "h3",
          text: "a) Corriente y factor de potencia antes de conectar I1",
        },
        {
          type: "p",
          text: String.raw`Con Aron y carga equilibrada (Unidad 6):`,
        },
        {
          type: "eq",
          tex: String.raw`P_T=W_1+W_3=6+18=24\ \mathrm{kW}\qquad Q_T=\sqrt3\,(W_3-W_1)=\sqrt3\cdot12=20{,}78\ \mathrm{kVAr}`,
        },
        {
          type: "eq",
          tex: String.raw`\tan\varphi=\frac{\sqrt3\,(W_3-W_1)}{W_3+W_1}=\frac{\sqrt3\cdot12}{24}=0{,}8660\ \Rightarrow\ \varphi=40{,}89^\circ`,
        },
        {
          type: "eq",
          tex: String.raw`\cos\varphi=\cos40{,}89^\circ=0{,}7559\ \text{(inductivo)}\qquad S_T=\sqrt{P_T^2+Q_T^2}=31{,}75\ \mathrm{kVA}`,
        },
        {
          type: "p",
          text: String.raw`Verificación con los ángulos: $W_1/W_3=\cos(30^\circ+40{,}89^\circ)/\cos(30^\circ-40{,}89^\circ)=0{,}3273/0{,}9820=1/3$. Corriente de línea (los tres amperímetros indican lo mismo, por ser carga equilibrada):`,
        },
        {
          type: "eq",
          tex: String.raw`I_R=I_S=I_T=\frac{P_T}{\sqrt3\,U_L\cos\varphi}=\frac{S_T}{\sqrt3\,U_L}=\frac{18\,330}{U_L}\ [\mathrm{A}]\ \Rightarrow\ \boxed{I\simeq48{,}24\ \mathrm{A}}\ \ (U_L=380\ \mathrm{V},\ \text{supuesto})`,
        },
        { type: "h3", text: "b) Diagrama fasorial" },
        {
          type: "p",
          text: String.raw`Con secuencia directa y $\bar U_R$ de referencia ($0^\circ$): $\bar U_S$ a $-120^\circ$, $\bar U_T$ a $-240^\circ$. Las corrientes forman un sistema equilibrado atrasado $\varphi=40{,}89^\circ$ de su tensión de fase: $\bar I_R$ en $-40{,}89^\circ$, $\bar I_S$ en $-160{,}89^\circ$, $\bar I_T$ en $-280{,}89^\circ$. Las tensiones compuestas de los vatímetros, $\bar U_{RS}=\bar U_R-\bar U_S$ (adelanta $30^\circ$ a $\bar U_R$) y $\bar U_{TS}=\bar U_T-\bar U_S$ (atrasa $30^\circ$ respecto de $\bar U_T$), forman con las corrientes los ángulos:`,
        },
        {
          type: "eq",
          tex: String.raw`\theta_1=\angle(\bar U_{RS},\bar I_R)=30^\circ+\varphi=70{,}89^\circ\qquad \theta_3=\angle(\bar U_{TS},\bar I_T)=30^\circ-\varphi=-10{,}89^\circ`,
        },
        {
          type: "p",
          text: String.raw`El primer vatímetro tiene un ángulo grande (indica poco: $6\ \mathrm{kW}$); el segundo uno pequeño (indica mucho: $18\ \mathrm{kW}$). Dibujo: tres fasores de tensión de fase a $120^\circ$, las tres corrientes de igual módulo atrasadas $40{,}89^\circ$ de cada tensión de fase, y $\bar U_{RS}$, $\bar U_{TS}$ con sus ángulos $\theta_1$ y $\theta_3$ respecto de $\bar I_R$ y $\bar I_T$ (ver la figura del método de Aron en la Unidad 6).`,
        },
        { type: "h3", text: "c) Compensación a un desfasaje de 31°" },
        {
          type: "p",
          text: String.raw`La compensación no cambia la potencia activa ($P_T=24\ \mathrm{kW}$); sólo se reduce la reactiva, $Q'=P_T\tan31^\circ$. El banco aporta la diferencia:`,
        },
        {
          type: "eq",
          tex: String.raw`Q_C=P_T\,(\tan\varphi-\tan\varphi')=24\,000\,(0{,}8660-0{,}6009)\simeq6364\ \mathrm{VAr}`,
        },
        {
          type: "eq",
          tex: String.raw`Q'=P_T\tan31^\circ=14{,}42\ \mathrm{kVAr}\ (=20{,}78-6{,}36)\qquad S'=\frac{P_T}{\cos31^\circ}=28{,}00\ \mathrm{kVA}`,
        },
        {
          type: "p",
          text: String.raw`Capacidad por fase (a modo de ejemplo, $\omega=314\ \mathrm{rad/s}$ y $U_L=380\ \mathrm{V}$): en triángulo, $C_\Delta=\dfrac{Q_C}{3\,\omega\,U_L^2}=46{,}8\ \mu\mathrm{F}$; en estrella, $C_Y=\dfrac{Q_C}{\omega\,U_L^2}=140{,}4\ \mu\mathrm{F}$ ($C_Y=3\,C_\Delta$).`,
        },
        { type: "h3", text: "d) Corriente que soporta el interruptor I1" },
        {
          type: "p",
          text: String.raw`El banco ideal sólo consume potencia reactiva capacitiva; el interruptor trifásico $I_1$ está en las líneas, por lo que debe soportar la corriente de línea del banco, independientemente de si el banco está conectado en estrella o triángulo:`,
        },
        {
          type: "eq",
          tex: String.raw`I_C=\frac{Q_C}{\sqrt3\,U_L}=\frac{3674}{U_L}\ [\mathrm{A}]\ \Rightarrow\ \boxed{I_C\simeq9{,}669\ \mathrm{A}}\ \ (U_L=380\ \mathrm{V},\ \text{supuesto})`,
        },
        {
          type: "p",
          text: String.raw`Esta corriente adelanta $90^\circ$ a la tensión de fase (puramente capacitiva). En la práctica se elige el interruptor con margen (la norma pide soportar sobrecorrientes de los capacitores) y no debe despreciarse la corriente de inserción.`,
        },
        {
          type: "h3",
          text: "e) Indicación de los amperímetros con el banco conectado",
        },
        {
          type: "p",
          text: String.raw`Los amperímetros están aguas arriba del banco, así que miden la corriente de línea resultante $\bar I'=\bar I+\bar I_C$. La parte activa de $\bar I$ queda igual y se reduce la reactiva inductiva:`,
        },
        {
          type: "eq",
          tex: String.raw`I'=\frac{P_T}{\sqrt3\,U_L\cos31^\circ}=\frac{S'}{\sqrt3\,U_L}=\frac{16\,165}{U_L}\ [\mathrm{A}]\ \Rightarrow\ \boxed{I'\simeq42{,}54\ \mathrm{A}}\ \ (U_L=380\ \mathrm{V},\ \text{supuesto})`,
        },
        {
          type: "p",
          text: String.raw`Verificación fasorial: $\bar I=48{,}24\angle-40{,}89^\circ$ y $\bar I_C=9{,}669\angle+90^\circ$ dan $|\bar I+\bar I_C|=42{,}54\ \mathrm{A}$. Los vatímetros, con el banco conectado y $\varphi'=31^\circ$, pasan a indicar $W_1'=U_LI'\cos(30^\circ+31^\circ)\simeq7{,}84\ \mathrm{kW}$ y $W_3'=U_LI'\cos(30^\circ-31^\circ)\simeq16{,}16\ \mathrm{kW}$; su suma sigue siendo $24\ \mathrm{kW}$.`,
        },
        {
          type: "box",
          kind: "example",
          title: "Resultados",
          body: [
            {
              type: "table",
              head: [
                "Magnitud",
                "Valor (función de $U_L$)",
                String.raw`Con $U_L=380\ \mathrm{V}$ (supuesto)`,
              ],
              rows: [
                [
                  String.raw`$P_T$, $Q_T$, $S_T$`,
                  String.raw`$24\ \mathrm{kW}$, $20{,}78\ \mathrm{kVAr}$, $31{,}75\ \mathrm{kVA}$`,
                  "—",
                ],
                [
                  String.raw`$\varphi$, $\cos\varphi$`,
                  String.raw`$40{,}89^\circ$, $0{,}7559$ ind.`,
                  "—",
                ],
                [
                  String.raw`$I_R=I_S=I_T$ (sin banco)`,
                  String.raw`$18\,330/U_L$`,
                  String.raw`$48{,}24\ \mathrm{A}$`,
                ],
                [
                  String.raw`$Q_C$ para $\varphi'=31^\circ$`,
                  String.raw`$6364\ \mathrm{VAr}$`,
                  "—",
                ],
                [
                  String.raw`$I_C$ (interruptor $I_1$)`,
                  String.raw`$3674/U_L$`,
                  String.raw`$9{,}669\ \mathrm{A}$`,
                ],
                [
                  String.raw`$I'$ (amperímetros, con banco)`,
                  String.raw`$16\,165/U_L$`,
                  String.raw`$42{,}54\ \mathrm{A}$`,
                ],
              ],
            },
            {
              type: "p",
              text: String.raw`**Análisis.** La compensación reduce la corriente de línea un $11{,}8\%$ ($I'/I=\cos\varphi/\cos\varphi'=0{,}882$) y la potencia aparente de $31{,}75$ a $28{,}0\ \mathrm{kVA}$, sin cambiar $P_T$. Libera capacidad de conductores y transformador y reduce pérdidas $RI^2$ en la línea. El banco aporta sólo $9{,}67\ \mathrm{A}$ (frente a $48{,}2\ \mathrm{A}$ de la carga) porque su corriente está a $90^\circ$ de la activa: se resta aritméticamente a la componente reactiva, no al módulo total. Con $\varphi'=31^\circ$ se evita la sobrecompensación; para $\cos\varphi=1$ haría falta $Q_C=20{,}78\ \mathrm{kVAr}$.`,
            },
          ],
        },
        {
          type: "link",
          href: "/notes/unidad-6",
          label: "Unidad 6: método de Aron",
          hint: "$W_1$, $W_3$ y $\\tan\\varphi=\\sqrt3\\,(W_3-W_1)/(W_3+W_1)$",
        },
        {
          type: "link",
          href: "/notes/unidad-3",
          label: "Unidad 3: corrección del factor de potencia",
        },
        {
          type: "link",
          href: "/simulators/three-phase",
          label:
            "Simulador trifásico: Aron y corrección del factor de potencia",
        },
      ],
    },
  ],
};
