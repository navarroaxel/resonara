import type { Unit } from "./types";

export const unit: Unit = {
  slug: "unidad-2",
  n: 2,
  title: "Teoremas de circuitos",
  summary:
    "Transformación de fuentes, superposición, equivalentes de Thevenin y Norton (incluso con fuentes controladas) y máxima transferencia de potencia.",
  sources: ["UNIDAD N°2 TEOREMAS DE CIRCUITOS versión 04.pdf"],
  sections: [
    {
      id: "transformacion-de-fuentes",
      title: "Transformación de fuentes",
      blocks: [
        {
          type: "p",
          text: String.raw`Es un procedimiento para transformar una fuente en otra manteniendo las características en los terminales de la fuente original. Resulta de suma utilidad en el análisis y la resolución de circuitos eléctricos.`,
        },
        {
          type: "fig",
          src: "/apuntes/u2/fuentes-ab.svg",
          alt: "Fuente de tensión E_F con resistencia serie R_S entre los bornes A y B (Fig. A) y su equivalente: fuente de corriente I_F con resistencia R_P en paralelo (Fig. B).",
          caption:
            "Fig. A: fuente de tensión con resistencia serie. Fig. B: fuente de corriente con resistencia en paralelo.",
        },
        {
          type: "p",
          text: String.raw`En la Fig. A medimos, con voltímetro y óhmetro ideales en los terminales $A$-$B$, la tensión y la resistencia que se ven desde esos puntos hacia la fuente.`,
        },
        {
          type: "ul",
          items: [
            String.raw`Voltímetro ideal (condición de vacío): $V_{AB} = E_F$.`,
            String.raw`Óhmetro ideal: $R = R_S$.`,
            String.raw`Cortocircuito en $A$-$B$ (condición de cortocircuito): $I_{CC} = \dfrac{E_F}{R_S}$.`,
          ],
        },
        {
          type: "p",
          text: String.raw`En la Fig. B, la tensión en $A$-$B$ en vacío es:`,
        },
        { type: "eq", tex: String.raw`V_{AB} = I_F \, R_P` },
        {
          type: "p",
          text: String.raw`Como la tensión debe ser la misma en ambos circuitos:`,
        },
        {
          type: "eq",
          tex: String.raw`V_{AB} = E_F \;\Rightarrow\; E_F = I_F \, R_P \;\Rightarrow\; I_F = \frac{E_F}{R_P}`,
        },
        {
          type: "p",
          text: String.raw`Además, la resistencia vista desde $A$-$B$ también debe ser la misma:`,
        },
        { type: "eq", tex: String.raw`R_P = R_S` },
        {
          type: "p",
          text: String.raw`Si en la Fig. B cortocircuitamos los bornes $A$-$B$, debe circular la misma corriente que en la Fig. A. Análogamente, pasando de la fuente de corriente a la de tensión:`,
        },
        {
          type: "eq",
          tex: String.raw`E_F = I_F \, R_P \qquad R_S = R_P`,
        },
        {
          type: "box",
          kind: "def",
          title: "Circuitos duales",
          body: [
            {
              type: "p",
              text: String.raw`Un circuito es el dual del otro: ambos mantienen la característica de ser **intercambiables** vistos desde los bornes $A$-$B$.`,
            },
          ],
        },
        {
          type: "box",
          kind: "example",
          title: "Dos transformaciones",
          body: [
            {
              type: "p",
              text: String.raw`Una fuente $E = 10\,\text{V}$ con $5\,\Omega$ en serie equivale a una fuente de corriente $I = E/R = 2\,\text{A}$ con $5\,\Omega$ en paralelo. A la inversa, una fuente $I = 2\,\text{A}$ (con el sentido de la figura) con $10\,\Omega$ en paralelo equivale a una fuente $E = I \cdot R = 20\,\text{V}$ con $10\,\Omega$ en serie; la polaridad de $E$ sigue el sentido de la corriente.`,
            },
          ],
        },
        {
          type: "fig",
          src: "/apuntes/u2/ejemplos-transformacion.svg",
          alt: "Dos ejemplos: 10 V con 5 ohm en serie equivale a 2 A con 5 ohm en paralelo; 2 A con 10 ohm en paralelo equivale a 20 V con 10 ohm en serie.",
          caption: "Ejemplos de transformación de fuentes.",
        },
      ],
    },
    {
      id: "superposicion",
      title: "Principio de superposición",
      blocks: [
        {
          type: "box",
          kind: "thm",
          title: "Principio de superposición",
          body: [
            {
              type: "p",
              text: String.raw`El efecto total de varias causas que actúan simultáneamente es igual a la suma de los efectos de las causas individuales actuando de a una a la vez. El efecto es, por ejemplo, una corriente, y las causas son las fuentes de tensión o de corriente.`,
            },
          ],
        },
        {
          type: "box",
          kind: "warn",
          title: "Condiciones de validez",
          body: [
            {
              type: "p",
              text: String.raw`El circuito debe ser **lineal** y contener fuentes independientes. Si contiene alguna fuente dependiente (controlada), esta debe mantenerse activa durante todo el proceso de superposición.`,
            },
          ],
        },
        {
          type: "p",
          text: String.raw`Al considerar una causa por vez, las demás fuentes independientes se anulan: una fuente de tensión se reemplaza por un cortocircuito y una fuente de corriente por un circuito abierto.`,
        },
        {
          type: "box",
          kind: "example",
          title: "Corriente por la resistencia de 6 Ω",
          body: [
            {
              type: "fig",
              src: "/apuntes/u2/superposicion.svg",
              alt: "Circuito con fuente de 6 V y resistencia de 3 ohm en serie, resistencia de 6 ohm entre a y b y fuente de corriente de 7 A; debajo, los dos circuitos con una sola fuente activa.",
              caption:
                "Circuito original y los dos circuitos con una sola fuente activa.",
            },
            {
              type: "p",
              text: String.raw`**Actúa solo la fuente de 6 V** (la de 7 A se reemplaza por un circuito abierto). Las resistencias de $3\,\Omega$ y $6\,\Omega$ quedan en serie:`,
            },
            {
              type: "eq",
              tex: String.raw`I_1 = \frac{6}{9} = \frac{2}{3}\,\text{A}`,
            },
            {
              type: "p",
              text: String.raw`**Actúa solo la fuente de 7 A** (la de 6 V se reemplaza por un cortocircuito). Los $3\,\Omega$ y $6\,\Omega$ quedan en paralelo:`,
            },
            {
              type: "eq",
              tex: String.raw`R_P = \frac{6 \cdot 3}{6+3} = \frac{18}{9} = 2\,\Omega \qquad V_{ab} = 2 \cdot 7 = 14\,\text{V} \qquad I_2 = \frac{V_{ab}}{6} = \frac{14}{6} = \frac{7}{3}\,\text{A}`,
            },
            {
              type: "p",
              text: String.raw`Con las dos fuentes actuando, la corriente por la resistencia de $6\,\Omega$ es la suma:`,
            },
            {
              type: "eq",
              tex: String.raw`I = I_1 + I_2 = \frac{2}{3} + \frac{7}{3} = \frac{9}{3} = 3\,\text{A}`,
            },
          ],
        },
        {
          type: "link",
          href: "/simulators/dc",
          label: "Verificar con el simulador de mallas (CC)",
          hint: "Armá un circuito con dos fuentes y comprobá que la corriente total es la suma de las corrientes parciales.",
        },
      ],
    },
    {
      id: "thevenin",
      title: "Teorema de Thevenin",
      blocks: [
        {
          type: "box",
          kind: "thm",
          title: "Teorema de Thevenin (enunciado clásico)",
          body: [
            {
              type: "p",
              text: String.raw`Todo dipolo activo puede ser reemplazado por una única fuente de tensión ($E_{TH}$) en serie con una resistencia ($R_{TH}$). El valor de la fuente es el calculado o medido en bornes del dipolo a circuito abierto. El valor de la resistencia es el calculado o medido en bornes del dipolo luego del pasivado de las fuentes.`,
            },
          ],
        },
        {
          type: "fig",
          src: "/apuntes/u2/thevenin.svg",
          alt: "Dipolo activo con fuentes E1 y E2 y resistencias R1 a R4, con carga R_C entre a y b, y su equivalente de Thevenin con E_TH y R_TH.",
          caption: "Dipolo activo y su equivalente de Thevenin.",
        },
        {
          type: "box",
          kind: "warn",
          title: "Alcance del enunciado clásico",
          body: [
            {
              type: "p",
              text: String.raw`Este enunciado es válido cuando el dipolo contiene fuentes de tensión o de corriente **independientes**. Las fuentes controladas (dependientes) no pueden ser pasivadas, es decir, deben permanecer activas. Más abajo se ve cómo tratar ese caso.`,
            },
          ],
        },
        {
          type: "p",
          text: String.raw`Pasivar un dipolo significa anular sus fuentes independientes: las fuentes de tensión se cortocircuitan y las de corriente se abren. La $R_{TH}$ es entonces la resistencia que se ve desde los bornes $a$-$b$.`,
        },
      ],
    },
    {
      id: "norton",
      title: "Teorema de Norton y dualidad",
      blocks: [
        {
          type: "box",
          kind: "thm",
          title: "Teorema de Norton (enunciado clásico)",
          body: [
            {
              type: "p",
              text: String.raw`Todo dipolo activo puede ser reemplazado por una única fuente de corriente ($I_N$) en paralelo con una resistencia ($R_N$). El valor de la fuente es el calculado o medido en bornes del dipolo en condición de cortocircuito. El valor de la resistencia es el calculado o medido en bornes del dipolo luego del pasivado de las fuentes.`,
            },
          ],
        },
        {
          type: "fig",
          src: "/apuntes/u2/norton.png",
          alt: "Dipolo activo reemplazado por una fuente de corriente I_N en paralelo con R_N, conectado a la carga R_C entre a y b.",
          caption: "Equivalente de Norton del dipolo activo anterior.",
        },
        {
          type: "p",
          text: String.raw`Análogamente, es válido cuando el dipolo contiene solo fuentes independientes, ya que las controladas no pueden pasivarse.`,
        },
        {
          type: "p",
          text: String.raw`Mediante una transformación de fuente, un equivalente de Thevenin se convierte en uno de Norton: un circuito es el dual del otro. Por lo tanto:`,
        },
        {
          type: "eq",
          tex: String.raw`R_{TH} = R_N \qquad E_{TH} = R_N \, I_N`,
        },
      ],
    },
    {
      id: "fuentes-controladas",
      title: "Thevenin y Norton con fuentes controladas",
      blocks: [
        {
          type: "p",
          text: String.raw`El método que sigue sirve también para dipolos con fuentes independientes de tensión y de corriente. Sea un dipolo activo que contiene fuentes dependientes (controladas) e independientes. Tanto la fuente controlada como su variable de control deben estar **dentro** del dipolo activo.`,
        },
        {
          type: "fig",
          src: "/apuntes/u2/dipolo-controlado.svg",
          alt: "Dipolo activo con fuente de 20 V, resistencias de 6 y 10 ohm, fuente controlada 2.i y resistencia variable R en los bornes a-b; abajo, equivalentes de Thevenin y de Norton con corriente I2(R).",
          caption:
            "Dipolo con fuente controlada, conectado a una resistencia variable $R$, y sus equivalentes de Thevenin y de Norton.",
        },
        {
          type: "p",
          text: String.raw`En los equivalentes, la tensión de Thevenin es la tensión en vacío del dipolo. Se obtiene haciendo **tender a infinito** la resistencia $R$ conectada. Si en cambio hacemos **tender a cero** $R$, por los terminales $a$-$b$ circula la corriente de cortocircuito, limitada solo por $R_{th}$; por ley de Ohm, $R_{th}$ resulta del cociente entre $E_{th}$ e $I_{CC}$.`,
        },
        {
          type: "p",
          text: String.raw`Esta rutina es independiente del tipo de fuentes (de tensión y/o de corriente, independientes y/o controladas) y puede aplicarse a partir de cualquier método de resolución del circuito. Con $I_{2(R)}$ la corriente que circula por $R$, resulta $V_{ab} = I_{2(R)} \, R$ y:`,
        },
        {
          type: "eq",
          tex: String.raw`E_{th} = \lim_{R \to \infty} V_{ab} = \lim_{R \to \infty} I_{2(R)} \, R`,
        },
        {
          type: "eq",
          tex: String.raw`I_{CC} = \lim_{R \to 0} I_{2(R)}`,
        },
        {
          type: "eq",
          tex: String.raw`R_{th} = \frac{E_{th}}{I_{CC}} \qquad I_{CC} = I_N`,
        },
        {
          type: "p",
          text: String.raw`La corriente de cortocircuito es la magnitud de la fuente de corriente del equivalente de Norton.`,
        },
      ],
    },
    {
      id: "ejemplo-fuente-controlada",
      title: "Ejemplo con fuente controlada",
      blocks: [
        {
          type: "p",
          text: String.raw`Hallar el equivalente del siguiente dipolo, que contiene una fuente de corriente controlada por la tensión $V_{AB}$ en bornes del dipolo: aporta $V_{AB}/4$ en el sentido indicado ($I_3$).`,
        },
        {
          type: "fig",
          src: "/apuntes/u2/ejemplo-controlada.svg",
          alt: "Fuente de 5 V, resistencias de 2 y 3 ohm, fuente de corriente controlada V_AB/4 en la rama central y resistencia variable R entre a y b, con corrientes de malla I1 e I2.",
          caption:
            "Circuito del ejemplo, con corrientes de malla $I_1$ e $I_2$.",
        },
        {
          type: "p",
          text: String.raw`Se aplica el concepto de malla generalizada (la rama de la fuente de corriente queda dentro de la malla que rodea a ambas) y la 1.ª ley de Kirchhoff:`,
        },
        {
          type: "eq",
          tex: String.raw`5 - 2 I_1 - 3 I_2 - R I_2 = 0`,
          label: "1",
        },
        {
          type: "p",
          text: String.raw`Por la 1.ª ley de Kirchhoff en el nodo central, $I_1 + I_3 = I_2$ con $I_3 = V_{ab}/4$, y como $V_{ab} = I_2 R$:`,
        },
        {
          type: "eq",
          tex: String.raw`I_1 + \frac{R \, I_2}{4} = I_2 \;\Rightarrow\; I_1 = \left(1 - \frac{R}{4}\right) I_2`,
          label: "2",
        },
        {
          type: "p",
          text: String.raw`Reemplazando (2) en (1):`,
        },
        {
          type: "eq",
          tex: String.raw`5 - 2 I_2 + \frac{R}{2} I_2 - 3 I_2 - R I_2 = 0 \;\Rightarrow\; 5 - 5 I_2 - \frac{R}{2} I_2 = 0 \;\Rightarrow\; 5 = \left(5 + \frac{1}{2} R\right) I_2`,
        },
        {
          type: "p",
          text: String.raw`Como las corrientes son función de $R$:`,
        },
        {
          type: "eq",
          tex: String.raw`I_{2(R)} = \frac{5}{5 + \frac{1}{2} R}`,
        },
        {
          type: "p",
          text: String.raw`Aplicando los límites:`,
        },
        {
          type: "eq",
          tex: String.raw`E_{th} = \lim_{R \to \infty} I_{2(R)} \, R = \lim_{R \to \infty} \frac{5 R}{5 + \frac{1}{2} R} = \frac{5}{\frac{1}{2}} \;\Rightarrow\; E_{th} = 10\,\text{V}`,
        },
        {
          type: "eq",
          tex: String.raw`I_{CC} = \lim_{R \to 0} \frac{5}{5 + \frac{1}{2} R} \;\Rightarrow\; I_{CC} = 1\,\text{A}`,
        },
        {
          type: "eq",
          tex: String.raw`R_{th} = \frac{E_{th}}{I_{CC}} = \frac{10}{1} \;\Rightarrow\; R_{th} = 10\,\Omega`,
        },
        {
          type: "link",
          href: "/simulators/dc",
          label: "Resolver por mallas en el simulador de CC",
          hint: "Variá la resistencia de carga y verificá el comportamiento de la corriente $I_{2(R)}$.",
        },
      ],
    },
    {
      id: "maxima-transferencia",
      title: "Máxima transferencia de potencia",
      blocks: [
        {
          type: "box",
          kind: "thm",
          title: "Teorema de máxima transferencia de potencia",
          body: [
            {
              type: "p",
              text: String.raw`La potencia máxima entregada por una fuente representada por su equivalente de Thevenin se alcanza cuando la resistencia de carga $R_C$ es igual a la resistencia de Thevenin $R_{th}$.`,
            },
          ],
        },
        {
          type: "fig",
          src: "/apuntes/u2/max-transferencia.svg",
          alt: "Equivalente de Thevenin (E_th en serie con R_th) alimentando una carga R_C entre a y b, con corriente I.",
          caption: "Equivalente de Thevenin alimentando la carga $R_C$.",
        },
        {
          type: "p",
          text: String.raw`En un sistema de transmisión de potencia hay que entregar la potencia a la carga con el mayor rendimiento posible: $R_{th}$ representa la resistencia de la fuente y del cable de alimentación, y conviene que sea lo menor posible para reducir pérdidas. En electrónica y comunicaciones, en cambio, se busca la mayor intensidad de señal en la carga. Por ejemplo, una señal recibida en la antena de un radiorreceptor desde una estación remota debe ser amplificada; el objetivo es diseñar un circuito receptor que obtenga la máxima potencia a la salida del amplificador.`,
        },
        {
          type: "p",
          text: String.raw`Se busca entonces el valor de $R_C$ que haga máxima la potencia entregada. La potencia en $R_C$ es $P = I^2 R_C$, con $I = \dfrac{E_{th}}{R_{th} + R_C}$:`,
        },
        {
          type: "eq",
          tex: String.raw`P = \frac{E_{th}^2}{(R_{th} + R_C)^2} \, R_C`,
        },
        {
          type: "p",
          text: String.raw`Si $E_{th}$ y $R_{th}$ son constantes, para hallar el $R_C$ que maximiza $P$ debe cumplirse $\dfrac{dP}{dR_C} = 0$:`,
        },
        {
          type: "eq",
          tex: String.raw`\frac{dP}{dR_C} = \frac{E_{th}^2 (R_{th} + R_C)^2 - 2 (R_{th} + R_C) E_{th}^2 R_C}{(R_{th} + R_C)^4} = 0`,
        },
        {
          type: "eq",
          tex: String.raw`E_{th}^2 (R_{th} + R_C)^2 - 2 E_{th}^2 (R_{th} + R_C) R_C = 0 \;\Rightarrow\; E_{th}^2 (R_{th} + R_C)\left[(R_{th} + R_C) - 2 R_C\right] = 0`,
        },
        {
          type: "eq",
          tex: String.raw`R_{th} - R_C = 0 \;\Rightarrow\; R_{th} = R_C`,
        },
        {
          type: "p",
          text: String.raw`Por lo tanto, la potencia máxima será:`,
        },
        {
          type: "eq",
          tex: String.raw`P_{m\acute{a}x} = \frac{E_{th}^2}{(R_C + R_C)^2} \, R_C = \frac{E_{th}^2}{(2 R_C)^2} \, R_C \;\Rightarrow\; P_{m\acute{a}x} = \frac{E_{th}^2}{4 R_C}`,
        },
        {
          type: "box",
          kind: "note",
          title: "Con los valores del ejemplo anterior",
          body: [
            {
              type: "p",
              text: String.raw`Para $E_{th} = 10\,\text{V}$ y $R_{th} = 10\,\Omega$, la carga que recibe la máxima potencia es $R_C = 10\,\Omega$ y $P_{m\acute{a}x} = \dfrac{10^2}{4 \cdot 10} = 2{,}5\,\text{W}$.`,
            },
          ],
        },
      ],
    },
    {
      id: "rendimiento",
      title: "Rendimiento en la máxima transferencia",
      blocks: [
        {
          type: "p",
          text: String.raw`El rendimiento de la transferencia se define como la razón entre la potencia entregada a la carga y la entregada por la fuente:`,
        },
        {
          type: "eq",
          tex: String.raw`\eta\% = \frac{P_{CARGA}}{P_{FUENTE}} \cdot 100`,
        },
        {
          type: "p",
          text: String.raw`Para la máxima transferencia, $\eta_{m\acute{a}x}\% = \dfrac{P_{m\acute{a}x}}{P_{FUENTE}} \cdot 100$. La potencia en la fuente es:`,
        },
        {
          type: "eq",
          tex: String.raw`P_{FUENTE} = E_{th} \, I = E_{th} \, \frac{E_{th}}{R_{th} + R_C} = \frac{E_{th}^2}{R_{th} + R_C}`,
        },
        {
          type: "p",
          text: String.raw`Como en la condición de máxima potencia $R_{th} = R_C$, resulta $P_{FUENTE} = \dfrac{E_{th}^2}{2 R_C}$. Entonces:`,
        },
        {
          type: "eq",
          tex: String.raw`\eta_{m\acute{a}x}\% = \frac{P_{m\acute{a}x}}{P_{FUENTE}} \cdot 100 = \frac{\dfrac{E_{th}^2}{4 R_C}}{\dfrac{E_{th}^2}{2 R_C}} \cdot 100 = \frac{1}{2} \cdot 100 \;\Rightarrow\; \eta_{m\acute{a}x}\% = 50\%`,
        },
        {
          type: "box",
          kind: "warn",
          title: "Conclusión",
          body: [
            {
              type: "p",
              text: String.raw`En la condición de máxima transferencia de potencia el rendimiento vale 50 %: se pierde el 50 % de la potencia en la transmisión desde la fuente hacia la carga. Por eso los sistemas de potencia no operan en esa condición, mientras que en señales de bajo nivel (electrónica, comunicaciones) sí se la busca.`,
            },
          ],
        },
        {
          type: "link",
          href: "/simulators/dc",
          label: "Probar con el simulador de CC",
          hint: "Variá la resistencia de carga y observá dónde se maximiza la potencia disipada.",
        },
      ],
    },
  ],
};
