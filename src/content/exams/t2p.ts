import type { Doc } from "../apuntes/types";

/** Apuntes de la cátedra que son la fuente original de cada hoja. */
const U7 = [
  "UNIDAD N°7 Serie de Fourier Rev.03.pdf",
  "UNIDAD N°7 Poliarmónicas Rev. 07.pdf",
];
const U6_POLIFASICOS = ["UNIDAD N°6 Sistemas Polifásicos Rev. 06.pdf"];
const U6_POTENCIA = ["UNIDAD N°6 Potencia en Sistemas Trifásicos Rev. 05.pdf"];

const full: Doc = {
  slug: "teoria-2p",
  title: "Teoría 2P",
  summary:
    "Resumen de circuitos alineales con tensión senoidal (Fourier, neutro, potencias P, Q, S, D y consecuencias en las instalaciones) y cuatro preguntas de desarrollo resueltas: carga en estrella, método de Aron, carga alineal con armónicas 1, 2, 3 y 9, y campo magnético rotante.",
  sources: U7,
  sections: [
    // ------------------------------------------------------------------
    // PARTE 1: RESUMEN TEÓRICO
    // ------------------------------------------------------------------
    {
      id: "resumen-concepto",
      title: "Resumen teórico: concepto de circuito alineal",
      blocks: [
        {
          type: "p",
          text: String.raw`La hoja tiene dos partes: el **resumen teórico** de circuitos alineales con tensión senoidal (este apartado y los siguientes hasta las consecuencias en las instalaciones) y las **preguntas de desarrollo** resueltas (de la pregunta 1 a la 4).`,
        },
        {
          type: "box",
          kind: "def",
          title: "Circuito alineal",
          body: [
            {
              type: "p",
              text: String.raw`Un circuito **alineal** (no lineal) contiene elementos cuya relación $v$–$i$ no es lineal, es decir, no cumple superposición ni homogeneidad. Ejemplos: diodos y rectificadores, tiristores, núcleos ferromagnéticos saturados (transformadores, balastos), arcos eléctricos, fuentes conmutadas y variadores de frecuencia.`,
            },
          ],
        },
        {
          type: "p",
          text: String.raw`Si se alimenta con tensión senoidal pura,`,
        },
        {
          type: "eq",
          tex: String.raw`v(t)=\sqrt{2}\,\sin(\omega_1 t)\ \ [\mathrm{V}]`,
        },
        {
          type: "p",
          text: String.raw`la corriente resulta **periódica pero no senoidal** (deformada). Una onda así se llama **poliarmónica** y, si cumple las condiciones de Dirichlet, se descompone en serie de Fourier.`,
        },
      ],
    },
    {
      id: "resumen-fourier-simetrias",
      title: "Resumen teórico: serie de Fourier y simetrías",
      blocks: [
        {
          type: "p",
          text: String.raw`Como la corriente es periódica y cumple las condiciones de Dirichlet, se la desarrolla en serie de Fourier y se la analiza como suma de senoides de distinta frecuencia:`,
        },
        {
          type: "eq",
          tex: String.raw`f(t)=\frac{a_0}{2}+\sum_{n=1}^{\infty}\Big[A_n\cos(n\omega_1 t)+B_n\sin(n\omega_1 t)\Big]`,
        },
        {
          type: "h3",
          text: "Simetrías",
        },
        {
          type: "ul",
          items: [
            String.raw`**Función impar:** solo términos seno.`,
            String.raw`**Función par:** solo términos coseno.`,
            String.raw`**Simetría de media onda**, $f(t)=-f\!\left(t+\tfrac{T}{2}\right)$: solo armónicos impares.`,
            String.raw`**Media onda e impar a la vez:** solo términos en seno, con $B_n=0$ para $n$ par.`,
          ],
        },
        {
          type: "link",
          href: "/notes/unidad-7",
          label: "Unidad 7: Fourier y poliarmónicas",
          hint: "Coeficientes, simetrías y forma compacta o compleja de la serie.",
        },
      ],
    },
    {
      id: "resumen-neutro-fase",
      title: "Resumen teórico: corriente de neutro y de fase",
      blocks: [
        {
          type: "p",
          text: String.raw`**Corriente de neutro.** Por Kirchhoff en el nodo $O'$, $i_N=i_R+i_S+i_T$. Con armónicos de orden 1, 2, 3 y 9 en cada fase, solo sobreviven los **múltiplos de 3** (cuya suma en las tres fases es algebraica):`,
        },
        {
          type: "eq",
          tex: String.raw`i_N(t)=3\hat I_3\cos(3\omega_1 t)+3\hat I_9\cos(9\omega_1 t)`,
        },
        {
          type: "p",
          text: String.raw`**Corriente de fase** (valor eficaz, suma cuadrática de todos los armónicos):`,
        },
        {
          type: "eq",
          tex: String.raw`I_{\mathrm{FASE,RMS}}=\sqrt{\sum_{n=1}^{\infty}\left(\frac{\hat I_n}{\sqrt{2}}\right)^{2}}`,
        },
        {
          type: "box",
          kind: "warn",
          body: [
            {
              type: "p",
              text: String.raw`Aun con cargas equilibradas, la corriente de neutro puede superar la de las fases, porque los armónicos de orden múltiplo de 3 (secuencia homopolar) no se anulan.`,
            },
          ],
        },
      ],
    },
    {
      id: "resumen-potencias",
      title: "Resumen teórico: potencias con tensión senoidal",
      blocks: [
        {
          type: "p",
          text: String.raw`Con tensión senoidal pura, la tensión solo tiene fundamental, de modo que solo la fundamental de corriente aporta a $P$ y $Q$ (el producto de senoides de distinta frecuencia tiene valor medio nulo):`,
        },
        {
          type: "ul",
          items: [
            String.raw`**Activa:** $P=U_1 I_1\cos\varphi_1$`,
            String.raw`**Reactiva:** $Q=U_1 I_1\sin\varphi_1$`,
            String.raw`**Aparente:** $S=U_1\sqrt{\displaystyle\sum_{k=1}^{\infty}\left(\frac{\hat I_k}{\sqrt{2}}\right)^{2}}$, es decir, $U_1$ por el valor eficaz de la corriente total.`,
          ],
        },
        {
          type: "p",
          text: String.raw`Con carga alineal **no se cumple** $S^2=P^2+Q^2$. Hay que agregar la **potencia de deformación** $D$:`,
        },
        {
          type: "eq",
          tex: String.raw`S^2=P^2+Q^2+D^2\quad\Rightarrow\quad D=\sqrt{S^2-P^2-Q^2}\ \ [\mathrm{VAD}]`,
        },
        {
          type: "p",
          text: String.raw`$D$ mide el grado de diferencia entre la onda de tensión (senoidal pura) y la de corriente (deformada). Si $D=0$, la carga es lineal. El **factor de potencia** se define como $\lambda=P/S$.`,
        },
        {
          type: "link",
          href: "/labs/poliarmonicas/ensayos",
          label: "Ensayos con analizador Fluke 435",
          hint: "Capturas de armónicas, potencias y corriente de neutro medidas.",
        },
      ],
    },
    {
      id: "resumen-conductores-rectificadores",
      title: "Resumen teórico: conductores, rectificadores y UPS",
      blocks: [
        {
          type: "h3",
          text: "Conductores",
        },
        {
          type: "ul",
          items: [
            String.raw`**Neutro:** los armónicos de orden 3 y múltiplos se suman algebraicamente en el neutro, aun con cargas equilibradas. Puede sobrecalentarse y superar la corriente de las fases. La AEA y los fabricantes piden prestar atención a estas cargas.`,
            String.raw`**Valores de fábrica:** la resistencia y la reactancia que dan los fabricantes son para 50 Hz y la temperatura máxima en servicio continuo, es decir, para cargas lineales.`,
            String.raw`**Efecto pelicular:** con la frecuencia aumenta $R$. La densidad de corriente crece en la periferia, disminuye la sección útil y aumentan los choques electrónicos y la temperatura. Con $\xi=R_{CA}/R_{CC}$, en el ejemplo de cobre de $100\ \mathrm{mm^2}$: $\xi=1$ a 50 Hz, $1{,}02$ a 150 Hz, $1{,}18$ a 450 Hz y $1{,}55$ a 1050 Hz.`,
            String.raw`**Efecto proximidad:** dos conductores cercanos se influyen mutuamente en la distribución de la corriente.`,
            String.raw`**Reactancia:** $X_{L,n}=n\,X_{L,1}$. Al aumentar $R$ y $X$, crece la caída de tensión $\Delta u\%$; en un centro informático puede aumentar entre 3 y 4 veces.`,
          ],
        },
        {
          type: "h3",
          text: "Rectificadores y UPS",
        },
        {
          type: "ul",
          items: [
            String.raw`Inyectan armónicos de orden $n=kp\pm1$, con $k$ entero y $p$ el número de pulsos. Para $p=6$ son 5, 7, 11, 13, 17 y 19, y los de mayor peso son el 5.º y el 7.º. Con $p=12$ son 11, 13, 23 y 25.`,
            String.raw`Se exige rectificador de 12 pulsos para UPS de más de 100 kVA.`,
            String.raw`La 5.ª armónica es de **secuencia inversa**: en un motor tiende a girar el rotor en sentido contrario, incrementa la corriente y sobrecalienta los bobinados.`,
            String.raw`La conmutación de los tiristores genera perturbaciones de algunos kHz que se propagan a la red externa y pueden afectar equipos audiovisuales y contadores electrónicos.`,
          ],
        },
        {
          type: "link",
          href: "/notes/unidad-7",
          label: "Unidad 7: consecuencias en las instalaciones",
          hint: "Conductores, rectificadores, transformadores, capacitores y protecciones.",
        },
      ],
    },
    {
      id: "resumen-trafos-grupos-capacitores",
      title: "Resumen teórico: transformadores, grupos, motores y capacitores",
      blocks: [
        {
          type: "h3",
          text: "Transformadores, grupos electrógenos y motores",
        },
        {
          type: "ul",
          items: [
            String.raw`**Transformadores (típicamente Dy):** los armónicos 3.º y múltiplos circulan por el primario y lo sobrecalientan. Aumentan las pérdidas en el hierro (histéresis, que depende de $f$, y Foucault, que depende de $f^2$) y en el cobre. Pueden fallar sin trabajar a plena carga, por lo que hay que **desclasificarlos** con el factor $\mathrm{THDF}$, que va de 0 a 1 y normalmente da entre 0,5 y 0,9.`,
            String.raw`**Grupos electrógenos:** se calculan para 1,5 a 1,9 veces la potencia informática. El regulador automático de tensión (RAT) y el control de velocidad se basan en el cruce por cero, que es impreciso con armónicos, lo que causa inestabilidad de velocidad y frecuencia. Los armónicos de secuencia inversa producen corrientes en el inductor (generador) o en el rotor (motor), con vibraciones y ruido anormal. Con $\mathrm{THD}_I$ mayor al 20 % de la corriente del generador, se lo debe desclasificar.`,
          ],
        },
        {
          type: "eq",
          tex: String.raw`\mathrm{THDF}=\frac{I_{rms}}{\hat I_{inst}/\sqrt{2}}=\frac{\sqrt{2}\,I_{rms}}{\hat I_{inst}}`,
        },
        {
          type: "h3",
          text: "Bancos de capacitores",
        },
        {
          type: "ul",
          items: [
            String.raw`Como $I_C=U\cdot 2\pi f\,k\,C$, la corriente crece con el orden $k$ del armónico y el banco actúa como **sumidero de armónicos de orden alto**, con sobrecalentamiento y envejecimiento prematuro. Medir la tensión no informa del problema: hay que medir corrientes.`,
            String.raw`**Resonancia:** el banco puede entrar en resonancia con la inductancia equivalente de la fuente; la corriente de ese orden se amplifica y puede destruirlo.`,
            String.raw`**Límites:** $U_{\max}\le 1{,}1\,U_N$, $I_{\max}\le 1{,}3\,I_N$ y $\mathrm{THD}_U\le 8\,\%$. En redes con muchos armónicos se usan capacitores de dieléctrico reforzado, para $I_{\max}=1{,}7\,I_N$ continua.`,
          ],
        },
      ],
    },
    {
      id: "resumen-red-proteccion",
      title: "Resumen teórico: red, maniobra, protección y tableros",
      blocks: [
        {
          type: "h3",
          text: "Red interna y externa",
        },
        {
          type: "p",
          text: String.raw`Aun con fuente senoidal pura, las corrientes armónicas distorsionan la tensión por la caída armónica residual, que **aplana los extremos de la onda**. Esto es la **polución** en la red externa y la **autopolución** en la interna. Las propias cargas generadoras sufren las consecuencias (por ejemplo, las computadoras). El impacto depende de la potencia electrónica respecto de la disponible en el PCC.`,
        },
        {
          type: "h3",
          text: "Maniobra y protección",
        },
        {
          type: "ul",
          items: [
            String.raw`**Diferenciales:** pueden dispararse de forma intempestiva, porque las corrientes de fuga capacitivas a tierra se amplifican con la frecuencia. También pueden bloquearse por tetanización del relé, lo que se evita con núcleos magnéticos de alta calidad. Un diferencial puede disparar entre $0{,}5$ y $1\,\Delta I_n$, y con 6 PC por circuito ($6\times1{,}5\ \mathrm{mA}=9\ \mathrm{mA}$, el 30 % de la sensibilidad) hay riesgo de disparo. Efectos: interrupción del servicio, pérdida de horas hombre y pérdida de seguridad de las personas.`,
            String.raw`**Neutro sin protección termomagnética:** queda sometido a sobrecarga continua, se deteriora y puede perderse el vínculo con el neutro del sistema. Además aparecen mayores caídas de tensión entre neutro y tierra.`,
          ],
        },
        {
          type: "h3",
          text: "Tableros",
        },
        {
          type: "p",
          text: String.raw`Las barras y cables de alimentación se dimensionan para la corriente de fase, por lo que el neutro queda subdimensionado. Se dimensionan las **cuatro barras por la corriente de neutro**. El calentamiento del neutro se ve como oscurecimiento de la barra, y en los gabinetes puede haber vibración por resonancia con los campos de los armónicos de alta frecuencia.`,
        },
      ],
    },

    // ------------------------------------------------------------------
    // PARTE 2: PREGUNTAS DE DESARROLLO
    // ------------------------------------------------------------------
    {
      id: "pregunta-1-estrella",
      title: "Pregunta 1: carga en estrella equilibrada con neutro ideal",
      blocks: [
        {
          type: "box",
          kind: "note",
          title: "Enunciado",
          body: [
            {
              type: "p",
              text: String.raw`Dada una carga en estrella simétrica y equilibrada con neutro ideal, deducir las ecuaciones de cálculo de $\bar I_R$, $\bar I_S$, $\bar I_T$, $\bar I_N$, $P_{Total}$, $Q_{Total}$ y $S_{Total}$. Realizar el esquema fasorial y circuital completo tomando $\bar U_R=|\bar U_R|\,e^{j0}$ (secuencia directa) y carga $\bar Z=f(R,L)$.`,
            },
          ],
        },
        {
          type: "h3",
          text: "Tensiones",
        },
        {
          type: "p",
          text: String.raw`Con secuencia directa y $U_F=|\bar U_R|=|\bar U_S|=|\bar U_T|$:`,
        },
        {
          type: "eq",
          tex: String.raw`\bar U_R=U_F\angle 0^\circ\qquad \bar U_S=U_F\angle -120^\circ\qquad \bar U_T=U_F\angle 120^\circ`,
        },
        {
          type: "p",
          text: String.raw`La tensión de línea es la diferencia de dos tensiones de fase:`,
        },
        {
          type: "eq",
          tex: String.raw`\bar U_{RS}=\bar U_R-\bar U_S=U_F\left(1-e^{-j120^\circ}\right)=U_F\left(\tfrac{3}{2}+j\tfrac{\sqrt3}{2}\right)=\sqrt{3}\,U_F\angle 30^\circ`,
        },
        {
          type: "p",
          text: String.raw`Geométricamente, el módulo es la suma de las proyecciones de $\bar U_R$ y $-\bar U_S$ sobre la bisectriz, $2U_F\cos 30^\circ$. Las otras dos resultan igual, giradas $-120^\circ$:`,
        },
        {
          type: "eq",
          tex: String.raw`U_L=|\bar U_{RS}|=|\bar U_{ST}|=|\bar U_{TR}|=2U_F\cos30^\circ=2U_F\frac{\sqrt3}{2}\ \Rightarrow\ U_L=\sqrt{3}\,U_F`,
        },
        {
          type: "h3",
          text: "Corrientes de línea y de neutro",
        },
        {
          type: "p",
          text: String.raw`Por ley de Ohm en cada fase, con $\bar Z=R+j\omega L=|Z|\angle\varphi$ y $\varphi=\arctan(\omega L/R)$:`,
        },
        {
          type: "eq",
          tex: String.raw`\bar I_R=\frac{\bar U_R}{\bar Z}=\frac{U_F}{|Z|}\angle-\varphi\quad;\quad \bar I_S=\frac{\bar U_S}{\bar Z}=\frac{U_F}{|Z|}\angle(-120^\circ-\varphi)\quad;\quad \bar I_T=\frac{\bar U_T}{\bar Z}=\frac{U_F}{|Z|}\angle(120^\circ-\varphi)`,
        },
        {
          type: "p",
          text: String.raw`Por la ley de corrientes de Kirchhoff en el neutro, como las tres corrientes tienen igual módulo y están a $120^\circ$:`,
        },
        {
          type: "eq",
          tex: String.raw`\bar I_N=\bar I_R+\bar I_S+\bar I_T=0`,
        },
        {
          type: "fig",
          src: "/exams/t2p/estrella-fasorial.png",
          alt: "Diagrama fasorial de una carga en estrella equilibrada R-L con las tensiones de fase, de línea y las corrientes atrasadas el ángulo phi",
          caption: String.raw`Diagrama fasorial de la carga en estrella equilibrada R-L (secuencia directa). Cada corriente está atrasada $\varphi$ respecto de su tensión de fase y $\bar I_N=0$.`,
        },
        {
          type: "h3",
          text: "Potencias",
        },
        {
          type: "p",
          text: String.raw`Con $I_F=|\bar I_R|=|\bar I_S|=|\bar I_T|$, la potencia activa es la suma de las tres fases (cada una con $\cos\varphi$):`,
        },
        {
          type: "eq",
          tex: String.raw`P_T=\mathrm{Re}\{\bar U_R\bar I_R^{*}\}+\mathrm{Re}\{\bar U_S\bar I_S^{*}\}+\mathrm{Re}\{\bar U_T\bar I_T^{*}\}=3\,U_F I_F\cos\varphi`,
        },
        {
          type: "p",
          text: String.raw`En estrella, $I_F=I_L$ y $U_F=U_L/\sqrt3$. Reemplazando:`,
        },
        {
          type: "eq",
          tex: String.raw`P_T=\sqrt{3}\,U_L I_L\cos\varphi\qquad Q_T=\sqrt{3}\,U_L I_L\sin\varphi\qquad S_T=\sqrt{3}\,U_L I_L`,
        },
        {
          type: "p",
          text: String.raw`Se verifica $S_T^2=P_T^2+Q_T^2$ y $P_T/S_T=\cos\varphi$ (carga lineal, $D=0$).`,
        },
        {
          type: "link",
          href: "/simulators/three-phase",
          label: "Simulador trifásico RST",
          hint: "Carga en estrella, secuencias, corriente de neutro y método de Aron.",
        },
      ],
    },
    {
      id: "pregunta-2-aron",
      title: "Pregunta 2: método de Aron",
      blocks: [
        {
          type: "box",
          kind: "note",
          title: "Enunciado",
          body: [
            {
              type: "p",
              text: String.raw`Método de Aron. Demostrar que la suma de ambos vatímetros resulta la potencia total. Realizar el fasorial completo de $\bar U$ e $\bar I$ adoptando $\bar U_R=|\bar U_R|\,e^{j0}$ (secuencia directa) y siendo "S" la fase común a ambos vatímetros. Suponer carga $\bar Z=f(R;L)$. Análisis y obtención de $P_{Total}$ y $Q_{Total}$ para el caso de generador perfecto y carga simétrica.`,
            },
          ],
        },
        {
          type: "h3",
          text: "Demostración",
        },
        {
          type: "p",
          text: String.raw`Cada vatímetro mide el producto escalar (parte real del producto con el conjugado) de la tensión de línea por la corriente de su línea:`,
        },
        {
          type: "eq",
          tex: String.raw`W_1=\mathrm{Re}\{\bar U_{RS}\bar I_R^{*}\}\qquad W_3=\mathrm{Re}\{\bar U_{TS}\bar I_T^{*}\}`,
        },
        {
          type: "p",
          text: String.raw`Con $\bar U_{RS}=\bar U_R-\bar U_S$ y $\bar U_{TS}=\bar U_T-\bar U_S$, y escribiendo los productos de forma abreviada:`,
        },
        {
          type: "eq",
          tex: String.raw`W_1+W_3=\bar U_R\bar I_R+\bar U_T\bar I_T-\bar U_S\left(\bar I_R+\bar I_T\right)`,
        },
        {
          type: "p",
          text: String.raw`Por la ley de corrientes de Kirchhoff, $\bar I_R+\bar I_S+\bar I_T=0\ \Rightarrow\ \bar I_R+\bar I_T=-\bar I_S$ (sin hilo de neutro). Entonces:`,
        },
        {
          type: "eq",
          tex: String.raw`W_1+W_3=\bar U_R\bar I_R+\bar U_S\bar I_S+\bar U_T\bar I_T=P_R+P_S+P_T=P_{Total}`,
        },
        {
          type: "p",
          text: String.raw`La demostración vale para cualquier carga (no exige simetría), siempre que el sistema sea trifilar.`,
        },
        {
          type: "h3",
          text: "Fasorial",
        },
        {
          type: "eq",
          tex: String.raw`\bar U_{RS}=\sqrt3\,U\angle30^\circ\quad;\quad \bar U_{ST}=\sqrt3\,U\angle-90^\circ\quad;\quad \bar U_{TR}=\sqrt3\,U\angle150^\circ\quad;\quad \bar U_{TS}=-\bar U_{ST}=\sqrt3\,U\angle90^\circ`,
        },
        {
          type: "p",
          text: String.raw`Con carga R-L ($\bar I_R$ atrasada $\varphi$ respecto de $\bar U_R$):`,
        },
        {
          type: "eq",
          tex: String.raw`\bar I_R=I\angle-\varphi\quad;\quad \bar I_S=I\angle(-120^\circ-\varphi)\quad;\quad \bar I_T=I\angle(120^\circ-\varphi)`,
        },
        {
          type: "p",
          text: String.raw`Los ángulos entre cada tensión de línea y la corriente de su vatímetro son:`,
        },
        {
          type: "eq",
          tex: String.raw`\theta_1=\widehat{\bar U_{RS}\bar I_R}=30^\circ-(-\varphi)=30^\circ+\varphi\qquad \theta_2=\widehat{\bar U_{TS}\bar I_T}=90^\circ-(120^\circ-\varphi)=-(30^\circ-\varphi)`,
        },
        {
          type: "p",
          text: String.raw`Como el coseno es par, $\cos\theta_2=\cos(30^\circ-\varphi)$.`,
        },
        {
          type: "fig",
          src: "/exams/t2p/aron-fasorial.png",
          alt: "Fasorial del método de Aron con secuencia directa, fase S común y carga R-L, con los ángulos theta 1 igual a 30 grados más phi y theta 2 igual a 30 grados menos phi",
          caption: String.raw`Método de Aron: fasorial con secuencia directa, fase S común y carga R-L. $W_1=U_{RS}I_R\cos\theta_1$ y $W_3=U_{TS}I_T\cos\theta_2$, con $\theta_1=30^\circ+\varphi$ y $\theta_2=30^\circ-\varphi$.`,
        },
        {
          type: "h3",
          text: "Análisis con generador perfecto y carga simétrica",
        },
        {
          type: "p",
          text: String.raw`Con $U_L=|\bar U_{RS}|=|\bar U_{TS}|$ e $I_L=|\bar I_R|=|\bar I_T|$:`,
        },
        {
          type: "eq",
          tex: String.raw`W_1=U_L I_L\cos(30^\circ+\varphi)\qquad W_3=U_L I_L\cos(30^\circ-\varphi)`,
        },
        {
          type: "eq",
          tex: String.raw`P_T=W_1+W_3=U_L I_L\cdot 2\cos30^\circ\cos\varphi=\sqrt3\,U_L I_L\cos\varphi`,
        },
        {
          type: "eq",
          tex: String.raw`W_3-W_1=U_L I_L\cdot 2\sin30^\circ\sin\varphi=U_L I_L\sin\varphi\ \Rightarrow\ Q_T=\sqrt3\,(W_3-W_1)=\sqrt3\,U_L I_L\sin\varphi`,
        },
        {
          type: "box",
          kind: "note",
          body: [
            {
              type: "p",
              text: String.raw`Esto vale con secuencia directa y la fase S como común. Con carga inductiva ($\varphi>0$): $W_3>W_1$; si $\varphi>60^\circ$, $W_1$ resulta negativo. Se tiene además $\tan\varphi=\sqrt3\,\dfrac{W_3-W_1}{W_3+W_1}$.`,
            },
          ],
        },
        {
          type: "link",
          href: "/labs/trifasica",
          label: "Laboratorio de trifásica",
          hint: "Mediciones de potencia con vatímetros y método de Aron.",
        },
        {
          type: "link",
          href: "/notes/unidad-6",
          label: "Unidad 6: sistemas polifásicos y potencia",
          hint: "Estrella y triángulo, teoremas de Blondel, método de Aron y campo rotante.",
        },
      ],
    },
    {
      id: "pregunta-3-alineal",
      title: "Pregunta 3: carga alineal con armónicas 1, 2, 3 y 9",
      blocks: [
        {
          type: "box",
          kind: "note",
          title: "Enunciado",
          body: [
            {
              type: "p",
              text: String.raw`Dada una carga alineal conectada a una red $u(t)=\hat U\sin(\omega_1 t)$ en la que por la fase "R" circula una corriente con la siguiente composición armónica:`,
            },
            {
              type: "eq",
              tex: String.raw`i_R(t)=\hat I_1\cos(\omega_1 t)+\hat I_2\cos(2\omega_1 t)+\hat I_3\cos(3\omega_1 t)+\hat I_9\cos(9\omega_1 t)`,
            },
            {
              type: "p",
              text: String.raw`Suponiendo idéntica carga en las fases "S" y "T": **a.** deducir una expresión que permita calcular $I_{RMS}$ en el neutro; **b.** expresiones de $P$, $Q$ y $S$ para este caso. Justificar.`,
            },
          ],
        },
        {
          type: "box",
          kind: "warn",
          title: "Resolución deducida, no copiada",
          body: [
            {
              type: "p",
              text: String.raw`El PDF solo plantea el enunciado de esta pregunta (más el resultado $i_N(t)$ de la sección de resumen). La resolución de abajo está **deducida** a partir de ese resumen y de la unidad 7; no figura en el apunte.`,
            },
          ],
        },
        {
          type: "h3",
          text: "a. Corriente eficaz en el neutro",
        },
        {
          type: "p",
          text: String.raw`Con cargas idénticas, las corrientes de S y T son las de R con $\omega_1 t$ retrasado $120^\circ$ y $240^\circ$ en cada término (el armónico $n$ queda retrasado $n\cdot120^\circ$ y $n\cdot240^\circ$):`,
        },
        {
          type: "eq",
          tex: String.raw`i_S(t)=\sum_{n}\hat I_n\cos\!\big(n(\omega_1 t-120^\circ)\big)\qquad i_T(t)=\sum_{n}\hat I_n\cos\!\big(n(\omega_1 t-240^\circ)\big)\qquad n\in\{1,2,3,9\}`,
        },
        {
          type: "p",
          text: String.raw`Por Kirchhoff en el neutro, $i_N=i_R+i_S+i_T$. Para cada armónico, la suma de los tres términos:`,
        },
        {
          type: "ul",
          items: [
            String.raw`$n=1$ y $n=2$: tres senoides de igual amplitud desfasadas $120^\circ$ (secuencia directa para $n=1$, inversa para $n=2$): suma nula.`,
            String.raw`$n=3$ y $n=9$: $\cos 3(\omega_1 t-120^\circ)=\cos(3\omega_1 t-360^\circ)=\cos 3\omega_1 t$, y análogamente con $240^\circ$ (y con $n=9$): los tres términos están **en fase** (secuencia homopolar) y se suman algebraicamente.`,
          ],
        },
        {
          type: "eq",
          tex: String.raw`i_N(t)=3\hat I_3\cos(3\omega_1 t)+3\hat I_9\cos(9\omega_1 t)`,
        },
        {
          type: "p",
          text: String.raw`El valor eficaz es $I_N^2=\tfrac1T\int_0^T i_N^2\,dt$. Al desarrollar el cuadrado, el término cruzado $2\cdot 3\hat I_3\cdot3\hat I_9\cos 3\omega_1 t\cos9\omega_1 t$ tiene valor medio nulo (frecuencias distintas); queda la suma de los cuadrados de los valores eficaces de cada armónico:`,
        },
        {
          type: "eq",
          tex: String.raw`I_{N,RMS}=\sqrt{\left(\frac{3\hat I_3}{\sqrt2}\right)^{2}+\left(\frac{3\hat I_9}{\sqrt2}\right)^{2}}=3\sqrt{\left(\frac{\hat I_3}{\sqrt2}\right)^{2}+\left(\frac{\hat I_9}{\sqrt2}\right)^{2}}=\frac{3}{\sqrt2}\sqrt{\hat I_3^{2}+\hat I_9^{2}}`,
        },
        {
          type: "p",
          text: String.raw`Para comparar, la corriente eficaz de cada fase es:`,
        },
        {
          type: "eq",
          tex: String.raw`I_{FASE,RMS}=\sqrt{\left(\frac{\hat I_1}{\sqrt2}\right)^{2}+\left(\frac{\hat I_2}{\sqrt2}\right)^{2}+\left(\frac{\hat I_3}{\sqrt2}\right)^{2}+\left(\frac{\hat I_9}{\sqrt2}\right)^{2}}`,
        },
        {
          type: "box",
          kind: "example",
          title: "Chequeo",
          body: [
            {
              type: "p",
              text: String.raw`Si la corriente fuera solo de tercera armónica ($\hat I_1=\hat I_2=\hat I_9=0$), $I_{FASE,RMS}=\hat I_3/\sqrt2$ y $I_{N,RMS}=3\hat I_3/\sqrt2=3\,I_{FASE,RMS}$: el neutro llevaría el triple que cada fase.`,
            },
          ],
        },
        {
          type: "h3",
          text: "b. Potencias P, Q y S (por fase)",
        },
        {
          type: "p",
          text: String.raw`La tensión es senoidal pura: solo tiene fundamental, $u(t)=\hat U\sin\omega_1 t$, con valor eficaz $U_1=\hat U/\sqrt2$. La potencia activa es el valor medio de $u\cdot i$, y el producto de senoides de distinta frecuencia tiene valor medio nulo. Entonces **solo la fundamental** de corriente, con desfasaje $\varphi_1$ respecto de la tensión, contribuye a $P$ y a $Q$:`,
        },
        {
          type: "eq",
          tex: String.raw`P=U_1 I_1\cos\varphi_1=\frac{\hat U\,\hat I_1}{2}\cos\varphi_1\qquad Q=U_1 I_1\sin\varphi_1=\frac{\hat U\,\hat I_1}{2}\sin\varphi_1`,
        },
        {
          type: "p",
          text: String.raw`En cambio, $S$ es el producto de valores eficaces totales, y por eso **incluye todas las armónicas** de corriente:`,
        },
        {
          type: "eq",
          tex: String.raw`S=U_1\,I_{FASE,RMS}=U_1\sqrt{\left(\frac{\hat I_1}{\sqrt2}\right)^{2}+\left(\frac{\hat I_2}{\sqrt2}\right)^{2}+\left(\frac{\hat I_3}{\sqrt2}\right)^{2}+\left(\frac{\hat I_9}{\sqrt2}\right)^{2}}`,
        },
        {
          type: "p",
          text: String.raw`Como $S^2=U_1^2\left(I_1^2+I_2^2+I_3^2+I_9^2\right)$ y $P^2+Q^2=U_1^2I_1^2$, resulta que $S^2>P^2+Q^2$: la diferencia la aportan las armónicas de orden 2, 3 y 9, que consumen corriente sin producir potencia (la tensión no las tiene). Se la llama potencia de deformación:`,
        },
        {
          type: "eq",
          tex: String.raw`D=\sqrt{S^2-P^2-Q^2}=U_1\sqrt{I_2^2+I_3^2+I_9^2}=U_1\sqrt{\left(\frac{\hat I_2}{\sqrt2}\right)^{2}+\left(\frac{\hat I_3}{\sqrt2}\right)^{2}+\left(\frac{\hat I_9}{\sqrt2}\right)^{2}}`,
        },
        {
          type: "p",
          text: String.raw`Para el sistema trifásico (tres fases idénticas), se multiplica por 3: $P_T=3P$, $Q_T=3Q$, $S_T=3S$; el factor de potencia es $\lambda=P/S<\cos\varphi_1$.`,
        },
        {
          type: "link",
          href: "/labs/poliarmonicas/simulator",
          label: "Simulador de armónicas",
          hint: "Armá la composición armónica y mirá el neutro y las potencias.",
        },
      ],
    },
    {
      id: "pregunta-4-campo-rotante",
      title: "Pregunta 4: campo magnético rotante (Galileo-Ferraris)",
      blocks: [
        {
          type: "box",
          kind: "note",
          title: "Enunciado",
          body: [
            {
              type: "p",
              text: String.raw`Campo magnético rotante. A partir del principio de Galileo-Ferraris, demostrar la constancia de $H$.`,
            },
          ],
        },
        {
          type: "p",
          text: String.raw`Cada bobina (R, S, T) tiene $N$ espiras, su eje magnético a $120^\circ$ geométricos de los otros, y es recorrida por la corriente de un sistema perfecto de generación. Por la ley de Ampère ($\oint\vec H\cdot d\vec l=Ni$), con $l$ la longitud del camino magnético:`,
        },
        {
          type: "eq",
          tex: String.raw`H_R=\frac{N}{l}\,i_R(t)\qquad H_S=\frac{N}{l}\,i_S(t)\qquad H_T=\frac{N}{l}\,i_T(t)`,
        },
        {
          type: "eq",
          tex: String.raw`H_R=\hat H\cos(\omega t)\qquad H_S=\hat H\cos\!\left(\omega t-\tfrac{2}{3}\pi\right)\qquad H_T=\hat H\cos\!\left(\omega t-\tfrac{4}{3}\pi\right)`,
        },
        {
          type: "p",
          text: String.raw`Cada bobina crea un campo alternativo de **eje fijo**.`,
        },
        {
          type: "box",
          kind: "thm",
          title: "Principio de Galileo-Ferraris",
          body: [
            {
              type: "p",
              text: String.raw`Todo campo alternativo de eje fijo equivale a **dos campos giratorios de amplitud $\hat H/2$**, de sentidos opuestos y velocidad angular igual a la pulsación $\omega$ de la corriente:`,
            },
            {
              type: "eq",
              tex: String.raw`H=\hat H\cos(\omega t)=\frac{\hat H}{2}e^{j\omega t}+\frac{\hat H}{2}e^{-j\omega t}`,
            },
          ],
        },
        {
          type: "h3",
          text: "Aplicación a las tres bobinas",
        },
        {
          type: "p",
          text: String.raw`Bobina R:`,
        },
        {
          type: "eq",
          tex: String.raw`\bar H_R=\frac{\hat H}{2}\left[e^{j\omega t}+e^{-j\omega t}\right]`,
        },
        {
          type: "p",
          text: String.raw`Bobina S: con $\alpha_S=\omega t-\tfrac23\pi$ su campo es $\tfrac{\hat H}{2}\left[e^{j\alpha_S}+e^{-j\alpha_S}\right]$. Como su eje está desplazado $-120^\circ$ geométricos respecto del de R, hay que referir el campo al eje RR' (multiplicar por $e^{-j2\pi/3}$):`,
        },
        {
          type: "eq",
          tex: String.raw`\bar H_S=\frac{\hat H}{2}\left[e^{j\left(\omega t-\frac{4}{3}\pi\right)}+e^{-j\omega t}\right]`,
        },
        {
          type: "p",
          text: String.raw`Bobina T: con $\alpha_T=\omega t-\tfrac43\pi$ y eje desplazado $-240^\circ$ (factor $e^{-j4\pi/3}$):`,
        },
        {
          type: "eq",
          tex: String.raw`\bar H_T=\frac{\hat H}{2}\left[e^{j\left(\omega t-\frac{8}{3}\pi\right)}+e^{-j\omega t}\right]`,
        },
        {
          type: "p",
          text: String.raw`Sumando los tres campos referidos al eje RR':`,
        },
        {
          type: "eq",
          tex: String.raw`\bar H=\bar H_R+\bar H_S+\bar H_T=\frac{\hat H}{2}\left[3e^{-j\omega t}+e^{j\omega t}\left(1+e^{-j\frac{4}{3}\pi}+e^{-j\frac{8}{3}\pi}\right)\right]`,
        },
        {
          type: "p",
          text: String.raw`Los tres campos que giran en el sentido $+\omega$ se **cancelan**, porque $1+e^{-j4\pi/3}+e^{-j8\pi/3}$ es la suma de tres fasores de igual módulo a $120^\circ$, es decir, nula. Los tres que giran en el sentido $-\omega$ quedan **en fase** y se suman:`,
        },
        {
          type: "eq",
          tex: String.raw`\bar H=\frac{3}{2}\hat H\,e^{-j\omega t}`,
        },
        {
          type: "box",
          kind: "thm",
          title: "Constancia de H",
          body: [
            {
              type: "eq",
              tex: String.raw`|\bar H|=\frac{3}{2}\hat H=\text{cte.}`,
            },
            {
              type: "p",
              text: String.raw`El campo resultante tiene **módulo constante** y **gira con velocidad angular constante** $\omega$. Lo logran tres campos desfasados $\tfrac23\pi$ en el tiempo y $\tfrac23\pi$ en el espacio. El sentido de giro lo fija la secuencia: con secuencia inversa el campo gira al revés.`,
            },
          ],
        },
        {
          type: "link",
          href: "/notes/unidad-6",
          label: "Unidad 6: campo magnético rotante",
          hint: "Teorema de Le Blanc, demostración por la identidad de Euler y velocidad sincrónica.",
        },
      ],
    },
  ],
};

