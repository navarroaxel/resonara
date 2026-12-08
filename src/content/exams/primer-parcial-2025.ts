import type { Doc } from "../apuntes/types";

export const doc: Doc = {
  slug: "primer-parcial-2025",
  title: "1P 2025 (11/09/2025)",
  summary: String.raw`Primer parcial de Electrotecnia I (unidades 1 a 5): equivalente de Thevenin con fuente dependiente por tensiones de nodos, monofásico con corrección de factor de potencia y límite de potencia del transformador, bobinas acopladas con transformador y central telefónica, y la teoría de factor de potencia.`,
  sources: ["Parcial Electrotecnia I (11/09/2025), fotos del enunciado"],
  sections: [
    {
      id: "ej1",
      title: "Ejercicio 1 — Thevenin con fuente dependiente",
      blocks: [
        {
          type: "box",
          kind: "def",
          title: "Enunciado",
          body: [
            {
              type: "p",
              text: String.raw`Hallar el equivalente de Thevenin entre A y B aplicando el concepto de límite. Resolver por el método de tensiones de nodos.`,
            },
            {
              type: "p",
              text: String.raw`Circuito: fuente dependiente de tensión $10\,i_x$, resistor de $20\ \Omega$, fuente independiente de $10\ \mathrm{V}$ y resistor de $40\ \Omega$ por el que circula $i_x$.`,
            },
          ],
        },
        {
          type: "fig",
          src: "/exams/primer-parcial-2025/circuito-1.svg",
          alt: "Fuente dependiente 10 i_x en serie con 20 ohm hacia el nodo A; del nodo A baja la fuente de 10 V con el positivo arriba y el resistor de 40 ohm con la corriente i_x hacia abajo; el borne B es la referencia",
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
                String.raw`**Polaridad de la fuente dependiente.** En la foto el símbolo del rombo muestra "±" y no se distingue cuál signo va arriba. Se adopta **$+$ arriba** (la tensión del terminal superior respecto del inferior es $+10\,i_x$). Con la polaridad contraria ($-10\,i_x$) el resultado sería $V_{th}=4{,}286\ \mathrm{V}$ y $R_{th}=11{,}43\ \Omega$ (misma metodología).`,
                String.raw`**Polaridad de la fuente de 10 V.** Se lee $+$ arriba (hacia el nodo A) y $-$ abajo, y $i_x$ baja por el resistor de $40\ \Omega$.`,
                String.raw`**"Concepto de límite".** Se interpreta como el cálculo de $V_{th}$ con A-B en circuito abierto ($R_{carga}\to\infty$) y de $R_{th}$ con la excitación independiente anulada y una fuente de prueba, o equivalentemente con la corriente de cortocircuito ($R_{carga}\to0$). Se hacen los dos y se verifica $I_{cc}=V_{th}/R_{th}$.`,
                String.raw`**Referencia.** El nodo inferior (borne B) es la referencia, $0\ \mathrm{V}$.`,
              ],
            },
          ],
        },
        { type: "h3", text: "Tensión de Thevenin (A-B en abierto)" },
        {
          type: "p",
          text: String.raw`Incógnita: $V_1$, tensión del nodo A (que es el nodo central, pues A está unido a él). La tensión del nodo de arriba del resistor de $20\ \Omega$ está impuesta por la fuente dependiente: $10\,i_x$. Con la referencia en B, la fuente de $10\ \mathrm{V}$ fija la tensión sobre el resistor de $40\ \Omega$ y la variable de control:`,
        },
        {
          type: "eq",
          tex: String.raw`i_x=\frac{V_1-10}{40}`,
        },
        {
          type: "p",
          text: String.raw`Primera ley de Kirchhoff en el nodo A (con A-B abierto no sale corriente por A): lo que llega por el resistor de $20\ \Omega$ baja por la rama de la fuente de $10\ \mathrm{V}$ y el resistor de $40\ \Omega$, es decir $i_x$:`,
        },
        {
          type: "eq",
          tex: String.raw`\frac{10\,i_x-V_1}{20}=i_x\quad\Rightarrow\quad V_1=-10\,i_x`,
        },
        {
          type: "p",
          text: String.raw`Reemplazando $i_x=(V_1-10)/40$: $V_1=-\dfrac{V_1-10}{4}$, es decir $5V_1=10$:`,
        },
        {
          type: "eq",
          tex: String.raw`V_{th}=V_1=2\ \mathrm{V}\qquad i_x=-0{,}2\ \mathrm{A}\quad(\text{la corriente sube por el resistor de }40\ \Omega)`,
        },
        { type: "h3", text: "Resistencia de Thevenin (fuente de prueba)" },
        {
          type: "p",
          text: String.raw`Se anula la fuente independiente de $10\ \mathrm{V}$ (cortocircuito); la fuente dependiente **se mantiene**. Se aplica $V_t$ entre A y B y se mide la corriente $I_t$ que entra por A. Ahora el nodo A (con la fuente de $10\ \mathrm{V}$ en corto) queda directamente sobre el resistor de $40\ \Omega$: $i_x=V_t/40$. Kirchhoff en A:`,
        },
        {
          type: "eq",
          tex: String.raw`I_t+\frac{10\,i_x-V_t}{20}=i_x\;\Rightarrow\;I_t=\frac{V_t}{40}-\frac{\tfrac{V_t}{4}-V_t}{20}=\frac{V_t}{40}+\frac{3V_t}{80}=\frac{V_t}{16}`,
        },
        {
          type: "eq",
          tex: String.raw`R_{th}=\frac{V_t}{I_t}=16\ \Omega`,
        },
        {
          type: "p",
          text: String.raw`**Verificación por el límite $R_{carga}\to0$.** Con A-B en corto, $V_1=0$, $i_x=-10/40=-0{,}25\ \mathrm{A}$ y la corriente que sale por A es $\dfrac{10\,i_x-0}{20}-i_x=-0{,}125+0{,}25=0{,}125\ \mathrm{A}$. Resulta $I_{cc}=0{,}125\ \mathrm{A}=V_{th}/R_{th}=2/16$. Coincide.`,
        },
        {
          type: "box",
          kind: "example",
          title: "Resultado del ejercicio 1",
          body: [
            {
              type: "table",
              head: ["Magnitud", "Valor"],
              rows: [
                [String.raw`$V_{th}$ (A respecto de B)`, "2 V"],
                [String.raw`$R_{th}$`, "16 Ω"],
                [String.raw`$I_{N}=I_{cc}$`, "0,125 A"],
              ],
            },
          ],
        },
        {
          type: "link",
          href: "/notes/unidad-2",
          label: "Unidad 2: Thevenin y Norton con fuentes controladas",
          hint: "Método de la fuente de prueba y verificación con $I_{cc}$.",
        },
      ],
    },
    {
      id: "ej2",
      title:
        "Ejercicio 2 — Monofásico, límite del transformador y banco de capacitores",
      blocks: [
        {
          type: "box",
          kind: "def",
          title: "Enunciado",
          body: [
            {
              type: "p",
              text: String.raw`Un transformador monofásico de $S_n=10\ \mathrm{kVA}$, $f=50\ \mathrm{Hz}$ y $\overline U=220\angle0^\circ\ \mathrm{V}$ alimenta, a través de un cofímetro y un vatímetro $W_1$, cuatro ramas en paralelo: $R_1$-$L_1$ siempre conectada, $L_2$ (llave A), un banco de capacitores $C$ (llave B) y un resistor variable $R$ (llave C). Con las llaves A, B y C abiertas, el vatímetro indica $W_1=5000\ \mathrm{W}$ y el cofímetro acusa $\varphi=45^\circ$.`,
            },
            {
              type: "ol",
              items: [
                String.raw`Con la llave A cerrada, determinar el máximo valor de $L_2$ de manera tal de no exceder la potencia nominal del transformador.`,
                String.raw`Determinar la potencia reactiva necesaria del banco de capacitores a conectar de manera tal de poder conectar la máxima potencia activa posible al cerrar la llave C, sin exceder la potencia nominal del transformador. Calcular el valor de $R$ en tal condición.`,
              ],
            },
            {
              type: "p",
              text: String.raw`Los cálculos se deben realizar en forma aproximada (gráfica) a partir del diagrama fasorial del esquema. Adoptar escala $\overline I$: $5\ \mathrm{A}/1\ \mathrm{cm}$.`,
            },
          ],
        },
        {
          type: "fig",
          src: "/exams/primer-parcial-2025/circuito-2.svg",
          alt: "Fuente de 10 kVA, 50 Hz y 220 V con cofímetro y vatímetro W1 en serie, y en paralelo cuatro ramas: resistor variable R con llave C, capacitor con llave B, inductor L2 con llave A, y R1 en serie con L1",
          caption: String.raw`Circuito del ejercicio 2 (redibujado en SVG a partir del enunciado).`,
        },
        {
          type: "box",
          kind: "warn",
          title: "Interpretación del enunciado",
          body: [
            {
              type: "ul",
              items: [
                String.raw`**Llaves y ramas.** En la foto la llave C está sobre el resistor variable $R$, la B sobre el capacitor y la A sobre $L_2$; esa asignación es coherente con el texto del inciso b ("el banco de capacitores" y "al cerrar la llave C ... el valor de $R$"). El inciso b nombra el capacitor pero no su llave: se lee B.`,
                String.raw`**Rama permanente.** La rama de la derecha ($R_1$ en serie con $L_1$) no tiene llave, por lo que es la única carga con A, B y C abiertas. Los valores de $R_1$ y $L_1$ no figuran: se obtienen de $W_1$ y $\varphi$. Se supone una carga serie $R_1+jX_{L1}$ lineal e ideal.`,
                String.raw`**Instrumentos.** $W_1$ mide la potencia activa total y el cofímetro el ángulo entre $\overline U$ y la corriente total; se consideran ideales y el cofímetro leyendo $\varphi=+45^\circ$ en atraso (inductivo), única posibilidad con $R_1$-$L_1$.`,
                String.raw`**Valor de $L_2$.** Se pide el máximo $L_2$: como $Q_{L2}=U^2/(\omega L_2)$ crece al disminuir $L_2$, el valor máximo de $L_2$ es el que lleva la potencia aparente exactamente a $10\ \mathrm{kVA}$. Se supone $L_2$ ideal (sin resistencia).`,
                String.raw`**Inciso b: estado de la llave A.** El enunciado no dice si A queda abierta o cerrada. Se resuelve **con A abierta** (carga original del primer párrafo), y se indica al final el valor con A cerrada y el $L_2$ del inciso a. El valor de $R$ resulta **el mismo** en ambos casos.`,
                String.raw`**"Máxima potencia activa posible."** Se entiende que el banco compensa toda la reactiva ($\cos\varphi=1$), de modo que $P_{total}=S_n$. Los resultados numéricos se calculan analíticamente y se expresan también en centímetros de la escala pedida para el diagrama.`,
              ],
            },
          ],
        },
        { type: "h3", text: "Datos de la rama $R_1$-$L_1$" },
        {
          type: "p",
          text: String.raw`Con $\varphi=45^\circ$: $Q_1=P\tan45^\circ=5000\ \mathrm{var}$ y $S_1=5000\sqrt2=7071\ \mathrm{VA}$.`,
        },
        {
          type: "eq",
          tex: String.raw`I_1=\frac{S_1}{U}=\frac{7071}{220}=32{,}14\ \mathrm{A}\;(6{,}43\ \mathrm{cm})\qquad\overline I_1=32{,}14\angle{-45^\circ}=22{,}73-j22{,}73\ \mathrm{A}`,
        },
        {
          type: "eq",
          tex: String.raw`R_1=\frac{P}{I_1^2}=4{,}84\ \Omega\qquad X_{L1}=\frac{Q_1}{I_1^2}=4{,}84\ \Omega\quad(L_1=15{,}4\ \mathrm{mH})`,
        },
        { type: "h3", text: "Inciso a) Máximo $L_2$" },
        {
          type: "p",
          text: String.raw`La corriente nominal es $I_n=S_n/U=10\,000/220=45{,}45\ \mathrm{A}$ ($9{,}09\ \mathrm{cm}$). En el diagrama fasorial, $\overline I_1$ queda a $-45^\circ$ y $\overline I_2=-jI_2$ es vertical hacia abajo (atrasa $90^\circ$ respecto de $\overline U$, tomada como horizontal). La corriente total $\overline I=\overline I_1+\overline I_2$ debe tener módulo $\le I_n$: el extremo de $\overline I_2$ puede llegar hasta la circunferencia de radio $9{,}09\ \mathrm{cm}$ centrada en el origen. En componentes:`,
        },
        {
          type: "eq",
          tex: String.raw`I^2=22{,}73^2+(22{,}73+I_2)^2=45{,}45^2\;\Rightarrow\;22{,}73+I_2=39{,}36\;\Rightarrow\;I_2=16{,}64\ \mathrm{A}\;(3{,}33\ \mathrm{cm})`,
        },
        {
          type: "p",
          text: String.raw`Equivalente en potencias: $S^2=P^2+(Q_1+Q_2)^2=10\,000^2$ da $Q_2=8660-5000=3660\ \mathrm{var}$ (y $I_2=Q_2/U=16{,}64\ \mathrm{A}$). Entonces:`,
        },
        {
          type: "eq",
          tex: String.raw`X_{L2}=\frac{U}{I_2}=\frac{220}{16{,}64}=13{,}22\ \Omega\qquad L_{2,\max}=\frac{X_{L2}}{\omega}=\frac{13{,}22}{314{,}16}=42{,}1\ \mathrm{mH}`,
        },
        {
          type: "p",
          text: String.raw`Con un $L_2$ mayor, $I_2$ y $Q_2$ bajan y el transformador trabaja con holgura; con uno menor se sobrepasa la potencia nominal. Corriente total en ese punto: $\overline I=22{,}73-j39{,}36\ \mathrm{A}$, de módulo $45{,}45\ \mathrm{A}$.`,
        },
        { type: "h3", text: "Inciso b) Banco de capacitores y valor de R" },
        {
          type: "p",
          text: String.raw`Para poder cargar el transformador con la mayor potencia activa, la corriente total debe quedar **en fase con $\overline U$** y de módulo $I_n$ (así $P=S_n=10\ \mathrm{kW}$). El banco debe anular la reactiva de la carga (A abierta):`,
        },
        {
          type: "eq",
          tex: String.raw`Q_C=Q_1=5000\ \mathrm{var}\qquad I_C=\frac{Q_C}{U}=22{,}73\ \mathrm{A}\;(4{,}55\ \mathrm{cm},\ \text{adelantada }90^\circ)\qquad C=\frac{Q_C}{\omega U^2}=\frac{5000}{314{,}16\cdot220^2}=329\ \mu\mathrm{F}`,
        },
        {
          type: "p",
          text: String.raw`Fasorialmente: $\overline I_1+\overline I_C=(22{,}73-j22{,}73)+j22{,}73=22{,}73\ \mathrm{A}$ (en fase). Falta hasta llegar a $45{,}45\ \mathrm{A}$ en el eje real: la rama $R$ aporta una corriente en fase con $\overline U$:`,
        },
        {
          type: "eq",
          tex: String.raw`I_R=I_n-22{,}73=22{,}73\ \mathrm{A}\;(4{,}55\ \mathrm{cm})\qquad P_R=U\,I_R=5000\ \mathrm{W}\qquad R=\frac{U}{I_R}=\frac{U^2}{P_R}=\frac{220^2}{5000}=9{,}68\ \Omega`,
        },
        {
          type: "p",
          text: String.raw`**Comprobación.** $P_{total}=5000+5000=10\,000\ \mathrm{W}$, $Q_{total}=5000-5000=0$, $S=10\ \mathrm{kVA}=S_n$ y $I=45{,}45\ \mathrm{A}$ en fase con $\overline U$.`,
        },
        {
          type: "p",
          text: String.raw`**Variante con A cerrada** (con el $L_2$ del inciso a): la reactiva a compensar es $Q_1+Q_2=8660\ \mathrm{var}$, entonces $Q_C=8660\ \mathrm{var}$ ($I_C=39{,}36\ \mathrm{A}$, $C=570\ \mu\mathrm{F}$) y $R$ sigue siendo $9{,}68\ \Omega$, pues la potencia activa total es $10\ \mathrm{kW}$ y la de $R_1$ es $5\ \mathrm{kW}$.`,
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
                  String.raw`$R_1$ ; $X_{L1}$ ; $I_1$`,
                  "4,84 Ω ; 4,84 Ω ; 32,14 A",
                ],
                [
                  String.raw`$Q_2$ ; $X_{L2}$ ; $L_{2,\max}$ (A cerrada)`,
                  "3660 var ; 13,22 Ω ; 42,1 mH",
                ],
                [String.raw`$Q_C$ ; $C$ (A abierta)`, "5000 var ; 329 µF"],
                [String.raw`$Q_C$ ; $C$ (A cerrada)`, "8660 var ; 570 µF"],
                [
                  String.raw`$R$ ; $P_{R}$ ; $I_R$`,
                  "9,68 Ω ; 5000 W ; 22,73 A",
                ],
                [String.raw`$I_n$`, "45,45 A (9,09 cm a 5 A/cm)"],
              ],
            },
          ],
        },
        {
          type: "link",
          href: "/notes/unidad-3",
          label: "Unidad 3: Potencias y corrección del factor de potencia",
          hint: "Triángulo de potencias, $Q_C=P(\\tan\\varphi_1-\\tan\\varphi_2)$ y $C=Q_C/(\\omega U^2)$.",
        },
      ],
    },
    {
      id: "ej3",
      title: "Ejercicio 3 — Bobinas acopladas y transformador",
      blocks: [
        {
          type: "box",
          kind: "def",
          title: "Enunciado",
          body: [
            {
              type: "p",
              text: String.raw`Dado el circuito: fuente $\overline U=220\angle0^\circ\ \mathrm{V}$, $f=50\ \mathrm{Hz}$, con un amperímetro $A_1$ ($\overline I_1$) y dos bobinas $b_1$ ($X_{L1}=j5\ \Omega$, $N_1=500$) y $b_2$ ($X_{L2}=j1\ \Omega$, $N_2=100$), sobre un núcleo común con otra bobina que alimenta una central telefónica ($k=1$ con el primario).`,
            },
            {
              type: "ol",
              items: [
                String.raw`Conectar las bobinas $b_1$ y $b_2$ de $N_1=500$ y $N_2=100$ espiras, respectivamente, de manera tal de lograr que la indicación del amperímetro $A_1$ sea máxima cuando se conecte la fuente $\overline U$. Ambas bobinas están magnéticamente acopladas con $k_{12}=0{,}2$.`,
                String.raw`Aceptando que el acoplamiento entre $b_1$ y $b_2$ del punto anterior resulta ser el primario de un transformador, calcular el número de vueltas $N_S$ del secundario (con $k=1$ respecto del primario) si se necesita alimentar una central telefónica cuya $\overline U_N=48\ \mathrm{V_{CA}}$.`,
                String.raw`Si la corriente calculada en el punto a) corresponde a la corriente nominal del primario, ¿qué potencia aparente podrá entregar la central telefónica a suministrar?`,
              ],
            },
          ],
        },
        {
          type: "fig",
          src: "/exams/primer-parcial-2025/circuito-3.svg",
          alt: "Fuente de 220 V con amperímetro A1; dos bobinas b1 y b2 en la columna izquierda de un núcleo, con sus cuatro terminales libres; en la columna derecha una bobina que alimenta una carga, la central telefónica, con k igual a 1 entre las columnas",
          caption: String.raw`Circuito del ejercicio 3 (redibujado en SVG a partir del enunciado). Los terminales de $b_1$ y $b_2$ quedan libres: la conexión es lo que se pide en el inciso a. En el dibujo se ve el sentido de arrollamiento de cada bobina sobre el núcleo (las espiras inclinadas): con la corriente entrando por el extremo superior, el flujo en esa pierna va hacia arriba.`,
        },
        {
          type: "box",
          kind: "warn",
          title: "Interpretación del enunciado",
          body: [
            {
              type: "ul",
              items: [
                String.raw`**Datos ilegibles.** La foto está inclinada y el texto de los rótulos es pequeño: se leen $X_{L1}=j5\ \Omega$, $N_1=500$, $X_{L2}=j1\ \Omega$ y $N_2=100$. Los números no son del todo coherentes entre sí: si ambas bobinas estuvieran en el mismo núcleo se cumpliría $X_L\propto N^2$, es decir $X_{L1}/X_{L2}=(500/100)^2=25$, pero con los valores leídos $5/1=5$. Se usan **tal como se leen**, sin forzar la proporcionalidad. Si $X_{L1}$ fuera en realidad $j25\ \Omega$ (lectura alternativa), resultaría $X_M=1\ \Omega$, $X_{eq}=24\ \Omega$, $I_1=9{,}17\ \mathrm{A}$ y $S=2017\ \mathrm{VA}$ (con el mismo método).`,
                String.raw`**Resistencias.** No se indican: se desprecian ($R_1=R_2=0$); sólo hay reactancias.`,
                String.raw`**Puntos homólogos.** En el dibujo los terminales de $b_1$ y $b_2$ están libres (círculos) y no hay marcas de polaridad: el problema es elegir cómo conectarlas. Se consideran sólo conexiones **en serie**, aditiva y sustractiva.`,
                String.raw`**Inciso a.** Con la tensión fija, la corriente es máxima cuando la impedancia equivalente es mínima: conexión **en serie sustractiva** (flujos opuestos, $X_{eq}=X_{L1}+X_{L2}-2X_M$).`,
                String.raw`**Inciso b.** "Primario" = la serie $b_1$-$b_2$ conectada como en a). Se toman como espiras equivalentes del primario las **netas** en oposición, $N_p=N_1-N_2=400$ (el flujo común es proporcional a las amperivueltas netas) y relación ideal de transformación ($k=1$). Si se tomara la suma ($N_p=600$) se obtendría $N_S=131$.`,
                String.raw`**Inciso c.** La potencia aparente que entrega la central es la que absorbe el primario, $S=U\,I_{1}$, transformador ideal sin pérdidas.`,
              ],
            },
          ],
        },
        { type: "h3", text: "Inciso a) Conexión y corriente máxima" },
        {
          type: "p",
          text: String.raw`Inductancias a $50\ \mathrm{Hz}$ ($\omega=314{,}16\ \mathrm{rad/s}$): $L_1=X_{L1}/\omega=15{,}92\ \mathrm{mH}$ y $L_2=3{,}183\ \mathrm{mH}$. Mutua y reactancia mutua:`,
        },
        {
          type: "eq",
          tex: String.raw`M=k_{12}\sqrt{L_1L_2}=0{,}2\sqrt{15{,}92\cdot3{,}183}=1{,}424\ \mathrm{mH}\qquad X_M=\omega M=0{,}2\sqrt{5\cdot1}=0{,}4472\ \Omega`,
        },
        {
          type: "table",
          head: ["Conexión serie", "Reactancia equivalente", "$I_1$"],
          rows: [
            [
              "Aditiva (flujos en el mismo sentido)",
              String.raw`$X_{L1}+X_{L2}+2X_M=6{,}894\ \Omega$`,
              "31,91 A",
            ],
            [
              "**Sustractiva (flujos opuestos)**",
              String.raw`$X_{L1}+X_{L2}-2X_M=5{,}106\ \Omega$`,
              "**43,09 A**",
            ],
          ],
        },
        {
          type: "eq",
          tex: String.raw`I_{1,\max}=\frac{U}{X_{L1}+X_{L2}-2X_M}=\frac{220}{5{,}106}=43{,}09\ \mathrm{A}\qquad\overline I_1=43{,}09\angle{-90^\circ}\ \mathrm{A}`,
        },
        {
          type: "p",
          text: String.raw`Se conectan $b_1$ y $b_2$ en serie **uniendo terminales homólogos entre sí** (punto con punto, o sin punto con sin punto): la corriente entra por el punto de una bobina y por el terminal sin punto de la otra, de modo que los flujos se restan.`,
        },
        { type: "h3", text: "Inciso b) Espiras del secundario" },
        {
          type: "eq",
          tex: String.raw`N_p=N_1-N_2=400\qquad\frac{N_S}{N_p}=\frac{U_N}{U}=\frac{48}{220}\;\Rightarrow\;N_S=400\cdot\frac{48}{220}=87{,}3\approx87\ \text{espiras}`,
        },
        {
          type: "p",
          text: String.raw`Con 87 espiras la tensión de la central es $U_S=220\cdot87/400=47{,}85\ \mathrm{V}$ (error de $-0{,}3\ \%$).`,
        },
        { type: "h3", text: "Inciso c) Potencia aparente de la central" },
        {
          type: "eq",
          tex: String.raw`S=U\,I_{1}=220\cdot43{,}09=9480\ \mathrm{VA}\approx9{,}48\ \mathrm{kVA}\qquad I_S=\frac{S}{U_N}=\frac{9480}{48}=197{,}5\ \mathrm{A}`,
        },
        {
          type: "p",
          text: String.raw`Verificación con la relación de transformación: $I_S=I_1\cdot N_p/N_S=43{,}09\cdot400/87{,}27=197{,}5\ \mathrm{A}$ (con la relación exacta $220/48$).`,
        },
        {
          type: "box",
          kind: "example",
          title: "Resultados del ejercicio 3",
          body: [
            {
              type: "table",
              head: ["Magnitud", "Valor"],
              rows: [
                [String.raw`$M$ ; $X_M$`, "1,424 mH ; 0,447 Ω"],
                [String.raw`Conexión`, "serie sustractiva"],
                [String.raw`$X_{eq}$ ; $I_{1,\max}$`, "5,106 Ω ; 43,09 A"],
                [String.raw`$N_S$`, "87 espiras (87,3)"],
                [String.raw`$S$ de la central ; $I_S$`, "9,48 kVA ; 197,5 A"],
              ],
            },
          ],
        },
        {
          type: "link",
          href: "/notes/unidad-5",
          label: "Unidad 5: Circuitos con acoplamiento magnético",
          hint: "Bobinas acopladas en serie, $M=k\\sqrt{L_1L_2}$ y puntos homólogos.",
        },
      ],
    },
    {
      id: "ej4",
      title: "Ejercicio 4 (teoría) — Factor de potencia",
      blocks: [
        {
          type: "box",
          kind: "def",
          title: "Enunciado",
          body: [
            {
              type: "p",
              text: String.raw`Factor de potencia. Análisis y corrección. Cálculo de $Q$ y $C$. Ventajas e inconvenientes en las instalaciones eléctricas debido a su influencia. Ejemplos: enumere y justifique detalladamente cada uno de los ejemplos.`,
            },
          ],
        },
        { type: "h3", text: "Definición y análisis" },
        {
          type: "p",
          text: String.raw`Para excitación senoidal y carga lineal, el factor de potencia es $\lambda=\dfrac{P}{S}=\cos\varphi$, con $P=UI\cos\varphi$, $Q=UI\,\mathrm{sen}\,\varphi$ y $S=UI$ (triángulo de potencias). Las cargas habituales (motores, transformadores, balastos) son óhmico-inductivas, con $\cos\varphi<1$ en atraso: parte de la corriente es reactiva, circula pero no produce trabajo.`,
        },
        { type: "h3", text: "Corrección y cálculo de Q y C" },
        {
          type: "p",
          text: String.raw`Se conecta en paralelo un banco de capacitores, cuya corriente adelanta $90^\circ$ a la tensión y compensa parte de la reactiva inductiva. $P$ no cambia:`,
        },
        {
          type: "eq",
          tex: String.raw`Q_C=P\,(\tan\varphi_1-\tan\varphi_2)\qquad Q_C=U^2\omega C\;\Rightarrow\;C=\frac{P}{\omega U^2}(\tan\varphi_1-\tan\varphi_2)`,
        },
        {
          type: "h3",
          text: "Inconvenientes de un bajo fp (y ventajas de corregirlo)",
        },
        {
          type: "ul",
          items: [
            String.raw`**Mayor corriente para la misma $P$:** $I=P/(U\cos\varphi)$; los conductores, protecciones y transformadores deben sobredimensionarse (los equipos se dimensionan por $S_N=U_NI_N$, no por $P$).`,
            String.raw`**Mayores pérdidas** por efecto Joule en líneas y bobinados: $\Delta P=RI^2\propto1/\cos^2\varphi$.`,
            String.raw`**Mayor caída de tensión** en la línea, que empeora la regulación en el extremo de la carga.`,
            String.raw`**Menor capacidad útil** de generadores y transformadores: con $\cos\varphi=0{,}5$, un equipo de $10\ \mathrm{kVA}$ entrega sólo $5\ \mathrm{kW}$.`,
            String.raw`**Recargos tarifarios** de la distribuidora por energía reactiva; al corregir se evitan y se libera capacidad para conectar más carga.`,
          ],
        },
        {
          type: "p",
          text: String.raw`Ejemplos concretos para el desarrollo escrito: motores asíncronos en vacío (el fp es muy bajo por la corriente magnetizante), lámparas fluorescentes con balasto, transformadores y hornos de inducción en vacío; en cada caso conviene dar un cálculo numérico breve de $Q_C$ y $C$ (como en el ejercicio 2).`,
        },
        {
          type: "link",
          href: "/notes/unidad-3",
          label: "Unidad 3: Factor de potencia y su corrección",
          hint: "Definición, demostración de $C$ y consecuencias de un bajo $\\cos\\varphi$.",
        },
        {
          type: "link",
          href: "/simulators/ac",
          label: "Simulador AC (RLC)",
          hint: "Probá el efecto de un capacitor en paralelo sobre la corriente de línea.",
        },
      ],
    },
  ],
};
