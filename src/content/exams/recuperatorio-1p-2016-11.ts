import type { Doc } from "../apuntes/types";

export const doc: Doc = {
  slug: "recuperatorio-1p-2016-11",
  title: "Recuperatorio 1P 2016 (17/11/2016)",
  summary:
    "Recuperatorio del primer parcial (Unidades 1 a 5): frecuencia de resonancia exacta de un circuito de sintonía (bobina real en paralelo con un capacitor, alimentado con fuente de corriente), autoinductancia con su definición, $L_1$ y reluctancia $R_e$, y determinación de los puntos homólogos con corriente continua y alterna.",
  sources: [
    "Recuperatorio Primer Parcial Electrotecnia I (17/11/2016), foto del enunciado",
  ],
  sections: [
    {
      id: "ej1",
      title: "Ejercicio 1 — Frecuencia de resonancia del circuito de sintonía",
      blocks: [
        {
          type: "box",
          kind: "def",
          title: "Enunciado",
          body: [
            {
              type: "p",
              text: String.raw`Calcule la frecuencia de resonancia del siguiente circuito de sintonía:`,
            },
            {
              type: "fig",
              src: "/exams/recuperatorio-1p-2016-11/circuito-1.svg",
              alt: "Fuente de corriente I = 1 A que alimenta dos ramas en paralelo: una con R en serie con L (corriente I_R) y otra con el capacitor C (corriente I_C). L = 25 Hy, C = 4 microfaradios, R = 10 ohm.",
              caption: String.raw`Circuito del enunciado (redibujado en SVG): fuente ideal de corriente $I=1\ \mathrm{A}$ sobre una bobina real $(R,L)$ en paralelo con $C$.`,
            },
            {
              type: "p",
              text: String.raw`Datos: $L=25\ \mathrm{Hy}$, $C=4\ \mu\mathrm{F}$, $R=10\ \Omega$.`,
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
                String.raw`**Definición de resonancia.** Se usa la de la cátedra (Unidad 4): la fase que ve la fuente es cero, es decir, $\bar Y$ (o $\bar Z$) real pura y $\bar U$ en fase con $\bar I$. En un circuito de dos ramas no coincide exactamente con el máximo de $|\bar Z|$ ni con $\omega=1/\sqrt{LC}$; con estos datos las diferencias son ínfimas (se calculan abajo).`,
                String.raw`**$L$ en henrios.** La foto dice "$L=25\ \mathrm{Hy}$" (Hy = henry, notación de la cátedra); se toma literalmente 25 henrios, no 25 mH. Con esos valores las magnitudes de resonancia (tensión de cientos de kV, corrientes de rama de 250 A) son poco realistas, pero no cambian el planteo ni la frecuencia.`,
                String.raw`**Resistencia sólo en la rama de la bobina.** $R$ está en serie con $L$ (resistencia de pérdidas de la bobina); el capacitor es ideal. La fuente de corriente impone $I=1\ \mathrm{A}$ y las corrientes $I_R$ (rama $R$–$L$) e $I_C$ son las de cada rama, con los sentidos indicados.`,
              ],
            },
          ],
        },
        { type: "h3", text: "Planteo: admitancia de las dos ramas" },
        {
          type: "p",
          text: String.raw`Con la fuente de corriente, la tensión es $\bar U=\bar I/\bar Y$ y la condición de resonancia es $\operatorname{Im}\bar Y=0$ (Unidad 4, circuito tanque). La admitancia de la rama $R$–$L$ y la del capacitor se suman:`,
        },
        {
          type: "eq",
          tex: String.raw`\bar Y=\frac{1}{R+j\omega L}+j\omega C=\frac{R}{R^{2}+(\omega L)^{2}}-j\left[\frac{\omega L}{R^{2}+(\omega L)^{2}}-\omega C\right]`,
        },
        {
          type: "eq",
          tex: String.raw`\operatorname{Im}\bar Y=0\;\Rightarrow\;\frac{\omega_0 L}{R^{2}+(\omega_0 L)^{2}}=\omega_0 C\;\Rightarrow\;R^{2}+(\omega_0 L)^{2}=\frac{L}{C}`,
        },
        {
          type: "eq",
          tex: String.raw`\boxed{\;\omega_0^{2}=\frac{1}{LC}-\frac{R^{2}}{L^{2}}\;}\qquad f_0=\frac{1}{2\pi\sqrt{LC}}\sqrt{1-R^{2}\,\frac{C}{L}}`,
        },
        {
          type: "p",
          text: String.raw`**Condición de existencia:** $R<\sqrt{L/C}=\sqrt{25/(4\cdot10^{-6})}=2500\ \Omega$. Como $R=10\ \Omega$, el circuito resuena.`,
        },
        { type: "h3", text: "Resultado" },
        {
          type: "eq",
          tex: String.raw`\frac{1}{LC}=\frac{1}{25\cdot4\cdot10^{-6}}=10\,000\ \mathrm{rad^2/s^2}\qquad\frac{R^{2}}{L^{2}}=\frac{100}{625}=0{,}16\ \mathrm{rad^2/s^2}`,
        },
        {
          type: "eq",
          tex: String.raw`\omega_0=\sqrt{10\,000-0{,}16}=\sqrt{9999{,}84}\simeq99{,}9992\ \mathrm{rad/s}\;\Rightarrow\;\boxed{f_0=\frac{\omega_0}{2\pi}\simeq15{,}9154\ \mathrm{Hz}}`,
        },
        {
          type: "p",
          text: String.raw`**Aproximación.** El factor de corrección es $R^{2}C/L=1{,}6\cdot10^{-5}\ll1$, de modo que $\sqrt{1-R^{2}C/L}=0{,}999992$ y se puede despreciar la resistencia de la bobina:`,
        },
        {
          type: "eq",
          tex: String.raw`\omega_0\simeq\frac{1}{\sqrt{LC}}=100\ \mathrm{rad/s}\qquad f_0\simeq\frac{1}{2\pi\sqrt{LC}}=15{,}9155\ \mathrm{Hz}`,
        },
        {
          type: "p",
          text: String.raw`La diferencia es de $0{,}0001\ \mathrm{Hz}$ (error relativo $8\cdot10^{-6}$): para estos valores ambas respuestas son equivalentes. La aproximación sólo deja de ser válida cuando $R$ se acerca a $\sqrt{L/C}$, es decir, cuando la bobina es muy mala ($Q$ bajo).`,
        },
        { type: "h3", text: "Comportamiento en resonancia" },
        {
          type: "ul",
          items: [
            String.raw`Impedancia vista por la fuente (resistiva pura): $\bar Z_0=\dfrac{1}{\operatorname{Re}\bar Y}=\dfrac{R^{2}+\omega_0^{2}L^{2}}{R}=\dfrac{L}{RC}=\dfrac{25}{10\cdot4\cdot10^{-6}}=625\ \mathrm{k\Omega}$ (**alta impedancia**, tensión máxima con fuente de corriente).`,
            String.raw`Tensión: $U_0=I\,Z_0=625\ \mathrm{kV}$ en fase con $I$ (valor poco realista, consecuencia de los datos).`,
            String.raw`Corrientes de rama: $|\bar I_C|=\omega_0 C\,U_0\simeq250{,}0\ \mathrm{A}$ (adelanta $90^\circ$ a $\bar U$) y $|\bar I_R|=U_0/\sqrt{R^{2}+\omega_0^{2}L^{2}}\simeq250{,}0\ \mathrm{A}$ (atrasa $89{,}77^\circ$). Su suma fasorial da $\bar I=1\ \mathrm{A}$: las componentes reactivas se cancelan y queda la parte activa de la rama $R$–$L$.`,
            String.raw`Factor de mérito $Q=\dfrac{\omega_0 L}{R}\simeq250$: la corriente que circula entre $L$ y $C$ es $Q$ veces la de la fuente (**sobrecorriente**), característica del circuito tanque.`,
          ],
        },
        {
          type: "box",
          kind: "example",
          title: "Resultados",
          body: [
            {
              type: "table",
              head: ["Magnitud", "Exacto", "Aproximado ($R\\approx0$)"],
              rows: [
                [
                  String.raw`$\omega_0$`,
                  String.raw`$99{,}9992\ \mathrm{rad/s}$`,
                  String.raw`$100\ \mathrm{rad/s}$`,
                ],
                [
                  String.raw`$f_0$`,
                  String.raw`$15{,}9154\ \mathrm{Hz}$`,
                  String.raw`$15{,}9155\ \mathrm{Hz}$`,
                ],
                [
                  String.raw`$Z_0=L/(RC)$`,
                  String.raw`$625\ \mathrm{k\Omega}$`,
                  "—",
                ],
                [
                  String.raw`$Q$, $I_C$, $I_R$`,
                  String.raw`$250$, $250\ \mathrm{A}$, $250\ \mathrm{A}$`,
                  "—",
                ],
              ],
            },
          ],
        },
        {
          type: "p",
          text: String.raw`(Los valores se verificaron numéricamente: $\operatorname{Im}\bar Y(\omega_0)=0$ y $\bar I_R+\bar I_C=1\angle0^\circ\ \mathrm{A}$.)`,
        },
        {
          type: "link",
          href: "/notes/unidad-4",
          label: "Unidad 4: resonancia paralelo de dos ramas (circuito tanque)",
          hint: "$\\omega_0^{2}=1/(LC)-R^{2}/L^{2}$ y condición de existencia $R<\\sqrt{L/C}$",
        },
        {
          type: "link",
          href: "/simulators/ac",
          label: "Simulador RLC paralelo",
          hint: "Variá $R$, $L$ y $C$ y mirá el desplazamiento de la resonancia",
        },
      ],
    },
    {
      id: "ej2",
      title: "Ejercicio 2 — Autoinductancia: definición, $L_1$ y $R_e$",
      blocks: [
        {
          type: "box",
          kind: "def",
          title: "Enunciado",
          body: [
            {
              type: "p",
              text: String.raw`Autoinductancia. Definición, obtención de «$L_1$» y «$R_e$».`,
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
                String.raw`La foto muestra «$R_e$» con un subíndice pequeño y borroso. Se interpreta como la **reluctancia** del circuito magnético, $R_e$ (la notación de los apuntes de la Unidad 5, $L_1=N_1^{2}/R_e$), no como una resistencia eléctrica.`,
                String.raw`«Obtención» se entiende como deducir las expresiones de $L_1$ y de $R_e$ a partir de las leyes de Ampère y Faraday, para una bobina de $N_1$ espiras sobre un núcleo de longitud media $l$ y sección $S$, y se agrega cómo se las mide.`,
              ],
            },
          ],
        },
        { type: "h3", text: "Definición" },
        {
          type: "p",
          text: String.raw`Cuando la corriente $i_1$ de una bobina varía, el flujo que ella misma produce y concatena varía y, por la ley de Faraday–Lenz, induce en la propia bobina una f.e.m. que se opone a la variación (**autoinducción**). La **autoinductancia** (o inductancia propia) es la constante que relaciona el flujo concatenado (enlaces de flujo) con la corriente que lo produce:`,
        },
        {
          type: "eq",
          tex: String.raw`L_1=\frac{N_1\,\phi_1}{i_1}\ \ [\mathrm{Hy}=\mathrm{Wb/A}]\qquad e_1=\frac{d(N_1\phi_1)}{dt}=L_1\frac{di_1}{dt}`,
        },
        {
          type: "p",
          text: String.raw`Para un medio lineal (aire, o hierro sin saturar) $L_1$ es constante y depende sólo de la geometría y del material, no de la corriente.`,
        },
        { type: "h3", text: "Obtención de $L_1$ y de $R_e$" },
        {
          type: "p",
          text: String.raw`Con el circuito magnético cerrado, flujo uniforme y sin dispersión, la ley de Ampère a lo largo de la línea media da $H\,l=N_1 i_1$. Con $B=\mu H$ y $\phi_1=B\,S$:`,
        },
        {
          type: "eq",
          tex: String.raw`\phi_1=\mu\,\frac{N_1\,i_1}{l}\,S=\frac{N_1\,i_1}{\dfrac{l}{\mu S}}`,
        },
        {
          type: "p",
          text: String.raw`Reemplazando en la definición se obtiene la inductancia en función de los datos constructivos, y queda definida la **reluctancia**:`,
        },
        {
          type: "eq",
          tex: String.raw`\boxed{L_1=\frac{N_1^{2}}{R_e}}\qquad\text{con}\qquad \boxed{R_e=\frac{l}{\mu\,S}=\frac{l}{\mu_0\mu_r\,S}}\ \ [\mathrm{Hy^{-1}}]`,
        },
        {
          type: "p",
          text: String.raw`$R_e$ es el análogo magnético de la resistencia (ley de Hopkinson: $N_1 i_1=R_e\,\phi_1$, fuerza magnetomotriz $=R_e\cdot$ flujo): crece con la longitud del camino y disminuye con la sección y la permeabilidad $\mu=\mu_0\mu_r$ del núcleo. Por eso $L_1$ crece con $N_1^{2}$ y con $\mu_r$ (núcleo de hierro) y se reduce con un entrehierro, que aumenta $R_e$. Para una segunda bobina sobre el mismo núcleo, $L_2=N_2^{2}/R_e$ y $M=N_1N_2/R_e=k\sqrt{L_1L_2}$.`,
        },
        { type: "h3", text: "Cómo se determina en la práctica" },
        {
          type: "ul",
          items: [
            String.raw`Con **continua** se mide $R_1=U_{cc}/I_{cc}$ (la inductancia no interviene en régimen permanente).`,
            String.raw`Con **alterna** (tensión $U$, corriente $I$, potencia $P$ de un vatímetro): $Z_1=U/I$, $R_1=P/I^{2}$ y $X_1=\sqrt{Z_1^{2}-R_1^{2}}$, de donde $L_1=X_1/\omega$. Con $L_1$ conocida y los datos constructivos, $R_e=N_1^{2}/L_1$.`,
          ],
        },
        {
          type: "link",
          href: "/notes/unidad-5",
          label: "Unidad 5: autoinductancia e inductancia mutua",
          hint: "Deducción completa de $L_1=N_1^{2}/R_e$, $M$ y el coeficiente de acoplamiento $k$",
        },
        {
          type: "link",
          href: "/simulators/magnetic",
          label: "Simulador de acoplamiento magnético",
        },
      ],
    },
    {
      id: "ej3",
      title: "Ejercicio 3 — Puntos homólogos con continua y con alterna",
      blocks: [
        {
          type: "box",
          kind: "def",
          title: "Enunciado",
          body: [
            {
              type: "p",
              text: String.raw`Determinación de los puntos homólogos con corriente continua y con corriente alterna (utilizando amperímetro). Conceptos, circuitos y explicación de los métodos.`,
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
                String.raw`El enunciado dice «utilizando amperímetro» (la palabra queda cortada al final del renglón): se desarrolla el método con un amperímetro y, al final, se menciona brevemente la variante con voltímetros.`,
                String.raw`Para los circuitos se usa la notación de la cátedra: primario $U$–$V$, secundario $u$–$v$.`,
              ],
            },
          ],
        },
        { type: "h3", text: "Concepto" },
        {
          type: "p",
          text: String.raw`Los **puntos homólogos** (terminales correspondientes, marcados con un punto) son los terminales de dos bobinas acopladas que tienen **igual polaridad instantánea**: si una corriente entra por el terminal marcado de una bobina, la f.e.m. de mutua inducida en la otra es positiva en su terminal marcado. Indican cómo están arrolladas las bobinas entre sí y fijan el **signo** del término $\pm M$ en las ecuaciones de malla ($u_1=R_1i_1+L_1\,di_1/dt\pm M\,di_2/dt$). Como no se ven desde afuera, se determinan con ensayos.`,
        },
        { type: "h3", text: "1. Con corriente continua" },
        {
          type: "fig",
          src: "/exams/recuperatorio-1p-2016-11/circuito-2.svg",
          alt: "Batería E con llave L y resistencia R conectada al primario U-V de dos bobinas acopladas; el secundario u-v está conectado a un galvanómetro G con su borne positivo en el terminal u. Puntos homólogos marcados junto a U y u.",
          caption: String.raw`Ensayo con continua. Se cierra la llave $L$ con $E$ (+) en $U$ y el galvanómetro con su borne (+) en $u$; si la aguja deflecta en sentido positivo, $U$ y $u$ son homólogos (como se marcó).`,
        },
        {
          type: "p",
          text: String.raw`Se conecta una batería $E$ al primario (con una resistencia $R$ limitadora y una llave $L$) y un galvanómetro de cero central al secundario, con polaridad conocida. Al **cerrar** la llave la corriente primaria pasa de $0$ a $E/R_1$: durante el transitorio $di_1/dt>0$, el flujo varía y en el secundario se induce $e_2=M\,di_1/dt$ (ley de Lenz: el flujo inducido se opone al creciente). En régimen permanente $di_1/dt=0$ y la aguja vuelve a cero; al **abrir**, la deflexión es opuesta.`,
        },
        {
          type: "ul",
          items: [
            String.raw`Si al cerrar, la aguja deflecta en sentido **positivo** (el borne $+$ del galvanómetro conectado a $u$), $u$ es positivo respecto de $v$ mientras $U$ es positivo respecto de $V$: **$U$ y $u$ son homólogos** (y $V$ con $v$).`,
            String.raw`Si deflecta en sentido **negativo**, los homólogos son $U$ y $v$ (y $V$ con $u$).`,
          ],
        },
        {
          type: "p",
          text: String.raw`Conviene observar al cerrar (o interpretar con cuidado al abrir, donde $|di/dt|$ es mayor pero de signo opuesto) y usar un galvanómetro con protección, porque el pico inducido puede ser grande.`,
        },
        { type: "h3", text: "2. Con corriente alterna (amperímetro)" },
        {
          type: "fig",
          src: "/exams/recuperatorio-1p-2016-11/circuito-3.svg",
          alt: "Dos conexiones en serie de las bobinas con una fuente alterna, un voltímetro en paralelo y un amperímetro en serie: en la conexión I un puente une V con v, en la II un puente une V con u.",
          caption: String.raw`Ensayo en alterna con amperímetro: se alimenta el primario a tensión reducida y constante, y se une un terminal del primario con uno del secundario, primero $V$–$v$ (I) y luego $V$–$u$ (II).`,
        },
        {
          type: "p",
          text: String.raw`Se alimenta el primario con una tensión alterna **reducida** $U$ (la misma en ambos ensayos, controlada con el voltímetro) a través de un amperímetro. Como los bobinados quedan en serie, la corriente depende de la impedancia total. Con una conexión se suman los flujos (**serie aditiva**, flujos que se refuerzan) y con la otra se restan (**serie sustractiva**):`,
        },
        {
          type: "eq",
          tex: String.raw`X_{ad}=X_{L1}+X_{L2}+2X_M\qquad X_{sus}=X_{L1}+X_{L2}-2X_M\qquad I=\frac{U}{\sqrt{(R_1+R_2)^{2}+X^{2}}}`,
        },
        {
          type: "p",
          text: String.raw`**La conexión de mayor reactancia (aditiva) da la menor corriente.** Se mide $A_I$ (puente $V$–$v$) y $A_{II}$ (puente $V$–$u$) y se comparan:`,
        },
        {
          type: "ul",
          items: [
            String.raw`Si $A_{II}>A_I$: la conexión II es la sustractiva. En ella la corriente recorre ambas bobinas de modo que entra por el terminal marcado de una y sale por el marcado de la otra: los terminales **unidos por el puente en II** ($V$ y $u$) son **homólogos** (y por lo tanto $U$ y $v$ también).`,
            String.raw`Si $A_I>A_{II}$: la sustractiva es la I y los homólogos son los unidos en ella, $V$ y $v$ (y $U$ con $u$).`,
          ],
        },
        {
          type: "p",
          text: String.raw`Regla práctica: **los terminales que unen las bobinas en la conexión de mayor corriente son homólogos**. En la aditiva el puente une un terminal marcado con uno no marcado (el flujo del secundario se suma al del primario).`,
        },
        {
          type: "box",
          kind: "note",
          title: "Precauciones y variante",
          body: [
            {
              type: "ul",
              items: [
                String.raw`Usar tensión reducida y un amperímetro con margen: en la conexión sustractiva $X_{L1}+X_{L2}-2X_M$ puede ser muy chica (con $k\to1$, casi nula) y la corriente queda limitada sólo por las resistencias de las bobinas.`,
                String.raw`Variante con voltímetros: con el puente entre un terminal de cada bobina, el voltímetro $V_3$ entre los terminales libres mide $V_1+V_2$ (conexión aditiva) o $|V_1-V_2|$ (sustractiva); se comparan las dos conexiones y la **mayor** lectura es la aditiva.`,
              ],
            },
          ],
        },
        {
          type: "link",
          href: "/notes/unidad-5",
          label: "Unidad 5: determinación de puntos homólogos",
          hint: "Los dos ensayos (continua y alterna con amperímetro o con tres voltímetros) desarrollados",
        },
        {
          type: "link",
          href: "/labs/circuitos-acoplados",
          label: "Laboratorio: circuitos acoplados (TP2)",
          hint: "Determinación de puntos homólogos sobre un transformador real",
        },
      ],
    },
  ],
};
