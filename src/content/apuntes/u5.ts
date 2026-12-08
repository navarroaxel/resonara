import type { Unit } from "./types";

export const unit: Unit = {
  slug: "unidad-5",
  n: 5,
  title: "Circuitos con acoplamiento magnético",
  summary: String.raw`Leyes de Ampère, Faraday y Lenz, autoinducción e inductancia mutua, ecuaciones circuitales del transformador, determinación de parámetros y de puntos homólogos, y circuito conductivo equivalente.`,
  sources: ["UNIDAD N°5 Circuitos con acoplamiento magnético Rev.01 2021.pdf"],
  sections: [
    {
      id: "ley-de-ampere",
      title: "Introducción y ley de Ampère",
      blocks: [
        {
          type: "p",
          text: String.raw`Antes de plantear las ecuaciones circuitales del transformador conviene volver a los principios físicos que justifican el funcionamiento de la máquina: la ley de Ampère (una corriente crea un campo magnético), la ley de Faraday (un flujo variable crea una f.e.m.) y la ley de Lenz (que fija el sentido de esa f.e.m.).`,
        },
        {
          type: "p",
          text: String.raw`Sobre un conductor por el que circula una corriente $i_{(t)} = \hat{I}\,\mathrm{sen}(\omega t)$ se establece, en su vecindad, un campo magnético $\vec{B}$. El vector inducción magnética se representa con líneas de inducción cuya dirección es tangente a trayectorias cerradas circulares alrededor del conductor. La relación entre $\vec{B}$ y la corriente es la **ley de Ampère**:`,
        },
        {
          type: "eq",
          tex: String.raw`\oint \vec{B}\cdot d\vec{l} = \mu_0\, i`,
        },
        {
          type: "p",
          text: String.raw`El sentido del campo surge de la regla de la mano derecha: con el pulgar apuntando en el sentido de la corriente, la curvatura de los dedos alrededor del conductor da el sentido de $\vec{B}$.`,
        },
        {
          type: "fig",
          src: "/apuntes/u5/ampere.png",
          alt: "Líneas de campo magnético circulares alrededor de un conductor con corriente, con el vector B y el elemento dl tangentes a la trayectoria.",
          caption: String.raw`Campo $\vec{B}$ alrededor de un conductor con corriente $i_{(t)}$: $\vec{B}$ y $d\vec{l}$ son tangentes a la trayectoria circular.`,
        },
        {
          type: "p",
          text: String.raw`Evaluemos $\vec{B}$ en los puntos de una trayectoria circular de radio $r$ (por ejemplo, en el punto A a distancia $r$ del conductor). Allí $\vec{B}$ se mantiene constante en módulo y $d\vec{l}$ es siempre tangente a la trayectoria, de modo que $\vec{B}\cdot d\vec{l} = |\vec{B}|\,|d\vec{l}|\cos 0^\circ$ y el módulo sale fuera de la integral:`,
        },
        {
          type: "eq",
          tex: String.raw`\oint \vec{B}\cdot d\vec{l} = \mu_0\, i \;\Rightarrow\; B\oint dl = \mu_0\, i \;\Rightarrow\; B\,(2\pi r) = \mu_0\, i \;\Rightarrow\; B = \frac{\mu_0\, i}{2\pi r}`,
        },
        {
          type: "p",
          text: String.raw`La integral es la suma de todos los productos $\vec{B}\cdot d\vec{l}$ para los elementos de la trayectoria. El segundo miembro, $\mu_0\, i$, contiene la corriente neta que atraviesa el área limitada por la trayectoria cerrada, y`,
        },
        {
          type: "eq",
          tex: String.raw`\mu_0 = 4\pi \cdot 10^{-7}\ \frac{\mathrm{Wb}}{\mathrm{A\,m}}`,
        },
        {
          type: "p",
          text: String.raw`es la permeabilidad magnética del vacío.`,
        },
        { type: "h3", text: String.raw`La espira y el solenoide` },
        {
          type: "p",
          text: String.raw`Si el conductor se enrolla formando una espira, el campo en el interior de la espira se refuerza porque todas las porciones del conductor aportan al campo en el mismo sentido. Para una bobina o solenoide de $N$ espiras, el campo es la **suma vectorial** de los campos producidos por todas las vueltas: entre espiras contiguas el campo resulta nulo y, en el interior del arrollamiento, tiende a ser paralelo al eje de la bobina a medida que nos alejamos del conductor hacia el centro.`,
        },
        {
          type: "box",
          kind: "note",
          body: [
            {
              type: "p",
              text: String.raw`El apunte escribe, para el centro de una espira, la misma expresión $B = \mu_0 i/(2\pi r)$ del conductor recto. Para una espira circular de radio $r$ el valor exacto en su centro es $B = \mu_0 i/(2r)$; lo relevante para lo que sigue es el efecto cualitativo: arrollar el conductor concentra el campo.`,
            },
          ],
        },
      ],
    },
    {
      id: "faraday-lenz",
      title: "Leyes de Faraday y de Lenz",
      blocks: [
        {
          type: "p",
          text: String.raw`A partir de experiencias sencillas, Michael Faraday enunció la ley de inducción electromagnética. En la primera, un imán se acerca o se aleja de una espira cerrada conectada a un galvanómetro:`,
        },
        {
          type: "ul",
          items: [
            String.raw`Si el imán está en reposo ($\vec{v}=0$) respecto de la espira, el galvanómetro no deflecta.`,
            String.raw`Si el imán se acerca a la espira fija, el galvanómetro deflecta: fluye una corriente por la espira cerrada. Si se aleja, la corriente circula en sentido opuesto.`,
            String.raw`Si se gira el imán 180° y se repite la experiencia, el fenómeno se mantiene pero con el sentido invertido.`,
          ],
        },
        {
          type: "p",
          text: String.raw`Es decir: **hay corriente inducida en la espira siempre y cuando exista movimiento relativo entre el imán y la espira**. Si en lugar del galvanómetro se coloca un voltímetro ideal (resistencia interna infinita), éste indica una tensión de polaridad instantánea determinada mientras $\vec{v}\neq 0$, y cero si $\vec{v}=0$. Esa tensión es la **fuerza electromotriz inducida**, que provoca la corriente inducida cuando el circuito de la espira está cerrado.`,
        },
        {
          type: "p",
          text: String.raw`En una segunda experiencia se colocan las espiras 1 y 2 fijas y muy cercanas entre sí. Al cerrar la llave en el circuito 1 se establece una corriente; en la espira 2 el galvanómetro se desvía transitoriamente y vuelve a cero. Al abrir la llave se desvía en sentido opuesto y vuelve a cero.`,
        },
        {
          type: "fig",
          src: "/apuntes/u5/faraday-espiras.png",
          alt: "Dos espiras cercanas: la espira 1 con fuente E y llave LL, la espira 2 conectada a un galvanómetro.",
          caption: String.raw`Experiencia de las dos espiras: la espira 1 (con fuente $E$ y llave LL) induce una f.e.m. transitoria en la espira 2 (galvanómetro).`,
        },
        {
          type: "p",
          text: String.raw`Esto evidencia que en la bobina 2 existe una f.e.m. inducida siempre que haya un **cambio** en la corriente de la bobina 1: lo fundamental es la rapidez con que cambia la corriente, no su magnitud.`,
        },
        {
          type: "p",
          text: String.raw`De estas experiencias Faraday dedujo que lo importante es el cambio en el flujo de inducción magnética concatenado (o enlazado) por la bobina 2. En la primera experiencia lo producía el imán en movimiento; en la segunda, la espira 1 con corriente variable. Lo expresó matemáticamente como:`,
        },
        {
          type: "box",
          kind: "thm",
          title: "Ley de Faraday",
          body: [
            { type: "eq", tex: String.raw`e = -\frac{d\phi_C}{dt}` },
            {
              type: "p",
              text: String.raw`La fuerza electromotriz inducida es igual al valor negativo de la rapidez con que cambia el flujo $\phi_C$ que atraviesa (concatena) el circuito.`,
            },
          ],
        },
        {
          type: "box",
          kind: "thm",
          title: "Ley de Lenz",
          body: [
            {
              type: "p",
              text: String.raw`Heinrich F. Lenz, a partir del principio de conservación de la energía, dio sentido a la f.e.m. inducida: «la corriente inducida aparece en un sentido tal que **se opone a la causa que la produce**».`,
            },
          ],
        },
        {
          type: "p",
          text: String.raw`Hablar de corrientes inducidas supone circuitos cerrados. Si el circuito está abierto, se puede igualmente asignar una polaridad instantánea a la f.e.m. inducida: la que, de estar el circuito cerrado, provocaría una corriente cuyo flujo se oponga a la variación del flujo magnético.`,
        },
      ],
    },
    {
      id: "bobina-ideal-aire",
      title: "Bobina ideal con núcleo de aire",
      blocks: [
        {
          type: "p",
          text: String.raw`Consideremos una bobina ideal (resistencia del conductor nula) con núcleo de aire, alimentada por una fuente de tensión $u_{(t)}$, por la que circula una corriente $i_{(t)}$ creciente. Como la corriente cambia, aparece una f.e.m. inducida **en la bobina misma**: es el fenómeno de **autoinducción** y la f.e.m. se llama fuerza electromotriz autoinducida.`,
        },
        {
          type: "fig",
          src: "/apuntes/u5/bobina-aire.png",
          alt: "Bobina con núcleo de aire alimentada por una fuente alterna, con las líneas de campo en torno al arrollamiento.",
          caption: String.raw`Bobina ideal con núcleo de aire alimentada por $u_{(t)}$.`,
        },
        {
          type: "p",
          text: String.raw`Por la ley de Lenz, como $i_{(t)}$ crece, la f.e.m. autoinducida debe oponerse a la corriente. El inductor es un elemento lineal pasivo, por lo que adoptamos la **convención consumidora**: la corriente entra por el positivo de la bobina. Si la corriente es positiva y creciente, el flujo también lo es (su sentido sale de la regla de la mano derecha), y la f.e.m. autoinducida tendrá el sentido tal que la corriente que ella crearía tienda a evitar el crecimiento del flujo. Con esa polaridad resulta, con $\phi_C$ el flujo concatenado:`,
        },
        { type: "eq", tex: String.raw`e = \frac{d\phi_C}{dt}` },
        {
          type: "p",
          text: String.raw`Cuando el flujo es alterno, el sentido indicado en el esquema sólo señala el significado del valor positivo de $e$.`,
        },
        { type: "h3", text: String.raw`Flujo y f.e.m. sinusoidales` },
        {
          type: "p",
          text: String.raw`Como la tensión aplicada $u_{(t)}$ es senoidal, $i_{(t)}$ también lo será, ya que consideramos el inductor en aire como un elemento lineal (el aire no se satura). Para $i_{(t)} = \hat{I}\,\mathrm{sen}(\omega t)$, el flujo magnético es proporcional a la corriente (el parámetro de proporcionalidad se define más adelante):`,
        },
        {
          type: "eq",
          tex: String.raw`\varphi = k\, i_{(t)} = \hat{\phi}\,\mathrm{sen}(\omega t)`,
        },
        {
          type: "eq",
          tex: String.raw`e_{(t)} = \frac{N\, d\phi_{(t)}}{dt} = \frac{N\, d\left[\hat{\phi}\,\mathrm{sen}(\omega t)\right]}{dt} = \omega\, N\, \hat{\phi}\,\cos(\omega t)`,
        },
        {
          type: "eq",
          tex: String.raw`e_{(t)} = \hat{E}\cos(\omega t) \quad\text{con}\quad \hat{E} = \omega\, N\, \hat{\phi}`,
        },
        {
          type: "p",
          text: String.raw`La f.e.m. está adelantada 90° respecto del flujo (y de la corriente). Su valor eficaz es:`,
        },
        {
          type: "eq",
          tex: String.raw`E = \frac{\hat{E}}{\sqrt{2}} = \frac{\omega N}{\sqrt{2}}\,\hat{\phi} = \frac{2\pi f N}{\sqrt{2}}\,\hat{\phi} = 4{,}44\, f\, N\, \hat{\phi}`,
        },
        {
          type: "p",
          text: String.raw`Recordando el factor de forma, cociente entre el valor eficaz y el valor medio de una senoide:`,
        },
        {
          type: "eq",
          tex: String.raw`ff = \frac{\text{valor eficaz}}{\text{valor medio}} = \frac{\hat{E}/\sqrt{2}}{\tfrac{2}{\pi}\hat{E}} = \frac{\pi}{2\sqrt{2}} = 1{,}11`,
        },
        {
          type: "p",
          text: String.raw`Con él se puede escribir el valor medio y volver al eficaz:`,
        },
        {
          type: "eq",
          tex: String.raw`E_{med} = \frac{E}{ff} = \frac{4{,}44}{1{,}11}\, f\, N\, \hat{\phi} \;\Rightarrow\; E_{med} = 4\, f\, N\, \hat{\phi}, \qquad E = ff\, E_{med} = 4\, ff\, f\, N\, \hat{\phi} = \frac{2\pi}{\sqrt{2}}\, f\, N\, \hat{\phi}`,
        },
        {
          type: "box",
          kind: "note",
          title: "Por qué importa",
          body: [
            {
              type: "p",
              text: String.raw`La expresión $E = 4{,}44\, f\, N\, \hat{\phi}$ es de suma importancia en la teoría de máquinas eléctricas de corriente alterna: tiene en cuenta el diseño del devanado (a través del número de espiras $N$) y la carga magnética del núcleo (por ahora de aire) a través del flujo máximo $\hat{\phi}$.`,
            },
          ],
        },
      ],
    },
    {
      id: "bobina-real",
      title: "La bobina con resistencia: diagrama fasorial y potencias",
      blocks: [
        {
          type: "p",
          text: String.raw`Si ahora se considera la resistencia $R$ del conductor con el que se construyó la bobina (medida o calculada), el circuito eléctrico equivalente para frecuencias industriales es una resistencia $R$ en serie con la f.e.m. $e_{(t)}$ de la bobina. Aplicando la segunda ley de Kirchhoff:`,
        },
        {
          type: "eq",
          tex: String.raw`u_{(t)} - R\, i_{(t)} - e_{(t)} = 0 \;\Rightarrow\; u_{(t)} = e_{(t)} + R\, i_{(t)}`,
        },
        {
          type: "p",
          text: String.raw`Escrita fasorialmente:`,
        },
        { type: "eq", tex: String.raw`\bar{U} = \bar{E} + R\,\bar{I}` },
        {
          type: "p",
          text: String.raw`Con $i_{(t)} = \hat{I}\,\mathrm{sen}(\omega t)$, el flujo proporcional $\phi_{(t)} = k\, i_{(t)} = \hat{\phi}\,\mathrm{sen}(\omega t)$, la f.e.m. $e_{(t)} = \hat{E}\cos(\omega t)$ y la caída $R\, i_{(t)} = u_{R(t)} = \hat{U}_R\,\mathrm{sen}(\omega t)$, el diagrama fasorial es el siguiente: $\bar{I}$ está en fase con el flujo $\bar{\phi}$, $\bar{E}$ está a 90° ($\psi = 90^\circ$) y $\bar{U}$ es la suma de $\bar{E}$ y $R\,\bar{I}$.`,
        },
        {
          type: "fig",
          src: "/apuntes/u5/fasorial-bobina.svg",
          alt: "Diagrama fasorial: el flujo y la corriente sobre el eje horizontal, la f.e.m. E a 90 grados, la caída R por I horizontal y la tensión U como suma de ambas.",
          caption: String.raw`Diagrama fasorial de la bobina con resistencia: $\bar{U} = \bar{E} + R\,\bar{I}$, con $\bar{E}$ a $\psi = 90^\circ$ de $\bar{I}$ y $\bar{\phi}$.`,
        },
        { type: "h3", text: String.raw`Potencia activa: pérdidas en el cobre` },
        {
          type: "p",
          text: String.raw`Sabemos que $P = |\bar{U}|\,|\bar{I}|\cos\phi$. Del fasorial se ve que $|\bar{U}|\cos\phi = R\,|\bar{I}|$, por lo tanto:`,
        },
        { type: "eq", tex: String.raw`P = |\bar{I}|^2\, R` },
        {
          type: "p",
          text: String.raw`Esta potencia activa representa las pérdidas por efecto Joule en la resistencia del conductor: son las **pérdidas en el cobre**.`,
        },
        { type: "h3", text: String.raw`Potencia reactiva` },
        {
          type: "p",
          text: String.raw`Análogamente $Q = |\bar{U}|\,|\bar{I}|\,\mathrm{sen}\,\phi$ y, del fasorial, $|\bar{U}|\,\mathrm{sen}\,\phi = |\bar{E}|$, por lo tanto:`,
        },
        { type: "eq", tex: String.raw`Q = |\bar{E}|\,|\bar{I}|` },
        {
          type: "p",
          text: String.raw`Es la potencia reactiva de la bobina, caracterizada por su reactancia inductiva. En las bobinas con núcleo ferromagnético se busca que $Q \gg P$, es decir $X \gg R$, como se verá más adelante.`,
        },
      ],
    },
    {
      id: "inductancia-propia-mutua",
      title: "Autoinductancia e inductancia mutua",
      blocks: [
        {
          type: "p",
          text: String.raw`Joseph Henry encontró, hacia 1830, que la electricidad que circula en un circuito tiene una propiedad análoga a la cantidad de movimiento en mecánica. La cantidad de movimiento de un objeto es $\vec{p} = m\,\vec{v}$: el producto de la velocidad por una característica del objeto, la masa. En forma similar, el **momento electrocinético** de la electricidad es $L\, i$: el producto de la corriente que circula por una característica del circuito llamada **inductancia**.`,
        },
        { type: "h3", text: String.raw`Autoinductancia de una bobina` },
        {
          type: "p",
          text: String.raw`Consideremos un circuito magnético cerrado (núcleo de longitud media $l$ y sección $S$) con una bobina de $N_1$ espiras por la que circula $i_1$ y produce el flujo $\phi_1$. Faraday calculó los enlaces de flujo (flujo concatenado) de la bobina como $N_1\,\phi_1$, y demostró que esta cantidad es igual al momento electrocinético del circuito:`,
        },
        {
          type: "eq",
          tex: String.raw`N_1\,\phi_1 = L_1\, i_1 \;\Rightarrow\; L_1 = \frac{N_1\,\phi_1}{i_1}`,
        },
        {
          type: "p",
          text: String.raw`Es decir, la inductancia es la razón entre el flujo enlazado y la corriente que lo crea. Para expresarla con datos constructivos, se aplica la ley de Ampère al circuito magnético a lo largo de la línea media magnética de longitud $l$. Con campo uniforme:`,
        },
        {
          type: "fig",
          src: "/apuntes/u5/dos-bobinas.png",
          alt: "Núcleo magnético cuadrado con dos bobinas, N1 con corriente i1 y N2 con corriente i2, y el flujo común phi12.",
          caption: String.raw`Dos bobinas ($N_1$ y $N_2$ espiras) sobre el mismo circuito magnético; $\phi_{12}$ es el flujo común. El punto marca el terminal homólogo.`,
        },
        {
          type: "eq",
          tex: String.raw`\oint H\, dl = N_1\, i_1 \;\Rightarrow\; H\, l = N_1\, i_1 \;\Rightarrow\; H = \frac{N_1\, i_1}{l}`,
        },
        {
          type: "p",
          text: String.raw`Con $B$ constante, el flujo es $\phi_1 = \oint B\, dS = B\, S$. Recordando que $B = \mu\, H$:`,
        },
        {
          type: "eq",
          tex: String.raw`B = \mu\,\frac{N_1\, i_1}{l} \;\Rightarrow\; \phi_1 = B\, S = \mu\,\frac{N_1\, i_1}{l}\, S`,
        },
        {
          type: "p",
          text: String.raw`Reemplazando $\phi_1$ en $L_1$:`,
        },
        {
          type: "eq",
          tex: String.raw`L_1 = \frac{N_1\,\phi_1}{i_1} = \frac{N_1\,\mu\, N_1\, i_1\, S}{l\, i_1} = \frac{N_1^2}{\dfrac{l}{\mu\, S}} \;\Rightarrow\; L_1 = \frac{N_1^2}{R_e} \quad\text{con}\quad R_e = \frac{l}{\mu\, S}`,
        },
        {
          type: "p",
          text: String.raw`donde $R_e$ es la **reluctancia** del circuito magnético. La permeabilidad es $\mu = \mu_0\,\mu_r$, con $\mu$ la permeabilidad magnética del material, $\mu_0 = 4\pi\, 10^{-7}\ \mathrm{Hy/m}$ la del vacío y $\mu_r$ la permeabilidad relativa del material que constituye el núcleo.`,
        },
        { type: "h3", text: String.raw`Segunda bobina e inductancia mutua` },
        {
          type: "p",
          text: String.raw`Con una segunda bobina de $N_2$ espiras sobre el mismo circuito magnético se obtiene, de la misma forma, $L_2 = N_2^2/R_e$. Ahora consideremos el flujo concatenado por la segunda bobina debido a la corriente que circula por la primera: de manera análoga se define la **inductancia mutua** del circuito 2 respecto del 1 como:`,
        },
        {
          type: "eq",
          tex: String.raw`M_{12} = \frac{N_2\,\phi_{12}}{i_1}`,
        },
        {
          type: "p",
          text: String.raw`Si se admite que el flujo de dispersión es despreciable, el flujo que concatena la bobina 2 es el mismo que produce la 1: $\phi_{12} = \phi_1 = \mu\,\dfrac{N_1\, i_1}{l}\, S$. Reemplazando:`,
        },
        {
          type: "eq",
          tex: String.raw`M_{12} = \frac{N_2\,\mu\, N_1\, i_1\, S}{l\, i_1} \;\Rightarrow\; M_{12} = \frac{N_1\, N_2}{\dfrac{l}{\mu\, S}} \;\Rightarrow\; M_{12} = \frac{N_1\, N_2}{R_e}`,
        },
        {
          type: "p",
          text: String.raw`De forma análoga, para la mutua $M_{21}$ (flujo de la bobina 2 concatenado por la 1), se llega a $M_{21} = N_1\, N_2 / R_e$. Por lo tanto:`,
        },
        { type: "eq", tex: String.raw`M_{12} = M_{21} = M` },
        { type: "h3", text: String.raw`Coeficiente de acoplamiento` },
        {
          type: "p",
          text: String.raw`En función de $L_1$ y $L_2$: de $L_1 = N_1^2/R_e$ y $L_2 = N_2^2/R_e$ se obtiene $N_1 = \sqrt{L_1 R_e}$ y $N_2 = \sqrt{L_2 R_e}$, y entonces:`,
        },
        {
          type: "eq",
          tex: String.raw`M = \frac{N_1\, N_2}{R_e} = \frac{\sqrt{L_1 R_e}\,\sqrt{L_2 R_e}}{R_e} \;\Rightarrow\; M = \sqrt{L_1\, L_2}`,
        },
        {
          type: "p",
          text: String.raw`Esto vale con acoplamiento perfecto. Si hay flujo de dispersión, el acoplamiento no es perfecto y se introduce el **coeficiente de acoplamiento** $k$:`,
        },
        {
          type: "box",
          kind: "def",
          title: "Coeficiente de acoplamiento",
          body: [
            {
              type: "eq",
              tex: String.raw`M = k\,\sqrt{L_1\, L_2} \qquad\text{con}\qquad k < 1`,
            },
          ],
        },
        {
          type: "link",
          href: "/simulators/magnetic",
          label: "Simulador de acoplamiento magnético",
          hint: "Variá el coeficiente de acoplamiento, las inductancias y la carga y mirá cómo cambian la mutua $M$, las corrientes y las tensiones.",
        },
      ],
    },
    {
      id: "ecuaciones-transformador",
      title: "Ecuaciones circuitales del transformador",
      blocks: [
        {
          type: "p",
          text: String.raw`Sea un transformador con primario de resistencia $R_1$ e inductancia propia $L_1$, secundario de resistencia $R_2$ e inductancia propia $L_2$, inductancia mutua $M$, alimentado por $u_{(t)}$ y cargado con una impedancia $\bar{Z}_L$.`,
        },
        {
          type: "fig",
          src: "/apuntes/u5/transformador.png",
          alt: "Circuito del transformador con fuente u(t), R1 y L1 en el primario, R2, L2 y la carga ZL en el secundario, con puntos homólogos y la mutua M.",
          caption: String.raw`Transformador con carga $\bar{Z}_L$. Las corrientes $i_{1(t)}$ e $i_{2(t)}$ entran por los terminales homólogos (puntos).`,
        },
        {
          type: "p",
          text: String.raw`Las ecuaciones instantáneas (dominio del tiempo) de las dos mallas son:`,
        },
        {
          type: "eq",
          tex: String.raw`\begin{aligned} R_1\, i_{1(t)} + L_1\frac{d i_{1(t)}}{dt} - M\frac{d i_{2(t)}}{dt} &= u_{(t)} \\ -M\frac{d i_{1(t)}}{dt} + R_2\, i_{2(t)} + L_2\frac{d i_{2(t)}}{dt} + Z_L\, i_{2(t)} &= 0 \end{aligned}`,
        },
        {
          type: "p",
          text: String.raw`En régimen permanente sinusoidal (dominio de la frecuencia):`,
        },
        {
          type: "eq",
          tex: String.raw`\begin{aligned} (R_1 + j\omega L_1)\,\bar{I}_1 - j\omega M\,\bar{I}_2 &= \bar{U} \\ -j\omega M\,\bar{I}_1 + (R_2 + j\omega L_2 + \bar{Z}_L)\,\bar{I}_2 &= 0 \end{aligned}`,
        },
        {
          type: "p",
          text: String.raw`Resolviendo por determinantes, $\bar{I}_1 = \Delta\bar{I}_1/\Delta$ e $\bar{I}_2 = \Delta\bar{I}_2/\Delta$, con $\Delta = (R_1 + j\omega L_1)(R_2 + j\omega L_2 + \bar{Z}_L) + (\omega M)^2$:`,
        },
        {
          type: "eq",
          tex: String.raw`\bar{I}_1 = \frac{\bar{U}\,(R_2 + j\omega L_2 + \bar{Z}_L)}{(R_1 + j\omega L_1)(R_2 + j\omega L_2 + \bar{Z}_L) + (\omega M)^2}`,
        },
        {
          type: "eq",
          tex: String.raw`\bar{I}_2 = \frac{\bar{U}\, j\omega M}{(R_1 + j\omega L_1)(R_2 + j\omega L_2 + \bar{Z}_L) + (\omega M)^2}`,
        },
        { type: "h3", text: String.raw`Impedancia vista desde la fuente` },
        {
          type: "p",
          text: String.raw`La impedancia de entrada es $\bar{Z}_{in} = \bar{U}/\bar{I}_1$:`,
        },
        {
          type: "eq",
          tex: String.raw`\bar{Z}_{in} = \frac{\bar{U}}{\bar{I}_1} = (R_1 + j\omega L_1) + \frac{(\omega M)^2}{R_2 + j\omega L_2 + \bar{Z}_L}`,
        },
        {
          type: "p",
          text: String.raw`Es decir, $\bar{Z}_{in}$ es la suma de la impedancia del primario más la impedancia del secundario **reflejada al primario**.`,
        },
        { type: "h3", text: String.raw`Relación de corrientes` },
        {
          type: "p",
          text: String.raw`El cociente de las corrientes del sistema de ecuaciones es:`,
        },
        {
          type: "eq",
          tex: String.raw`r_{corr} = \frac{\bar{I}_1}{\bar{I}_2} = \frac{R_2 + j\omega L_2 + \bar{Z}_L}{j\omega M}`,
        },
      ],
    },
    {
      id: "transformador-ideal",
      title: "Adaptación de impedancias y conservación de la potencia",
      blocks: [
        {
          type: "p",
          text: String.raw`Despreciando las resistencias de los arrollamientos, $R_1 = R_2 \approx 0$, la impedancia de entrada queda:`,
        },
        {
          type: "eq",
          tex: String.raw`\bar{Z}_{in} = j\omega L_1 + \frac{(\omega M)^2}{j\omega L_2 + \bar{Z}_L} = \frac{j\omega L_1\,(j\omega L_2 + \bar{Z}_L) + (\omega M)^2}{j\omega L_2 + \bar{Z}_L} = \frac{j\omega L_1\,\bar{Z}_L - \omega^2 L_1 L_2 + (\omega M)^2}{j\omega L_2 + \bar{Z}_L}`,
        },
        {
          type: "p",
          text: String.raw`En el transformador de potencia la carga es mucho menor que la reactancia del secundario, $\bar{Z}_L \ll j\omega L_2$, de modo que el denominador se reduce a $j\omega L_2$:`,
        },
        {
          type: "eq",
          tex: String.raw`\bar{Z}_{in} \approx \frac{j\omega L_1\,\bar{Z}_L - \omega^2 L_1 L_2 + (\omega M)^2}{j\omega L_2}`,
        },
        {
          type: "p",
          text: String.raw`Con acoplamiento perfecto, $k = 1$ y $M = \sqrt{L_1 L_2}$, de modo que $(\omega M)^2 = \omega^2 L_1 L_2$ y los términos en $\omega^2$ se cancelan:`,
        },
        {
          type: "eq",
          tex: String.raw`\bar{Z}_{in} = \frac{j\omega L_1\,\bar{Z}_L}{j\omega L_2} = \frac{L_1}{L_2}\,\bar{Z}_L`,
        },
        {
          type: "p",
          text: String.raw`Como $L_1 = N_1^2/R_e$ y $L_2 = N_2^2/R_e$:`,
        },
        {
          type: "box",
          kind: "thm",
          title: "Impedancia reflejada",
          body: [
            {
              type: "eq",
              tex: String.raw`\bar{Z}_{in} = \frac{N_1^2}{N_2^2}\,\bar{Z}_L = a^2\,\bar{Z}_L \qquad\text{con}\qquad a = \frac{N_1}{N_2}`,
            },
            {
              type: "p",
              text: String.raw`donde $a$ es la **relación de transformación**.`,
            },
          ],
        },
        {
          type: "p",
          text: String.raw`Esta expresión pone de manifiesto la importante propiedad del transformador de **adaptar impedancias**: eligiendo una relación de transformación adecuada se puede lograr que la resistencia de carga reflejada al primario sea igual a la resistencia interna del generador, permitiendo así la máxima transferencia de potencia a la carga.`,
        },
        { type: "h3", text: String.raw`Relaciones de corrientes y tensiones` },
        {
          type: "p",
          text: String.raw`Volviendo a la relación de corrientes, con $R_2 = 0$ y $\bar{Z}_L \ll j\omega L_2$:`,
        },
        {
          type: "eq",
          tex: String.raw`\frac{\bar{I}_1}{\bar{I}_2} = \frac{j\omega L_2}{j\omega M} = \frac{L_2}{M} = \frac{N_2^2/R_e}{\sqrt{L_1 L_2}} = \frac{N_2^2}{R_e\sqrt{\dfrac{N_1^2}{R_e}\cdot\dfrac{N_2^2}{R_e}}} = \frac{N_2^2}{N_1\, N_2}`,
        },
        {
          type: "eq",
          tex: String.raw`\frac{\bar{I}_1}{\bar{I}_2} = \frac{N_2}{N_1} = \frac{1}{a}`,
        },
        {
          type: "p",
          text: String.raw`La tensión de entrada es $U_1 = I_1\, Z_{in}$ y la tensión secundaria $U_2 = I_2\, Z_L$. Entonces:`,
        },
        {
          type: "eq",
          tex: String.raw`\frac{U_1}{U_2} = \frac{I_1\, Z_{in}}{I_2\, Z_L} = \frac{I_1}{I_2}\cdot\frac{a^2\, Z_L}{Z_L} = \frac{1}{a}\, a^2 \;\Rightarrow\; \frac{U_1}{U_2} = a`,
        },
        {
          type: "p",
          text: String.raw`Como $I_1/I_2 = 1/a$, resulta $a = I_2/I_1$, y por lo tanto:`,
        },
        {
          type: "eq",
          tex: String.raw`\frac{U_1}{U_2} = \frac{I_2}{I_1} \;\Rightarrow\; U_1\, I_1 = U_2\, I_2 \;\Rightarrow\; S_1 = S_2`,
        },
        {
          type: "p",
          text: String.raw`Es decir, el transformador tiene la propiedad de **conservar la potencia aparente**.`,
        },
      ],
    },
    {
      id: "determinacion-parametros",
      title: "Determinación de parámetros: inductancias propias y mutuas",
      blocks: [
        {
          type: "p",
          text: String.raw`Las inductancias propias y mutuas se determinan con dos ensayos, cada uno alimentando uno de los arrollamientos mediante un autotransformador (tensión regulable) y dejando el otro abierto.`,
        },
        {
          type: "fig",
          src: "/apuntes/u5/ensayo-parametros.png",
          alt: "Conexión I: se alimenta el primario y se miden I10, U1 y U20. Conexión II: se alimenta el secundario y se miden I20, U2 y U10.",
          caption: String.raw`Conexión I (arriba): se mide $I_{10}$, $U_1$ y $U_{20}$. Conexión II (abajo): se mide $I_{20}$, $U_2$ y $U_{10}$.`,
        },
        {
          type: "ul",
          items: [
            String.raw`**Conexión I:** se lleva $U_1$ a tensión nominal y se miden $I_{10}$, $U_1$ y $U_{20}$ (secundario abierto).`,
            String.raw`**Conexión II:** se lleva $U_2$ a tensión nominal secundaria y se miden $I_{20}$, $U_2$ y $U_{10}$ (primario abierto).`,
          ],
        },
        {
          type: "p",
          text: String.raw`Con las reactancias $X_{L1} = \omega L_1$, $X_{M12} = \omega M_{12}$, $X_{L2} = \omega L_2$ y $X_{M21} = \omega M_{21}$:`,
        },
        {
          type: "eq",
          tex: String.raw`\begin{aligned} X_{L1} &= \omega L_1 \Rightarrow L_1 = \frac{U_1}{\omega\, I_{10}} \\ X_{M12} &= \omega M_{12} \Rightarrow M_{12} = \frac{U_{20}}{\omega\, I_{10}} \\ X_{L2} &= \omega L_2 \Rightarrow L_2 = \frac{U_2}{\omega\, I_{20}} \\ X_{M21} &= \omega M_{21} \Rightarrow M_{21} = \frac{U_{10}}{\omega\, I_{20}} \end{aligned}`,
        },
        {
          type: "p",
          text: String.raw`Se debe verificar que $M_{12} = M_{21}$. El coeficiente de acoplamiento sale de $M = k\sqrt{L_1 L_2}$, o sea $M^2 = k^2 L_1 L_2$:`,
        },
        {
          type: "eq",
          tex: String.raw`k^2 = \frac{M^2}{L_1 L_2} = \frac{M_{12}\, M_{21}}{L_1 L_2} = \frac{U_{20}}{\omega I_{10}}\cdot\frac{U_{10}}{\omega I_{20}}\cdot\frac{1}{\dfrac{U_1}{\omega I_{10}}}\cdot\frac{1}{\dfrac{U_2}{\omega I_{20}}} \;\therefore\; k = \sqrt{\frac{U_{20}\, U_{10}}{U_1\, U_2}}`,
        },
      ],
    },
    {
      id: "puntos-homologos",
      title: "Determinación de puntos homólogos",
      blocks: [
        {
          type: "p",
          text: String.raw`Los **puntos homólogos** (terminales de igual polaridad instantánea) indican cómo están arrollados los bobinados entre sí, y de ellos depende el signo de los términos de mutua inducción en las ecuaciones de malla. Se determinan experimentalmente.`,
        },
        { type: "h3", text: String.raw`1. Con corriente continua` },
        {
          type: "p",
          text: String.raw`Se conecta una fuente de continua $E$ al primario mediante una llave y un amperímetro con polaridad conocida al secundario. Se observa si la aguja deflecta en el sentido de la deflexión del instrumento. Si es así, la fuente $E$ impone el (+) en el terminal conectado a su positivo y el amperímetro tiene la polaridad indicada para que la aguja deflecte en sentido horario: son correspondientes, por ejemplo, ($u$ y $U$). Si el amperímetro deflecta en sentido antihorario, los correspondientes son ($u$; $V$).`,
        },
        {
          type: "fig",
          src: "/apuntes/u5/homologos-cc.png",
          alt: "Fuente de continua E con llave L en el primario del transformador, y un amperímetro con polaridad marcada en el secundario.",
          caption: String.raw`Determinación de puntos homólogos con corriente continua: al cerrar la llave L se observa el sentido de la deflexión del amperímetro del secundario.`,
        },
        {
          type: "p",
          text: String.raw`Para justificarlo analicemos el lazo primario (fuente $E$, resistencia $R$ e inductancia $L$ en serie). Por la segunda ley de Kirchhoff, $E - u_R - u_L = 0$, es decir:`,
        },
        {
          type: "eq",
          tex: String.raw`L\,\frac{di_{(t)}}{dt} = E - i_{(t)}\, R \;\Rightarrow\; \frac{di}{E - i R} = \frac{1}{L}\,dt`,
        },
        {
          type: "p",
          text: String.raw`Integrando con $i(0) = 0$ y el cambio de variable $u = E - iR$, $du = -R\, di$:`,
        },
        {
          type: "eq",
          tex: String.raw`\frac{1}{(-R)}\int_0^i \frac{(-R)\,di}{E - iR} = \frac{1}{L}\int_0^t dt \;\Rightarrow\; \frac{1}{(-R)}\ln\frac{E - iR}{E} = \frac{t}{L} \;\Rightarrow\; \ln\frac{E - iR}{E} = -\frac{R}{L}\,t = -\frac{t}{\tau}`,
        },
        {
          type: "p",
          text: String.raw`con $\tau = L/R$. Despejando:`,
        },
        {
          type: "eq",
          tex: String.raw`E - i R = E\, e^{-t/\tau} \;\Rightarrow\; i_{(t)} = \frac{E}{R}\left(1 - e^{-t/\tau}\right)`,
        },
        {
          type: "p",
          text: String.raw`Esta función describe cómo varía la corriente cuando se conecta $E$ (continua) al circuito primario del transformador. Gracias a esa variación durante el transitorio de conexión, y mientras dure el tiempo de establecimiento de la corriente primaria $E/R_1$, aparece en el núcleo un flujo magnético variable. Durante ese transitorio, en el secundario se induce una f.e.m. tal que, de estar el circuito cerrado, circularía una corriente que genere un flujo opuesto al debido a $i_1$:`,
        },
        {
          type: "eq",
          tex: String.raw`e_{12} = M\,\frac{d i_{1(t)}}{dt}`,
        },
        {
          type: "fig",
          src: "/apuntes/u5/transitorio-cc.png",
          alt: "Núcleo con primario alimentado por E a través de R1 y secundario cerrado sobre R2 con llave LL; el flujo variable del primario induce una corriente i2 que se opone.",
          caption: String.raw`Transitorio de conexión de $E$: el flujo variable induce en el secundario una f.e.m. $e_{12} = M\,di_1/dt$ de polaridad tal que se opone al flujo del primario.`,
        },
        {
          type: "p",
          text: String.raw`Este esquema es útil para establecer la polaridad (transitoria) del bobinado secundario cuando en el primario se conecta $E$ con la polaridad indicada, es decir, para determinar los terminales correspondientes (puntos de igual polaridad instantánea).`,
        },
        { type: "h3", text: String.raw`2. Con corriente alterna` },
        {
          type: "p",
          text: String.raw`**2.1 Utilizando un amperímetro.** Se alimenta el circuito con tensión reducida a través de un amperímetro. En la **conexión I** se unen con un puente dos terminales (por ejemplo $V$ con $v$) y se mide la corriente $A_I$; en la **conexión II** se invierte la conexión del bobinado secundario (puente entre $V$ y $u$), manteniendo la tensión constante, y se mide $A_{II}$. Luego se comparan ambas lecturas.`,
        },
        {
          type: "fig",
          src: "/apuntes/u5/homologos-amperimetro.png",
          alt: "Conexión I: puente entre V y v. Conexión II: puente entre V y u. En ambas, un amperímetro y un voltímetro alimentan el primario.",
          caption: String.raw`Ensayo con amperímetro: conexión I (arriba) y conexión II (abajo); cambia el terminal del secundario que se une por el puente.`,
        },
        {
          type: "p",
          text: String.raw`Como $A = U/X$ con la misma tensión, la mayor corriente corresponde a la menor reactancia equivalente. Si $A_{II} > A_I$:`,
        },
        {
          type: "eq",
          tex: String.raw`A_{II} = \frac{U}{X_{II}},\; A_I = \frac{U}{X_I} \;\Rightarrow\; \frac{U}{X_{II}} > \frac{U}{X_I} \;\Rightarrow\; X_I > X_{II}`,
        },
        {
          type: "eq",
          tex: String.raw`X_I = X_{L1} + X_{L2} + 2X_M \;\;\text{(conexión aditiva)}, \qquad X_{II} = X_{L1} + X_{L2} - 2X_M \;\;\text{(conexión sustractiva)}`,
        },
        {
          type: "p",
          text: String.raw`Por lo tanto los puntos homólogos son ($U$; $v$) o ($V$; $u$); este último par ($V$; $u$) son los puntos interconectados por el puente en la conexión II.`,
        },
        {
          type: "p",
          text: String.raw`Si en cambio $A_I > A_{II}$, entonces $X_{II} > X_I$: la conexión I es sustractiva ($X_I = X_{L1} + X_{L2} - 2X_M$) y la II aditiva ($X_{II} = X_{L1} + X_{L2} + 2X_M$). Los puntos homólogos son ($U$; $u$) o ($V$; $v$); este último par ($V$; $v$) son los puntos interconectados por el puente en la conexión I.`,
        },
        {
          type: "p",
          text: String.raw`**2.2 Utilizando tres voltímetros.** Se alimenta el primario con $V_1$, se mide $V_2$ en el secundario y un tercer voltímetro $V_3$ entre los terminales no puenteados, de modo que $V_3$ mide la tensión de ambos bobinados en serie. En la **conexión I** se observa $V_{3I}$, que puede ser $V_1 + V_2$ o $V_1 - V_2$. Luego se cambia la conexión del puente (**conexión II**) y se observa $V_{3II}$, con las mismas dos alternativas.`,
        },
        {
          type: "fig",
          src: "/apuntes/u5/homologos-voltimetros.png",
          alt: "Núcleo con dos bobinas, voltímetros V1 y V2 en cada bobinado y un tercer voltímetro V3 entre ambos bobinados, con un puente entre los terminales superiores.",
          caption: String.raw`Ensayo con tres voltímetros (conexión I): $V_3$ mide $V_1 + V_2$ o $V_1 - V_2$ según la polaridad relativa.`,
        },
        {
          type: "ul",
          items: [
            String.raw`Si $V_{3II} > V_{3I}$, entonces $V_{3II} = V_1 + V_2$ y los puntos homólogos son los unidos por el puente en la **conexión I**.`,
            String.raw`Si $V_{3II} < V_{3I}$, entonces $V_{3II} = V_1 - V_2$ y los puntos homólogos son los unidos por el puente en la **conexión II**.`,
          ],
        },
        {
          type: "link",
          href: "/labs/circuitos-acoplados",
          label: "Laboratorio: circuitos acoplados (TP2)",
          hint: "Ensayos de parámetros (inductancias propias, mutua y coeficiente de acoplamiento) y determinación de puntos homólogos sobre un transformador real.",
        },
      ],
    },
    {
      id: "circuito-conductivo-equivalente",
      title: "Circuito conductivo equivalente",
      blocks: [
        {
          type: "p",
          text: String.raw`Un circuito con acoplamiento magnético puede reemplazarse por otro **conductivo** (sin acoplamiento) que tenga las mismas ecuaciones. Partimos del circuito de dos mallas con acoplamiento: fuente $u_{(t)}$, $R_1$ y $L_1$ en el primario, $R_2$, $L_2$ y una resistencia de carga $R$ en el secundario, con mutua $M$ y puntos homólogos como en la figura del transformador. Aplicando la segunda ley de Kirchhoff en ambas mallas:`,
        },
        {
          type: "eq",
          tex: String.raw`\begin{aligned} u_{(t)} - R_1 i_{1(t)} - L_1\frac{di_1}{dt} + M_{21}\frac{di_2}{dt} &= 0 &&\text{(malla 1)} \\ -R_2\, i_{2(t)} - R\, i_{2(t)} - L_2\frac{di_2}{dt} + M_{12}\frac{di_1}{dt} &= 0 &&\text{(malla 2)} \end{aligned}`,
        },
        {
          type: "p",
          text: String.raw`Recordemos el significado de cada término:`,
        },
        {
          type: "ul",
          items: [
            String.raw`$-L_1\,\dfrac{di_1}{dt} = e_{11}$: f.e.m. de autoinducción de la bobina 1.`,
            String.raw`$-L_2\,\dfrac{di_2}{dt} = e_{22}$: f.e.m. de autoinducción de la bobina 2.`,
            String.raw`$+M_{21}\,\dfrac{di_2}{dt} = e_{21}$: f.e.m. de inducción en la bobina 1 debida a la corriente que circula por la bobina 2.`,
            String.raw`$+M_{12}\,\dfrac{di_1}{dt} = e_{12}$: f.e.m. de inducción en la bobina 2 debida a la corriente que circula por la bobina 1.`,
          ],
        },
        {
          type: "box",
          kind: "note",
          title: "Por qué los signos de $e_{11}$ y $e_{21}$ son opuestos",
          body: [
            {
              type: "p",
              text: String.raw`El signo (+) que precede al término $M_{21}\,di_2/dt$ se debe a que la corriente $i_{2(t)}$ en la bobina 2 **no** entra por el terminal homólogo, mientras que $i_{1(t)}$ en la bobina 1 sí entra por el homólogo indicado. Entonces $i_2$ genera en la bobina 1 un flujo en oposición al flujo propio (el generado por $i_1$), y al plantear la malla 1 los signos de $e_{11}$ y $e_{21}$ deben ser opuestos. El análisis es idéntico para $M_{12}\,di_1/dt$ y $L_2\,di_2/dt$ en la malla 2.`,
            },
          ],
        },
        {
          type: "p",
          text: String.raw`Ordenando las ecuaciones de malla en el dominio del tiempo y pasando al dominio de la frecuencia:`,
        },
        {
          type: "eq",
          tex: String.raw`\begin{aligned} (R_1 + j\omega L_1)\,\bar{I}_1 - j\omega M_{21}\,\bar{I}_2 &= \bar{U} \\ -j\omega M_{12}\,\bar{I}_1 + \left[(R_2 + R) + j\omega L_2\right]\bar{I}_2 &= 0 \end{aligned}`,
        },
        {
          type: "p",
          text: String.raw`Si el flujo disperso es prácticamente despreciable, $X_{M12} = X_{M21} = X_M$, y las ecuaciones quedan:`,
        },
        {
          type: "eq",
          tex: String.raw`\begin{aligned} (R_1 + jX_{L1})\,\bar{I}_1 - jX_M\,\bar{I}_2 &= \bar{U} \\ -jX_M\,\bar{I}_1 + \left[(R_2 + R) + jX_{L2}\right]\bar{I}_2 &= 0 \end{aligned}`,
        },
        {
          type: "p",
          text: String.raw`con matriz de impedancias:`,
        },
        {
          type: "eq",
          tex: String.raw`\begin{pmatrix} R_1 + jX_{L1} & -jX_M \\ -jX_M & (R_2 + R) + jX_{L2} \end{pmatrix}`,
          label: "1",
        },
        {
          type: "p",
          text: String.raw`Ensayemos ahora un circuito conductivo de dos mallas con tres impedancias: $\bar{Z}_1$ en serie con la fuente en la primera malla, $\bar{Z}_3$ como rama común a ambas mallas, y $\bar{Z}_2$ más la resistencia $R$ en la segunda malla. Sus ecuaciones de malla son:`,
        },
        {
          type: "eq",
          tex: String.raw`\begin{aligned} (\bar{Z}_1 + \bar{Z}_3)\,\bar{I}_1 - \bar{Z}_3\,\bar{I}_2 &= \bar{U} \\ -\bar{Z}_3\,\bar{I}_1 + (\bar{Z}_2 + \bar{Z}_3 + R)\,\bar{I}_2 &= 0 \end{aligned}`,
        },
        {
          type: "p",
          text: String.raw`y su matriz de impedancias:`,
        },
        {
          type: "eq",
          tex: String.raw`\begin{pmatrix} \bar{Z}_1 + \bar{Z}_3 & -\bar{Z}_3 \\ -\bar{Z}_3 & \bar{Z}_2 + \bar{Z}_3 + R \end{pmatrix}`,
          label: "2",
        },
        {
          type: "p",
          text: String.raw`Comparando las matrices (1) y (2) elemento a elemento:`,
        },
        {
          type: "eq",
          tex: String.raw`\begin{aligned} R_1 + jX_{L1} &= \bar{Z}_1 + \bar{Z}_3 && (3) \\ -jX_M &= -\bar{Z}_3 && (4) \\ (R_2 + R) + jX_{L2} &= \bar{Z}_2 + \bar{Z}_3 + R && (5) \end{aligned}`,
        },
        {
          type: "p",
          text: String.raw`De (4): $\bar{Z}_3 = jX_M = j\omega M$. Reemplazando en (3):`,
        },
        {
          type: "eq",
          tex: String.raw`\bar{Z}_1 = R_1 + j(X_{L1} - X_M) = R_1 + j\omega\,(L_1 - M)`,
        },
        {
          type: "p",
          text: String.raw`y en (5):`,
        },
        {
          type: "eq",
          tex: String.raw`\bar{Z}_2 = R_2 + j(X_{L2} - X_M) = R_2 + j\omega\,(L_2 - M)`,
        },
        {
          type: "box",
          kind: "thm",
          title: "Circuito conductivo equivalente",
          body: [
            {
              type: "p",
              text: String.raw`El circuito con acoplamiento magnético equivale a un circuito de dos mallas que comparten una rama con la inductancia $M$ (rama común, $\bar{Z}_3 = j\omega M$), con las ramas serie $R_1 + j\omega(L_1 - M)$ en la malla 1 y $R_2 + j\omega(L_2 - M)$ en la malla 2.`,
            },
          ],
        },
        {
          type: "fig",
          src: "/apuntes/u5/equivalente.png",
          alt: "Circuito equivalente conductivo: fuente U, R1 y (L1 - M) en serie en la primera malla, rama común M, y R2 y (L2 - M) en serie con la carga R en la segunda malla.",
          caption: String.raw`Circuito conductivo equivalente del circuito con acoplamiento magnético: ramas $(L_1 - M)$ y $(L_2 - M)$ y rama común $M$.`,
        },
        {
          type: "link",
          href: "/simulators/kirchhoff-ac",
          label: "Simulador de mallas en CA",
          hint: "Resolvé las mallas del circuito equivalente conductivo con impedancias complejas.",
        },
      ],
    },
  ],
};
