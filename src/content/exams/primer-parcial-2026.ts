import type { Doc } from "../apuntes/types";

export const doc: Doc = {
  slug: "primer-parcial-2026",
  title: "1P 2026 (27/08/2026)",
  summary:
    "Primer parcial completo: equivalente de Thevenin con fuente dependiente (límites $R\\to\\infty$ y $R\\to0$, mallas), tres bobinas acopladas con $k=1$ (conexión aditiva, corriente del amperímetro, número de espiras del secundario y polaridad instantánea) y dos preguntas de teoría (potencia en régimen senoidal con carga inductiva pura y resonancia serie).",
  sources: [
    "Primer parcial Electrotecnia I (27/08/2026), fotos del enunciado (hojas 1 y 2 de 2)",
  ],
  sections: [
    {
      id: "ej1",
      title: "Ejercicio 1 — Equivalente de Thevenin con fuente dependiente",
      blocks: [
        {
          type: "box",
          kind: "def",
          title: "Enunciado",
          body: [
            {
              type: "p",
              text: String.raw`Dado el siguiente circuito, hallar el equivalente de Thevenin del dipolo visto desde los bornes $ab$. Aplicar el concepto de límite y resolver por el método de mallas.`,
            },
            {
              type: "fig",
              src: "/exams/primer-parcial-2026/circuito-ej1.svg",
              alt: "Fuente de corriente de 2 A a la izquierda; nodo C con una resistencia de 10 ohm a masa, cuya tensión es V; una fuente de tensión dependiente de 3V, una inductancia j10 ohm y los bornes a y b, entre los que se conecta la resistencia variable R",
              caption: String.raw`Circuito del enunciado (redibujado en SVG). $\bar I_1=2\angle0^\circ\ \mathrm{A}$; $\bar V$ es la tensión en la resistencia de $10\ \Omega$ (nodo $C$ respecto de masa, $V_b=0$); la fuente dependiente vale $3\cdot\bar V$ con su $+$ hacia el lado de $a$; $\bar V_{ab}$ se mide con $a$ positivo; entre $a$ y $b$ está la carga $R$ variable.`,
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
                String.raw`La fuente dependiente tiene su $+$ del lado de la inductancia: $\bar V_{dep}=+3\bar V$ en el sentido de $C$ hacia $a$. $\bar V$ es la tensión de la resistencia de $10\ \Omega$ con la flecha hacia el nodo $C$ ($\bar V=\bar V_C-\bar V_b$).`,
                String.raw`$\bar U_x$ es la tensión en bornes de la fuente de corriente: sólo es una incógnita auxiliar (la fuente impone $\bar I_1$ en su malla) y no interviene en el resultado.`,
                String.raw`El "dipolo visto desde $ab$" es el circuito **sin** $R$; $R$ es la carga que se conecta a $ab$ y se usa para aplicar el límite.`,
              ],
            },
          ],
        },
        { type: "h3", text: "Planteo de mallas con la carga $R$ conectada" },
        {
          type: "p",
          text: String.raw`Se toman dos mallas con corrientes en sentido horario. La malla 1 contiene a la fuente de corriente, por lo que $\bar I_{m1}=\bar I_1=2\angle0^\circ\ \mathrm{A}$ (no hace falta ecuación). Por la resistencia de $10\ \Omega$ circulan hacia abajo $\bar I_1$ y hacia arriba $\bar I_{m2}$; entonces la variable de control es:`,
        },
        {
          type: "eq",
          tex: String.raw`\bar V=10\,(\bar I_1-\bar I_{m2})=10\,(2-\bar I_{m2})`,
        },
        {
          type: "p",
          text: String.raw`Malla 2 (se recorre $C\to$ fuente dependiente $\to j10\to R\to b\to$ resistencia de $10\ \Omega$ hacia arriba):`,
        },
        {
          type: "eq",
          tex: String.raw`3\bar V=j10\,\bar I_{m2}+R\,\bar I_{m2}+10\,(\bar I_{m2}-2)`,
        },
        {
          type: "p",
          text: String.raw`Se reemplaza $\bar V$ y se despeja la corriente:`,
        },
        {
          type: "eq",
          tex: String.raw`60-30\,\bar I_{m2}=(10+j10+R)\,\bar I_{m2}-20\ \Rightarrow\ \boxed{\bar I_{m2}=\frac{80}{(40+j10)+R}}`,
        },
        { type: "h3", text: "Concepto de límite" },
        {
          type: "p",
          text: String.raw`Por la malla 2 circula la corriente de la carga, $\bar I_R=\bar I_{m2}$, y $\bar V_{ab}=R\,\bar I_{m2}$. Se estudian los dos casos extremos de $R$:`,
        },
        {
          type: "ul",
          items: [
            String.raw`**$R\to\infty$ (circuito abierto):** $\bar I_{m2}\to0$ y $\bar V_{th}=\bar V_{ab,oc}=\displaystyle\lim_{R\to\infty}\frac{80\,R}{(40+j10)+R}=80\angle0^\circ\ \mathrm{V}$. (Directo: sin corriente en $ab$, $\bar V=10\cdot2=20\ \mathrm V$ y $\bar V_{ab}=\bar V+3\bar V=80\ \mathrm V$; la inductancia no tiene caída.)`,
            String.raw`**$R\to0$ (cortocircuito):** $\bar I_{cc}=\displaystyle\lim_{R\to0}\frac{80}{(40+j10)+R}=\frac{80}{40+j10}=1{,}940\angle-14{,}04^\circ\ \mathrm{A}$ $\ (=1{,}882-j0{,}471\ \mathrm A)$.`,
          ],
        },
        {
          type: "eq",
          tex: String.raw`\bar Z_{th}=\frac{\bar V_{th}}{\bar I_{cc}}=\frac{80\angle0^\circ}{1{,}940\angle-14{,}04^\circ}=\boxed{40+j10\ \Omega=41{,}23\angle14{,}04^\circ\ \Omega}`,
        },
        {
          type: "p",
          text: String.raw`Además, la expresión de $\bar I_{m2}$ ya tiene la forma del circuito equivalente: $\bar I_R=\dfrac{\bar V_{th}}{\bar Z_{th}+R}$ con $\bar V_{th}=80\angle0^\circ\ \mathrm V$ y $\bar Z_{th}=40+j10\ \Omega$.`,
        },
        {
          type: "box",
          kind: "note",
          title: "Verificación con fuente de prueba",
          body: [
            {
              type: "p",
              text: String.raw`Con la fuente independiente anulada (la fuente de corriente se abre; la dependiente **no** se anula) y una corriente de prueba $\bar I_t$ que entra por $a$: la corriente baja por la resistencia de $10\ \Omega$, $\bar V=10\bar I_t$, y $\bar V_t=j10\bar I_t+3\bar V+\bar V=(j10+40)\bar I_t$, es decir $\bar Z_{th}=40+j10\ \Omega$. Coincide.`,
            },
          ],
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
                  String.raw`$\bar V_{th}=\bar V_{ab}$ en vacío`,
                  String.raw`$80\angle0^\circ\ \mathrm V$`,
                ],
                [
                  String.raw`$\bar I_{cc}$ ($R=0$)`,
                  String.raw`$1{,}940\angle-14{,}04^\circ\ \mathrm A$`,
                ],
                [
                  String.raw`$\bar Z_{th}=\bar V_{th}/\bar I_{cc}$`,
                  String.raw`$40+j10=41{,}23\angle14{,}04^\circ\ \Omega$`,
                ],
                [
                  "Equivalente de Norton",
                  String.raw`$\bar I_N=\bar I_{cc}$ en paralelo con $\bar Z_{th}$`,
                ],
              ],
            },
          ],
        },
        {
          type: "link",
          href: "/notes/unidad-2",
          label: "Unidad 2: teoremas de circuitos",
          hint: "Thevenin, Norton y fuentes dependientes",
        },
      ],
    },
    {
      id: "ej2",
      title: "Ejercicio 2 — Bobinas acopladas con $k=1$",
      blocks: [
        {
          type: "box",
          kind: "def",
          title: "Enunciado",
          body: [
            {
              type: "p",
              text: String.raw`Dado el siguiente circuito, donde el acoplamiento entre $b_1$ y $b_2$ es perfecto, $k_{12}=1$:`,
            },
            {
              type: "fig",
              src: "/exams/primer-parcial-2026/circuito-1.svg",
              alt: "Tres bobinas b1, b2 y b3 sobre un núcleo rectangular con k=1; b1 (XL1=j5 ohm, N1=500) y b2 (XL2=j1 ohm, N2=100) en la pierna izquierda (b2 arrollada en sentido contrario a b1) y b3 (también arrollada al revés de b1) en la derecha; los terminales 1 a 4 y los de b3 quedan libres, y la fuente de 220 V a 50 Hz con un amperímetro A1 sin conectar",
              caption: String.raw`Circuito del enunciado (redibujado en SVG). $U=220\angle0^\circ\ \mathrm{V}$, $f=50\ \mathrm{Hz}$, $X_{L1}=j5\ \Omega$ ($N_1=500$), $X_{L2}=j1\ \Omega$ ($N_2=100$).`,
            },
            {
              type: "ol",
              items: [
                String.raw`Conectar las bobinas $b_1$ y $b_2$ de $N_1=500$ espiras y $N_2=100$ espiras de manera tal de lograr que la f.e.m. inducida en la bobina $b_3$ sea máxima. Calcular la corriente que mide el amperímetro en esta condición.`,
                String.raw`A partir de la conexión realizada en el punto a), adoptada tal conexión de $b_1$ y $b_2$ como el primario de un transformador, calcular el número de espiras del secundario (bobina 3) si se requiere una tensión secundaria de $48\ \mathrm{V_{CA}}$ y el acoplamiento entre el primario y el secundario ($b_3$) es perfecto.`,
                String.raw`Indique y justifique la polaridad instantánea en $b_3$.`,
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
                String.raw`El enunciado no marca puntos homólogos ni ninguna conexión a los terminales: los puntos, las conexiones (fuente a 1 y 3, puente 2–4) y la anotación "Configuración aditiva" de la foto son del alumno, no del enunciado. $b_2$ está arrollada en sentido contrario a $b_1$ (se ve en el dibujo): su terminal homólogo es el **4**, no el 3. La conexión que se adopta es la serie 1 → $b_1$ → 2 = 4 → $b_2$ → 3, con la fuente entre 1 y 3 y el amperímetro en serie; así la corriente entra por los homólogos 1 y 4 y es **aditiva** (flujos que se suman).`,
                String.raw`Se interpreta $X_{L1}=j5\ \Omega$ y $X_{L2}=j1\ \Omega$ como reactancias propias a $50\ \mathrm{Hz}$ (resistencias de los bobinados despreciadas, no se dan). Los valores de espiras ($N_1=500$, $N_2=100$) y de reactancias **no son consistentes entre sí** para $k=1$ (con $L\propto N^2$ debería ser $X_{L1}/X_{L2}=25$, no $5$): se usan las reactancias para la corriente (a) y las espiras para la relación de transformación (b).`,
                String.raw`$b_3$ está en vacío (sus terminales quedan abiertos), de modo que no circula corriente por ella y no afecta a la corriente del primario. Se asume que está arrollada en sentido contrario a $b_1$ (igual que $b_2$), tal como se dibuja, y que el amperímetro es ideal (impedancia nula).`,
                String.raw`La ley de Lenz fija el signo de la polaridad instantánea (c); como la foto no marca el punto de $b_3$, se lo deduce del sentido de arrollamiento dibujado.`,
              ],
            },
          ],
        },
        { type: "h3", text: "a) Conexión y corriente del amperímetro" },
        {
          type: "p",
          text: String.raw`**Sentido de arrollamiento.** En el dibujo de la resolución, el trazo continuo inclinado de cada espira es la parte que pasa por delante del núcleo y el trazo gris punteado la que pasa por detrás. Por la regla de la mano derecha, el sentido en que se arrolla cada bobina define hacia dónde va el flujo para un sentido dado de la corriente:`,
        },
        {
          type: "ul",
          items: [
            String.raw`$b_1$: la corriente entra por el borne superior (1), por delante, y el flujo en la pierna izquierda va hacia **arriba**.`,
            String.raw`$b_2$ (arrollada al revés): la corriente entra por el borne inferior (4), por delante, y el borne 3 sale por detrás; el flujo también va hacia **arriba**. Por eso el homólogo de $b_2$ es el 4.`,
            String.raw`$b_3$ (arrollada al revés de $b_1$): la corriente entra por el borne superior, por delante, y sale por el inferior desde atrás; el flujo en la pierna derecha va hacia **abajo**.`,
          ],
        },
        {
          type: "p",
          text: String.raw`La f.e.m. en $b_3$ es proporcional a la variación del flujo común. Para obtener el máximo flujo producido por $b_1$ y $b_2$ se conectan **en serie aditiva** (serie con flujos que se suman, $\phi=\phi_1+\phi_2$): la corriente entra por los terminales homólogos (puntos) de ambas bobinas, es decir, se une el terminal **no** homólogo de $b_1$ (2) con el homólogo de $b_2$ (4) y la fuente se conecta entre los terminales 1 y 3 (la corriente recorre $b_2$ de 4 a 3; como $b_2$ está arrollada al revés, su flujo también sube).`,
        },
        {
          type: "p",
          text: String.raw`Con acoplamiento perfecto la reactancia mutua es la media geométrica de las propias (Unidad 5):`,
        },
        {
          type: "eq",
          tex: String.raw`X_M=k\sqrt{X_{L1}X_{L2}}=1\cdot\sqrt{5\cdot1}=\sqrt5=2{,}236\ \Omega\qquad\Big(M=\frac{X_M}{\omega}=7{,}118\ \mathrm{mH}\Big)`,
        },
        {
          type: "p",
          text: String.raw`La ecuación de malla con la conexión aditiva ($+2M$) es:`,
        },
        {
          type: "eq",
          tex: String.raw`\bar U=j\big(X_{L1}+X_{L2}+2X_M\big)\,\bar I\ \Rightarrow\ X_{eq}=5+1+2\sqrt5=(\sqrt5+1)^2=10{,}472\ \Omega`,
        },
        {
          type: "eq",
          tex: String.raw`\bar I=\frac{\bar U}{jX_{eq}}=\frac{220\angle0^\circ}{j\,10{,}472}=21{,}008\angle-90^\circ\ \mathrm{A}\ \Rightarrow\ \boxed{I_{A_1}\simeq21{,}0\ \mathrm{A}}`,
        },
        {
          type: "p",
          text: String.raw`El amperímetro indica el valor eficaz, $21{,}0\ \mathrm{A}$; la corriente atrasa $90^\circ$ de la tensión (circuito inductivo puro). La inductancia equivalente es $L_{eq}=X_{eq}/\omega=33{,}3\ \mathrm{mH}$. Las caídas en cada bobina (con el flujo común) son $U_1=(X_{L1}+X_M)I=152{,}0\ \mathrm{V}$ y $U_2=(X_{L2}+X_M)I=68{,}0\ \mathrm{V}$, que suman $220\ \mathrm{V}$.`,
        },
        {
          type: "box",
          kind: "note",
          title: "Comparación con la conexión sustractiva",
          body: [
            {
              type: "p",
              text: String.raw`Con la conexión sustractiva ($-2M$) sería $X_{eq}=(\sqrt5-1)^2=1{,}528\ \Omega$ y $I=144{,}0\ \mathrm{A}$: los flujos se restan y la corriente es siete veces mayor. El criterio de la cátedra para "f.e.m. máxima en $b_3$" es que los flujos de $b_1$ y $b_2$ se **sumen** (conexión aditiva, como anotó el alumno). Conviene consultar con la cátedra si el criterio de corrección contempla además que la fuente de tensión fija el flujo (en un transformador ideal, $\Phi_{max}=U/(\omega N_{neto})$).`,
            },
          ],
        },
        { type: "h3", text: "b) Número de espiras del secundario" },
        {
          type: "p",
          text: String.raw`La serie aditiva se comporta como un único bobinado primario de $N_p=N_1+N_2=500+100=600$ espiras. Con acoplamiento perfecto la tensión por espira es la misma en todos los bobinados (relación de transformación ideal):`,
        },
        {
          type: "eq",
          tex: String.raw`\frac{U_p}{U_3}=\frac{N_p}{N_3}\ \Rightarrow\ N_3=N_p\,\frac{U_3}{U_p}=600\cdot\frac{48}{220}=130{,}9\ \Rightarrow\ \boxed{N_3\simeq131\ \text{espiras}}`,
        },
        {
          type: "p",
          text: String.raw`Equivale a $\dfrac{220}{600}=0{,}3667\ \mathrm{V/espira}$ y relación de transformación $a=N_p/N_3=4{,}583$. (El valor exacto, $130{,}9$, se redondea a 131 espiras: la tensión resultante es $131\cdot0{,}3667=48{,}03\ \mathrm{V}$.)`,
        },
        { type: "h3", text: "c) Polaridad instantánea en $b_3$" },
        {
          type: "p",
          text: String.raw`Se elige un instante en que la tensión de la fuente es positiva en el terminal 1 (homólogo de $b_1$) y la corriente $i$ aumenta, entrando por 1 y por 4 (homólogos de $b_1$ y $b_2$). Con el arrollamiento dibujado, esa corriente produce en la pierna izquierda un flujo $\phi$ **ascendente y creciente**, que se cierra por el núcleo y baja por la pierna derecha (figura siguiente).`,
        },
        {
          type: "fig",
          src: "/exams/primer-parcial-2026/circuito-2.svg",
          alt: "El mismo circuito con los puntos homólogos en 1, 4 y en el terminal superior de b3, flujo ascendente por la pierna izquierda y descendente por la derecha, y la polaridad instantánea de b3 (positivo arriba, en el terminal con punto)",
          caption: String.raw`Polaridad instantánea. Flujo $\phi$ ascendente en la pierna izquierda y descendente en la derecha; terminal homólogo de $b_3$ arriba, positivo cuando 1 y 4 son positivos.`,
        },
        {
          type: "p",
          text: String.raw`**Justificación (ley de Lenz).** En $b_3$ el flujo es **descendente y creciente** (referido a su propio eje, el sentido del flujo es el opuesto al de $b_1$). La f.e.m. inducida tiende a oponerse a ese aumento: haría circular (si hubiera carga) una corriente que genera un flujo ascendente. Como $b_3$ está arrollada al revés de $b_1$ (una corriente que entra por arriba produce flujo descendente), para generar flujo ascendente esa corriente debe recorrer la bobina de abajo hacia arriba y sale por el terminal **superior**, que actúa como borne positivo de la fuente equivalente.`,
        },
        {
          type: "ul",
          items: [
            String.raw`**Conclusión:** el terminal homólogo (punto) de $b_3$ es el **superior**: una corriente que entra por él produce flujo descendente en la pierna derecha, es decir, el mismo sentido de circulación que el flujo ascendente de la izquierda. Cuando 1 y 4 son positivos, el terminal superior de $b_3$ es positivo y el inferior negativo. Los terminales con punto ($1$, $4$ y el superior de $b_3$) tienen la misma polaridad instantánea.`,
            String.raw`$\bar U_3=48\angle0^\circ\ \mathrm{V}$ (medida desde el terminal con punto de $b_3$ hacia el otro): en fase con $\bar U$ en terminales homólogos, porque el acoplamiento es perfecto y no hay carga.`,
            String.raw`Si $b_3$ estuviese arrollada en sentido contrario al dibujado, la polaridad se invierte (punto abajo): sólo el sentido de arrollamiento (o el punto marcado) la determina.`,
          ],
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
                ["Conexión de $b_1$ y $b_2$", "serie aditiva (2 con 4)"],
                [
                  String.raw`$X_M=\sqrt{X_{L1}X_{L2}}$`,
                  String.raw`$2{,}236\ \Omega$`,
                ],
                [
                  String.raw`$X_{eq}=X_{L1}+X_{L2}+2X_M$`,
                  String.raw`$10{,}472\ \Omega$`,
                ],
                [
                  String.raw`$I_{A_1}$`,
                  String.raw`$21{,}0\ \mathrm{A}$ ($21{,}008\angle-90^\circ$)`,
                ],
                [
                  String.raw`$N_3$ para $U_3=48\ \mathrm{V}$`,
                  String.raw`$130{,}9\simeq131$ espiras`,
                ],
                [
                  "Polaridad en $b_3$",
                  "terminal superior (con punto) positivo",
                ],
              ],
            },
          ],
        },
        {
          type: "link",
          href: "/notes/unidad-5",
          label: "Unidad 5: circuitos con acoplamiento magnético",
          hint: "$M$, $k$, conexión serie aditiva y puntos homólogos",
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
      title: "Ejercicio 3 — Potencia en régimen senoidal: carga inductiva pura",
      blocks: [
        {
          type: "box",
          kind: "def",
          title: "Enunciado",
          body: [
            {
              type: "p",
              text: String.raw`**Potencia en régimen permanente sinusoidal.** Realice el análisis para el caso de carga inductiva pura. Oscilograma de todas las funciones del tiempo que intervienen. Obtenga el valor de $P$ y $Q$.`,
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
              text: String.raw`Resolución según el desarrollo de la cátedra (apunte de la Unidad 3: «Carga inductiva pura» y «Potencia instantánea y potencia activa»), que es el criterio esperado en el examen.`,
            },
          ],
        },
        { type: "h3", text: "Funciones del tiempo que intervienen" },
        {
          type: "p",
          text: String.raw`Con $\bar Z_C=0+jX_L$. Al variar la corriente en el inductor aparece una f.e.m. de autoinducción $e(t)$ que, según la ley de Faraday-Lenz, se opone a la variación de la corriente o del flujo, y por la segunda ley de Kirchhoff $u(t)+e(t)=0$:`,
        },
        {
          type: "eq",
          tex: String.raw`e(t)=-\frac{d\phi}{dt},\quad \phi=L\,i(t)\;\Rightarrow\; e(t)=-L\frac{di(t)}{dt}`,
        },
        {
          type: "p",
          text: String.raw`Con $i(t)=\hat{I}\operatorname{sen}(\omega t)$ resulta $\dfrac{di}{dt}=\omega\hat{I}\cos\omega t$ y entonces:`,
        },
        {
          type: "eq",
          tex: String.raw`\begin{cases} i(t)=\hat{I}\operatorname{sen}(\omega t)\\[2pt] u(t)=\hat{U}\operatorname{sen}\!\left(\omega t+\dfrac{\pi}{2}\right)\\[4pt] e(t)=\hat{E}\operatorname{sen}\!\left(\omega t-\dfrac{\pi}{2}\right)\end{cases}\qquad \hat{U}=\hat{E}=\omega L\hat{I}`,
        },
        {
          type: "p",
          text: String.raw`La tensión adelanta $\pi/2$ a la corriente y la f.e.m. de autoinducción atrasa $\pi/2$ ($e=-u$).`,
        },
        { type: "h3", text: "Potencia instantánea" },
        {
          type: "p",
          text: String.raw`Con $\bar Z_C=0+jX_L$, $i(t)=\hat{I}\operatorname{sen}\omega t$ y $u(t)=\hat{U}\operatorname{sen}(\omega t+\pi/2)$, toda la energía transferida desde la fuente se almacena en el inductor y luego es devuelta a la fuente:`,
        },
        {
          type: "eq",
          tex: String.raw`p(t)=\hat{U}\hat{I}\operatorname{sen}\!\left(\omega t+\frac{\pi}{2}\right)\operatorname{sen}\omega t=\hat{U}\hat{I}\operatorname{sen}\omega t\cos\omega t=\frac{\hat{U}\hat{I}}{2}\operatorname{sen}2\omega t`,
        },
        {
          type: "p",
          text: String.raw`En el período la potencia cambia de signo cuatro veces, en $T/4$, $T/2$, $3T/4$ y $T$: el sentido del flujo de energía entre fuente y carga se invierte. En el primer cuarto, mientras la corriente aumenta, la energía se acumula en el campo magnético de la bobina (suministrada por la fuente), y la bobina absorbe potencia; aquí la corriente está dirigida contra la f.e.m. de autoinducción. Entre $T/4$ y $T/2$, cuando la corriente disminuye, la energía vuelve a la red: la f.e.m. de autoinducción y la corriente coinciden en sentido y la bobina actúa como fuente. En el segundo semiciclo el fenómeno se repite.`,
        },
        {
          type: "fig",
          src: "/apuntes/u3/potencia-inductiva.svg",
          alt: "Oscilograma de tensión, corriente, f.e.m. de autoinducción y potencia instantánea en un inductor puro",
          caption:
            "Oscilograma: $u(t)$, $i(t)$, $e(t)$ y $p(t)$ en un inductor puro; $p(t)$ alterna de signo cuatro veces por período con valor medio nulo.",
        },
        { type: "h3", text: "Potencia activa y reactiva" },
        {
          type: "p",
          text: String.raw`La potencia activa resulta nula, porque no hay transformación de energía eléctrica en otro tipo de energía:`,
        },
        {
          type: "eq",
          tex: String.raw`P=\frac{1}{T}\int_0^T\frac{\hat{U}\hat{I}}{2}\operatorname{sen}2\omega t\,dt=0`,
        },
        {
          type: "p",
          text: String.raw`La velocidad de acumulación y disminución de energía del campo magnético varía según una ley armónica. A la amplitud de la potencia instantánea se la denomina **potencia reactiva**:`,
        },
        {
          type: "eq",
          tex: String.raw`Q=\frac{\hat{U}\hat{I}}{2}=\frac{\hat{U}\hat{I}}{\sqrt{2}\sqrt{2}}=U\,I=X_L I^2=\frac{U^2}{X_L}\ \ [\mathrm{VAr}]`,
        },
        {
          type: "p",
          text: String.raw`Está asociada a los elementos que almacenan energía en sus campos (elementos reactivos): es energía que intercambian con las fuentes u otros elementos reactivos, sin que se produzca una transformación que implique un consumo efectivo. Es decir, $P=0$ y $Q=UI$ (con $S=UI$).`,
        },
        {
          type: "link",
          href: "/notes/unidad-3",
          label: "Unidad 3: potencia instantánea, activa y reactiva",
          hint: "Carga inductiva pura: $p(t)$, $P=0$ y $Q=UI$",
        },
        {
          type: "link",
          href: "/simulators/ac",
          label: "Simulador de corriente alterna",
        },
      ],
    },
    {
      id: "ej4",
      title: "Ejercicio 4 — Resonancia serie a tensiones",
      blocks: [
        {
          type: "box",
          kind: "def",
          title: "Enunciado",
          body: [
            {
              type: "p",
              text: String.raw`**Resonancia serie a tensiones.** Definición, obtención de la frecuencia de resonancia. Magnitudes características del circuito en condición de resonancia. Esquema fasorial. Factor de mérito del circuito.`,
            },
          ],
        },
        {
          type: "p",
          text: String.raw`**Definición.** Un circuito $R$, $L$, $C$ serie está en resonancia cuando la fase que ve la fuente es nula: $\bar Z=R$ (resistivo puro), y $\bar U$ e $\bar I$ están en fase.`,
        },
        {
          type: "eq",
          tex: String.raw`\bar Z=R+j\Big(\omega L-\frac1{\omega C}\Big)\ \Rightarrow\ \operatorname{Im}\bar Z=0\ \Rightarrow\ X_L=X_C\ \Rightarrow\ \omega_0=\frac1{\sqrt{LC}}\ ,\quad f_0=\frac1{2\pi\sqrt{LC}}`,
        },
        {
          type: "p",
          text: String.raw`**Magnitudes en resonancia.** La impedancia es mínima, $Z=R$, y la corriente máxima, $I_0=U/R$, en fase con $\bar U$. Las caídas son:`,
        },
        {
          type: "eq",
          tex: String.raw`\bar U_R=R\bar I=\bar U\qquad\bar U_L=jX_L\bar I=j\,\frac{\omega_0L}{R}\,\bar U=jQ\,\bar U\qquad\bar U_C=-jX_C\bar I=-j\,\frac1{\omega_0CR}\,\bar U=-jQ\,\bar U`,
        },
        {
          type: "p",
          text: String.raw`Entonces $\bar U_L=-\bar U_C$ (igual módulo, oposición de fase) y se cancelan: toda la tensión aplicada cae en $R$ ($\bar U=\bar U_R$). Cada una puede superar a $U$ (**sobretensiones**), porque $U_L=U_C=QU$.`,
        },
        {
          type: "p",
          text: String.raw`**Esquema fasorial.** Con $\bar I$ en el eje real (referencia): $\bar U_R$ sobre $\bar I$ (igual a $\bar U$); $\bar U_L$ a $+90^\circ$ de $\bar I$ y $\bar U_C$ a $-90^\circ$, con el mismo módulo $QU$, de modo que su suma vectorial es nula y el triángulo de tensiones se reduce a la línea $\bar U=\bar U_R$.`,
        },
        {
          type: "p",
          text: String.raw`**Factor de mérito.**`,
        },
        {
          type: "eq",
          tex: String.raw`Q=\frac{U_L}{U}=\frac{U_C}{U}=\frac{\omega_0L}{R}=\frac1{\omega_0CR}=\frac1R\sqrt{\frac LC}=2\pi\,\frac{W_{almacenada}}{W_{disipada\ por\ ciclo}}`,
        },
        {
          type: "p",
          text: String.raw`$Q$ mide la sobretensión en $L$ y $C$ y, con el ancho de banda $B=f_0/Q$ (a $-3\ \mathrm{dB}$), la selectividad: $Q$ alto implica un circuito selectivo (curva de resonancia aguda).`,
        },
        {
          type: "link",
          href: "/notes/unidad-4",
          label: "Unidad 4: resonancia serie y factor de mérito",
          hint: "$\\omega_0=1/\\sqrt{LC}$, $U_L=U_C=QU$ y ancho de banda",
        },
        {
          type: "link",
          href: "/labs/resonancia",
          label: "Laboratorio de resonancia (TP1)",
        },
      ],
    },
  ],
};
