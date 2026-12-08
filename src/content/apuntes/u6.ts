import type { Unit } from "./types";

export const unit: Unit = {
  slug: "unidad-6",
  n: 6,
  title: "Sistemas polifásicos y potencia en sistemas trifásicos",
  summary:
    "Generación de tensiones polifásicas, campo magnético rotante, conexiones estrella y triángulo, resolución de cargas equilibradas y desequilibradas, y medición de potencia activa y reactiva con vatímetros (teoremas de Blondel y método de Aron).",
  sources: [
    "UNIDAD N°6 Sistemas Polifásicos Rev. 06.pdf",
    "UNIDAD N°6 Potencia en Sistemas Trifásicos Rev. 05.pdf",
  ],
  sections: [
    {
      id: "polifasicos-bifasicos",
      title: "Sistemas polifásicos y sistemas bifásicos",
      blocks: [
        {
          type: "p",
          text: String.raw`Los **sistemas polifásicos** están formados por dos o más tensiones con diferencia de fase constante.`,
        },
        {
          type: "p",
          text: String.raw`Un generador **bifásico** equilibrado tiene dos tensiones de igual módulo y frecuencia, pero desfasadas $90^\circ$. Permite disponer de dos tensiones y de dos campos magnéticos, con potencia constante o pulsante. Sea el sistema bifásico trifilar de la figura, con $\underline{Z}=|\underline{Z}|\angle\varphi$ en cada fase:`,
        },
        {
          type: "eq",
          tex: String.raw`u_a(t)=\hat{U}_a\cos(\omega t)\qquad u_b(t)=\hat{U}_b\cos\!\left(\omega t-\frac{\pi}{2}\right)`,
        },
        {
          type: "fig",
          src: "/apuntes/u6/bifasico.png",
          alt: "Sistema bifásico trifilar con carga Z en cada fase y su diagrama fasorial",
          caption: String.raw`Sistema bifásico trifilar: circuito y diagrama fasorial. La corriente del hilo común es $\bar I_N=\bar I_a+\bar I_b$.`,
        },
        {
          type: "p",
          text: String.raw`El sistema ofrece dos tensiones: una de fase, $\bar U_F=\bar U_a$ (o $\bar U_b$), y una de línea, $\bar U_L=\bar U_a-\bar U_b$. Para el ejemplo, con $\bar U_a=|U|\angle 0^\circ$ y $\bar U_b=|U|\angle 90^\circ$:`,
        },
        {
          type: "eq",
          tex: String.raw`\bar U_L=\bar U_a-\bar U_b=|U|\,(1+j1)\quad\Rightarrow\quad \bar U_L=\sqrt{2}\,|U|\angle 45^\circ`,
        },
        {
          type: "p",
          text: String.raw`El sistema bifásico también puede ser **tetrafilar**: cada fase es independiente de la otra y el sistema se comporta como dos sistemas monofásicos.`,
        },
        {
          type: "box",
          kind: "note",
          body: [
            {
              type: "p",
              text: String.raw`Los sistemas bifásicos cayeron rápidamente en desuso: al necesitar más conductores resultan más costosos y fueron totalmente reemplazados por los sistemas trifásicos.`,
            },
          ],
        },
      ],
    },
    {
      id: "generador-trifasico",
      title: "Sistemas trifásicos: el generador elemental",
      blocks: [
        {
          type: "p",
          text: String.raw`Los sistemas trifásicos son los más utilizados en generación, transmisión y distribución de la energía eléctrica. Sus ventajas principales:`,
        },
        {
          type: "ul",
          items: [
            String.raw`permiten obtener un **campo magnético giratorio de amplitud constante** (ver más adelante);`,
            String.raw`la potencia que transportan es constante, y el flujo de potencia es estable frente al pulsante del sistema monofásico;`,
            String.raw`con una sola línea se obtienen dos niveles de tensión (fase y línea) y se transporta el triple de potencia que en un sistema monofásico;`,
            String.raw`los motores trifásicos, al tener par constante, tienen mejor rendimiento que los monofásicos, cuya potencia fluctuante provoca vibraciones y ruido.`,
          ],
        },
        {
          type: "p",
          text: String.raw`Consideremos el generador elemental donde se convierte energía mecánica en eléctrica; su principio de funcionamiento es la inducción y el par electromagnético. Consta de una parte fija, **estator** o armadura (inducido), y una parte móvil, **rotor** o inductor. En el estator se alojan tres bobinas concentradas en ranuras axiales, de paso diametral y desfasadas entre sí $\tfrac{2}{3}\pi$ (cada eje de bobina a $120^\circ$ geométricos en la corona estatórica). El rotor lleva un devanado alimentado con corriente continua, que crea la fuerza magnetomotriz de excitación y un campo magnético constante.`,
        },
        {
          type: "p",
          text: String.raw`Si una máquina motriz hace girar el rotor con velocidad angular constante $\omega_1$, el flujo concatenado por las bobinas del estator es una función periódica del ángulo $\alpha$ entre el eje de la bobina y el eje directo del rotor. Tomando como origen de tiempos el instante en que el eje de la bobina RR' coincide con el eje directo de la rueda polar:`,
        },
        {
          type: "eq",
          tex: String.raw`\psi_R=N\hat\phi\cos\alpha=N\hat\phi\cos(\omega_1 t)`,
        },
        {
          type: "p",
          text: String.raw`Este flujo concatenado, variable en el tiempo, induce una f.e.m. en la bobina R:`,
        },
        {
          type: "eq",
          tex: String.raw`e_R(t)=-\frac{d\psi_R}{dt}=N\hat\phi\,\omega_1\operatorname{sen}(\omega_1 t)=N\hat\phi\,\omega_1\cos\!\left(\omega_1 t-\frac{\pi}{2}\right)=\hat E\cos\!\left(\omega_1 t-\frac{\pi}{2}\right)`,
        },
        {
          type: "p",
          text: String.raw`Comparando $\psi_R$ con $e_R(t)$: en bornes de la bobina RR' aparece una tensión alterna senoidal desfasada $\pi/2$ en retraso respecto del flujo concatenado. Las tres bobinas, desfasadas en el espacio, resultan:`,
        },
        {
          type: "eq",
          tex: String.raw`\psi_R(t)=N\hat\phi\cos(\omega_1 t)\qquad \psi_S(t)=N\hat\phi\cos\!\left(\omega_1 t-\frac{2}{3}\pi\right)\qquad \psi_T(t)=N\hat\phi\cos\!\left(\omega_1 t-\frac{4}{3}\pi\right)`,
        },
        {
          type: "eq",
          tex: String.raw`e_R(t)=\hat E\operatorname{sen}(\omega_1 t)\qquad e_S(t)=\hat E\operatorname{sen}\!\left(\omega_1 t-\frac{2}{3}\pi\right)\qquad e_T(t)=\hat E\operatorname{sen}\!\left(\omega_1 t-\frac{4}{3}\pi\right)`,
        },
        {
          type: "p",
          text: String.raw`Todas con la misma amplitud $\hat E$, ya que cada devanado tiene idéntico número de espiras: es un sistema trifásico equilibrado. La tensión de la fase R alcanza el máximo en primer término, seguida por S y T.`,
        },
        {
          type: "box",
          kind: "def",
          title: "Secuencia, sistema perfecto y sistema equilibrado",
          body: [
            {
              type: "ul",
              items: [
                String.raw`Por el orden de sucesión de los máximos de las tensiones de fase R, S, T, se dice que están en **secuencia directa**.`,
                String.raw`Si las tensiones o corrientes, para una frecuencia dada, son de igual módulo y difieren una de otra en el mismo ángulo de fase, forman un **sistema perfecto**.`,
                String.raw`Un sistema de tensiones o corrientes es **equilibrado** si su resultante vectorial es nula.`,
                String.raw`Los sistemas perfectos son equilibrados.`,
              ],
            },
          ],
        },
        {
          type: "table",
          head: ["Secuencia directa (R, S, T)", "Secuencia inversa (R, T, S)"],
          rows: [
            [
              String.raw`$e_R(t)=\hat E_R\operatorname{sen}(\omega t)$`,
              String.raw`$e_R(t)=\hat E_R\operatorname{sen}(\omega t)$`,
            ],
            [
              String.raw`$e_S(t)=\hat E_S\operatorname{sen}\!\left(\omega t-\tfrac{2}{3}\pi\right)$`,
              String.raw`$e_T(t)=\hat E_T\operatorname{sen}\!\left(\omega t-\tfrac{2}{3}\pi\right)$`,
            ],
            [
              String.raw`$e_T(t)=\hat E_T\operatorname{sen}\!\left(\omega t-\tfrac{4}{3}\pi\right)$`,
              String.raw`$e_S(t)=\hat E_S\operatorname{sen}\!\left(\omega t-\tfrac{4}{3}\pi\right)$`,
            ],
          ],
        },
        {
          type: "fig",
          src: "/apuntes/u6/fem-secuencias.png",
          alt: "Ondas e_R, e_S, e_T desfasadas 120 grados y fasores de secuencia directa e inversa",
          caption: String.raw`Arriba: $e_R$, $e_S$, $e_T$ en función de $\omega t$. Abajo: representación fasorial de la secuencia directa (izquierda) e inversa (derecha); los fasores giran en sentido antihorario con velocidad $\omega$.`,
        },
      ],
    },
    {
      id: "velocidad-sincronica",
      title: "Velocidad sincrónica",
      blocks: [
        {
          type: "p",
          text: String.raw`La máquina sincrónica elemental descripta es un convertidor electromecánico rotativo de corriente alterna. Su excitación es corriente continua, por lo que el flujo variable que produce la f.e.m. inducida depende de la velocidad de giro del rotor, arrastrado por la máquina de impulso. Esa velocidad se denomina **sincrónica**:`,
        },
        {
          type: "eq",
          tex: String.raw`\Omega_1=\frac{\omega_1}{p}\ \left[\frac{\text{rad}}{\text{s}}\right]\qquad \Omega_1=\frac{2\pi n_1}{60}\ [\text{r.p.m.}]`,
        },
        {
          type: "p",
          text: String.raw`donde $p$ es el número de pares de polos. Combinando ambas expresiones:`,
        },
        {
          type: "eq",
          tex: String.raw`\frac{2\pi n_1}{60}=\frac{\omega_1}{p}=\frac{2\pi f_1}{p}\quad\Rightarrow\quad n_1=\frac{60\,f_1}{p}`,
        },
        {
          type: "p",
          text: String.raw`Existe una relación rígida entre la frecuencia de la corriente o tensión del inducido, la velocidad de rotación y el número de polos de la máquina. Por ejemplo, con $f_1=50\ \text{Hz}$ (nuestro país): para $p=1$, $n_1=3000$ r.p.m.; para $p=2$, $n_1=1500$ r.p.m.`,
        },
      ],
    },
    {
      id: "campo-magnetico-rotante",
      title: "Campo magnético rotante",
      blocks: [
        {
          type: "p",
          text: String.raw`La razón más importante del uso de sistemas trifásicos es que a partir de ellos se puede crear un **campo magnético rotante**, principio de funcionamiento de las máquinas de corriente alterna (por ejemplo, el motor trifásico asincrónico).`,
        },
        {
          type: "p",
          text: String.raw`Consideremos tres bobinas de $N$ espiras, con su eje magnético perpendicular al plano de cada una y desfasadas $120^\circ$ geométricos en el estator. Si cada bobina se conecta a un sistema de generación perfecto, por cada una circula una corriente que es fuente de campo magnético. Por la ley de Ampère, $\oint \vec H\cdot d\vec l=N i$, y con $l$ la longitud del camino magnético:`,
        },
        {
          type: "eq",
          tex: String.raw`H_R=\frac{N}{l}\,i_R(t)\qquad H_S=\frac{N}{l}\,i_S(t)\qquad H_T=\frac{N}{l}\,i_T(t)`,
        },
        {
          type: "fig",
          src: "/apuntes/u6/estator.png",
          alt: "Estator con tres bobinas RR', SS', TT' y sus ejes magnéticos a 120 grados",
          caption: String.raw`Disposición de las tres bobinas en el estator y sentido de los campos $H_R$, $H_S$, $H_T$ (regla de la mano derecha).`,
        },
        {
          type: "p",
          text: String.raw`Cada bobina crea un campo magnético alternativo de eje fijo: instantáneamente, tres campos estacionarios dispuestos sobre su eje magnético. El campo rotante se basa en el principio de Galileo-Ferraris (teorema de Le Blanc):`,
        },
        {
          type: "box",
          kind: "thm",
          title: "Galileo-Ferraris / Le Blanc",
          body: [
            {
              type: "p",
              text: String.raw`Todo campo magnético alternativo de eje fijo en el espacio puede considerarse como resultante de dos campos magnéticos giratorios, de amplitud $\hat H/2$ y de sentidos de giro opuestos, cuya velocidad angular es igual a la pulsación del campo fijo (es decir, de la corriente que atraviesa el devanado).`,
            },
          ],
        },
        {
          type: "p",
          text: String.raw`De la interacción de los tres campos alternativos, desfasados $120^\circ$ geométricos y alimentados por un sistema perfecto (corrientes desfasadas $120^\circ$ en el tiempo), se obtiene un campo magnético giratorio de **amplitud constante igual a $\tfrac{3}{2}\hat H$** y velocidad angular igual a la de las corrientes:`,
        },
        {
          type: "eq",
          tex: String.raw`\bar H=\frac{3}{2}\hat H\,e^{-j\omega t}`,
        },
        {
          type: "h3",
          text: "Demostración",
        },
        {
          type: "p",
          text: String.raw`Se parte del desarrollo en serie de Mc Laurin de una función continua y derivable:`,
        },
        {
          type: "eq",
          tex: String.raw`f(x)=\sum_{n=0}^{\infty}\frac{f^{(n)}(0)}{n!}\,x^n=f(0)+\frac{f'(0)}{1!}x+\frac{f''(0)}{2!}x^2+\frac{f'''(0)}{3!}x^3+\cdots`,
        },
        {
          type: "p",
          text: String.raw`Desarrollando $e^{jx}$ y agrupando parte real e imaginaria:`,
        },
        {
          type: "eq",
          tex: String.raw`e^{jx}=\left(1-\frac{x^2}{2}+\frac{x^4}{24}-\frac{x^6}{720}+\cdots\right)+j\left(x-\frac{x^3}{6}+\frac{x^5}{120}-\frac{x^7}{5040}+\cdots\right)`,
        },
        {
          type: "p",
          text: String.raw`que coinciden con los desarrollos de $\cos x$ y $\operatorname{sen}x$ (cuyas derivadas sucesivas en $0$ son $1,0,-1,0,\dots$ y $0,1,0,-1,\dots$). Resulta la **identidad de Euler**:`,
        },
        {
          type: "eq",
          tex: String.raw`e^{jx}=\cos x+j\operatorname{sen}x\qquad e^{-jx}=\cos x-j\operatorname{sen}x`,
        },
        {
          type: "p",
          text: String.raw`Con $x=\omega t$, sumando y restando miembro a miembro:`,
        },
        {
          type: "eq",
          tex: String.raw`\cos(\omega t)=\frac{e^{j\omega t}+e^{-j\omega t}}{2}\qquad \operatorname{sen}(\omega t)=\frac{e^{j\omega t}-e^{-j\omega t}}{2j}`,
        },
        {
          type: "p",
          text: String.raw`Una corriente senoidal $i(t)=\hat I\cos(\omega t)$ en el devanado R se escribe $i(t)=\tfrac{\hat I}{2}\left(e^{j\omega t}+e^{-j\omega t}\right)$ y, siendo fuente de campo magnético, en dicho devanado resulta:`,
        },
        {
          type: "eq",
          tex: String.raw`\bar H_R=\frac{\hat H}{2}\left(e^{j\omega t}+e^{-j\omega t}\right)=\frac{\hat H}{2}e^{j\omega t}+\frac{\hat H}{2}e^{-j\omega t}`,
        },
        {
          type: "p",
          text: String.raw`El primer término $\tfrac{\hat H}{2}e^{j\omega t}$ representa un campo magnético giratorio que gira a velocidad $\omega$; el segundo, $\tfrac{\hat H}{2}e^{-j\omega t}$, uno que gira a velocidad contraria. Queda así demostrado el teorema de Le Blanc.`,
        },
        {
          type: "p",
          text: String.raw`Aplicamos el principio al sistema trifásico. Por cada devanado circula una corriente y, tomando la fase R como referencia, $H_R=\hat H\cos(\omega t)$, $H_S=\hat H\cos(\omega t-\tfrac{2}{3}\pi)$, $H_T=\hat H\cos(\omega t-\tfrac{4}{3}\pi)$. Las tres bobinas están además desfasadas $120^\circ$ geométricos, por lo que cada campo debe referirse al eje de la bobina RR' (con $\alpha_S=\omega t-\tfrac{2}{3}\pi$ y $\alpha_T=\omega t-\tfrac{4}{3}\pi$). Operando, resultan los tres campos referidos a RR':`,
        },
        {
          type: "eq",
          tex: String.raw`\bar H_R=\frac{\hat H}{2}\left(e^{j\omega t}+e^{-j\omega t}\right)`,
          label: "1",
        },
        {
          type: "eq",
          tex: String.raw`\bar H_S=\frac{\hat H}{2}\left[e^{j\left(\omega t-\frac{4}{3}\pi\right)}+e^{-j\omega t}\right]`,
          label: "2",
        },
        {
          type: "eq",
          tex: String.raw`\bar H_T=\frac{\hat H}{2}\left[e^{j\left(\omega t-\frac{8}{3}\pi\right)}+e^{-j\omega t}\right]`,
          label: "3",
        },
        {
          type: "p",
          text: String.raw`Sumando miembro a miembro (1) + (2) + (3):`,
        },
        {
          type: "eq",
          tex: String.raw`\bar H=\bar H_R+\bar H_S+\bar H_T=\frac{\hat H}{2}\left[3e^{-j\omega t}+e^{j\omega t}\left(1+e^{-j\frac{4}{3}\pi}+e^{-j\frac{8}{3}\pi}\right)\right]`,
        },
        {
          type: "p",
          text: String.raw`La suma vectorial del paréntesis es nula (tres fasores de igual módulo a $120^\circ$), y resulta:`,
        },
        {
          type: "eq",
          tex: String.raw`\bar H=\frac{3}{2}\hat H\,e^{-j\omega t}`,
        },
        {
          type: "box",
          kind: "note",
          body: [
            {
              type: "p",
              text: String.raw`Tres campos alternativos desfasados $\tfrac{2}{3}\pi$ ($120^\circ$) en el tiempo y a la vez $\tfrac{2}{3}\pi$ ($120^\circ$) geométricos producen **un campo magnético giratorio constante, igual a $\tfrac{3}{2}$ de la amplitud máxima de los campos alternativos y de velocidad angular igual a la de las corrientes** que alimentan las bobinas. El signo del exponente (sentido de giro) queda fijado por la convención de ángulos geométricos y por la secuencia; con secuencia inversa el campo gira en sentido contrario.`,
            },
          ],
        },
      ],
    },
    {
      id: "conexion-generadores",
      title: "Conexión de los generadores: estrella y triángulo",
      blocks: [
        {
          type: "p",
          text: String.raw`Los generadores pueden conectarse en estrella o en triángulo.`,
        },
        { type: "h3", text: "Conexión en estrella" },
        {
          type: "p",
          text: String.raw`En la conexión en estrella hay dos sistemas de tensiones: las de **fase**, entre cada conductor activo (R, S, T) y el neutro del generador (N), y las de **línea** o compuestas, que resultan de las diferencias vectoriales de las tensiones de fase ($\bar E_{RS}=\bar E_R-\bar E_S$, etc.).`,
        },
        {
          type: "fig",
          src: "/apuntes/u6/generador-estrella.png",
          alt: "Generador en estrella con tensiones de fase y de línea, y diagrama fasorial con los puntos A, B y C",
          caption: String.raw`Generador en estrella: tensiones de fase ($\bar E_R,\bar E_S,\bar E_T$) y de línea ($\bar E_{RS},\bar E_{ST},\bar E_{TR}$), y su diagrama fasorial.`,
        },
        {
          type: "p",
          text: String.raw`Del diagrama, con $|\bar E_R|=|\bar E_S|=|\bar E_F|$ y $AB=BC=|\bar E_F|\cos 30^\circ$:`,
        },
        {
          type: "eq",
          tex: String.raw`|\bar E_{RS}|=AB+BC=2|\bar E_F|\cos 30^\circ=2|\bar E_F|\frac{\sqrt3}{2}\quad\Rightarrow\quad |\bar E_L|=\sqrt{3}\,|\bar E_F|\ ;\qquad |\bar I_F|=|\bar I_L|`,
        },
        {
          type: "box",
          kind: "thm",
          title: "Conexión estrella",
          body: [
            {
              type: "p",
              text: String.raw`$E_L=\sqrt3\,E_F$ y $I_F=I_L$.`,
            },
          ],
        },
        { type: "h3", text: "Conexión en triángulo" },
        {
          type: "p",
          text: String.raw`En la conexión en triángulo las tensiones de fase coinciden con las de línea. En cambio, las corrientes de línea se obtienen por diferencia vectorial de las corrientes de fase, aplicando la primera ley de Kirchhoff en cada nodo.`,
        },
        {
          type: "fig",
          src: "/apuntes/u6/generador-triangulo.svg",
          alt: "Generador en triángulo y diagrama fasorial de corrientes de fase y de línea",
          caption: String.raw`Generador en triángulo y diagrama fasorial de corrientes ($\varphi$: desfasaje entre cada corriente de fase y su tensión).`,
        },
        {
          type: "table",
          head: ["Nodo (R)", "Nodo (S)", "Nodo (T)"],
          rows: [
            [
              String.raw`$\bar I_{TR}=\bar I_{RS}+\bar I_R$`,
              String.raw`$\bar I_{RS}=\bar I_S+\bar I_{ST}$`,
              String.raw`$\bar I_{ST}=\bar I_T+\bar I_{TR}$`,
            ],
            [
              String.raw`$\bar I_R=\bar I_{TR}-\bar I_{RS}$`,
              String.raw`$\bar I_S=\bar I_{RS}-\bar I_{ST}$`,
              String.raw`$\bar I_T=\bar I_{ST}-\bar I_{TR}$`,
            ],
            [
              String.raw`$\bar I_R=\bar I_{TR}+(-\bar I_{RS})$`,
              String.raw`$\bar I_S=\bar I_{RS}+(-\bar I_{ST})$`,
              String.raw`$\bar I_T=\bar I_{ST}+(-\bar I_{TR})$`,
            ],
          ],
        },
        {
          type: "box",
          kind: "thm",
          title: "Conexión triángulo",
          body: [
            {
              type: "p",
              text: String.raw`$E_{fase}=E_{linea}$ e $I_{linea}=\sqrt3\,I_{fase}$ (se demuestra de modo similar a las tensiones en estrella; ver la deducción para la carga en triángulo más adelante).`,
            },
          ],
        },
      ],
    },
    {
      id: "carga-equilibrada",
      title: "Cargas simétricas y equilibradas",
      blocks: [
        {
          type: "p",
          text: String.raw`En todos los casos que siguen se supone que **el generador es perfecto**.`,
        },
        {
          type: "h3",
          text: "Carga en estrella simétrica y equilibrada con neutro ideal",
        },
        {
          type: "p",
          text: String.raw`Si el neutro tiene impedancia nula, los potenciales de los centros de estrella del generador y de la carga son iguales, $\bar U_0=\bar U_{0'}$, y por lo tanto $\bar E_R=\bar U_R$, $\bar E_S=\bar U_S$, $\bar E_T=\bar U_T$.`,
        },
        {
          type: "fig",
          src: "/apuntes/u6/carga-estrella-equilibrada.svg",
          alt: "Carga en estrella con neutro ideal y su diagrama fasorial para Z con R mayor que XL",
          caption: String.raw`Carga en estrella equilibrada con neutro ideal. Diagrama fasorial para $\underline Z=f(R;L)$ con $R>X_L$.`,
        },
        {
          type: "p",
          text: String.raw`Del fasorial, el sistema de tensiones se expresa:`,
        },
        {
          type: "eq",
          tex: String.raw`\bar U_R=|\bar U_R|\angle 0^\circ,\ \ \bar U_S=|\bar U_S|\angle{-120^\circ},\ \ \bar U_T=|\bar U_T|\angle{-240^\circ}\quad\text{o bien}\quad \bar U_R=|\bar U_R|e^{j0},\ \ \bar U_S=|\bar U_S|e^{-j\frac{2}{3}\pi},\ \ \bar U_T=|\bar U_T|e^{-j\frac{4}{3}\pi}`,
        },
        {
          type: "eq",
          tex: String.raw`u_R(t)=\hat U_R\operatorname{sen}(\omega t)\qquad u_S(t)=\hat U_S\operatorname{sen}\!\left(\omega t-\tfrac{2}{3}\pi\right)\qquad u_T(t)=\hat U_T\operatorname{sen}\!\left(\omega t-\tfrac{4}{3}\pi\right)`,
        },
        {
          type: "p",
          text: String.raw`Por la ley de Ohm, con carga equilibrada $\underline Z_R=\underline Z_S=\underline Z_T=\underline Z=|\underline Z|\angle\varphi$:`,
        },
        {
          type: "eq",
          tex: String.raw`\bar I_R=\frac{\bar U_R}{\underline Z}\Rightarrow \bar I_R=|\bar I_R|\angle{-\varphi}\qquad \bar I_S=\frac{\bar U_S}{\underline Z}\Rightarrow \bar I_S=|\bar I_S|\angle{(-120^\circ-\varphi)}\qquad \bar I_T=\frac{\bar U_T}{\underline Z}\Rightarrow \bar I_T=|\bar I_T|\angle{(-240^\circ-\varphi)}`,
        },
        {
          type: "p",
          text: String.raw`En el nodo $0'$, por la primera ley de Kirchhoff, $\bar I_R+\bar I_S+\bar I_T=\bar I_N$. Como las impedancias son idénticas, las tres corrientes forman un sistema perfecto, que es equilibrado, y por lo tanto:`,
        },
        {
          type: "eq",
          tex: String.raw`\bar I_N=0`,
        },
        {
          type: "p",
          text: String.raw`Basta calcular la corriente de una sola fase; las otras dos forman con ella un sistema perfecto. En esas condiciones puede **prescindirse del conductor de neutro** sin alterar tensiones ni corrientes; esa conexión sin neutro se usa, por ejemplo, en motores trifásicos.`,
        },
        {
          type: "p",
          text: String.raw`Potencia: con $\varphi_R=\varphi_S=\varphi_T$, $|\bar U_R|=|\bar U_S|=|\bar U_T|=|\bar U_F|$ (tensión de fase) y $|\bar I_R|=|\bar I_S|=|\bar I_T|=|\bar I_F|$ (corriente de fase):`,
        },
        {
          type: "eq",
          tex: String.raw`P_{TOTAL}=P_R+P_S+P_T=3|\bar U_F||\bar I_F|\cos\varphi`,
        },
        {
          type: "p",
          text: String.raw`Como $|\bar I_F|=|\bar I_L|$ y $|\bar U_F|=|\bar U_L|/\sqrt3$:`,
        },
        {
          type: "eq",
          tex: String.raw`P_{TOTAL}=\sqrt3\,|\bar U_L||\bar I_L|\cos\varphi\qquad Q_{TOTAL}=\sqrt3\,|\bar U_L||\bar I_L|\operatorname{sen}\varphi\qquad S_{TOTAL}=\sqrt3\,|\bar U_L||\bar I_L|`,
        },
        { type: "h3", text: "Carga simétrica en triángulo" },
        {
          type: "p",
          text: String.raw`Al ser la carga simétrica, $\underline Z_{RS}=\underline Z_{ST}=\underline Z_{TR}$, y las corrientes de fase $\bar I_{RS},\bar I_{ST},\bar I_{TR}$ están desfasadas $\varphi$ respecto de $\bar U_{RS},\bar U_{ST},\bar U_{TR}$ respectivamente.`,
        },
        {
          type: "fig",
          src: "/apuntes/u6/carga-triangulo-simetrica.svg",
          alt: "Carga simétrica en triángulo alimentada por generador en estrella y su diagrama fasorial completo",
          caption: String.raw`Carga simétrica en triángulo: corrientes de fase (rojo) y de línea (azul) respecto de las tensiones.`,
        },
        {
          type: "p",
          text: String.raw`Por Kirchhoff en cada nodo: $\bar I_R=\bar I_{RS}-\bar I_{TR}$, $\bar I_S=\bar I_{ST}-\bar I_{RS}$, $\bar I_T=\bar I_{TR}-\bar I_{ST}$. Por ser un sistema simétrico y equilibrado, calculamos una corriente de fase y las otras forman con ella un sistema perfecto. Con $|\bar U_{RS}|=|\bar U_{ST}|=|\bar U_{TR}|=U_L$ y $\underline Z=|\underline Z|\angle\varphi$:`,
        },
        {
          type: "eq",
          tex: String.raw`\bar I_{RS}=\frac{\bar U_{RS}}{\underline Z_{RS}}=|\bar I_{RS}|\angle{(30^\circ-\varphi)}\quad \bar I_{ST}=|\bar I_{ST}|\angle{(30^\circ-120^\circ-\varphi)}\quad \bar I_{TR}=|\bar I_{TR}|\angle{(30^\circ-240^\circ-\varphi)}`,
        },
        {
          type: "p",
          text: String.raw`con $|\bar I_{RS}|=|\bar I_{ST}|=|\bar I_{TR}|=I_F$. La corriente de línea en el nodo (R):`,
        },
        {
          type: "eq",
          tex: String.raw`\bar I_R=\bar I_{RS}-\bar I_{TR}=I_F\left[e^{j(30^\circ-\varphi)}-e^{j(-210^\circ-\varphi)}\right]=I_F\,e^{-j\varphi}\left(e^{j30^\circ}-e^{-j210^\circ}\right)`,
        },
        {
          type: "eq",
          tex: String.raw`\bar I_R=I_F\,e^{-j\varphi}\left[\cos30^\circ+j\operatorname{sen}30^\circ-(\cos210^\circ-j\operatorname{sen}210^\circ)\right]=I_F\,e^{-j\varphi}\cdot 2\frac{\sqrt3}{2}=\sqrt3\,I_F\,e^{-j\varphi}`,
        },
        {
          type: "box",
          kind: "thm",
          body: [
            {
              type: "p",
              text: String.raw`En la conexión triángulo, las corrientes de línea son $\sqrt3$ veces mayores que las de fase: $I_L=\sqrt3\,I_F$.`,
            },
          ],
        },
        {
          type: "link",
          href: "/simulators/three-phase",
          label: "Simulador trifásico RST",
          hint: "Explorá tensiones, corrientes y potencias de cargas trifásicas",
        },
      ],
    },
    {
      id: "cargas-asimetricas",
      title: "Cargas asimétricas",
      blocks: [
        { type: "h3", text: "Carga en estrella asimétrica con neutro ideal" },
        {
          type: "p",
          text: String.raw`Si la carga es asimétrica, $\underline Z_R\neq\underline Z_S\neq\underline Z_T$, pero por el vínculo entre el centro del generador y el de la carga sigue siendo $\bar U_0=\bar U_{0'}$. Cada fase se resuelve por separado:`,
        },
        {
          type: "eq",
          tex: String.raw`\bar I_R=\frac{\bar U_R}{\underline Z_R}\qquad \bar I_S=\frac{\bar U_S}{\underline Z_S}\qquad \bar I_T=\frac{\bar U_T}{\underline Z_T}\qquad \bar I_R+\bar I_S+\bar I_T=\bar I_N\neq 0`,
        },
        {
          type: "p",
          text: String.raw`Ahora circula corriente por el neutro. La potencia trifásica es la suma de las potencias de las fases individuales.`,
        },
        { type: "h3", text: "Carga asimétrica en triángulo" },
        {
          type: "p",
          text: String.raw`El circuito es el mismo que para la carga simétrica y el cálculo de las corrientes de fase es idéntico, pero ahora tienen argumentos y módulos distintos. Las corrientes de línea surgen de aplicar Kirchhoff en cada nodo y se obtienen como diferencia de las de fase, verificándose:`,
        },
        {
          type: "eq",
          tex: String.raw`\bar I_R+\bar I_S+\bar I_T=0`,
        },
        {
          type: "p",
          text: String.raw`Es decir, las corrientes de línea forman un sistema equilibrado, pero la terna **no es perfecta**. La potencia es la suma de las de cada fase; la reactiva con su signo:`,
        },
        {
          type: "eq",
          tex: String.raw`P_{TOTAL}=\sum_{i=1}^{3}P_F\qquad Q_{TOTAL}=\sum_{i=1}^{3}Q_F\ \text{(con su signo)}`,
        },
        {
          type: "eq",
          tex: String.raw`P_{TOTAL}=P_{RS}+P_{ST}+P_{TR}=|\bar U_{RS}||\bar I_{RS}|\cos\varphi_{RS}+|\bar U_{ST}||\bar I_{ST}|\cos\varphi_{ST}+|\bar U_{TR}||\bar I_{TR}|\cos\varphi_{TR}`,
        },
        {
          type: "eq",
          tex: String.raw`Q_{TOTAL}=Q_{RS}+Q_{ST}+Q_{TR}=\pm|\bar U_{RS}||\bar I_{RS}|\operatorname{sen}\varphi_{RS}\pm|\bar U_{ST}||\bar I_{ST}|\operatorname{sen}\varphi_{ST}\pm|\bar U_{TR}||\bar I_{TR}|\operatorname{sen}\varphi_{TR}`,
        },
        {
          type: "p",
          text: String.raw`El signo $\pm$ de cada término indica físicamente el tipo de carga conectada: $(R;L)$ o $(R;C)$.`,
        },
      ],
    },
    {
      id: "neutro-impedancia",
      title: "Carga asimétrica en estrella con impedancia de neutro",
      blocks: [
        {
          type: "p",
          text: String.raw`Sea el circuito de la figura, con impedancia de neutro $\underline Z_N$. Llamamos $\bar U_0$ a la tensión sobre $\underline Z_N$ (entre $0$ y $0'$) y $\bar U_1,\bar U_2,\bar U_3$ a las tensiones sobre cada carga: $\bar U_1=\underline Z_R\bar I_R$, $\bar U_2=\underline Z_S\bar I_S$, $\bar U_3=\underline Z_T\bar I_T$.`,
        },
        {
          type: "fig",
          src: "/apuntes/u6/neutro-zn.svg",
          alt: "Carga en estrella asimétrica con impedancia de neutro y diagrama fasorial con desplazamiento del neutro",
          caption: String.raw`Carga asimétrica en estrella con $\underline Z_N$ y neutro cortado ($\underline Z_N=\infty$): el centro de estrella de la carga $0'$ se desplaza respecto de $0$.`,
        },
        {
          type: "p",
          text: String.raw`Segunda ley de Kirchhoff en cada malla:`,
        },
        {
          type: "eq",
          tex: String.raw`\bar U_1=\bar U_R-\bar U_0\qquad \bar U_2=\bar U_S-\bar U_0\qquad \bar U_3=\bar U_T-\bar U_0`,
        },
        {
          type: "p",
          text: String.raw`Ley de Ohm con admitancias ($\underline Y=1/\underline Z$):`,
        },
        {
          type: "eq",
          tex: String.raw`\bar I_R=(\bar U_R-\bar U_0)\underline Y_R\quad \bar I_S=(\bar U_S-\bar U_0)\underline Y_S\quad \bar I_T=(\bar U_T-\bar U_0)\underline Y_T\quad \bar I_N=\bar U_0\underline Y_N`,
        },
        {
          type: "p",
          text: String.raw`Primera ley de Kirchhoff en $0'$: $\bar I_R+\bar I_S+\bar I_T-\bar I_N=0$. Reemplazando y agrupando:`,
        },
        {
          type: "eq",
          tex: String.raw`\bar U_R\underline Y_R+\bar U_S\underline Y_S+\bar U_T\underline Y_T-\bar U_0\left(\underline Y_R+\underline Y_S+\underline Y_T+\underline Y_N\right)=0`,
        },
        {
          type: "eq",
          tex: String.raw`\bar U_0=\frac{\bar U_R\underline Y_R+\bar U_S\underline Y_S+\bar U_T\underline Y_T}{\underline Y_R+\underline Y_S+\underline Y_T+\underline Y_N}`,
          label: "tensión de desplazamiento del neutro",
        },
        {
          type: "p",
          text: String.raw`Como verificación, se obtiene la misma expresión por tensiones de nodos: con el nodo $0$ a tierra, la suma de admitancias de las ramas que concurren a $0'$ por $\bar U_{0'}$ es igual a la suma de (fuente de cada rama por admitancia de la rama), es decir $(\underline Y_R+\underline Y_S+\underline Y_T+\underline Y_N)\bar U_{0'}=\bar U_R\underline Y_R+\bar U_S\underline Y_S+\bar U_T\underline Y_T$.`,
        },
        { type: "h3", text: "Casos particulares" },
        {
          type: "ul",
          items: [
            String.raw`**Cargas iguales** ($\underline Z_R=\underline Z_S=\underline Z_T$, y por lo tanto admitancias iguales): $\bar U_{0'}=\dfrac{(\bar U_R+\bar U_S+\bar U_T)\underline Y}{3\underline Y+\underline Y_N}=0$. No hay circulación de corriente por el neutro.`,
            String.raw`**$\underline Z_N=0$ y cargas distintas** ($\underline Y_N=\infty$): $\bar U_{0'}=0$ y hay corriente por el neutro, $\bar I_N=\bar I_R+\bar I_S+\bar I_T$.`,
            String.raw`**$\underline Z_N=\infty$ (neutro cortado) y cargas distintas** ($\underline Y_N=0$): $\bar U_{0'}=\dfrac{\bar U_R\underline Y_R+\bar U_S\underline Y_S+\bar U_T\underline Y_T}{\underline Y_R+\underline Y_S+\underline Y_T}$. Se desplaza $0$ a la posición $0'$, provocando **sobretensiones y subtensiones** en las fases.`,
          ],
        },
        {
          type: "p",
          text: String.raw`En el diagrama fasorial, los ángulos de las cargas $\varphi_R,\varphi_S,\varphi_T$ son los formados entre $\bar U_1,\bar U_2,\bar U_3$ e $\bar I_R,\bar I_S,\bar I_T$ respectivamente, y se cumple $\bar I_R+\bar I_S+\bar I_T+(-\bar I_N)=0$.`,
        },
        {
          type: "box",
          kind: "warn",
          body: [
            {
              type: "p",
              text: String.raw`Cortar el neutro en una carga desequilibrada desplaza el centro de estrella de la carga y modifica las tensiones sobre cada fase: algunas quedan sobretensionadas y otras subtensionadas.`,
            },
          ],
        },
        {
          type: "link",
          href: "/labs/trifasica",
          label: "Laboratorio: carga trifásica en estrella",
          hint: "TP3: carga en estrella, con y sin neutro",
        },
      ],
    },
    {
      id: "vatimetro",
      title: "El vatímetro",
      blocks: [
        {
          type: "p",
          text: String.raw`Para medir potencia en corriente alterna se utiliza el **vatímetro de inducción**, que consta de una bobina fija y una móvil:`,
        },
        {
          type: "ul",
          items: [
            String.raw`La bobina fija o **amperométrica** tiene muy pocas vueltas de alambre grueso y se conecta en serie con la carga. Su resistencia es muy pequeña, por lo que provoca una caída de tensión mínima.`,
            String.raw`La bobina móvil o **voltimétrica** se conecta en paralelo con la carga. Tiene muchas vueltas de alambre fino, para tener resistencia elevada y minimizar la derivación de corriente.`,
          ],
        },
        {
          type: "p",
          text: String.raw`En un instrumento de inducción la cupla motora es:`,
        },
        {
          type: "eq",
          tex: String.raw`M=k\,\phi_R\,\phi_L\operatorname{sen}\beta`,
        },
        {
          type: "p",
          text: String.raw`donde $k$ es una constante del instrumento y $\phi_R$, $\phi_L$ son los flujos magnéticos de dos bobinas que constructivamente están desfasadas $90^\circ$ y actúan sobre un tambor o disco, generando la cupla que desplaza la aguja ($\beta$ es el ángulo entre ambos flujos). La medición se obtiene al alcanzar el equilibrio, cupla motora igual a cupla antagónica:`,
        },
        {
          type: "eq",
          tex: String.raw`M_A=C\,\theta`,
        },
        {
          type: "p",
          text: String.raw`con $C$ la constante del resorte y $\theta$ el ángulo de deflexión.`,
        },
        {
          type: "p",
          text: String.raw`En el vatímetro, la bobina amperométrica produce un flujo en fase con la corriente de la carga, para cualquier tipo de carga; a este flujo lo llamamos $\phi_I$ (es el $\phi_R$ de la expresión de la cupla). La bobina voltimétrica está en paralelo con la carga; al tener muchas vueltas su comportamiento es inductivo, y su corriente $\bar I_V$ está prácticamente en cuadratura con la tensión aplicada. El flujo que produce lo llamamos $\phi_V$ (el $\phi_L$ de la cupla). Entonces $M=k\,\phi_I\phi_V\operatorname{sen}\beta$.`,
        },
        {
          type: "p",
          text: String.raw`Para que el instrumento funcione como vatímetro el ángulo entre $\bar U$ y $\bar I_V$ debería ser exactamente $90^\circ$, lo que no se cumple con exactitud porque la bobina voltimétrica no es un inductor ideal; se soluciona con sistemas de compensación que logran el desfasaje de $90^\circ$. Entonces, siendo $\varphi$ el ángulo entre $\bar U$ e $\bar I$, resulta $\operatorname{sen}\beta=\cos\varphi$ y:`,
        },
        {
          type: "eq",
          tex: String.raw`M=k\,\phi_I\,\phi_V\cos\varphi`,
        },
        {
          type: "p",
          text: String.raw`Como $\phi_I$ es proporcional a la corriente de la carga y $\phi_V$ a la tensión aplicada, $\phi_I=k_I I$ y $\phi_V=k_V V$:`,
        },
        {
          type: "eq",
          tex: String.raw`M=k_1\,V\,I\cos\varphi=k_1 P\qquad k_1=k\,k_I\,k_V`,
        },
        {
          type: "p",
          text: String.raw`La cupla motora es proporcional a la potencia activa. En el equilibrio, $M=M_A$, es decir $k_1P=C\theta$:`,
        },
        {
          type: "eq",
          tex: String.raw`\theta=\frac{k_1}{C}P=k_2\,P\qquad k_2=\frac{k_1}{C}`,
        },
        {
          type: "box",
          kind: "def",
          body: [
            {
              type: "p",
              text: String.raw`La deflexión del instrumento es proporcional a la potencia activa.`,
            },
          ],
        },
      ],
    },
    {
      id: "teoremas-vatimetro",
      title: "Conexión de un vatímetro en sistemas trifilares: teoremas",
      blocks: [
        {
          type: "p",
          text: String.raw`En un sistema trifásico trifilar hay **doce incógnitas** (seis módulos y seis argumentos) que identifican el sistema. Valen las dos ecuaciones:`,
        },
        {
          type: "eq",
          tex: String.raw`\bar I_R+\bar I_S+\bar I_T=0\qquad \bar U_{RS}+\bar U_{ST}+\bar U_{TR}=0`,
        },
        {
          type: "p",
          text: String.raw`Estas ecuaciones eliminan cuatro incógnitas (dos módulos y dos argumentos), ya que cualquier corriente o tensión puede escribirse en función de las otras dos. Además, tomando uno de los fasores como referencia se elimina un argumento más: quedan **siete incógnitas independientes**.`,
        },
        { type: "h3", text: "Las 36 conexiones posibles" },
        {
          type: "p",
          text: String.raw`Existen 36 formas de conectar un vatímetro en un sistema trifilar, pero como la inversión de las bobinas sólo cambia el signo de la indicación, se reducen a 9:`,
        },
        {
          type: "fig",
          src: "/apuntes/u6/nueve-conexiones.svg",
          alt: "Las nueve conexiones independientes de un vatímetro en un sistema trifilar",
          caption: String.raw`Las nueve conexiones posibles de un vatímetro (salvo inversión de bobinas).`,
        },
        {
          type: "box",
          kind: "def",
          title: "Notación",
          body: [
            {
              type: "ul",
              items: [
                String.raw`$P_{nm}$: bobina amperométrica en la fase $n$ y voltimétrica entre la misma fase $n$ y otra fase $m$ cualquiera. Es $P_{nm}=\bar U_{nm}\cdot\bar I_n$.`,
                String.raw`$P_{nmp}$: bobina amperométrica en la fase $n$ y voltimétrica entre las fases $m$ y $p$. Es $P_{nmp}=\bar U_{mp}\cdot\bar I_n$.`,
              ],
            },
            {
              type: "p",
              text: String.raw`El producto escalar expresa la potencia activa: $P=|\bar U||\bar I|\cos\varphi_R=\bar U\cdot\bar I$.`,
            },
          ],
        },
        {
          type: "p",
          text: String.raw`Mediante tres teoremas, las 9 conexiones se reducen a **4 conexiones independientes**: con cuatro conexiones se puede obtener la indicación de las restantes.`,
        },
        { type: "h3", text: "Teorema N°1" },
        {
          type: "box",
          kind: "thm",
          body: [
            {
              type: "p",
              text: String.raw`La diferencia entre las indicaciones de un vatímetro con su bobina amperométrica en una fase cualquiera y su voltimétrica entre esa misma fase y cada una de las otras dos alternativamente, coincide con la indicación del vatímetro con la amperométrica en la misma fase y la voltimétrica entre las otras dos fases:`,
            },
            {
              type: "eq",
              tex: String.raw`P_{np}-P_{nm}=P_{nmp}`,
            },
          ],
        },
        {
          type: "p",
          text: String.raw`Tomando la fase R ($n=R$, $m=S$, $p=T$): $P_{RT}-P_{RS}=P_{RST}$ (1), con $P_{RT}=\bar U_{RT}\cdot\bar I_R$, $P_{RS}=\bar U_{RS}\cdot\bar I_R$ y $P_{RST}=\bar U_{ST}\cdot\bar I_R$. Reemplazando en (1):`,
        },
        {
          type: "eq",
          tex: String.raw`(\bar U_{RT}-\bar U_{RS})\cdot\bar I_R=\bar U_{ST}\cdot\bar I_R`,
          label: "5",
        },
        {
          type: "p",
          text: String.raw`Del triángulo de tensiones, $\bar U_{RS}+\bar U_{ST}+\bar U_{TR}=0$, o sea $\bar U_{ST}=-(\bar U_{TR}+\bar U_{RS})$; y como $\bar U_{RT}=-\bar U_{TR}$, resulta $\bar U_{ST}=\bar U_{RT}-\bar U_{RS}$ (6). Reemplazando (6) en (5) queda $\bar U_{ST}\cdot\bar I_R=\bar U_{ST}\cdot\bar I_R$, que demuestra el teorema. Así, las nueve conexiones se reducen a **seis independientes**.`,
        },
        { type: "h3", text: "Teorema N°2 y teorema de Blondel" },
        {
          type: "box",
          kind: "thm",
          body: [
            {
              type: "p",
              text: String.raw`La suma de las indicaciones de dos vatímetros con sus bobinas amperométricas en dos fases cualesquiera y sus voltimétricas entre dichas fases y la tercera, da la potencia total del sistema:`,
            },
            {
              type: "eq",
              tex: String.raw`P_{TOTAL}=P_{np}+P_{mp}`,
            },
          ],
        },
        {
          type: "box",
          kind: "thm",
          title: "Teorema de Blondel",
          body: [
            {
              type: "p",
              text: String.raw`La potencia total de un sistema alimentado por $n$ conductores se puede medir con $n$ vatímetros, con sus bobinas amperométricas en cada uno de los conductores y las voltimétricas entre dichos conductores y un punto común del circuito. Si el punto común es uno de los conductores, la potencia total se mide con $(n-1)$ vatímetros.`,
            },
          ],
        },
        {
          type: "p",
          text: String.raw`El teorema N°2 es un caso particular del de Blondel. Para demostrarlo, tomamos $P_{TOTAL}=P_{RT}+P_{ST}=\bar U_{RT}\cdot\bar I_R+\bar U_{ST}\cdot\bar I_S$. Escribiendo las tensiones compuestas como diferencia de tensiones de fase, $\bar U_{RT}=\bar U_R-\bar U_T$ y $\bar U_{ST}=\bar U_S-\bar U_T$:`,
        },
        {
          type: "eq",
          tex: String.raw`P_{TOTAL}=\bar U_R\cdot\bar I_R+\bar U_S\cdot\bar I_S-\bar U_T\cdot(\bar I_R+\bar I_S)`,
        },
        {
          type: "p",
          text: String.raw`Por Kirchhoff, $\bar I_R+\bar I_S+\bar I_T=0\Rightarrow-\bar I_T=\bar I_R+\bar I_S$, y entonces:`,
        },
        {
          type: "eq",
          tex: String.raw`P_{TOTAL}=\bar U_R\cdot\bar I_R+\bar U_S\cdot\bar I_S+\bar U_T\cdot\bar I_T=|\bar U_R||\bar I_R|\cos\varphi_R+|\bar U_S||\bar I_S|\cos\varphi_S+|\bar U_T||\bar I_T|\cos\varphi_T=P_R+P_S+P_T`,
        },
        {
          type: "p",
          text: String.raw`La potencia total es la suma de las potencias de cada fase, lo cual es cierto por definición: queda verificado el teorema.`,
        },
        { type: "h3", text: "Carga desequilibrada" },
        {
          type: "p",
          text: String.raw`Si la carga es desequilibrada, en la carga $\bar U_1+\bar U_2+\bar U_3\neq0$. Físicamente, si está conectada en estrella, la impedancia de cada fase es distinta y la tensión del neutro de la carga no coincide con el baricentro del triángulo de tensiones de generación (para el cual $\bar U_R+\bar U_S+\bar U_T=0$). La potencia total, como suma de los productos escalares de la tensión sobre cada carga por su corriente, con $\bar U_1=\bar U_R-\bar U_0$, $\bar U_2=\bar U_S-\bar U_0$, $\bar U_3=\bar U_T-\bar U_0$:`,
        },
        {
          type: "eq",
          tex: String.raw`P_{TOTAL}=\bar U_1\cdot\bar I_R+\bar U_2\cdot\bar I_S+\bar U_3\cdot\bar I_T=\bar U_R\cdot\bar I_R+\bar U_S\cdot\bar I_S+\bar U_T\cdot\bar I_T-\bar U_0\cdot\underbrace{(\bar I_R+\bar I_S+\bar I_T)}_{0}`,
        },
        {
          type: "p",
          text: String.raw`Se deduce que una carga desequilibrada puede reemplazarse por una carga equilibrada equivalente: la suma de las potencias de cada fase es igual a la suma de las potencias de cada fase referidas al centro teórico:`,
        },
        {
          type: "eq",
          tex: String.raw`P_{TOTAL}=\bar U_R\cdot\bar I_R+\bar U_S\cdot\bar I_S+\bar U_T\cdot\bar I_T=\bar U_1\cdot\bar I_R+\bar U_2\cdot\bar I_S+\bar U_3\cdot\bar I_T`,
        },
        {
          type: "p",
          text: String.raw`La importancia del teorema es que reduce las seis conexiones independientes a sólo **cuatro**, ya que se cumple:`,
        },
        {
          type: "eq",
          tex: String.raw`(P_{RT}+P_{ST})=(P_{RS}+P_{TS})=(P_{TR}+P_{SR})`,
        },
        { type: "h3", text: "Teorema N°3" },
        {
          type: "box",
          kind: "thm",
          body: [
            {
              type: "p",
              text: String.raw`La suma de las indicaciones de un vatímetro con su bobina amperométrica en una fase cualquiera y su voltimétrica entre esa fase y cada una de las otras dos alternativamente, da **tres veces la potencia de la fase** a la cual está conectada la amperométrica, referida al centro de estrella teórico $0$:`,
            },
            {
              type: "eq",
              tex: String.raw`P_{nm}+P_{np}=3\,P_{fn}`,
            },
          ],
        },
        {
          type: "p",
          text: String.raw`Para $n=R$: $P_{RS}+P_{RT}=3P_R$, es decir $(\bar U_{RS}+\bar U_{RT})\cdot\bar I_R=3P_R$. Con $\bar U_{RS}=\bar U_R-\bar U_S$ y $\bar U_{RT}=\bar U_R-\bar U_T$:`,
        },
        {
          type: "eq",
          tex: String.raw`\left[2\bar U_R-(\bar U_S+\bar U_T)\right]\cdot\bar I_R=3P_R`,
        },
        {
          type: "p",
          text: String.raw`Como $\bar U_R+\bar U_S+\bar U_T=0\Rightarrow\bar U_S+\bar U_T=-\bar U_R$, queda $3\,\bar U_R\cdot\bar I_R=3P_R$, que demuestra el teorema.`,
        },
      ],
    },
    {
      id: "medicion-trifilar",
      title:
        "Medición de potencia activa en sistemas trifilares: método de Aron",
      blocks: [
        { type: "h3", text: "Sin neutro accesible, con uno o tres vatímetros" },
        {
          type: "p",
          text: String.raw`Al no contar con el neutro accesible, se puede medir con **un solo vatímetro** conectando su amperométrica en una fase y su voltimétrica, de resistencia $R_V$ (que debe conocerse), entre esa fase y un punto de referencia generado con dos resistencias de idéntico valor $R_V$ en las otras dos fases. El procedimiento se repite para cada fase y la potencia total es la suma de las indicaciones:`,
        },
        {
          type: "eq",
          tex: String.raw`P_T=W_R+W_S+W_T`,
        },
        {
          type: "p",
          text: String.raw`Con **tres vatímetros** (un instrumento en cada línea, con las voltimétricas unidas en un punto común), también $P_T=W_R+W_S+W_T$. Se requiere que los tres vatímetros sean iguales, con el mismo valor de resistencia voltimétrica; otra forma es generar un neutro flotante con tres resistencias idénticas conectadas en estrella.`,
        },
        { type: "h3", text: "Método de Aron" },
        {
          type: "p",
          text: String.raw`En un circuito trifilar se intercalan **dos vatímetros** en dos líneas, conectando el sistema voltimétrico de cada uno a la fase restante. Es una aplicación del teorema N°2: **no requiere simetría** ni del generador ni de la carga, y tampoco restringe el esquema de conexión (estrella o triángulo). Cada indicación es el producto del valor eficaz de la tensión aplicada a su voltimétrica por la corriente de su amperométrica y por el coseno del ángulo entre ambas.`,
        },
        {
          type: "fig",
          src: "/apuntes/u6/aron.svg",
          alt: "Conexión de Aron con dos vatímetros en las líneas R y T con voltimétricas a S, y diagrama fasorial con carga simétrica",
          caption: String.raw`Método de Aron: circuito y diagrama fasorial para carga simétrica ($\theta_1$ entre $\bar U_{RS}$ e $\bar I_R$; $\theta_2$ entre $\bar U_{TS}$ e $\bar I_T$).`,
        },
        {
          type: "p",
          text: String.raw`Por el teorema N°2, con los vatímetros en R y T y la voltimétrica a S:`,
        },
        {
          type: "eq",
          tex: String.raw`W_1=\bar U_{RS}\cdot\bar I_R=(\bar U_R-\bar U_S)\cdot\bar I_R\qquad W_3=\bar U_{TS}\cdot\bar I_T=(\bar U_T-\bar U_S)\cdot\bar I_T`,
        },
        {
          type: "p",
          text: String.raw`Sumando y usando $\bar I_R+\bar I_T=-\bar I_S$:`,
        },
        {
          type: "eq",
          tex: String.raw`W_1+W_3=\bar U_R\cdot\bar I_R+\bar U_T\cdot\bar I_T-\bar U_S\cdot(\bar I_R+\bar I_T)=\bar U_R\cdot\bar I_R+\bar U_S\cdot\bar I_S+\bar U_T\cdot\bar I_T`,
        },
        {
          type: "eq",
          tex: String.raw`P_T=W_1+W_3=P_R+P_S+P_T=P_{TOTAL}`,
        },
        {
          type: "box",
          kind: "warn",
          body: [
            {
              type: "p",
              text: String.raw`La suma $W_1+W_3$ es la potencia trifásica total, y **no** la potencia de una fase en particular.`,
            },
          ],
        },
        { type: "h3", text: "Carga simétrica" },
        {
          type: "p",
          text: String.raw`Para carga simétrica, del diagrama fasorial: $\theta_1=30^\circ+\varphi$ y $\theta_2=30^\circ-\varphi$, con $\varphi$ el argumento de la impedancia de carga. Con $|\bar U_{RS}|=|\bar U_{TS}|=U_L$ e $|\bar I_R|=|\bar I_S|=|\bar I_T|=I_L$:`,
        },
        {
          type: "eq",
          tex: String.raw`W_1=U_L I_L\cos(30^\circ+\varphi)\qquad W_3=U_L I_L\cos(30^\circ-\varphi)`,
        },
        {
          type: "eq",
          tex: String.raw`P_T=W_1+W_3=U_L I_L\left[\cos(30^\circ+\varphi)+\cos(30^\circ-\varphi)\right]=U_L I_L\cdot 2\frac{\sqrt3}{2}\cos\varphi\ \Rightarrow\ P_T=\sqrt3\,U_L I_L\cos\varphi`,
        },
        {
          type: "p",
          text: String.raw`Expresión válida, por ejemplo, para motores trifásicos (carga equilibrada). La diferencia entre $W_3$ y $W_1$:`,
        },
        {
          type: "eq",
          tex: String.raw`W_3-W_1=U_L I_L\cdot 2\operatorname{sen}30^\circ\operatorname{sen}\varphi=U_L I_L\operatorname{sen}\varphi`,
        },
        {
          type: "p",
          text: String.raw`Multiplicando por $\sqrt3$ se obtiene la potencia reactiva:`,
        },
        {
          type: "box",
          kind: "thm",
          title: "Aron, carga equilibrada",
          body: [
            {
              type: "eq",
              tex: String.raw`P_T=W_1+W_3\qquad Q_T=\sqrt3\,(W_3-W_1)`,
            },
          ],
        },
        {
          type: "link",
          href: "/simulators/three-phase",
          label:
            "Simulador: método de Aron y corrección del factor de potencia",
          hint: "Variá la carga y mirá las indicaciones W1 y W3",
        },
      ],
    },
    {
      id: "variacion-aron",
      title:
        "Variación de las indicaciones de los vatímetros con el argumento de la carga",
      blocks: [
        {
          type: "p",
          text: String.raw`Con $\theta_1=30^\circ+\varphi$ y $\theta_2=30^\circ-\varphi$, la potencia total es $P_T=W_1+W_3=U_L I_L\cos\theta_1+U_L I_L\cos\theta_2$. Si la impedancia de carga mantiene su módulo pero su argumento $\varphi$ varía desde la condición capacitiva a la inductiva pura, $\varphi$ recorre de $-90^\circ$ a $+90^\circ$. Cada vatímetro cambia su lectura y, por lo tanto, también la potencia activa y la reactiva, según el diagrama:`,
        },
        {
          type: "fig",
          src: "/apuntes/u6/curvas-aron.png",
          alt: "Curvas de W1, W3, P y Q en función del argumento de la impedancia de carga de menos 90 a más 90 grados",
          caption: String.raw`$W_1=\cos(30^\circ+\varphi)$, $W_3=\cos(30^\circ-\varphi)$, $P=(W_1+W_3)$ y $Q=\sqrt3\,(W_3-W_1)$ en función de $\varphi$ (valores en unidades de $U_L I_L$; dibujo del apunte).`,
        },
        {
          type: "p",
          text: String.raw`Conviene comparar los valores de las curvas $W_1$, $W_3$, $P$ y $Q$ con las proyecciones de las corrientes $|\bar I_R|$ e $|\bar I_T|$ sobre las tensiones de línea $|\bar U_{RS}|$ y $|\bar U_{TS}|$, para $-90^\circ\le\varphi\le90^\circ$, en el diagrama fasorial.`,
        },
        {
          type: "box",
          kind: "warn",
          title: "Cambio de signo",
          body: [
            {
              type: "p",
              text: String.raw`Para $|\varphi|>60^\circ$, tanto para cargas $(R;L)$ o $(R;C)$ como $(L)$ o $(C)$, la indicación de uno de los vatímetros cambia de signo. Se debe invertir la conexión de una de sus bobinas, realizar la medición y tomar su valor con **signo negativo** para calcular $P_{TOTAL}$.`,
            },
          ],
        },
        {
          type: "ul",
          items: [
            String.raw`Regla práctica: si a una de las indicaciones hay que afectarla de signo negativo, es la **menor** de las dos.`,
            String.raw`Normalmente el vatímetro trae indicadas las polaridades de deflexión positiva. Si no, se determinan conectando una carga resistiva pura, para la cual ambos vatímetros deflexionan en forma positiva.`,
          ],
        },
        {
          type: "link",
          href: "/labs/trifasica",
          label: "Laboratorio TP3: trifásica",
          hint: "Medición de potencias en carga trifásica",
        },
      ],
    },
    {
      id: "reactiva-trifilar",
      title: "Potencia reactiva en sistemas simétricos y desequilibrados",
      blocks: [
        {
          type: "p",
          text: String.raw`En sistemas de tensiones simétricas y carga desequilibrada, la potencia reactiva también puede medirse con los teoremas vistos. La potencia reactiva total es:`,
        },
        {
          type: "eq",
          tex: String.raw`Q_T=Q_{RT}+Q_{ST}`,
        },
        {
          type: "p",
          text: String.raw`Para lograrla se conectan los dos vatímetros como indica la figura: sus voltimétricas se conectan a un neutro teórico creado artificialmente con una estrella de resistencias iguales a las de las ramas voltimétricas de los vatímetros ($r$, $r+R_V$, $r$).`,
        },
        {
          type: "fig",
          src: "/apuntes/u6/aron-reactiva.svg",
          alt: "Conexión de dos vatímetros para medir potencia reactiva con estrella artificial de resistencias",
          caption: String.raw`Dos vatímetros con estrella artificial de resistencias: $W_1\sim Q_{RT}$ y $W_2\sim Q_{ST}$.`,
        },
        {
          type: "p",
          text: String.raw`Analizando el vatímetro con amperométrica en la fase R, y voltimétrica entre la fase S y el punto neutro teórico, su indicación es $W_1=|\bar U_S||\bar I_R|\cos\psi$. Del fasorial, el segmento $OA$ correspondiente equivale a una proyección de la corriente en cuadratura con $\bar U_{RT}$, de modo que $W_1$ es proporcional a $|\bar U_{RT}||\bar I_R|\operatorname{sen}\alpha$, es decir $Q_{RT}\approx W_1$. Multiplicando las indicaciones de $W_1$ por $\sqrt3$ (cambio de escala) se tiene la reactiva $Q_{RT}$:`,
        },
        {
          type: "eq",
          tex: String.raw`Q_{RT}=\sqrt3\,|\bar U_{RT}||\bar I_R|\operatorname{sen}\alpha`,
          label: "1",
        },
        {
          type: "p",
          text: String.raw`Análogamente, el vatímetro con amperométrica en la fase S da $W_2=|\bar I_S||-\bar U_R|\cos\sigma=|\bar U_{ST}||\bar I_S|\operatorname{sen}\varepsilon$ (proporcional a $Q_{ST}$), y al multiplicar por $\sqrt3$:`,
        },
        {
          type: "eq",
          tex: String.raw`Q_{ST}=\sqrt3\,|\bar U_{ST}||\bar I_S|\operatorname{sen}\varepsilon`,
          label: "2",
        },
        {
          type: "p",
          text: String.raw`Sumando (1) + (2), de acuerdo con los teoremas, se obtiene la potencia reactiva total de un sistema simétrico y desequilibrado: $Q_{TOTAL}=Q_{RT}+Q_{ST}$.`,
        },
        {
          type: "box",
          kind: "note",
          body: [
            {
              type: "p",
              text: String.raw`En el apunte original, la relación entre la lectura de cada vatímetro y la proyección en el diagrama se escribe con el signo $\approx$ (proporcionalidad); el factor $\sqrt3$ es el de recalibración de la escala del instrumento. Los ángulos $\alpha$, $\varepsilon$, $\psi$, $\sigma$ son los indicados en la figura del apunte (no reproducida aquí).`,
            },
          ],
        },
      ],
    },
    {
      id: "medicion-tetrafilar",
      title: "Medición de potencia en circuitos tetrafilares",
      blocks: [
        { type: "h3", text: "Teorema de Blondel" },
        {
          type: "p",
          text: String.raw`En un circuito $n$-filar, la potencia activa puede medirse como la suma algebraica de las lecturas de $(n-1)$ vatímetros. Es evidente en un circuito tetrafilar en que se tiene acceso al neutro de la carga: se conecta un vatímetro en cada línea, con su voltimétrica entre esa línea y el neutro, y cada uno indica la potencia de la fase a la que está conectado:`,
        },
        {
          type: "eq",
          tex: String.raw`P_{TOTAL}=W_R+W_S+W_T`,
        },
        { type: "h3", text: "Potencia reactiva en sistemas tetrafilares" },
        {
          type: "p",
          text: String.raw`Se supone un sistema simétrico en sus tensiones y desequilibrado en sus corrientes. Para medir la reactiva en estas condiciones se conectan **tres vatímetros**, cada uno con su amperométrica en una línea y su voltimétrica entre las otras dos líneas (en cuadratura con la tensión de fase de la línea que mide la corriente). Las indicaciones son:`,
        },
        {
          type: "eq",
          tex: String.raw`Q_R\approx|\bar U_{ST}||\bar I_R|\cos\alpha\qquad Q_S\approx|\bar U_{TR}||\bar I_S|\cos\beta\qquad Q_T\approx|\bar U_{RS}||\bar I_T|\cos\gamma`,
        },
        {
          type: "p",
          text: String.raw`Del diagrama fasorial: $\cos\alpha=\operatorname{sen}\varphi_R$, $\cos\beta=\operatorname{sen}\varphi_S$, $\cos\gamma=\operatorname{sen}\varphi_T$. Reemplazando y sabiendo que $|\bar U_F|=|\bar U_L|/\sqrt3$, es decir dividiendo cada indicación por $\sqrt3$:`,
        },
        {
          type: "eq",
          tex: String.raw`Q_R=\frac{|\bar U_{ST}|}{\sqrt3}|\bar I_R|\operatorname{sen}\varphi_R=|\bar U_R||\bar I_R|\operatorname{sen}\varphi_R`,
        },
        {
          type: "eq",
          tex: String.raw`Q_S=\frac{|\bar U_{TR}|}{\sqrt3}|\bar I_S|\operatorname{sen}\varphi_S=|\bar U_S||\bar I_S|\operatorname{sen}\varphi_S\qquad Q_T=\frac{|\bar U_{RS}|}{\sqrt3}|\bar I_T|\operatorname{sen}\varphi_T=|\bar U_T||\bar I_T|\operatorname{sen}\varphi_T`,
        },
        {
          type: "p",
          text: String.raw`Es decir que, recalibrando la escala de los vatímetros (dividiendo las indicaciones por $\sqrt3$), se obtiene la potencia reactiva por fase. Si los tres vatímetros se montaran sobre un mismo eje se tendría un **varímetro trifásico** exacto para las condiciones de medición dadas. La potencia reactiva total es:`,
        },
        {
          type: "eq",
          tex: String.raw`Q_{TOTAL}=Q_R+Q_S+Q_T`,
        },
        {
          type: "box",
          kind: "note",
          body: [
            {
              type: "p",
              text: String.raw`En el apunte original las dos últimas expresiones de $Q$ aparecen con subíndices intercambiados por errata (por ejemplo, la tercera rotulada $Q_R$ y la segunda con $\operatorname{sen}\varphi_R$); aquí se transcriben con los subíndices corregidos según el desarrollo.`,
            },
          ],
        },
      ],
    },
  ],
};