const pick = (...ids: string[]) =>
  full.sections.filter((sec) => ids.includes(sec.id));

/** Resumen teórico de circuitos alineales. */
export const doc: Doc = {
  slug: "teoria-2p",
  title: "Circuitos alineales",
  summary:
    "Resumen de circuitos alineales con tensión senoidal: serie de Fourier, corriente de neutro, potencias P, Q, S y D, y consecuencias en las instalaciones.",
  sources: U7,
  sections: pick(
    "resumen-concepto",
    "resumen-fourier-simetrias",
    "resumen-neutro-fase",
    "resumen-potencias",
    "resumen-conductores-rectificadores",
    "resumen-trafos-grupos-capacitores",
    "resumen-red-proteccion",
  ),
};

export const docEstrella: Doc = {
  slug: "teoria-2p-estrella",
  title: "Carga en estrella equilibrada",
  summary:
    "Ecuaciones de corrientes, neutro y potencias de una carga en estrella simétrica y equilibrada con neutro ideal, con esquema fasorial.",
  sources: U6_POLIFASICOS,
  sections: pick("pregunta-1-estrella"),
};

export const docAron: Doc = {
  slug: "teoria-2p-aron",
  title: "Método de Aron",
  summary:
    "Demostración de que la suma de las lecturas de ambos vatímetros es la potencia total, con el fasorial completo y el análisis con carga simétrica.",
  sources: U6_POTENCIA,
  sections: pick("pregunta-2-aron"),
};

export const docAlineal: Doc = {
  slug: "teoria-2p-alineal",
  title: "Carga alineal y neutro",
  summary:
    "Corriente por el neutro y potencias P, Q y S de una carga alineal con armónicas 1, 2, 3 y 9 conectada a una red senoidal.",
  sources: U7,
  sections: pick("pregunta-3-alineal"),
};

export const docCampoRotante: Doc = {
  slug: "teoria-2p-campo-rotante",
  title: "Campo magnético rotante",
  summary:
    "Constancia del campo resultante de tres bobinas a partir del principio de Galileo Ferraris.",
  sources: U6_POLIFASICOS,
  sections: pick("pregunta-4-campo-rotante"),
};
