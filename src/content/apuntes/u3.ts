import type { Unit } from "./types";

const r = String.raw;

export const unit: Unit = {
  slug: "unidad-3",
  n: 3,
  title: "Circuitos de corriente alterna",
  summary:
    "Régimen permanente sinusoidal: valores característicos, fasores, comportamiento de R, L y C, impedancia y admitancia complejas, circuitos serie y paralelo, potencias (instantánea, activa, reactiva, compleja y aparente) y corrección del factor de potencia.",
  sources: ["UNIDAD N°3 CIRCUITOS DE CORRIENTE ALTERNA versión 03.pdf"],
  sections: [
    {
      id: "regimen-permanente-sinusoidal",
      title: "Régimen permanente sinusoidal",
      blocks: [
        {
          type: "p",
          text: r`Hasta aquí analizamos circuitos donde la carga (resistencia) estaba sometida a una excitación (fuente de tensión o de corriente) de magnitud constante. Como los sistemas de generación entregan en forma universal una f.e.m. o tensión alterna senoidal, estudiamos ahora el comportamiento de las cargas frente a este tipo de excitación y la respuesta que producen.`,
        },
        {
          type: "box",
          kind: "note",
          title: "Respuesta forzada",
          body: [
            {
              type: "p",
              text: r`El **régimen permanente sinusoidal** es la respuesta forzada a la función de excitación: la respuesta natural, provocada por los fenómenos dinámicos del circuito (por ejemplo un transitorio de conexión o desconexión), ya se extinguió.`,
            },
          ],
        },
        {
          type: "p",
          text: r`La f.e.m. o tensión en bornes de generadores, transformadores, o la que entrega la empresa de suministro de energía, se expresa como:`,
        },
        {
          type: "eq",
          tex: r`u(t)=\hat{U}\,\operatorname{sen}\!\left(\frac{2\pi}{T}\,t+\varphi_0\right)=\hat{U}\,\operatorname{sen}(\omega t+\varphi_0)`,
        },
        {
          type: "ul",
          items: [
            r`$u(t)$: tensión instantánea, varía instante a instante.`,
            r`$\hat{U}$: amplitud, el máximo valor de la onda de tensión (es uno de los valores instantáneos).`,
            r`$(\omega t+\varphi_0)$: ángulo de fase, o simplemente fase.`,
            r`$\varphi_0$: ángulo de fase para $t=0$, o fase inicial.`,
            r`$T$: período, el intervalo de tiempo mínimo en que los valores instantáneos de la onda periódica se repiten.`,
            r`$\omega=2\pi/T$: frecuencia angular o pulsación, la velocidad de variación del ángulo de fase. Unidad: $[\mathrm{rad/s}]$.`,
            r`$f=1/T$: frecuencia, magnitud inversa del período. Unidad: Hertz $=1/\mathrm{s}$. Es el número de ciclos de la onda por segundo.`,
          ],
        },
        {
          type: "fig",
          src: "/apuntes/u3/senoide.svg",
          alt: "Onda senoidal u(t) con amplitud, período T y fase inicial φ0",
          caption:
            "Tensión senoidal: amplitud $\\hat{U}$, período $T$ y fase inicial $\\varphi_0$.",
        },
      ],
    },
    {
      id: "valores-caracteristicos",
      title: "Valores característicos de una señal periódica",
      blocks: [
        {
          type: "p",
          text: r`Cuando medimos una magnitud eléctrica, un instrumento de imán fijo y bobina móvil (usado en corriente continua) indica valores **medios**, mientras que uno de hierro móvil (usado en corriente alterna) indica valores **eficaces**. Por eso conviene definir ambos conceptos y otros valores característicos que faciliten la evaluación de una señal periódica.`,
        },
        { type: "h3", text: "Valor medio de una señal senoidal" },
        {
          type: "p",
          text: r`Es el valor medio aritmético de todos los valores instantáneos de un semiperíodo. Puede considerarse como el valor de una corriente continua que transporta la misma carga que la corriente alterna en ese intervalo. Para el segundo semiperíodo la corriente continua equivalente resulta $-I$, por lo que en todo el período $T$ el valor medio de una onda senoidal es cero; por eso se integra en un semiperíodo, igualando el transporte de carga de la corriente senoidal con el de la continua equivalente:`,
        },
        {
          type: "eq",
          tex: r`I\,\frac{T}{2}=\int_0^{T/2} i(t)\,dt,\qquad i(t)=\hat{I}\operatorname{sen}(\omega t)`,
        },
        {
          type: "eq",
          tex: r`I\,\frac{T}{2}=\frac{\hat{I}}{\omega}\Big[-\cos\omega t\Big]_0^{T/2}=\frac{\hat{I}}{\omega}\,[-\cos\pi+\cos 0]=\frac{2\hat{I}}{\omega}`,
        },
        {
          type: "p",
          text: r`Despejando y reemplazando $\omega=2\pi/T$:`,
        },
        {
          type: "eq",
          tex: r`I=\frac{2}{T}\cdot\frac{2\hat{I}}{\omega}\;\Rightarrow\;\boxed{\,I=\frac{2}{\pi}\,\hat{I}\,}`,
        },
        { type: "h3", text: "Valor eficaz de una señal periódica" },
        {
          type: "p",
          text: r`El valor eficaz de una corriente periódica, $f(t)=f(t+T)$, es el valor de una corriente continua que entrega a una resistencia la misma energía que la corriente variable en el mismo período.`,
        },
        {
          type: "p",
          text: r`En corriente continua la potencia es $P=I^2R$ y la energía en el período $T$ es $W_{CC}=P\,T=I^2RT$. En corriente alterna, $p(t)=i^2(t)R$ y $W_{CA}=R\int_0^T i^2(t)\,dt$. Igualando ambas energías:`,
        },
        {
          type: "eq",
          tex: r`I^2RT=R\int_0^T i^2(t)\,dt\;\Rightarrow\; I=\sqrt{\frac{1}{T}\int_0^T i^2(t)\,dt}`,
        },
        {
          type: "p",
          text: r`El área bajo la curva $i^2(t)$ en el período representa la energía que disipa el resistor; el área bajo la recta $I^2$ debe ser idéntica. Para $i(t)=\hat{I}\operatorname{sen}(\omega t)$, con $u=\omega t$:`,
        },
        {
          type: "eq",
          tex: r`I^2=\frac{\hat{I}^2}{T}\int_0^T \operatorname{sen}^2(\omega t)\,dt=\frac{\hat{I}^2}{\omega T}\left[\frac{u}{2}-\frac{\operatorname{sen}2u}{4}\right]_0^{\omega T}=\frac{\hat{I}^2}{\omega T}\cdot\pi=\frac{\hat{I}^2}{2}`,
        },
        {
          type: "eq",
          tex: r`\boxed{\,I=\frac{\hat{I}}{\sqrt{2}}\,}`,
        },
        { type: "h3", text: "Factor de forma y factor de cresta" },
        {
          type: "box",
          kind: "def",
          title: "Factor de forma",
          body: [
            {
              type: "p",
              text: r`Es la relación entre el valor eficaz y el valor medio. Para una señal senoidal:`,
            },
            {
              type: "eq",
              tex: r`FF=\frac{\text{valor eficaz}}{\text{valor medio}}=\frac{\hat{I}/\sqrt{2}}{\frac{2}{\pi}\hat{I}}=\frac{\pi}{2\sqrt{2}}=1{,}11`,
            },
          ],
        },
        {
          type: "box",
          kind: "def",
          title: "Factor de cresta",
          body: [
            {
              type: "p",
              text: r`Es la relación entre el valor máximo (amplitud) de la onda y su valor eficaz. Para una señal senoidal:`,
            },
            {
              type: "eq",
              tex: r`FC=\frac{\text{valor máximo}}{\text{valor eficaz}}=\frac{\hat{I}}{\hat{I}/\sqrt{2}}=\sqrt{2}`,
            },
          ],
        },
        {
          type: "p",
          text: r`El factor de cresta es importante para evaluar señales en el dominio del tiempo: permite conocer la calidad del suministro eléctrico y detectar averías, por ejemplo en máquinas eléctricas. También permite conocer la influencia de las cargas con equipamiento electrónico, que pueden generar ruido o consecuencias indeseables para la red. Es decir, se evalúa la distorsión armónica de la corriente en la carga y puede interpretarse como el grado de distorsión que sufre la corriente.`,
        },
      ],
    },
    {
      id: "fasores",
      title: "Representación fasorial",
      blocks: [
        {
          type: "p",
          text: r`Una función senoidal $i(t)=\hat{I}\operatorname{sen}(\omega t)=\hat{I}\operatorname{sen}(\alpha)$ puede representarse mediante un número complejo cuyo argumento $\alpha=\omega t$ varía con el tiempo. Esta representación se llama **fasor** o representación fasorial y tiene estas características:`,
        },
        {
          type: "ul",
          items: [
            r`Gira con velocidad angular $\omega$.`,
            r`Su módulo es el valor máximo o el valor eficaz de la función, según convenga.`,
          ],
        },
        {
          type: "p",
          text: r`Es decir, usamos la metodología de los números complejos (álgebra compleja) para analizar y operar los sistemas de corriente alterna. Se habla de fasor y no de vector porque el ángulo $\alpha$ depende del tiempo más que del espacio.`,
        },
        {
          type: "box",
          kind: "def",
          title: "Fasor",
          body: [
            {
              type: "p",
              text: r`En general, una transformación es un cambio en la descripción matemática de una variable física para facilitar su cálculo. Un **fasor** es una versión transformada de la onda senoidal de tensión o corriente, que informa su magnitud y su ángulo de fase. El método fasorial transforma las funciones del dominio del tiempo al de la frecuencia, para obtener más fácilmente la solución senoidal de estado estable de la ecuación diferencial.`,
            },
          ],
        },
        {
          type: "p",
          text: r`Convenciones usadas en este apunte: $\hat{U},\hat{I}$ son amplitudes (valores máximos), $U,I$ son valores eficaces, y $\overline{U},\overline{I}$ son los fasores (números complejos). En forma exponencial, por ejemplo $\overline{U}=U\,e^{j\varphi_v}=U\angle\varphi_v$, donde $j$ es la unidad imaginaria (operador de giro).`,
        },
        {
          type: "link",
          href: "/simulators/ac",
          label: "Simulador AC: RLC serie/paralelo y fasores",
          hint: "Variá la frecuencia y los componentes y mirá cómo giran y se desfasan los fasores.",
        },
      ],
    },
    {
      id: "elementos-lineales",
      title: "El circuito y los fenómenos físicos: carga resistiva",
      blocks: [
        {
          type: "p",
          text: r`Cuando conectamos una carga lineal a una fuente de tensión senoidal circula, según las características de la carga, una corriente senoidal de la misma frecuencia que la excitación. Las cargas R, L y C se denominan **lineales** porque sus valores no dependen de la magnitud de la corriente que las atraviesa ni de la tensión aplicada. Responden a tres fenómenos físicos:`,
        },
        {
          type: "ul",
          items: [
            r`**Resistencia**: transformación irreversible de energía eléctrica en calor (un calefactor) o en otras formas, como energía mecánica o lumínica.`,
            r`**Inductor o bobina**, caracterizado por su inductancia $L$: representa los campos magnéticos variables en el tiempo. Mide la capacidad de almacenar energía en forma de campo magnético. En esta etapa se lo considera ideal (resistencia del alambre nula).`,
            r`**Capacitor**, caracterizado por su capacitancia $C$: elemento de dos terminales (por ejemplo, dos placas conductoras separadas por un dieléctrico) que almacena carga al aplicarle una diferencia de potencial; mide la capacidad de almacenar energía en forma de campo eléctrico. También se lo considera ideal.`,
          ],
        },
        { type: "h3", text: "Carga resistiva pura" },
        {
          type: "p",
          text: r`Con $u(t)=\hat{U}\operatorname{sen}(\omega t)$ aplicada a una resistencia $R$, en cualquier instante tensión y corriente se relacionan por la ley de Ohm, $u(t)=i(t)R$. Entonces:`,
        },
        {
          type: "eq",
          tex: r`i(t)=\frac{u(t)}{R}=\hat{I}\operatorname{sen}(\omega t),\qquad \hat{I}=\frac{\hat{U}}{R}`,
        },
        {
          type: "p",
          text: r`La corriente pasa por cero y toma sus valores máximos positivo y negativo en el mismo instante que la tensión: están **en fase**. Su valor máximo o eficaz es el cociente entre el de la tensión y $R$. Dividiendo por $\sqrt{2}$:`,
        },
        {
          type: "eq",
          tex: r`I=\frac{U}{R}`,
        },
      ],
    },
    {
      id: "inductor",
      title: "Carga inductiva pura",
      blocks: [
        {
          type: "p",
          text: r`Se comienza analizando el transitorio de conexión del inductor (elemento lineal ideal) porque permite explicar la ley de Faraday-Lenz; una vez extinguidas las perturbaciones nos enfocamos en el régimen permanente sinusoidal.`,
        },
        {
          type: "h3",
          text: "Continuidad de la corriente",
        },
        {
          type: "p",
          text: r`Faraday y Ampère desarrollaron el concepto de flujo magnético asociado con la corriente en el inductor. Por el principio de conservación del flujo, éste no puede presentar discontinuidades; como la corriente es la fuente del campo magnético, **la corriente en un inductor no puede variar a saltos**. Un infinitésimo antes y después de cerrar la llave debe ser la misma:`,
        },
        { type: "eq", tex: r`i(0^-)=i(0^+)` },
        {
          type: "p",
          text: r`Un salto en $t_1$ implicaría $di/dt\to\infty$, lo que exigiría una fuente que tienda a infinito (absurdo) y violaría la segunda ley de Kirchhoff un instante después de cerrar la llave. Cuando en un inductor la corriente varía a saltos, el inductor se destruye.`,
        },
        { type: "h3", text: "Deducción en el dominio del tiempo" },
        {
          type: "p",
          text: r`Al cerrar la llave en $t=0$, la segunda ley de Kirchhoff da $u(t)+e(t)=0$. En el inductor, al variar la corriente, aparece una f.e.m. de autoinducción $e(t)$ que, según la ley de Faraday-Lenz, se opone a la variación de la corriente o del flujo:`,
        },
        {
          type: "eq",
          tex: r`e(t)=-\frac{d\phi}{dt},\quad \phi=L\,i(t)\;\Rightarrow\; e(t)=-L\frac{di(t)}{dt}`,
        },
        {
          type: "p",
          text: r`Con la condición inicial $i(0^-)=i(0^+)=0$, la corriente es $i(t)=\hat{I}\operatorname{sen}(\omega t)$, y entonces:`,
        },
        {
          type: "eq",
          tex: r`\frac{di}{dt}=\omega\hat{I}\cos\omega t\;\Rightarrow\; e(t)=\omega L\hat{I}\,[-\cos\omega t]=\hat{E}\operatorname{sen}\!\left(\omega t-\frac{\pi}{2}\right),\quad \hat{E}=\omega L\hat{I}`,
        },
        {
          type: "p",
          text: r`Para una corriente senoidal, la f.e.m. de autoinducción **atrasa** $\pi/2$. Por la segunda ley de Kirchhoff:`,
        },
        {
          type: "eq",
          tex: r`u(t)=-e(t)=-\omega L\hat{I}\operatorname{sen}\!\left(\omega t-\frac{\pi}{2}\right)=\hat{U}\operatorname{sen}\!\left(\omega t+\frac{\pi}{2}\right),\quad \hat{U}=\omega L\hat{I}`,
        },
        {
          type: "p",
          text: r`En resumen:`,
        },
        {
          type: "eq",
          tex: r`\begin{cases} i(t)=\hat{I}\operatorname{sen}(\omega t)\\[2pt] u(t)=\hat{U}\operatorname{sen}\!\left(\omega t+\dfrac{\pi}{2}\right)\\[4pt] e(t)=\hat{E}\operatorname{sen}\!\left(\omega t-\dfrac{\pi}{2}\right)\end{cases}`,
        },
        { type: "h3", text: "Reactancia inductiva" },
        {
          type: "p",
          text: r`Dividiendo $\hat{U}=\omega L\hat{I}$ por $\sqrt{2}$ resulta $U=\omega L\,I$, es decir $U/I=\omega L$. Como volt/ampere $=$ ohm, $\omega L$ tiene característica resistiva y se denomina **reactancia inductiva**:`,
        },
        {
          type: "eq",
          tex: r`X_L=\omega L=2\pi f L\quad[\Omega]`,
        },
        {
          type: "p",
          text: r`$L$ es la inductancia de la bobina, en henrios. La reactancia inductiva es una función lineal de la frecuencia.`,
        },
        {
          type: "fig",
          src: "/apuntes/u3/inductor-fasores-ondas.png",
          alt: "Fasores y ondas de tensión y corriente en un inductor: la tensión adelanta 90 grados",
          caption:
            "Inductor: la tensión adelanta $\\pi/2$ respecto de la corriente (en $t=0$, por ejemplo).",
        },
        { type: "h3", text: "Forma fasorial" },
        {
          type: "p",
          text: r`Para que el fasor de tensión adelante $\pi/2$ a la corriente multiplicamos la reactancia por el operador $j$:`,
        },
        {
          type: "eq",
          tex: r`X_L=j\omega L\;\Rightarrow\;\overline{U}=j\omega L\,\overline{I}=\omega L\,\overline{I}\,e^{j\pi/2}`,
        },
        {
          type: "p",
          text: r`En forma genérica, con $\overline{I}=I\,e^{j\varphi_i}$:`,
        },
        {
          type: "eq",
          tex: r`\overline{U}=\omega L\,e^{j\pi/2}\,I\,e^{j\varphi_i}=\omega L\,I\,e^{j(\varphi_i+\pi/2)}=U\,e^{j(\varphi_i+\pi/2)}`,
        },
        {
          type: "p",
          text: r`Si $\varphi_i=0$ (porque $i(t)=\hat{I}\operatorname{sen}\omega t$), $\overline{U}=U\,e^{j\pi/2}$: el fasor de tensión queda rotado $\pi/2$ en sentido antihorario. Para la corriente, multiplicando y dividiendo por $(-j\omega L)$:`,
        },
        {
          type: "eq",
          tex: r`\overline{I}=\frac{\overline{U}}{j\omega L}=\frac{U}{\omega L}\,e^{j\varphi_v}\,e^{-j\pi/2}=I\,e^{j(\varphi_v-\pi/2)}`,
        },
        {
          type: "p",
          text: r`Con $\varphi_v=\pi/2$ resulta $\overline{I}=I\,e^{j0}=I\angle 0$, o sea $i(t)=\hat{I}\operatorname{sen}\omega t$. En un circuito inductivo puro la **corriente atrasa $\pi/2$ respecto de la tensión** aplicada. Mediante fasores pasamos a analizar las variables eléctricas del dominio del tiempo al dominio de la frecuencia.`,
        },
      ],
    },
    {
      id: "capacitor",
      title: "Carga capacitiva pura",
      blocks: [
        {
          type: "p",
          text: r`También aquí se comienza por el transitorio de conexión del elemento ideal y luego se pasa al régimen permanente sinusoidal. El problema al cerrar la llave en $t=0$ es **dual** del planteado para el inductor.`,
        },
        { type: "h3", text: "Continuidad de la tensión" },
        {
          type: "p",
          text: r`La tensión en bornes del capacitor no puede variar instantáneamente, ya que la energía acumulada en el campo eléctrico resultaría infinita. Debe cumplirse $u(0^-)=u(0^+)$. Un salto de tensión implicaría $du/dt\to\mp\infty$: una descarga instantánea exigiría una corriente que tienda a infinito, lo que viola la primera ley de Kirchhoff. En cambio, el capacitor **sí** admite discontinuidades de corriente.`,
        },
        { type: "h3", text: "Deducción en el dominio del tiempo" },
        {
          type: "p",
          text: r`Extinguido el transitorio, con $q=C\,u(t)$:`,
        },
        {
          type: "eq",
          tex: r`i(t)=\frac{dq}{dt}=C\frac{du(t)}{dt}`,
        },
        {
          type: "p",
          text: r`Con $u(t)=\hat{U}\operatorname{sen}(\omega t)$ (condición inicial en $t=0$):`,
        },
        {
          type: "eq",
          tex: r`i(t)=\omega C\hat{U}\cos\omega t=\hat{I}\operatorname{sen}\!\left(\omega t+\frac{\pi}{2}\right),\quad \hat{I}=\omega C\hat{U}`,
        },
        {
          type: "p",
          text: r`Dividiendo $\hat{I}=\omega C\hat{U}$ por $\sqrt{2}$ se obtiene $I=\omega C\,U$, entonces $U/I=1/(\omega C)$, que tiene característica resistiva y se denomina **reactancia capacitiva**:`,
        },
        {
          type: "eq",
          tex: r`X_C=\frac{1}{\omega C}=\frac{1}{2\pi f C}\quad[\Omega]`,
        },
        {
          type: "p",
          text: r`$C$ es la capacitancia, en faradios. La reactancia capacitiva es inversamente proporcional a la frecuencia.`,
        },
        {
          type: "fig",
          src: "/apuntes/u3/capacitor-fasores-ondas.png",
          alt: "Fasores y ondas de tensión y corriente en un capacitor: la corriente adelanta 90 grados",
          caption:
            "Capacitor: la corriente adelanta $\\pi/2$ respecto de la tensión.",
        },
        { type: "h3", text: "Forma fasorial" },
        {
          type: "p",
          text: r`Para que la corriente adelante a la tensión multiplicamos por $j$ la expresión de la corriente:`,
        },
        {
          type: "eq",
          tex: r`\overline{I}=j\omega C\,\overline{U}\;\Rightarrow\;\frac{\overline{U}}{\overline{I}}=\frac{1}{j\omega C}=-j\,\frac{1}{\omega C}=-jX_C`,
        },
        {
          type: "p",
          text: r`Como $-j=e^{-j\pi/2}$, para $\overline{U}=U\,e^{j0}$:`,
        },
        {
          type: "eq",
          tex: r`\overline{I}=\frac{\overline{U}}{-jX_C}=\frac{U\,e^{j0}}{X_C\,e^{-j\pi/2}}=\frac{U}{X_C}\,e^{j\pi/2}=I\,e^{j\pi/2},\quad I=\frac{U}{X_C}`,
        },
        {
          type: "p",
          text: r`Queda demostrado que en un circuito capacitivo puro la **corriente adelanta $\pi/2$ respecto de la tensión** aplicada en bornes del capacitor.`,
        },
      ],
    },
    {
      id: "impedancia",
      title: "Impedancia compleja",
      blocks: [
        {
          type: "p",
          text: r`Una carga alimentada por una fuente de tensión senoidal conduce, una vez extinguido el transitorio, una corriente también senoidal:`,
        },
        {
          type: "eq",
          tex: r`u(t)=\hat{U}\operatorname{sen}(\omega t+\varphi_v),\qquad i(t)=\hat{I}\operatorname{sen}(\omega t+\varphi_v-\varphi)`,
        },
        {
          type: "box",
          kind: "def",
          title: "Impedancia compleja",
          body: [
            {
              type: "p",
              text: r`Es la relación entre la tensión compleja y la corriente compleja. Su módulo es el cociente de los módulos y su argumento $\varphi$ es la diferencia entre los ángulos de fase de tensión y corriente:`,
            },
            {
              type: "eq",
              tex: r`\overline{Z}=\frac{\overline{U}}{\overline{I}}=\frac{U\angle\varphi_v}{I\angle\varphi_i}=Z\angle\varphi,\qquad \varphi=\varphi_v-\varphi_i`,
            },
          ],
        },
        {
          type: "p",
          text: r`Esta expresión se conoce como **ley de Ohm fasorial o compleja**, $\overline{U}=\overline{I}\,\overline{Z}$. La impedancia puede estar formada por cargas resistivas, inductivas, capacitivas o una composición de ellas. En forma binómica o rectangular:`,
        },
        {
          type: "eq",
          tex: r`\overline{Z}=R+jX=R+j(X_L-X_C)\quad[\Omega]`,
        },
        {
          type: "ul",
          items: [
            r`$X_L=\omega L=2\pi f L\ [\Omega]$: reactancia inductiva.`,
            r`$X_C=\dfrac{1}{\omega C}=\dfrac{1}{2\pi f C}\ [\Omega]$: reactancia capacitiva.`,
            r`$R$: resistencia de carga.`,
            r`$X$: reactancia de carga.`,
          ],
        },
        { type: "h3", text: "Diagrama de impedancia" },
        {
          type: "p",
          text: r`Es la representación del complejo $\overline{Z}$, o par ordenado $(R;X)$, en el plano: la parte real $R$ en abscisas y la parte imaginaria $X$ en ordenadas. En la figura se adopta $X_L>X_C$.`,
        },
        {
          type: "fig",
          src: "/apuntes/u3/diagrama-impedancia.svg",
          alt: "Diagrama de impedancia en el plano complejo con R en abscisas, X en ordenadas, módulo y ángulo φ",
          caption: "Diagrama de impedancia para $X_L>X_C$.",
        },
        { type: "h3", text: "Formas polar y exponencial" },
        {
          type: "p",
          text: r`Del triángulo de impedancia, $\operatorname{sen}\varphi=X/Z$ y $\cos\varphi=R/Z$; elevando al cuadrado y sumando, $\operatorname{sen}^2\varphi+\cos^2\varphi=(R^2+X^2)/Z^2=1$. De ahí:`,
        },
        {
          type: "eq",
          tex: r`Z=\sqrt{R^2+X^2},\qquad \varphi=\operatorname{arctg}\frac{X}{R},\qquad \overline{Z}=Z\angle\varphi\ [\Omega]`,
        },
        {
          type: "p",
          text: r`Recordando que un complejo también se expresa en notación exponencial $\overline{Z}=Z\,e^{\pm j\varphi}$ y la identidad de Euler $e^{\pm j\varphi}=\cos\varphi\pm j\operatorname{sen}\varphi$:`,
        },
        {
          type: "eq",
          tex: r`\overline{Z}=Z\,(\cos\varphi\pm j\operatorname{sen}\varphi)=R\pm jX,\qquad R=Z\cos\varphi,\quad X=Z\operatorname{sen}\varphi`,
        },
      ],
    },
    {
      id: "circuito-serie",
      title: "Circuito serie y diagrama fasorial",
      blocks: [
        {
          type: "p",
          text: r`Para un circuito RLC serie alimentado por $\overline{U}=U\angle\varphi_v$, la segunda ley de Kirchhoff a la malla da una suma fasorial (vectorial) de caídas de tensión:`,
        },
        {
          type: "eq",
          tex: r`\overline{U}=\overline{U}_R+\overline{U}_L+\overline{U}_C=R\,\overline{I}+j\omega L\,\overline{I}-j\frac{1}{\omega C}\,\overline{I}=R\,\overline{I}+jX_L\overline{I}-jX_C\overline{I}`,
        },
        {
          type: "eq",
          tex: r`\overline{U}=\overline{I}\,[R+j(X_L-X_C)]=\overline{I}\,\overline{Z}`,
        },
        {
          type: "p",
          text: r`con $Z=\sqrt{R^2+X^2}$ y $\varphi=\operatorname{arctg}(X/R)$. Para $X_L>X_C$ la corriente resulta $\overline{I}=\overline{U}/\overline{Z}=I\angle(\varphi_v-\varphi)=I\angle\varphi_i$: atrasa respecto de la tensión.`,
        },
        { type: "h3", text: "Varias impedancias en serie" },
        {
          type: "p",
          text: r`Con $\overline{Z}_1=R_1+jX_1$, $\overline{Z}_2=R_2-jX_2$ y $\overline{Z}_3=R_3+jX_3$ en serie:`,
        },
        {
          type: "eq",
          tex: r`\overline{U}=\overline{U}_1+\overline{U}_2+\overline{U}_3=\overline{I}\,(\overline{Z}_1+\overline{Z}_2+\overline{Z}_3)=\overline{I}\,[(R_1+R_2+R_3)+j(X_1-X_2+X_3)]=\overline{I}\,\overline{Z}_T`,
        },
        {
          type: "p",
          text: r`Es la ley de Ohm compleja: la impedancia total de una asociación serie es la suma de las impedancias.`,
        },
        { type: "h3", text: "Ejemplo: diagrama fasorial RLC serie" },
        {
          type: "box",
          kind: "example",
          title:
            "RLC serie con $R=4\\,\\Omega$, $X_L=6\\,\\Omega$, $X_C=3\\,\\Omega$",
          body: [
            {
              type: "p",
              text: r`Se adopta $\overline{U}=U\angle 0^\circ$ (referencia). La impedancia y el ángulo son:`,
            },
            {
              type: "eq",
              tex: r`\overline{Z}=[4+j(6-3)]=(4+j3)\,\Omega,\qquad Z=\sqrt{4^2+3^2}=5\,\Omega,\qquad \varphi=\operatorname{arctg}\frac{3}{4}\simeq 37^\circ`,
            },
            {
              type: "eq",
              tex: r`\overline{I}=\frac{\overline{U}}{\overline{Z}}=\frac{U\angle 0^\circ}{5\angle 37^\circ}=I\angle{-37^\circ}\ \mathrm{A}`,
            },
            {
              type: "ul",
              items: [
                r`En $R$: $\overline{U}_R=R\,\overline{I}$, en fase con $\overline{I}$.`,
                r`En $L$: $\overline{U}_L=jX_L\overline{I}$, adelanta $\pi/2$ respecto de $\overline{I}$.`,
                r`En $C$: $\overline{U}_C=-jX_C\overline{I}$, atrasa $\pi/2$ respecto de $\overline{I}$.`,
              ],
            },
          ],
        },
        {
          type: "fig",
          src: "/apuntes/u3/rlc-serie-fasorial.svg",
          alt: "Diagrama fasorial de un circuito RLC serie con U, I, UR, UL y UC",
          caption:
            "Diagrama fasorial del RLC serie del ejemplo: $\\overline{U}=\\overline{U}_R+\\overline{U}_L+\\overline{U}_C$.",
        },
        {
          type: "link",
          href: "/simulators/ac",
          label: "Simulador AC: RLC serie",
          hint: "Reproducí el ejemplo con $R = 4\\,\\Omega$, $X_L = 6\\,\\Omega$ y $X_C = 3\\,\\Omega$ y compará el diagrama fasorial.",
        },
      ],
    },
    {
      id: "admitancia-paralelo",
      title: "Admitancia y circuitos en paralelo",
      blocks: [
        {
          type: "box",
          kind: "def",
          title: "Admitancia compleja",
          body: [
            {
              type: "p",
              text: r`Es la relación entre la corriente compleja y la tensión compleja; es la magnitud inversa de la impedancia. Su unidad es el siemens $[\mathrm{S}]$.`,
            },
            {
              type: "eq",
              tex: r`\overline{Y}=\frac{\overline{I}}{\overline{U}}=\frac{1}{\overline{Z}}=\frac{1}{Z\,e^{j\varphi}}=\frac{1}{Z}\,e^{-j\varphi}=Y\,e^{-j\varphi},\qquad Y=\frac{1}{Z}`,
            },
          ],
        },
        {
          type: "p",
          text: r`Con $e^{\pm j\varphi}=\cos\varphi\pm j\operatorname{sen}\varphi$:`,
        },
        {
          type: "eq",
          tex: r`\overline{Y}=Y(\cos\varphi-j\operatorname{sen}\varphi)=G-jB`,
        },
        {
          type: "ul",
          items: [
            r`$G=Y\cos\varphi$: parte real de la admitancia, denominada **conductancia**.`,
            r`$B=Y\operatorname{sen}\varphi$: parte imaginaria, denominada **susceptancia**.`,
          ],
        },
        {
          type: "p",
          text: r`Elevando al cuadrado y sumando, $G^2+B^2=Y^2(\operatorname{sen}^2\varphi+\cos^2\varphi)$, de donde:`,
        },
        {
          type: "eq",
          tex: r`Y=\sqrt{G^2+B^2},\qquad \varphi=\operatorname{arctg}\frac{B}{G}`,
        },
        {
          type: "p",
          text: r`Son ecuaciones que permiten pasar de forma binómica a polar según convenga.`,
        },
        { type: "h3", text: "Circuito RLC paralelo" },
        {
          type: "p",
          text: r`En circuitos en paralelo resulta más amigable trabajar con admitancias. La primera ley de Kirchhoff da una suma vectorial, $\overline{I}=\overline{I}_R+\overline{I}_L+\overline{I}_C$, y por la ley de Ohm en cada rama:`,
        },
        {
          type: "eq",
          tex: r`\overline{I}=\frac{\overline{U}}{R}+\frac{\overline{U}}{j\omega L}+\frac{\overline{U}}{\frac{1}{j\omega C}}=\overline{U}\left[\frac{1}{R}-j\left(\frac{1}{\omega L}-\omega C\right)\right]`,
        },
        {
          type: "p",
          text: r`Entonces la admitancia compleja $\overline{I}/\overline{U}$ tiene como parte real la conductancia $G=1/R$ y como parte imaginaria la susceptancia $B=\frac{1}{\omega L}-\omega C$. Se definen:`,
        },
        {
          type: "eq",
          tex: r`B_L=\frac{1}{\omega L}=\frac{1}{X_L}\ \text{(susceptancia inductiva)},\qquad B_C=\omega C=\frac{1}{X_C}\ \text{(susceptancia capacitiva)}`,
        },
        {
          type: "eq",
          tex: r`\overline{Y}=G-j(B_L-B_C)\quad[\mathrm{S}]`,
        },
        {
          type: "p",
          text: r`En el diagrama de admitancia (para $X_L>X_C$, es decir $B_C>B_L$) $G$ va en abscisas y $B$ en ordenadas.`,
        },
        {
          type: "box",
          kind: "example",
          title:
            "RLC paralelo con $R=4\\,\\Omega$, $X_L=6\\,\\Omega$, $X_C=3\\,\\Omega$",
          body: [
            {
              type: "p",
              text: r`Con $\overline{U}=U\angle 0^\circ$:`,
            },
            {
              type: "eq",
              tex: r`G=\frac{1}{4}=0{,}25\,\mathrm{S},\quad B_L=\frac{1}{6}\simeq 0{,}167\,\mathrm{S},\quad B_C=\frac{1}{3}\simeq 0{,}333\,\mathrm{S}`,
            },
            {
              type: "eq",
              tex: r`\overline{Y}=0{,}25-j(0{,}167-0{,}333)=(0{,}25+j0{,}17)\,\mathrm{S},\quad Y=\sqrt{0{,}25^2+0{,}17^2}\simeq 0{,}3\,\mathrm{S},\quad \varphi\simeq 34^\circ`,
            },
            {
              type: "p",
              text: r`Es decir $\overline{Y}=0{,}3\angle 34^\circ\ \mathrm{S}$ y $\overline{I}=\overline{U}\,\overline{Y}=I\angle 34^\circ$: la corriente total adelanta a la tensión (circuito capacitivo, pues $B_C>B_L$). Por rama:`,
            },
            {
              type: "ul",
              items: [
                r`$\overline{I}_R=\overline{U}\,G$: en fase con $\overline{U}$.`,
                r`$\overline{I}_L=\overline{U}(-jB_L)=I_L\angle{-90^\circ}$: $\overline{I}_L$ atrasa $\pi/2$ respecto de $\overline{U}$.`,
                r`$\overline{I}_C=\overline{U}(jB_C)=I_C\angle 90^\circ$: $\overline{I}_C$ adelanta $\pi/2$ respecto de $\overline{U}$.`,
              ],
            },
          ],
        },
        { type: "h3", text: "Impedancias en paralelo" },
        {
          type: "p",
          text: r`Con $\overline{Z}_1=R_1+jX_1$, $\overline{Z}_2=R_2-jX_2$, $\overline{Z}_3=R_3+jX_3$ conectadas en paralelo a $\overline{U}=U\angle 0^\circ$, la primera ley de Kirchhoff da $\overline{I}=\overline{I}_1+\overline{I}_2+\overline{I}_3$, y entonces:`,
        },
        {
          type: "eq",
          tex: r`\overline{I}=\overline{U}\left(\frac{1}{\overline{Z}_1}+\frac{1}{\overline{Z}_2}+\frac{1}{\overline{Z}_3}\right)=\overline{U}\,(\overline{Y}_1+\overline{Y}_2+\overline{Y}_3)=\overline{U}\,\overline{Y}_T`,
        },
        {
          type: "p",
          text: r`La admitancia total de una asociación paralelo es la suma de las admitancias (ley de Ohm compleja, $\overline{I}=\overline{U}\,\overline{Y}$). El diagrama fasorial muestra $\overline{I}_1,\overline{I}_2,\overline{I}_3$, cada una desfasada su ángulo $\varphi_k$ respecto de $\overline{U}$, y su suma $\overline{I}$.`,
        },
        {
          type: "link",
          href: "/simulators/kirchhoff-ac",
          label: "Simulador Kirchhoff en CA: mallas con impedancias complejas",
          hint: "Resolvé circuitos con varias mallas en corriente alterna y verificá las leyes de Kirchhoff fasoriales.",
        },
      ],
    },
    {
      id: "potencia-instantanea-activa",
      title: "Potencia instantánea y potencia activa",
      blocks: [
        {
          type: "p",
          text: r`Se define el **valor instantáneo de la potencia** como el producto $p(t)=u(t)\,i(t)$, y la **potencia media o activa** en el período $T$ como:`,
        },
        {
          type: "eq",
          tex: r`P=\frac{1}{T}\int_0^T p(t)\,dt`,
        },
        { type: "h3", text: "Carga resistiva pura" },
        {
          type: "p",
          text: r`Con $\overline{Z}_C=R+j0$ toda la potencia transferida de la fuente a la carga se transforma irreversiblemente en calor por efecto Joule: el flujo de potencia tiene un único sentido. Con $u=\hat{U}\operatorname{sen}\omega t$ e $i=\hat{I}\operatorname{sen}\omega t$, y usando $\operatorname{sen}^2\alpha=(1-\cos 2\alpha)/2$:`,
        },
        {
          type: "eq",
          tex: r`p(t)=\hat{U}\hat{I}\operatorname{sen}^2\omega t=\frac{\hat{U}\hat{I}}{2}(1-\cos 2\omega t)=\frac{\hat{U}\hat{I}}{2}+\frac{\hat{U}\hat{I}}{2}\operatorname{sen}\!\left(2\omega t-\frac{\pi}{2}\right)`,
        },
        {
          type: "p",
          text: r`La potencia instantánea tiene dos términos: uno constante y otro fluctuante de frecuencia doble. Es siempre positiva en el período (porque $u\cdot i>0$ en todo $T$): la energía fluye siempre hacia la carga, que la transforma en calor. La potencia máxima es $P_{max}=\hat{U}\hat{I}/2$ y, como el segundo término integra cero en el período:`,
        },
        {
          type: "eq",
          tex: r`P=\frac{1}{T}\int_0^T\frac{\hat{U}\hat{I}}{2}\,dt+0\;\Rightarrow\;\boxed{\,P=U\,I\,}`,
        },
        {
          type: "fig",
          src: "/apuntes/u3/potencia-resistiva.png",
          alt: "Tensión, corriente y potencia instantánea en una carga resistiva: p(t) siempre positiva",
          caption:
            "Carga resistiva: $p(t)$ es siempre positiva y oscila al doble de frecuencia.",
        },
        { type: "h3", text: "Carga inductiva pura" },
        {
          type: "p",
          text: r`Con $\overline{Z}_C=0+jX_L$ y $i(t)=\hat{I}\operatorname{sen}\omega t$, $u(t)=\hat{U}\operatorname{sen}(\omega t+\pi/2)$, toda la energía transferida desde la fuente se almacena en el inductor y luego es devuelta a la fuente:`,
        },
        {
          type: "eq",
          tex: r`p(t)=\hat{U}\hat{I}\operatorname{sen}\!\left(\omega t+\frac{\pi}{2}\right)\operatorname{sen}\omega t=\hat{U}\hat{I}\operatorname{sen}\omega t\cos\omega t=\frac{\hat{U}\hat{I}}{2}\operatorname{sen}2\omega t`,
        },
        {
          type: "p",
          text: r`En el período la potencia cambia de signo cuatro veces, en $T/4$, $T/2$, $3T/4$ y $T$: el sentido del flujo de energía entre fuente y carga se invierte. En el primer cuarto, mientras la corriente aumenta, la energía se acumula en el campo magnético de la bobina (suministrada por la fuente), y la bobina absorbe potencia; aquí la corriente está dirigida contra la f.e.m. de autoinducción. Entre $T/4$ y $T/2$, cuando la corriente disminuye, la energía vuelve a la red: la f.e.m. de autoinducción y la corriente coinciden en sentido y la bobina actúa como fuente. En el segundo semiciclo el fenómeno se repite.`,
        },
        {
          type: "fig",
          src: "/apuntes/u3/potencia-inductiva.svg",
          alt: "Tensión, corriente, f.e.m. de autoinducción y potencia instantánea en un inductor puro",
          caption:
            "Inductor puro: $p(t)$ alterna entre positiva y negativa con valor medio nulo.",
        },
        {
          type: "p",
          text: r`La potencia activa resulta nula, porque no hay transformación de energía eléctrica en otro tipo de energía:`,
        },
        {
          type: "eq",
          tex: r`P=\frac{1}{T}\int_0^T\frac{\hat{U}\hat{I}}{2}\operatorname{sen}2\omega t\,dt=0`,
        },
        {
          type: "box",
          kind: "def",
          title: "Potencia reactiva",
          body: [
            {
              type: "p",
              text: r`La velocidad de acumulación y disminución de energía del campo magnético varía según una ley armónica. A la amplitud de la potencia instantánea se la denomina **potencia reactiva**:`,
            },
            {
              type: "eq",
              tex: r`Q=\frac{\hat{U}\hat{I}}{2}=\frac{\hat{U}\hat{I}}{\sqrt{2}\sqrt{2}}=U\,I`,
            },
            {
              type: "p",
              text: r`Está asociada a los elementos que almacenan energía en sus campos (elementos reactivos): es energía que intercambian con las fuentes u otros elementos reactivos, sin que se produzca una transformación que implique un consumo efectivo.`,
            },
          ],
        },
        { type: "h3", text: "Carga resistiva-inductiva" },
        {
          type: "p",
          text: r`Es la característica más frecuente y representativa de las instalaciones y cargas conectadas a la red. Con $u=\hat{U}\operatorname{sen}\omega t$, $i=\hat{I}\operatorname{sen}(\omega t-\varphi)$ y $\overline{Z}_C=R+jX_L$:`,
        },
        {
          type: "eq",
          tex: r`p(t)=\hat{U}\hat{I}\operatorname{sen}\omega t\,(\operatorname{sen}\omega t\cos\varphi-\cos\omega t\operatorname{sen}\varphi)`,
        },
        {
          type: "eq",
          tex: r`p(t)=\frac{\hat{U}\hat{I}}{2}\left[\cos\varphi-(\cos 2\omega t\cos\varphi+\operatorname{sen}2\omega t\operatorname{sen}\varphi)\right]=\frac{\hat{U}\hat{I}}{2}\left[\cos\varphi-\cos(2\omega t-\varphi)\right]`,
        },
        {
          type: "p",
          text: r`De nuevo hay un término constante y otro fluctuante de frecuencia doble. La potencia media es:`,
        },
        {
          type: "eq",
          tex: r`P=\frac{1}{T}\int_0^T p(t)\,dt=\frac{\hat{U}\hat{I}}{2T}\cos\varphi\int_0^T dt-\underbrace{\frac{\hat{U}\hat{I}}{2T}\int_0^T\cos(2\omega t-\varphi)\,dt}_{0}\;\Rightarrow\;\boxed{\,P=U\,I\cos\varphi\,}`,
        },
        {
          type: "fig",
          src: "/apuntes/u3/potencia-rl.png",
          alt: "Tensión, corriente y potencia instantánea en una carga resistiva-inductiva",
          caption:
            "Carga R-L: $p(t)$ oscila alrededor de $P=UI\\cos\\varphi$ con frecuencia doble.",
        },
        {
          type: "p",
          text: r`La potencia instantánea cambia cuatro veces de signo, es decir que el sentido del flujo de energía también se invierte en el período. Respecto de un eje $t'$ desplazado en $P$, $p(t)$ es una función senoidal de frecuencia doble. Cuando $p>0$ la energía pasa de la fuente a la carga y cuando $p<0$ el flujo se invierte; la energía hacia la carga es mayor que la devuelta, por la característica óhmico-inductiva de la impedancia: parte de la energía se transforma irreversiblemente en calor y el resto retorna al sistema (campo magnético de la bobina).`,
        },
        {
          type: "box",
          kind: "note",
          title: "Significado físico de P y Q",
          body: [
            {
              type: "p",
              text: r`La velocidad del proceso de transformación irreversible queda caracterizada por la potencia media o activa $P$. La velocidad del proceso de intercambio entre la fuente y la bobina queda caracterizada por la potencia reactiva $Q$.`,
            },
          ],
        },
        {
          type: "h3",
          text: "Anexo: construcción gráfica de p(t) para una carga R-L",
        },
        {
          type: "p",
          text: r`Se parte de $p(t)=p'+p''$, con $p'=\dfrac{\hat{U}\hat{I}}{2}\cos\varphi$ (constante) y $p''(t)=-\dfrac{\hat{U}\hat{I}}{2}\cos(2\omega t-\varphi)$ (fluctuante). Para $\varphi=60^\circ$, el término $p''$ en unidades de $\hat{U}\hat{I}/2$ toma los valores:`,
        },
        {
          type: "table",
          head: [
            "$\\omega t$",
            "$\\cos(2\\omega t-60^\\circ)$",
            "$p''$ (en $\\hat{U}\\hat{I}/2$)",
            "signo",
          ],
          rows: [
            ["$0^\\circ$", "$0{,}5$", "$-0{,}5$", "$-$"],
            ["$30^\\circ$", "$1$", "$-1$", "$-$"],
            ["$60^\\circ$", "$0{,}5$", "$-0{,}5$", "$-$"],
            ["$75^\\circ$", "$0$", "$0$", "$0$"],
            ["$90^\\circ$", "$-0{,}5$", "$+0{,}5$", "$+$"],
            ["$120^\\circ$", "$-1$", "$+1$", "$+$"],
            ["$150^\\circ$", "$-0{,}5$", "$+0{,}5$", "$+$"],
            ["$165^\\circ$", "$0$", "$0$", "$0$"],
            ["$180^\\circ$", "$0{,}5$", "$-0{,}5$", "$-$"],
          ],
        },
        {
          type: "p",
          text: r`Sumando punto a punto la constante $p'$ y la senoide de frecuencia doble $p''(t)$ se obtiene la curva $p(t)$ de la figura anterior.`,
        },
      ],
    },
    {
      id: "potencia-compleja",
      title: "Potencia compleja y triángulo de potencias",
      blocks: [
        {
          type: "p",
          text: r`Consideremos una fuente de tensión senoidal que alimenta una carga óhmico-inductiva $\overline{Z}=R+jX$, con $\overline{U}=U\angle\varphi_v$ e $\overline{I}=I\angle\varphi_i$. En la resistencia se produce una transformación irreversible de energía (potencia activa $P$) y en la bobina un intercambio de energía (potencia reactiva $Q$). Ambas tienen distinto significado físico, por lo que **no pueden sumarse algebraicamente**: se las define vectorialmente.`,
        },
        {
          type: "box",
          kind: "def",
          title: "Potencia compleja y aparente",
          body: [
            {
              type: "eq",
              tex: r`\overline{S}=P+jQ`,
            },
            {
              type: "p",
              text: r`Su módulo $S=|\overline{S}|=\sqrt{P^2+Q^2}$ es la **potencia aparente**, en $[\mathrm{VA}]$. Se representa gráficamente con el triángulo de potencias.`,
            },
          ],
        },
        {
          type: "fig",
          src: "/apuntes/u3/triangulo-potencias.svg",
          alt: "Triángulo de potencias con P, Q, S y el ángulo φ",
          caption:
            "Triángulo de potencias: $S$ es la hipotenusa, $P$ el cateto horizontal y $Q$ el vertical.",
        },
        {
          type: "p",
          text: r`Este triángulo resulta de multiplicar cada componente del diagrama de impedancia por el cuadrado del módulo de $\overline{I}$: los lados son $R\,I^2$, $X\,I^2$ y $Z\,I^2$.`,
        },
        { type: "h3", text: "Expresiones equivalentes" },
        {
          type: "p",
          text: r`Otra forma de definir la potencia compleja es el producto del fasor de tensión por el **conjugado** del fasor de corriente:`,
        },
        {
          type: "eq",
          tex: r`\overline{S}=\overline{U}\,\overline{I}^{*}`,
        },
        {
          type: "p",
          text: r`En efecto, con $\overline{U}=U\,e^{j\varphi_v}$, $\overline{I}=I\,e^{j\varphi_i}$ e $\overline{I}^{*}=I\,e^{-j\varphi_i}$:`,
        },
        {
          type: "eq",
          tex: r`\overline{S}=U\,e^{j\varphi_v}\,I\,e^{-j\varphi_i}=U\,I\,e^{j(\varphi_v-\varphi_i)}=S\,e^{j\varphi}=S\cos\varphi+jS\operatorname{sen}\varphi=P+jQ`,
        },
        {
          type: "p",
          text: r`con $\varphi=\varphi_v-\varphi_i$ (la tensión adelanta a la corriente en una carga inductiva).`,
        },
        {
          type: "p",
          text: r`Para una impedancia óhmico-**capacitiva** la corriente adelanta a la tensión, con $\varphi=\varphi_i-\varphi_v$, y resulta $\overline{S}=S\,e^{-j\varphi}=S(\cos\varphi-j\operatorname{sen}\varphi)$, es decir $\overline{S}=P-jQ$.`,
        },
        {
          type: "p",
          text: r`Finalmente, otra forma de expresar la potencia compleja es, en función de la impedancia:`,
        },
        {
          type: "eq",
          tex: r`\overline{S}=I^2\,\overline{Z}=I^2(R\pm jX)=I^2R\pm jI^2X=P\pm jQ`,
        },
        {
          type: "table",
          head: ["Magnitud", "Expresión", "Unidad"],
          rows: [
            ["Potencia activa", "$P=U\\,I\\cos\\varphi=I^2R$", "W"],
            [
              "Potencia reactiva",
              "$Q=U\\,I\\operatorname{sen}\\varphi=I^2X$",
              "VAR",
            ],
            ["Potencia aparente", "$S=U\\,I=\\sqrt{P^2+Q^2}$", "VA"],
          ],
          caption:
            "Resumen de potencias en régimen sinusoidal (valores eficaces).",
        },
      ],
    },
    {
      id: "factor-de-potencia",
      title: "Factor de potencia y su corrección",
      blocks: [
        {
          type: "p",
          text: r`Las máquinas que suministran energía al sistema (generadores, transformadores y demás aparatos) se diseñan para entregar una determinada potencia con determinados niveles de tensión y corriente: quedan definidas por su **potencia aparente nominal** $S_N=U_N I_N$. El máximo aprovechamiento de la máquina ocurre cuando entrega su corriente nominal a la tensión nominal en bornes, con desfasaje $\varphi=0$ entre $\overline{U}$ e $\overline{I}$: toda la potencia suministrada se transforma en calor o en potencia útil en el eje de una máquina, por ejemplo.`,
        },
        {
          type: "p",
          text: r`En un circuito lineal con excitación senoidal en estado estable, la potencia activa demandada por la carga es $P=U\,I\cos\varphi\ [\mathrm{W}]$, donde el ángulo $\varphi$ depende de las características de la carga $\overline{Z}=f(R;L;C)$. La mayoría de las cargas son óhmico-inductivas: demandan una potencia activa $P$ (que se transforma en calor o trabajo útil en un eje) y una potencia reactiva necesaria para crear los campos magnéticos imprescindibles, por ejemplo, en los motores:`,
        },
        {
          type: "eq",
          tex: r`Q=U\,I\operatorname{sen}\varphi\quad[\mathrm{VAR}]`,
        },
        {
          type: "box",
          kind: "def",
          title: "Factor de potencia",
          body: [
            {
              type: "p",
              text: r`Es la relación entre la potencia activa y la aparente de un circuito, carga o instalación. Para excitación senoidal y carga lineal:`,
            },
            {
              type: "eq",
              tex: r`\lambda=\frac{P}{S}=\frac{U\,I\cos\varphi}{U\,I}=\cos\varphi`,
            },
          ],
        },
        { type: "h3", text: "Corrección del factor de potencia" },
        {
          type: "p",
          text: r`Supongamos que el usuario tiene como carga una instalación de iluminación con artefactos fluorescentes (balasto convencional, reactancia): una carga $\overline{Z}=f(R;L)$ con factor de potencia $\cos\varphi\approx 0{,}5$ inductivo. Se conecta en paralelo una batería de capacitores mediante la llave $LL$. Se desea saber cómo cambian las magnitudes en la carga y en la red.`,
        },
        {
          type: "fig",
          src: "/apuntes/u3/circuito-correccion.svg",
          alt: "Carga R-L con batería de capacitores C en paralelo conectada mediante la llave LL",
          caption:
            "Carga R-L (cos φ = 0,5 inductivo) con batería de capacitores en paralelo, conectable con la llave $LL$.",
        },
        {
          type: "p",
          text: r`Con $LL$ abierta, la corriente de la carga $\overline{I}_m$ se descompone en una componente activa y una reactiva:`,
        },
        {
          type: "eq",
          tex: r`I_{AC}=I_m\cos\varphi,\quad I_{REAC}=I_m\operatorname{sen}\varphi,\qquad P=U\,I_m\cos\varphi=U\,I_{AC},\quad Q=U\,I_m\operatorname{sen}\varphi=U\,I_{REAC}`,
        },
        {
          type: "p",
          text: r`En términos de potencia, el triángulo tiene como catetos $P_R$ y $Q_L$ y como hipotenusa $S$. Al cerrar $LL$ la batería aporta una corriente $\overline{I}_C$ que adelanta $\pi/2$ a la tensión y compensa parte de la componente reactiva inductiva, de modo que la corriente que ve la red, $\overline{I}_{Corr}$, forma un ángulo menor con $\overline{U}$ ($\varphi_{Corr}<\varphi_m$):`,
        },
        {
          type: "fig",
          src: "/apuntes/u3/fasores-correccion.svg",
          alt: "Diagrama fasorial de corrientes antes y después de conectar el banco de capacitores",
          caption:
            "Corrientes: $\\overline{I}_m$ (carga), $\\overline{I}_C$ (capacitores) e $\\overline{I}_{Corr}$ (red).",
        },
        {
          type: "fig",
          src: "/apuntes/u3/potencias-correccion.svg",
          alt: "Diagrama de potencias antes y después de la corrección con el banco de capacitores",
          caption:
            "Diagrama de potencias: $Q_C=Q_L-Q_R$ compensa parte de la reactiva de la carga.",
        },
        {
          type: "p",
          text: r`En el diagrama de potencia, antes y después de conectar el banco ($Q_R$ es la reactiva remanente vista por la red, con $Q_C=Q_L-Q_R$):`,
        },
        {
          type: "eq",
          tex: r`\operatorname{tg}\varphi_m=\frac{Q_L}{P}\quad(1),\qquad \operatorname{tg}\varphi_{corr}=\frac{Q_R}{P}\quad(2)`,
        },
        {
          type: "p",
          text: r`Restando (1) menos (2):`,
        },
        {
          type: "eq",
          tex: r`\operatorname{tg}\varphi_m-\operatorname{tg}\varphi_{corr}=\frac{Q_L-Q_R}{P}=\frac{Q_C}{P}\;\Rightarrow\;\boxed{\,Q_C=P\,(\operatorname{tg}\varphi_m-\operatorname{tg}\varphi_{corr})\,}\quad(3)`,
          label: "3",
        },
        {
          type: "p",
          text: r`Esta expresión permite calcular la potencia reactiva del banco de capacitores a instalar en paralelo con la carga para disminuir el ángulo de desfasaje entre tensión y corriente visto desde la fuente. En el banco de capacitores:`,
        },
        {
          type: "eq",
          tex: r`Q_C=U\,I_C\operatorname{sen}90^\circ=U\,I_C=U\cdot\frac{U}{X_C}=U^2\,\omega C\quad(4)`,
          label: "4",
        },
        {
          type: "p",
          text: r`Reemplazando (4) en (3), $U^2\omega C=P(\operatorname{tg}\varphi_m-\operatorname{tg}\varphi_{corr})$, y despejando:`,
        },
        {
          type: "eq",
          tex: r`\boxed{\,C=\frac{P}{U^2\,\omega}\,(\operatorname{tg}\varphi_m-\operatorname{tg}\varphi_{corr})\,}`,
        },
        {
          type: "p",
          text: r`que permite calcular la capacidad a instalar para obtener la corrección propuesta.`,
        },
        {
          type: "box",
          kind: "warn",
          title: "Consecuencias de un bajo factor de potencia",
          body: [
            {
              type: "ul",
              items: [
                r`Mayor caída de tensión en la red interna y externa, por la mayor corriente que circula por los conductores.`,
                r`Mayor sección en el dimensionamiento de los conductores.`,
                r`Mayores pérdidas en los cables de distribución.`,
                r`Sobredimensionamiento del equipamiento de maniobra y protección de la instalación eléctrica.`,
                r`Mayores pérdidas en los transformadores de distribución.`,
                r`Recargo en la facturación por bajo factor de potencia.`,
              ],
            },
          ],
        },
        {
          type: "link",
          href: "/simulators/ac",
          label: "Simulador AC",
          hint: "Explorá cómo cambia el ángulo de desfasaje al agregar un capacitor en paralelo con una carga R-L.",
        },
      ],
    },
  ],
};
