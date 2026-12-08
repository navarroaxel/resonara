import type { Doc } from "../apuntes/types";

export const doc: Doc = {
  slug: "parcial-2022",
  title: "2P 2022 (17/11/2022)",
  summary: String.raw`Dos ejercicios resueltos del segundo parcial de Electrotecnia I: un circuito monofásico con carga alineal y vatímetros (valores eficaces, potencias y corriente de neutro con cargas idénticas en las tres fases) y la corrección del factor de potencia de una industria trifilar medida con la conexión Aron.`,
  sources: ["Parcial Electrotecnia I (17/11/2022), fotos del enunciado"],
  sections: [
    {
      id: "ej1",
      title: "Ejercicio 1 — Carga alineal, instrumentos y neutro",
      blocks: [
        {
          type: "box",
          kind: "def",
          title: "Enunciado",
          body: [
            {
              type: "p",
              text: String.raw`Dado el circuito de la figura, con $u_R(t)=311\,\mathrm{sen}(\omega_1 t)$ y $f_1=50\ \mathrm{Hz}$. En la rama 1 hay $R_1=10\ \Omega$ en serie con $X_{L1}=17{,}32\ \Omega$. En la rama 2 hay conectado un transformador en vacío, donde:`,
            },
            {
              type: "eq",
              tex: String.raw`i_2(t)=15{,}56\,\mathrm{sen}(314\,t+270^\circ)+6{,}22\,\mathrm{sen}(942\,t-60^\circ)+1{,}55\,\mathrm{sen}(1570\,t)`,
            },
            {
              type: "p",
              text: String.raw`En la rama 3 hay una impedancia alineal, donde:`,
            },
            {
              type: "eq",
              tex: String.raw`i_3(t)=42{,}42\,\mathrm{sen}(314\,t)+35{,}55\,\mathrm{sen}(628\,t-30^\circ)+14{,}142\,\mathrm{sen}(942\,t+60^\circ)`,
            },
            { type: "p", text: "Calcular:" },
            {
              type: "ol",
              items: [
                String.raw`$I_{R(RMS)}$, $I_{N(RMS)}$, $A_{1(RMS)}$, $A_{2(RMS)}$, $A_{3(RMS)}$.`,
                String.raw`$W_1$, $W_2$, $W_3$, $W_T$.`,
                String.raw`Si en las fases (S) y (T) restantes tenemos las mismas cargas conectadas (cargas idénticas), calcular la corriente por el neutro $I_{N(RMS)}$.`,
              ],
            },
          ],
        },
        {
          type: "fig",
          src: "/exams/p2022/circuito-1.svg",
          alt: "Circuito monofásico fase R-neutro con amperímetros, un vatímetro de entrada y tres ramas: R-L, transformador en vacío e impedancia alineal, cada una con su vatímetro y su amperímetro",
          caption: String.raw`Circuito del ejercicio 1 (redibujado en SVG a partir del enunciado).`,
        },
        {
          type: "box",
          kind: "warn",
          title: "Interpretación del enunciado",
          body: [
            {
              type: "ul",
              items: [
                String.raw`**Vatímetros.** El vatímetro de entrada (amperométrica en serie con la fuente, voltimétrica entre la línea y el neutro) mide la potencia entregada por la fuente: lo llamo $W_T$ (en el dibujo lleva escrito "$W_1$", pero el enunciado pide $W_T$ y el único otro $W_1$ es el de la rama 1). Los vatímetros de rama miden la potencia de cada rama: $W_1$, $W_2$ y $W_3$ (en el dibujo, el de la rama 3 figura como "$W_3$"). Debe cumplirse $W_T=W_1+W_2+W_3$.`,
                String.raw`**Amperímetros.** $I_R$ e $I_N$ son los amperímetros de la línea de ida y de la de retorno; $A_1$, $A_2$ y $A_3$ miden cada rama.`,
                String.raw`**Referencias.** $u_R(t)$ tiene fase $0^\circ$ y las corrientes están referidas a la misma referencia. La tensión es **senoidal pura** (fuente perfecta), de modo que sólo la fundamental produce potencia activa o reactiva (u7, "Potencias con tensión senoidal y corriente deformada").`,
                String.raw`**Transformador en vacío.** Se usan sólo los datos del enunciado (las corrientes). La fundamental de $i_2$ tiene fase $270^\circ\equiv-90^\circ$: $\mathrm{sen}(\omega t+270^\circ)=-\cos\omega t$, es decir, está **retrasada $90^\circ$** respecto de la tensión. Resulta $\cos\varphi_{12}=0$: sin pérdidas en el hierro en el modelo dado, $W_2=0$.`,
                String.raw`**Convención.** Todos los valores eficaces se calculan con $U=311/\sqrt2=219{,}9\ \mathrm{V}$ (no $220\ \mathrm{V}$ exactos).`,
              ],
            },
          ],
        },
        { type: "h3", text: "Teoría usada" },
        {
          type: "box",
          kind: "thm",
          body: [
            {
              type: "ul",
              items: [
                String.raw`Valor eficaz de una corriente poliarmónica: $I=\sqrt{\sum_n I_n^2}$, con $I_n=\hat I_n/\sqrt2$.`,
                String.raw`Potencia activa: $P=\sum_n U_nI_n\cos\varphi_n$. Con tensión senoidal sólo sobrevive $n=1$: $P=U_1I_1\cos\varphi_1$ y $Q=U_1I_1\sin\varphi_1$.`,
                String.raw`Aparente y deformación: $S=U\,I_{ef}$, $\;D=\sqrt{S^2-P^2-Q^2}$, $\;\lambda=P/S$.`,
                String.raw`Superposición: las corrientes de armónicas **distintas** se suman en el dominio del tiempo; las de **igual** orden se suman como fasores.`,
                String.raw`Neutro con cargas idénticas en las tres fases: sólo quedan las armónicas homopolares ($n=3,9,\dots$), que se suman algebraicamente: $I_N=3\sqrt{\sum I_{(6k+3)}^2}$.`,
              ],
            },
          ],
        },
        { type: "h3", text: "Inciso a) Valores eficaces" },
        {
          type: "p",
          text: String.raw`**Tensión.** $U=\dfrac{311}{\sqrt2}=219{,}9\ \mathrm{V}$.`,
        },
        {
          type: "p",
          text: String.raw`**Rama 1** (lineal, senoidal). $\underline Z_1=10+j17{,}32=20\,\angle60^\circ\ \Omega$:`,
        },
        {
          type: "eq",
          tex: String.raw`I_1=\frac{U}{|\underline Z_1|}=\frac{219{,}9}{20}=10{,}996\approx 11{,}00\ \mathrm{A}\qquad\varphi_{11}=60^\circ\ \text{(atraso)}\quad\Rightarrow\quad i_1(t)=15{,}56\,\mathrm{sen}(314t-60^\circ)`,
        },
        {
          type: "p",
          text: String.raw`**Rama 2.** Valores eficaces de cada armónica $I_n=\hat I_n/\sqrt2$: $I_{12}=11{,}00$, $I_{32}=4{,}398$ e $I_{52}=1{,}096\ \mathrm{A}$.`,
        },
        {
          type: "eq",
          tex: String.raw`A_2=\sqrt{11{,}00^2+4{,}398^2+1{,}096^2}=11{,}90\ \mathrm{A}`,
        },
        {
          type: "p",
          text: String.raw`**Rama 3.** $I_{13}=42{,}42/\sqrt2=30{,}00$, $I_{23}=35{,}55/\sqrt2=25{,}14$ e $I_{33}=14{,}142/\sqrt2=10{,}00\ \mathrm{A}$.`,
        },
        {
          type: "eq",
          tex: String.raw`A_3=\sqrt{30{,}00^2+25{,}14^2+10{,}00^2}=40{,}39\ \mathrm{A}`,
        },
        {
          type: "p",
          text: String.raw`**Corriente de línea.** Por Kirchhoff, $i_R(t)=i_1(t)+i_2(t)+i_3(t)$, que no es la suma de los valores eficaces. Se suman **fasores por armónica** (valores pico, referencia seno):`,
        },
        {
          type: "table",
          head: [
            "Armónica",
            "Rama 1",
            "Rama 2",
            "Rama 3",
            String.raw`Suma $\hat I_n$`,
            String.raw`$I_{nR}$ (eficaz)`,
          ],
          rows: [
            [
              "$n=1$ (50 Hz)",
              String.raw`$15{,}56\angle{-60^\circ}$`,
              String.raw`$15{,}56\angle270^\circ$`,
              String.raw`$42{,}42\angle0^\circ$`,
              String.raw`$57{,}99\angle{-30{,}04^\circ}$`,
              "41,00 A",
            ],
            [
              "$n=2$ (100 Hz)",
              "—",
              "—",
              String.raw`$35{,}55\angle{-30^\circ}$`,
              String.raw`$35{,}55\angle{-30^\circ}$`,
              "25,14 A",
            ],
            [
              "$n=3$ (150 Hz)",
              "—",
              String.raw`$6{,}22\angle{-60^\circ}$`,
              String.raw`$14{,}142\angle60^\circ$`,
              String.raw`$12{,}28\angle33{,}97^\circ$`,
              "8,681 A",
            ],
            [
              "$n=5$ (250 Hz)",
              "—",
              String.raw`$1{,}55\angle0^\circ$`,
              "—",
              String.raw`$1{,}55\angle0^\circ$`,
              "1,096 A",
            ],
          ],
          caption: String.raw`Composición armónica de $i_R(t)$. En $n=1$: $(7{,}778-j13{,}47)+(-j15{,}56)+42{,}42=50{,}20-j29{,}03$. En $n=3$: $(3{,}11-j5{,}386)+(7{,}071+j12{,}247)=10{,}18+j6{,}861$.`,
        },
        {
          type: "eq",
          tex: String.raw`I_R=\sqrt{41{,}00^2+25{,}14^2+8{,}681^2+1{,}096^2}=\sqrt{2389}=48{,}88\ \mathrm{A}`,
        },
        {
          type: "p",
          text: String.raw`**Neutro.** En el circuito de una sola fase, la corriente que sale de la fuente por (R) es la que vuelve por (N), con las tres ramas en paralelo entre ambos: $I_N=I_R=48{,}88\ \mathrm{A}$.`,
        },
        { type: "h3", text: "Inciso b) Potencias" },
        {
          type: "p",
          text: String.raw`Con tensión senoidal sólo cuenta la fundamental de cada corriente.`,
        },
        {
          type: "eq",
          tex: String.raw`W_1=R_1I_1^2=10\cdot 10{,}996^2=U\,I_{11}\cos60^\circ\approx 1209\ \mathrm{W}`,
        },
        {
          type: "eq",
          tex: String.raw`W_2=U\,I_{12}\cos(270^\circ)=219{,}9\cdot 11{,}00\cdot 0=0\ \mathrm{W}`,
        },
        {
          type: "eq",
          tex: String.raw`W_3=U\,I_{13}\cos 0^\circ=219{,}9\cdot 30{,}00\cdot 1\approx 6596\ \mathrm{W}`,
        },
        {
          type: "eq",
          tex: String.raw`W_T=W_1+W_2+W_3\approx 7805\ \mathrm{W}`,
        },
        {
          type: "p",
          text: String.raw`**Verificación** con la fundamental de $i_R$: $W_T=U\,I_{1R}\cos\varphi=219{,}9\cdot41{,}00\cdot\cos30{,}04^\circ=7805\ \mathrm{W}$. Coincide, y $\varphi_{1R}=30{,}04^\circ$ (atraso).`,
        },
        {
          type: "p",
          text: String.raw`**Potencias totales vistas por la fuente.** Reactiva: $Q_1=2094$ var (rama 1), $Q_2=U I_{12}\sin90^\circ=2420$ var (la magnetización es inductiva pura) y $Q_3=0$, de modo que $Q_T=4514$ var. Aparente y deformación:`,
        },
        {
          type: "eq",
          tex: String.raw`S=U\,I_R=219{,}9\cdot48{,}88=10{,}75\ \mathrm{kVA}\qquad D=\sqrt{S^2-P^2-Q^2}=\sqrt{10750^2-7805^2-4514^2}=7384\ \mathrm{VAD}\qquad\lambda=\frac{P}{S}=0{,}726`,
        },
        {
          type: "p",
          text: String.raw`El valor de $D$ es grande porque las armónicas de $i_R$ (2.ª, 3.ª y 5.ª) no producen potencia activa pero sí aumentan la corriente y, con ella, $S$.`,
        },
        { type: "h3", text: "Inciso c) Neutro con cargas idénticas en S y T" },
        {
          type: "p",
          text: String.raw`Con tres fases idénticas, las armónicas de orden 1 y 2 (secuencia directa e inversa) suman cero en el neutro. Las de orden múltiplo de 3 están en fase en las tres fases y se suman algebraicamente: $i_N(t)=3\,i_{R,3}(t)+\dots$ Sólo hay $n=3$ en $i_R$ (la $n=9$ no aparece), con eficaz $I_{3R}=8{,}681\ \mathrm{A}$ (suma fasorial de las ramas 2 y 3):`,
        },
        {
          type: "eq",
          tex: String.raw`I_{N(RMS)}=3\,I_{3R}=3\cdot 8{,}681=26{,}04\ \mathrm{A}`,
        },
        {
          type: "p",
          text: String.raw`Notar que $I_N=26{,}04\ \mathrm{A}$ sale de armónicas, mientras que la corriente de fase sigue siendo $I_R=48{,}88\ \mathrm{A}$: el neutro lleva un 53 % de la corriente de fase. La 5.ª armónica es de secuencia inversa y no aporta al neutro.`,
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
                [String.raw`$A_1$`, "11,00 A"],
                [String.raw`$A_2$`, "11,90 A"],
                [String.raw`$A_3$`, "40,39 A"],
                [String.raw`$I_R=I_N$ (una sola fase)`, "48,88 A"],
                [String.raw`$W_1$`, "1209 W"],
                [String.raw`$W_2$`, "0 W"],
                [String.raw`$W_3$`, "6596 W"],
                [String.raw`$W_T$`, "7805 W"],
                [
                  String.raw`$Q_T$; $S$; $D$; $\lambda$`,
                  "4514 var; 10,75 kVA; 7384 VAD; 0,726",
                ],
                [String.raw`$I_N$ con cargas idénticas en R, S, T`, "26,04 A"],
              ],
            },
          ],
        },
        {
          type: "link",
          href: "/notes/unidad-7",
          label: "Unidad 7: Serie de Fourier y régimen poliarmónico",
          hint: "Valor eficaz, potencias $P$, $Q$, $D$ y corriente de neutro con armónicas múltiplos de 3.",
        },
        {
          type: "link",
          href: "/labs/poliarmonicas/simulator",
          label: "Simulador de poliarmónicas",
          hint: "Sumá armónicas y mirá el valor eficaz y las potencias.",
        },
      ],
    },
    {
      id: "ej2",
      title: "Ejercicio 2 — Corrección del factor de potencia con Aron",
      blocks: [
        {
          type: "box",
          kind: "def",
          title: "Enunciado",
          body: [
            {
              type: "p",
              text: String.raw`Una industria toma energía de la red de $3\times380\ \mathrm{V}$ - $50\ \mathrm{Hz}$ a través de una línea trifásica. La carga está formada por:`,
            },
            {
              type: "ul",
              items: [
                "Motores trifásicos conectados en triángulo, que totalizan una potencia de 28 kW con factor de potencia 0,7 en atraso.",
                "Un horno de inducción conectado en estrella que consume 7200 W, con factor de potencia 0,25 inductivo.",
                "Un equipo de calefactores conectados en triángulo que consume 3800 W con factor de potencia igual a 1.",
              ],
            },
            {
              type: "p",
              text: String.raw`Se desea compensar el factor de potencia de la carga total, mediante un banco de capacitores conectados en triángulo, de modo de llevar el valor del factor de potencia a 0,85 en atraso. Para medir la potencia se utilizan vatímetros conectados en conexión Aron, con el punto común en la fase "S". Calcular:`,
            },
            {
              type: "ol",
              items: [
                "La lectura de los vatímetros antes de la compensación.",
                "El valor de los condensadores.",
                "La lectura de los vatímetros después de la compensación.",
                "La corriente por el alimentador antes y después de la compensación.",
              ],
            },
          ],
        },
        {
          type: "fig",
          src: "/exams/p2022/circuito-2.svg",
          alt: "Líneas R, S y T con vatímetros W_RS en la línea R y W_TS en la línea T, voltimétricas a la línea S, y las cargas motor, calefactores y horno en paralelo",
          caption: String.raw`Conexión Aron del ejercicio 2 (redibujado en SVG a partir del enunciado): $W_{RS}$ en la línea R y $W_{TS}$ en la línea T, ambos con la voltimétrica a S.`,
        },
        {
          type: "box",
          kind: "warn",
          title: "Interpretación del enunciado",
          body: [
            {
              type: "ul",
              items: [
                String.raw`**Carga equilibrada.** Las potencias dadas son trifásicas (totales) y se supone la carga equilibrada. Por eso las conexiones triángulo y estrella dan lo mismo en el cálculo de $P$ y $Q$, y valen las fórmulas de Aron para carga simétrica de u6.`,
                String.raw`**Secuencia.** El enunciado no la indica; se adopta **secuencia directa RST** (la usual en la cátedra). Con secuencia inversa se intercambian las lecturas: $W_{RS}\leftrightarrow W_{TS}$.`,
                String.raw`**Instrumentos.** Según la figura, $W_{RS}$ tiene su amperométrica en la línea R ($I_R$) y su voltimétrica entre R y S; $W_{TS}$, en la línea T ($I_T$) y entre T y S. En la notación de u6: $W_{RS}=W_1$ y $W_{TS}=W_3$, con $\theta_1=30^\circ+\varphi$ y $\theta_2=30^\circ-\varphi$.`,
                String.raw`**Tensión y medición.** $380\ \mathrm{V}$ es la tensión de línea, $U_L$. Los vatímetros están aguas arriba de todas las cargas y del banco, por lo que en el inciso C miden la carga ya compensada.`,
              ],
            },
          ],
        },
        {
          type: "h3",
          text: "Inciso A) Lectura de los vatímetros antes de compensar",
        },
        {
          type: "p",
          text: String.raw`**Potencias de cada carga**, con $Q=P\tan\varphi$ y $\varphi=\arccos(\mathrm{fp})$:`,
        },
        {
          type: "table",
          head: ["Carga", "$P$", "fp", "$\\varphi$", "$Q$"],
          rows: [
            ["Motores (Δ)", "28 000 W", "0,7 atraso", "45,57°", "28 566 var"],
            ["Horno (Y)", "7 200 W", "0,25 ind.", "75,52°", "27 885 var"],
            ["Calefactores (Δ)", "3 800 W", "1", "0°", "0 var"],
            ["**Total**", "**39 000 W**", "", "", "**56 451 var**"],
          ],
        },
        {
          type: "eq",
          tex: String.raw`S=\sqrt{P^2+Q^2}=\sqrt{39000^2+56451^2}=68{,}61\ \mathrm{kVA}\qquad\cos\varphi=\frac{P}{S}=0{,}568\quad\Rightarrow\quad\varphi=55{,}36^\circ`,
        },
        {
          type: "eq",
          tex: String.raw`I_L=\frac{S}{\sqrt3\,U_L}=\frac{68\,613}{\sqrt3\cdot380}=104{,}2\ \mathrm{A}`,
        },
        {
          type: "p",
          text: String.raw`**Aron** (u6, carga simétrica): $W_{RS}=U_LI_L\cos(30^\circ+\varphi)$ y $W_{TS}=U_LI_L\cos(30^\circ-\varphi)$, con $U_LI_L=380\cdot104{,}2=39{,}61\ \mathrm{kVA}$:`,
        },
        {
          type: "eq",
          tex: String.raw`W_{RS}=39\,610\cos(85{,}36^\circ)=3204\ \mathrm{W}\qquad W_{TS}=39\,610\cos(-25{,}36^\circ)=35\,796\ \mathrm{W}`,
        },
        {
          type: "p",
          text: String.raw`**Verificación** (u6): $W_{RS}+W_{TS}=39\,000\ \mathrm{W}=P$ y $\sqrt3\,(W_{TS}-W_{RS})=\sqrt3\cdot32\,592=56\,451\ \mathrm{var}=Q$. Ambos signos son positivos porque $\varphi<60^\circ$.`,
        },
        { type: "h3", text: "Inciso B) Capacitores" },
        {
          type: "p",
          text: String.raw`La potencia activa no cambia. Para $\cos\varphi'=0{,}85$ ($\varphi'=31{,}79^\circ$):`,
        },
        {
          type: "eq",
          tex: String.raw`Q'=P\tan\varphi'=39\,000\cdot0{,}6197=24\,170\ \mathrm{var}\qquad Q_C=Q-Q'=56\,451-24\,170=32\,281\ \mathrm{var}`,
        },
        {
          type: "p",
          text: String.raw`El banco en triángulo tiene tres capacitores, cada uno sometido a la tensión de línea, $U_L=380\ \mathrm{V}$:`,
        },
        {
          type: "eq",
          tex: String.raw`Q_C=3\,\omega\,C_\Delta\,U_L^2\quad\Rightarrow\quad C_\Delta=\frac{Q_C}{3\,\omega\,U_L^2}=\frac{32\,281}{3\cdot314{,}16\cdot380^2}=237{,}2\ \mu\mathrm{F}\quad(X_C=13{,}42\ \Omega)`,
        },
        {
          type: "p",
          text: String.raw`**Comentario.** El mismo efecto con un banco en estrella requiere $C_Y=3\,C_\Delta=711{,}6\ \mu\mathrm{F}$ por fase, porque cada capacitor queda a $U_L/\sqrt3$. La corriente de cada capacitor del triángulo es $I_{C}=\omega C_\Delta U_L=28{,}32\ \mathrm{A}$ y la de línea del banco, $\sqrt3\cdot28{,}32=49{,}05\ \mathrm{A}$.`,
        },
        { type: "h3", text: "Inciso C) Lectura de los vatímetros después" },
        {
          type: "eq",
          tex: String.raw`S'=\frac{P}{\cos\varphi'}=\frac{39\,000}{0{,}85}=45{,}88\ \mathrm{kVA}\qquad I_L'=\frac{S'}{\sqrt3\,U_L}=\frac{45\,882}{\sqrt3\cdot380}=69{,}71\ \mathrm{A}`,
        },
        {
          type: "eq",
          tex: String.raw`W_{RS}'=U_LI_L'\cos(30^\circ+31{,}79^\circ)=26\,490\cos61{,}79^\circ=12\,523\ \mathrm{W}`,
        },
        {
          type: "eq",
          tex: String.raw`W_{TS}'=U_LI_L'\cos(30^\circ-31{,}79^\circ)=26\,490\cos(-1{,}79^\circ)=26\,477\ \mathrm{W}`,
        },
        {
          type: "p",
          text: String.raw`Verificación: $W_{RS}'+W_{TS}'=39\,000\ \mathrm{W}$ y $\sqrt3\,(26\,477-12\,523)=24\,170\ \mathrm{var}=Q'$. Se observa que las lecturas se acercan entre sí (con $\varphi=30^\circ$ serían iguales).`,
        },
        { type: "h3", text: "Inciso D) Corriente por el alimentador" },
        {
          type: "p",
          text: String.raw`Ya calculada en los incisos anteriores: la corriente de línea baja de $104{,}2\ \mathrm{A}$ a $69{,}71\ \mathrm{A}$ (un 33 % menos), y el alimentador queda con holgura para más carga o con menores pérdidas $I^2R$.`,
        },
        {
          type: "box",
          kind: "example",
          title: "Resultados del ejercicio 2",
          body: [
            {
              type: "table",
              head: ["Magnitud", "Antes", "Después"],
              rows: [
                [String.raw`$P$`, "39,00 kW", "39,00 kW"],
                [String.raw`$Q$`, "56,45 kvar", "24,17 kvar"],
                [String.raw`$S$`, "68,61 kVA", "45,88 kVA"],
                [
                  String.raw`$\cos\varphi$ ; $\varphi$`,
                  "0,568 ; 55,36°",
                  "0,85 ; 31,79°",
                ],
                [String.raw`$I_L$ (alimentador)`, "104,2 A", "69,71 A"],
                [String.raw`$W_{RS}$`, "3204 W", "12 523 W"],
                [String.raw`$W_{TS}$`, "35 796 W", "26 477 W"],
                [
                  String.raw`$Q_C$ ; $C_\Delta$ ; $C_Y$`,
                  "—",
                  "32,28 kvar ; 237,2 µF ; 711,6 µF",
                ],
              ],
            },
          ],
        },
        {
          type: "link",
          href: "/notes/unidad-6",
          label: "Unidad 6: Potencia trifásica y método de Aron",
          hint: "Lecturas $W_1$ y $W_3$ con carga simétrica y $Q_T=\\sqrt3\\,(W_3-W_1)$.",
        },
        {
          type: "link",
          href: "/notes/unidad-3",
          label: "Unidad 3: Corrección del factor de potencia",
          hint: "Cálculo de $C$ a partir de $Q_C$.",
        },
        {
          type: "link",
          href: "/simulators/three-phase",
          label: "Simulador trifásico: Aron y corrección de fp",
          hint: "Probá la carga y el banco de capacitores y mirá las lecturas.",
        },
      ],
    },
  ],
};
