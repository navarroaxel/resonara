import type { Doc } from "../apuntes/types";

export const doc: Doc = {
  slug: "parcial-2016",
  title: "2P 2016 (10/11/2016)",
  summary:
    "Segundo parcial de Electrotecnia I (Tema I): circuito con carga alineal poliarmónica, instrumentos, potencias, THD y capacitor de compensación (resuelto en detalle), más la carga en estrella con neutro ideal y el método de Aron (resumidos, con enlace a la hoja de teoría).",
  sources: ["Parcial Electrotecnia I (10/11/2016), foto del enunciado"],
  sections: [
    // ------------------------------------------------------------------
    // EJERCICIO 1
    // ------------------------------------------------------------------
    {
      id: "ej1",
      title: "Ejercicio 1: circuito con carga alineal y compensación",
      blocks: [
        {
          type: "box",
          kind: "def",
          title: "Enunciado",
          body: [
            {
              type: "p",
              text: String.raw`Dado el siguiente circuito (amperímetro y vatímetro en la línea de la fuente; rama con la llave "L" y el capacitor $C$; rama 1 con $R_1=10\ \Omega$ y $X_{L1}=17{,}32\ \Omega$; rama 2 con $R_2=20\ \Omega$; rama 3 con una carga alineal $Z_{alineal}$), con $u(t)=311\sin(\omega t)$ y $f=50\ \mathrm{Hz}$:`,
            },
            {
              type: "eq",
              tex: String.raw`i_3(t)=42{,}42\sin(314t)+35{,}35\sin(628t-30^\circ)+14{,}142\sin(942t+60^\circ)\ \ [\mathrm{A}]`,
            },
            {
              type: "p",
              text: String.raw`Calcular: **a.** indicación de los instrumentos con "L" abierta y "L" cerrada (compensando el 100 % de $Q$); **b.** ídem $P$, $Q$ y $S$ con "L" abierta y "L" cerrada; **c.** el $\mathrm{THD}_I$ con "L" abierta y "L" cerrada; **d.** calcular "$C$" para el 100 % de la compensación.`,
            },
          ],
        },
        {
          type: "fig",
          src: "/exams/p2016/circuito-1.svg",
          alt: "Circuito del ejercicio 1: fuente de tensión u(t)=311 sen(wt), amperímetro y vatímetro en serie, rama con llave L y capacitor C, rama R1=10 ohm con XL1=17,32 ohm, rama R2=20 ohm y carga alineal Z con corriente i3(t)",
          caption: String.raw`Circuito del ejercicio 1 (redibujado en SVG a partir del enunciado). Las corrientes $i_1$, $i_2$ e $i_3$ son las de las ramas de $R_1$-$X_{L1}$, $R_2$ y la carga alineal.`,
        },
        {
          type: "box",
          kind: "warn",
          title: "Interpretación del enunciado",
          body: [
            {
              type: "ul",
              items: [
                String.raw`**Llave "L":** la letra "L" rotula la **llave** (interruptor) que está en serie con el capacitor $C$ (no hay un inductor en esa rama; el único inductor es $X_{L1}$). "L" cerrada conecta $C$ y "L" abierta lo desconecta. Se confirma con el pedido del inciso d: calcular $C$ para compensar el 100 % de $Q$, y compensar sólo se puede con un capacitor en paralelo.`,
                String.raw`**Instrumentos:** el amperímetro mide el valor eficaz **total** de la corriente de la fuente (suma de todos los armónicos) y el vatímetro, con su bobina amperométrica en la línea y la voltimétrica sobre la fuente, mide la potencia activa total $P$.`,
                String.raw`**Fases:** $u(t)$ tiene fase 0 y las fases de $i_3(t)$ se toman respecto de esa referencia, con la amplitud y la fase indicadas en la foto para cada armónico. Los ángulos $-30^\circ$ y $+60^\circ$ no influyen en ningún resultado pedido (sólo en la forma de onda), porque la tensión no tiene armónicos 2 ni 3.`,
                String.raw`**Valores de la foto:** las amplitudes $42{,}42=30\sqrt2$, $35{,}35=25\sqrt2$ y $14{,}142=10\sqrt2$ dan valores eficaces enteros de 30, 25 y 10 A. Se tomó $U=311/\sqrt2=219{,}9\ \mathrm{V}$ (no 220 V exactos).`,
              ],
            },
          ],
        },
        {
          type: "h3",
          text: "Planteo: qué corriente circula por cada elemento",
        },
        {
          type: "p",
          text: String.raw`La fuente es senoidal pura, por lo que las ramas **lineales** (la de $R_1$-$X_{L1}$, la de $R_2$ y el capacitor) sólo conducen corriente de **frecuencia fundamental**. Los armónicos 2.º y 3.º de $i_3$ no pueden cerrarse por ellas, así que circulan completos por la fuente, el amperímetro y el vatímetro:`,
        },
        {
          type: "eq",
          tex: String.raw`i_s(t)=i_C(t)+i_1(t)+i_2(t)+i_3(t)\qquad\Rightarrow\qquad I_{s,1}=I_C+I_1+I_2+I_{3,1}\ (\text{fasores}),\quad I_{s,2}=I_{3,2},\quad I_{s,3}=I_{3,3}`,
        },
        {
          type: "p",
          text: String.raw`Valores eficaces de la carga alineal ($\hat I/\sqrt2$):`,
        },
        {
          type: "eq",
          tex: String.raw`I_{3,1}=\frac{42{,}42}{\sqrt2}=30{,}0\ \mathrm{A}\angle0^\circ\qquad I_{3,2}=\frac{35{,}35}{\sqrt2}=25{,}0\ \mathrm{A}\qquad I_{3,3}=\frac{14{,}142}{\sqrt2}=10{,}0\ \mathrm{A}`,
        },
        {
          type: "h3",
          text: "a. Indicación de los instrumentos",
        },
        {
          type: "p",
          text: String.raw`**Fundamental ($\omega=314\ \mathrm{rad/s}$).** Tensión eficaz y fasores de las ramas lineales:`,
        },
        {
          type: "eq",
          tex: String.raw`U=\frac{311}{\sqrt2}=219{,}9\ \mathrm{V}\qquad \bar Z_1=10+j17{,}32=20{,}0\ \Omega\angle60^\circ\qquad \bar I_1=\frac{U}{\bar Z_1}=10{,}996\ \mathrm{A}\angle-60^\circ=5{,}498-j9{,}523\ \mathrm{A}`,
        },
        {
          type: "eq",
          tex: String.raw`\bar I_2=\frac{U}{R_2}=\frac{219{,}9}{20}=10{,}996\ \mathrm{A}\angle0^\circ`,
        },
        {
          type: "p",
          text: String.raw`**Con "L" abierta** ($I_C=0$), la fundamental de la corriente de la fuente es:`,
        },
        {
          type: "eq",
          tex: String.raw`\bar I_{s,1}=\bar I_1+\bar I_2+\bar I_{3,1}=(5{,}498+10{,}996+29{,}995)-j9{,}523=46{,}49-j9{,}52=47{,}45\ \mathrm{A}\angle-11{,}58^\circ`,
        },
        {
          type: "p",
          text: String.raw`El valor eficaz total que marca el amperímetro es la raíz de la suma de los cuadrados de todos los armónicos:`,
        },
        {
          type: "eq",
          tex: String.raw`I_s=\sqrt{I_{s,1}^2+I_{s,2}^2+I_{s,3}^2}=\sqrt{47{,}45^2+25{,}0^2+10{,}0^2}=\sqrt{2252{,}0+625{,}0+100{,}0}=54{,}56\ \mathrm{A}`,
        },
        {
          type: "p",
          text: String.raw`El vatímetro mide el valor medio de $u\cdot i_s$. Como la tensión sólo tiene fundamental, los armónicos 2 y 3 de la corriente no aportan (valor medio nulo del producto de senoides de distinta frecuencia) y sólo cuenta la fundamental:`,
        },
        {
          type: "eq",
          tex: String.raw`P=U\,I_{s,1}\cos\varphi_1=\mathrm{Re}\{U\,\bar I_{s,1}^{*}\}=219{,}9\cdot46{,}49=10\,223\ \mathrm{W}`,
        },
        {
          type: "p",
          text: String.raw`**Con "L" cerrada y compensando el 100 % de $Q$**, la fundamental de la corriente queda en fase con la tensión (el cálculo de $C$ está en el inciso d: $I_C=9{,}523\ \mathrm{A}$ adelantada $90^\circ$ y anula la parte imaginaria de $\bar I_{s,1}$):`,
        },
        {
          type: "eq",
          tex: String.raw`\bar I_{s,1}'=46{,}49+j(-9{,}523+9{,}523)=46{,}49\ \mathrm{A}\angle0^\circ`,
        },
        {
          type: "eq",
          tex: String.raw`I_s'=\sqrt{46{,}49^2+25{,}0^2+10{,}0^2}=\sqrt{2161{,}3+625{,}0+100{,}0}=53{,}72\ \mathrm{A}\qquad P'=U\,I_{s,1}'=219{,}9\cdot46{,}49=10\,223\ \mathrm{W}`,
        },
        {
          type: "box",
          kind: "note",
          body: [
            {
              type: "p",
              text: String.raw`El capacitor no consume potencia activa, por lo que el vatímetro marca lo mismo con "L" abierta o cerrada. El amperímetro baja sólo de 54,56 a 53,72 A (1,5 %): compensar quita la reactiva de la fundamental, pero 2.º y 3.º armónicos siguen circulando por la línea.`,
            },
          ],
        },
        {
          type: "h3",
          text: "b. Potencias P, Q y S",
        },
        {
          type: "p",
          text: String.raw`Con tensión senoidal pura (unidad 7), $P$ y $Q$ dependen sólo de la fundamental y $S$ de la corriente eficaz total. Se agrega la potencia de deformación $D$ para cerrar el triángulo.`,
        },
        {
          type: "p",
          text: String.raw`**"L" abierta.** Con $\bar S_1=U\,\bar I_{s,1}^{*}$:`,
        },
        {
          type: "eq",
          tex: String.raw`P=U\,I_{s,1}\cos\varphi_1=10\,223\ \mathrm{W}\qquad Q=U\,I_{s,1}\sin\varphi_1=219{,}9\cdot9{,}523=2094\ \mathrm{var}\quad(\varphi_1=11{,}58^\circ,\ \cos\varphi_1=0{,}980)`,
        },
        {
          type: "eq",
          tex: String.raw`S=U\,I_s=219{,}9\cdot54{,}56=11\,998\ \mathrm{VA}\qquad D=\sqrt{S^2-P^2-Q^2}=\sqrt{11\,998^2-10\,223^2-2094^2}=5920\ \mathrm{VAD}`,
        },
        {
          type: "p",
          text: String.raw`Como chequeo, $D=U\sqrt{I_{s,2}^2+I_{s,3}^2}=219{,}9\cdot26{,}92=5920\ \mathrm{VAD}$. El factor de potencia es $\lambda=P/S=10\,223/11\,998=0{,}852$, menor que $\cos\varphi_1=0{,}980$ por la deformación.`,
        },
        {
          type: "p",
          text: String.raw`**"L" cerrada (100 % de $Q$).**`,
        },
        {
          type: "eq",
          tex: String.raw`P'=10\,223\ \mathrm{W}\qquad Q'=0\ \mathrm{var}\qquad S'=U\,I_s'=219{,}9\cdot53{,}72=11\,814\ \mathrm{VA}\qquad D'=\sqrt{S'^2-P'^2}=5920\ \mathrm{VAD}`,
        },
        {
          type: "p",
          text: String.raw`$\lambda'=P'/S'=10\,223/11\,814=0{,}865$. La potencia de deformación **no cambia** porque depende sólo de los armónicos 2 y 3, que el capacitor no modifica. Por eso, aun con $Q=0$, $S'\neq P'$ y $\lambda'<1$: la compensación con capacitor sólo actúa sobre la reactiva de la fundamental.`,
        },
        {
          type: "h3",
          text: String.raw`c. $\mathrm{THD}_I$`,
        },
        {
          type: "p",
          text: String.raw`Definición de la cátedra: raíz de la suma de los cuadrados de los valores eficaces de los armónicos de orden $\geq2$, sobre el valor eficaz de la fundamental. Se la aplica a la corriente de la fuente (la que miden los instrumentos). El numerador vale $\sqrt{25{,}0^2+10{,}0^2}=26{,}92\ \mathrm{A}$ en ambos casos.`,
        },
        {
          type: "eq",
          tex: String.raw`\mathrm{THD}_I=\frac{\sqrt{I_{s,2}^2+I_{s,3}^2}}{I_{s,1}}\cdot100\,\%`,
        },
        {
          type: "eq",
          tex: String.raw`\text{"L" abierta:}\ \ \mathrm{THD}_I=\frac{26{,}92}{47{,}45}=56{,}7\,\%\qquad\qquad \text{"L" cerrada:}\ \ \mathrm{THD}_I'=\frac{26{,}92}{46{,}49}=57{,}9\,\%`,
        },
        {
          type: "box",
          kind: "note",
          body: [
            {
              type: "p",
              text: String.raw`El $\mathrm{THD}_I$ **aumenta** al compensar, aunque la instalación quede mejor en reactiva. El numerador no cambia, y el denominador (fundamental) disminuye de 47,45 a 46,49 A. Si en cambio se evaluara el THD de la sola carga alineal $i_3$: $26{,}92/30{,}0=89{,}7\,\%$, independiente de la llave.`,
            },
          ],
        },
        {
          type: "h3",
          text: String.raw`d. Capacitor $C$ para compensar el 100 % de $Q$`,
        },
        {
          type: "p",
          text: String.raw`El capacitor debe entregar $Q_C=Q=2094\ \mathrm{var}$ (de la fundamental; lo mismo da usar sólo la rama $R_1$-$X_{L1}$: $Q_1=U^2X_{L1}/|Z_1|^2=2094\ \mathrm{var}$, ya que $R_2$ y la fundamental de $i_3$ son resistivas):`,
        },
        {
          type: "eq",
          tex: String.raw`Q_C=\frac{U^2}{X_C}=U^2\omega C\ \Rightarrow\ C=\frac{Q}{\omega U^2}=\frac{2094}{314{,}16\cdot219{,}9^2}=\frac{2094}{1{,}519\cdot10^{7}}=137{,}8\ \mu\mathrm{F}`,
        },
        {
          type: "eq",
          tex: String.raw`X_C=\frac{U^2}{Q}=\frac{219{,}9^2}{2094}=23{,}09\ \Omega\qquad I_C=\frac{U}{X_C}=9{,}523\ \mathrm{A}`,
        },
        {
          type: "p",
          text: String.raw`Se usó $\omega=2\pi\cdot50=314{,}16\ \mathrm{rad/s}$ (la foto redondea a 314). Con la compensación 100 % la fundamental queda en fase con la tensión, y el capacitor sólo ve la fundamental porque la tensión no tiene armónicos.`,
        },
        {
          type: "box",
          kind: "example",
          title: "Resultados del ejercicio 1",
          body: [
            {
              type: "table",
              head: ["Magnitud", `"L" abierta`, `"L" cerrada`],
              rows: [
                [String.raw`Amperímetro $I_s$`, "54,56 A", "53,72 A"],
                [String.raw`Vatímetro $P$`, "10,22 kW", "10,22 kW"],
                [String.raw`$Q$ (fundamental)`, "2094 var", "0 var"],
                [String.raw`$S=U\,I_s$`, "11,998 kVA", "11,814 kVA"],
                [String.raw`$D$`, "5920 VAD", "5920 VAD"],
                [String.raw`$\lambda=P/S$`, "0,852", "0,865"],
                [
                  String.raw`$I_{s,1}$`,
                  String.raw`47,45 A $\angle-11{,}58^\circ$`,
                  String.raw`46,49 A $\angle0^\circ$`,
                ],
                [String.raw`$\mathrm{THD}_I$`, "56,7 %", "57,9 %"],
                [String.raw`$C$ (100 % de $Q$)`, "—", String.raw`137,8 $\mu$F`],
              ],
            },
          ],
        },
        {
          type: "link",
          href: "/notes/unidad-7",
          label: "Unidad 7: poliarmónicas, potencias y THD",
          hint: "Valor eficaz, P, Q, S, D con tensión senoidal y definición de $\mathrm{THD}_I$.",
        },
        {
          type: "link",
          href: "/notes/unidad-3",
          label: "Unidad 3: corrección del factor de potencia",
          hint: "Cálculo de C a partir de Q de la fundamental.",
        },
        {
          type: "link",
          href: "/labs/poliarmonicas/simulator",
          label: "Simulador de poliarmónicas",
          hint: "Armá la corriente con 3 armónicas y verificá P, Q, S, D y THD.",
        },
      ],
    },

    // ------------------------------------------------------------------
    // EJERCICIO 2
    // ------------------------------------------------------------------
    {
      id: "ej2",
      title: "Ejercicio 2: carga en estrella equilibrada con neutro ideal",
      blocks: [
        {
          type: "box",
          kind: "def",
          title: "Enunciado",
          body: [
            {
              type: "p",
              text: String.raw`Dada una carga en estrella simétrica y equilibrada con neutro ideal, deducir las ecuaciones para el cálculo de $\bar I_R$, $\bar I_S$, $\bar I_T$, $\bar I_N$, $P_{Total}$, $Q_{Total}$, $S_{Total}$. Realizar el esquema fasorial y circuital completo tomando $\bar U_R=|\bar U_R|\,e^{j0}$ (secuencia directa) y carga $\bar Z=f(R;L)$.`,
            },
          ],
        },
        {
          type: "box",
          kind: "note",
          title: "Teoría ya resuelta",
          body: [
            {
              type: "p",
              text: String.raw`Es la pregunta de desarrollo 1 de la hoja de teoría del 2.º parcial, con esquema fasorial: ver el enlace al final de este ejercicio. Aquí van las ecuaciones clave.`,
            },
          ],
        },
        {
          type: "eq",
          tex: String.raw`\bar U_R=U_F\angle0^\circ,\quad \bar U_S=U_F\angle-120^\circ,\quad \bar U_T=U_F\angle120^\circ,\qquad U_L=\sqrt3\,U_F\ \ (\bar U_{RS}=\sqrt3\,U_F\angle30^\circ)`,
        },
        {
          type: "p",
          text: String.raw`Con $\bar Z=R+j\omega L=|Z|\angle\varphi$, $\varphi=\arctan(\omega L/R)$:`,
        },
        {
          type: "eq",
          tex: String.raw`\bar I_R=\frac{U_F}{|Z|}\angle-\varphi\quad;\quad \bar I_S=\frac{U_F}{|Z|}\angle(-120^\circ-\varphi)\quad;\quad \bar I_T=\frac{U_F}{|Z|}\angle(120^\circ-\varphi)\quad;\quad \bar I_N=\bar I_R+\bar I_S+\bar I_T=0`,
        },
        {
          type: "eq",
          tex: String.raw`P_T=3U_FI_F\cos\varphi=\sqrt3\,U_LI_L\cos\varphi\qquad Q_T=\sqrt3\,U_LI_L\sin\varphi\qquad S_T=\sqrt3\,U_LI_L=\sqrt{P_T^2+Q_T^2}`,
        },
        {
          type: "p",
          text: String.raw`En el fasorial, las tres corrientes están atrasadas el mismo ángulo $\varphi$ de su tensión de fase, forman una estrella equilibrada y su suma, $\bar I_N$, es nula (por eso el neutro ideal no conduce corriente).`,
        },
        {
          type: "link",
          href: "/exams/teoria-2p-estrella",
          label: "Teoría del 2.º parcial: carga en estrella equilibrada",
          hint: "Deducción completa con fasorial.",
        },
      ],
    },

    // ------------------------------------------------------------------
    // EJERCICIO 3
    // ------------------------------------------------------------------
    {
      id: "ej3",
      title: "Ejercicio 3: método de Aron",
      blocks: [
        {
          type: "box",
          kind: "def",
          title: "Enunciado",
          body: [
            {
              type: "p",
              text: String.raw`Método de Aron. Demostrar que la suma de ambos vatímetros resulta la potencia total. Realizar el fasorial completo de $\bar U$ e $\bar I$ adoptando $\bar U_R=|\bar U_R|\,e^{j0}$ (secuencia directa) y siendo "S" la fase común a ambos vatímetros. Suponer carga $\bar Z=f(R;L)$. Análisis y obtención de $P_{Total}$ y $Q_{Total}$ para el caso de generador perfecto y carga simétrica.`,
            },
          ],
        },
        {
          type: "box",
          kind: "note",
          title: "Teoría ya resuelta",
          body: [
            {
              type: "p",
              text: String.raw`Es la pregunta de desarrollo 2 de la hoja de teoría del 2.º parcial: ver el enlace al final de este ejercicio. Aquí van las ecuaciones clave.`,
            },
          ],
        },
        {
          type: "h3",
          text: "Demostración",
        },
        {
          type: "p",
          text: String.raw`Con la fase "S" común, $W_1=\mathrm{Re}\{\bar U_{RS}\bar I_R^{*}\}$ y $W_2=\mathrm{Re}\{\bar U_{TS}\bar I_T^{*}\}$, con $\bar U_{RS}=\bar U_R-\bar U_S$ y $\bar U_{TS}=\bar U_T-\bar U_S$. Sin hilo de neutro, $\bar I_R+\bar I_S+\bar I_T=0$, y entonces:`,
        },
        {
          type: "eq",
          tex: String.raw`W_1+W_2=\bar U_R\bar I_R+\bar U_T\bar I_T-\bar U_S(\bar I_R+\bar I_T)=\bar U_R\bar I_R+\bar U_S\bar I_S+\bar U_T\bar I_T=P_R+P_S+P_T=P_{Total}`,
        },
        {
          type: "p",
          text: String.raw`(escritos los productos de forma abreviada, con la parte real del producto con el conjugado). Vale para cualquier carga trifilar, simétrica o no.`,
        },
        {
          type: "h3",
          text: "Fasorial, generador perfecto y carga simétrica",
        },
        {
          type: "p",
          text: String.raw`Secuencia directa, $\bar U_{RS}=\sqrt3\,U\angle30^\circ$, $\bar U_{TS}=\sqrt3\,U\angle90^\circ$, $\bar I_R=I\angle-\varphi$, $\bar I_T=I\angle(120^\circ-\varphi)$. Los ángulos entre tensión y corriente de cada vatímetro son $\theta_1=30^\circ+\varphi$ y $\theta_2=30^\circ-\varphi$ en valor absoluto:`,
        },
        {
          type: "eq",
          tex: String.raw`W_1=U_LI_L\cos(30^\circ+\varphi)\qquad W_2=U_LI_L\cos(30^\circ-\varphi)`,
        },
        {
          type: "eq",
          tex: String.raw`P_T=W_1+W_2=\sqrt3\,U_LI_L\cos\varphi\qquad Q_T=\sqrt3\,(W_2-W_1)=\sqrt3\,U_LI_L\sin\varphi\qquad \tan\varphi=\sqrt3\,\frac{W_2-W_1}{W_2+W_1}`,
        },
        {
          type: "p",
          text: String.raw`Con carga inductiva, $W_2>W_1$, y si $\varphi>60^\circ$, $W_1$ marca negativo. $Q_T$ resulta de la diferencia, con la fase "S" común y secuencia directa.`,
        },
        {
          type: "link",
          href: "/exams/teoria-2p-aron",
          label: "Teoría del 2.º parcial: método de Aron",
          hint: "Demostración y fasorial con los ángulos de cada vatímetro.",
        },
      ],
    },
  ],
};
