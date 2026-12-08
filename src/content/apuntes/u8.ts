import type { Unit } from "./types";

export const unit: Unit = {
  slug: "unidad-8",
  n: 8,
  title:
    "Circuitos magnéticos: bobina real con núcleo ferromagnético y pérdidas",
  summary:
    "Modelo circuital de una bobina real con núcleo de hierro (pérdidas en el cobre y en el núcleo), su diagrama fasorial y potencias, la corriente no senoidal que absorbe, el circuito equivalente del transformador con flujo disperso, y el origen y cálculo de las pérdidas por histéresis y por corrientes de Foucault.",
  sources: [
    "UNIDAD N°8 Circuitos magnéticos - Bobina real con núcleo ferromagnético Rev.02.pdf",
    "UNIDAD N°8 Circuitos magnéticos - Pérdidas Rev.04.pdf",
  ],
  sections: [
    {
      id: "bobina-real-circuito",
      title: "Bobina real con núcleo ferromagnético: circuito equivalente",
      blocks: [
        {
          type: "p",
          text: String.raw`Al circuito de una bobina real con núcleo de aire, que ya contempla las pérdidas por efecto Joule en el conductor del bobinado (**pérdidas en el cobre**), hay que agregarle ahora las **pérdidas por histéresis magnética y por corrientes de Foucault** que se producen en el núcleo. El circuito representativo de la bobina real con núcleo ferromagnético es el siguiente.`,
        },
        {
          type: "fig",
          src: "/apuntes/u8/bobina-circuito.png",
          alt: "Circuito de la bobina real: fuente U, resistencia Rcu en serie, y en paralelo RFe con la reactancia de magnetización Xm, con las corrientes I, IFe e Iμ y la fem E",
          caption:
            "Circuito equivalente de la bobina real con núcleo ferromagnético.",
        },
        {
          type: "ul",
          items: [
            String.raw`$R_{cu}$: resistencia óhmica del conductor con el que está construido el bobinado.`,
            String.raw`$R_{Fe}$: resistencia equivalente a las pérdidas en el núcleo por histéresis magnética y Foucault.`,
            String.raw`$X_m$: reactancia de magnetización.`,
            String.raw`$\bar{I}$: corriente total absorbida.`,
            String.raw`$\bar{I}_{Fe}$: corriente de pérdidas en el hierro.`,
            String.raw`$\bar{I}_{\mu}$: corriente magnetizante.`,
            String.raw`$\bar{E}$: fuerza electromotriz inducida.`,
          ],
        },
        {
          type: "h3",
          text: "Por qué $R_{Fe}$ va en paralelo con $X_m$",
        },
        {
          type: "p",
          text: String.raw`Se coloca $R_{Fe}$ en paralelo con la reactancia de magnetización porque las pérdidas dependen del cuadrado de la fuerza electromotriz $\bar{E}$, que a su vez depende del cuadrado de la inducción:`,
        },
        {
          type: "eq",
          tex: String.raw`P_F = k_f \, f^2 \, \hat{B}^2 \qquad P_h = k_h \, f \, \eta \, \hat{B}^{\,n} \qquad\Rightarrow\qquad P_{Fe} = (P_{Fo} + P_h) \propto f^2 \, \hat{B}^2`,
        },
        {
          type: "p",
          text: String.raw`Además, si los tres elementos se colocaran en serie, la fem $\bar{E}$ y la corriente $\bar{I}_{\mu}$ no estarían en cuadratura. Por otra parte, las pérdidas en el núcleo **no** dependen del cuadrado de la corriente, de modo que no corresponde modelarlas con una resistencia serie.`,
        },
        {
          type: "p",
          text: String.raw`La rama paralelo también puede definirse en términos de admitancia:`,
        },
        {
          type: "eq",
          tex: String.raw`G_{Fe} = \frac{1}{R_{Fe}} \qquad ; \qquad B_m = \frac{1}{X_m}`,
        },
        {
          type: "p",
          text: String.raw`con $G_{Fe}$ la **conductancia de pérdidas** y $B_m$ la **susceptancia de magnetización**.`,
        },
      ],
    },
    {
      id: "diagrama-fasorial-bobina",
      title: "Diagrama fasorial de la bobina real",
      blocks: [
        {
          type: "p",
          text: String.raw`En el diagrama, el flujo $\Phi$ está en fase con la corriente magnetizante $\bar{I}_{\mu}$, la fem $\bar{E}$ está adelantada $90^\circ$ respecto de $\Phi$, y la corriente de pérdidas $\bar{I}_{Fe}$ está en fase con $\bar{E}$. La corriente total es $\bar{I} = \bar{I}_{Fe} + \bar{I}_{\mu}$. La tensión aplicada es $\bar{U} = \bar{E} + R_{cu}\,\bar{I}$.`,
        },
        {
          type: "fig",
          src: "/apuntes/u8/bobina-fasorial.svg",
          alt: "Diagrama fasorial de la bobina real: Φ e Iμ horizontales, IFe vertical, I resultante, E vertical y la suma con Rcu·I para obtener U; ángulos ψ y φ",
          caption:
            "Diagrama fasorial de la bobina real con núcleo ferromagnético. El ángulo ψ entre E e I es menor que 90°.",
        },
        {
          type: "box",
          kind: "note",
          title: "Ángulo $\\psi < 90^\\circ$",
          body: [
            {
              type: "p",
              text: String.raw`Aun sin considerar $R_{cu}$, la corriente no está en cuadratura con la fem: el ángulo $\psi$ entre $\bar{E}$ e $\bar{I}$ es menor que $90^\circ$ porque existe la componente activa $\bar{I}_{Fe}$ asociada a las pérdidas del núcleo. En el diagrama, $\varphi$ es el ángulo entre $\bar{U}$ e $\bar{I}$.`,
            },
          ],
        },
      ],
    },
    {
      id: "potencias-bobina",
      title: "Potencia activa y reactiva de la bobina real",
      blocks: [
        {
          type: "h3",
          text: "Potencia activa",
        },
        {
          type: "p",
          text: String.raw`La potencia activa absorbida por la bobina es $P = U\, I \cos\varphi$. Del diagrama fasorial, la proyección de $\bar{U}$ sobre la dirección de $\bar{I}$ es:`,
        },
        {
          type: "eq",
          tex: String.raw`U \cos\varphi = \overline{OA} + \overline{AB} \qquad \text{con} \qquad \overline{OA} = E \cos\psi \quad ; \quad \overline{AB} = R_{cu}\, I`,
        },
        {
          type: "p",
          text: "Reemplazando resulta:",
        },
        {
          type: "eq",
          tex: String.raw`P = U\, I \cos\varphi = I\,(\overline{OA} + \overline{AB}) = I\,(E \cos\psi + R_{cu}\, I) = E\, I \cos\psi + I^2 R_{cu}`,
        },
        {
          type: "p",
          text: String.raw`Como $I \cos\psi = I_{Fe}$:`,
        },
        {
          type: "eq",
          tex: String.raw`P = E\, I_{Fe} + I^2 R_{cu}`,
        },
        {
          type: "p",
          text: String.raw`El término $P_{Fe} = E\, I_{Fe}$ representa las **pérdidas en el hierro** del núcleo (histéresis magnética y corrientes de Foucault), representadas en el circuito por $R_{Fe}$. Sumadas a las pérdidas $I^2 R_{cu}$ en el conductor dan las pérdidas totales:`,
        },
        {
          type: "eq",
          tex: String.raw`P_{TOTAL} = P_{Fe} + P_{cu} = E\, I_{Fe} + I^2 R_{cu} = \frac{E^2}{R_{Fe}} + I^2 R_{cu}`,
        },
        {
          type: "h3",
          text: "Potencia reactiva",
        },
        {
          type: "p",
          text: String.raw`Análogamente, $Q = U\, I \sin\varphi$. Del diagrama, $\overline{BB'} = U \sin\varphi$ y $\overline{AA'} = E \sin\psi$, y como $\overline{AA'} = \overline{BB'}$ resulta $U \sin\varphi = E \sin\psi$. Por lo tanto:`,
        },
        {
          type: "eq",
          tex: String.raw`Q = E\, I \sin\psi`,
        },
        {
          type: "p",
          text: String.raw`Como $I \sin\psi = I_{\mu}$, finalmente:`,
        },
        {
          type: "eq",
          tex: String.raw`Q = E\, I_{\mu} = E \cdot \frac{E}{X_M} = \frac{E^2}{X_M}`,
        },
        {
          type: "p",
          text: String.raw`Es decir, la potencia reactiva queda representada en el circuito por la reactancia de magnetización $X_M$.`,
        },
      ],
    },
    {
      id: "corriente-no-senoidal",
      title: "Corriente absorbida por el núcleo: forma de onda",
      blocks: [
        {
          type: "p",
          text: String.raw`En el circuito equivalente, $R_{Fe}$ representa el calentamiento debido a las corrientes que se cierran en torbellino en el núcleo (Foucault) y al producido por la histéresis magnética. Ese calor es energía que el núcleo no devuelve al sistema, y depende de la forma del ciclo de histéresis del material. Esto se traduce en una **alinealidad de la carga**: aun con excitación senoidal, la corriente $\bar{I}$ que se establece es **no senoidal**.`,
        },
        {
          type: "p",
          text: "Consideraciones de partida:",
        },
        {
          type: "ul",
          items: [
            String.raw`La excitación es senoidal, por ejemplo $u(t) = \hat{U} \cos(\omega t)$.`,
            String.raw`Si despreciamos $R_{cu}$, la fem $\bar{E}$ también es senoidal; por lo tanto el flujo $\phi(t)$ también debe serlo, ya que su derivada da $e(t)$.`,
            String.raw`Se toma $\phi(t) = \hat{\phi} \sin(\omega t)$ y se obtiene, mediante una construcción gráfica, la forma de onda de la corriente a partir del ciclo de histéresis.`,
          ],
        },
        {
          type: "fig",
          src: "/apuntes/u8/corriente-histeresis.png",
          alt: "Construcción gráfica de la corriente i(t) a partir de φ(t) y del ciclo de histéresis, punto a punto (puntos numerados 1 a 8)",
          caption:
            "Construcción gráfica de i(t) a partir de φ(t) y el ciclo de histéresis.",
        },
        {
          type: "p",
          text: String.raw`Para un instante $t$, a $\phi(t)$ le corresponde un punto $n$ sobre el ciclo. Como el flujo está creciendo, a $n$ le corresponde una corriente $\overline{nn'}$ (rama ascendente del ciclo). Con ese segmento, que representa la corriente, se vuelve al oscilograma y se marca el punto de corriente para el mismo instante $t$. Repitiendo para distintos instantes se reconstruye $i(t)$.`,
        },
        {
          type: "box",
          kind: "def",
          title: "Resultado",
          body: [
            {
              type: "p",
              text: String.raw`La corriente es **no senoidal pero periódica**. Podrá reconstruirse con la serie de Fourier (como se hace con las corrientes de cargas alineales conectadas a una red senoidal). Dada la simetría del ciclo de histéresis, tiene **simetría de media onda**: contiene sólo **armónicos impares**, siendo el de **tercer orden** el más importante en magnitud.`,
            },
          ],
        },
        {
          type: "link",
          href: "/labs/poliarmonicas",
          label: "Laboratorio de poliarmónicas",
          hint: "Armónicas de corriente de cargas alineales y capturas del analizador.",
        },
      ],
    },
    {
      id: "flujo-disperso",
      title: "Flujo y reactancia de dispersión",
      blocks: [
        {
          type: "p",
          text: String.raw`Al desarrollar las ecuaciones circuitales del transformador se adoptó que todo el flujo creado en la bobina 1 por la corriente $i_1$ era enlazado por la bobina 2, porque se cierra totalmente por el núcleo. En realidad existe un flujo **principal**, que se cierra por el núcleo de hierro y es enlazado por la bobina 2, y además un flujo **disperso** o de dispersión que se cierra por el aire y concatena sólo un arrollamiento.`,
        },
        {
          type: "fig",
          src: "/apuntes/u8/dispersion.png",
          alt: "Transformador con dos bobinas N1 y N2 sobre un núcleo, mostrando los flujos principales φ12 y φ21 por el núcleo y los flujos dispersos φd1 y φd2 por el aire",
          caption:
            "Flujo principal por el núcleo ($\\phi_{12}$, $\\phi_{21}$) y flujos de dispersión $\\phi_{d1}$, $\\phi_{d2}$.",
        },
        {
          type: "h3",
          text: "Autoinductancias e inductancias mutuas",
        },
        {
          type: "p",
          text: String.raw`La fem autoinducida en el primario es $e_{11} = N_1 \, \dfrac{d\phi_{11}}{dt}$, donde $\phi_{11}$ es el flujo que atraviesa el primario debido a $i_1(t)$. Multiplicando y dividiendo por $di_1$:`,
        },
        {
          type: "eq",
          tex: String.raw`e_{11} = N_1 \frac{d\phi_{11}}{di_1} \frac{di_1}{dt} = L_{11} \frac{di_1}{dt} \qquad\text{con}\qquad L_{11} = N_1 \frac{d\phi_{11}}{di_1}`,
        },
        {
          type: "p",
          text: String.raw`La fem inducida en el secundario por la corriente del primario es:`,
        },
        {
          type: "eq",
          tex: String.raw`e_{12} = N_2 \frac{d\phi_{12}}{dt} = M_{12} \frac{di_1}{dt} \qquad\text{con}\qquad M_{12} = N_2 \frac{d\phi_{12}}{di_1}`,
        },
        {
          type: "p",
          text: String.raw`Con el mismo análisis para el secundario:`,
        },
        {
          type: "eq",
          tex: String.raw`L_{22} = N_2 \frac{d\phi_{22}}{di_2} \qquad ; \qquad M_{21} = N_1 \frac{d\phi_{21}}{di_2}`,
        },
        {
          type: "p",
          text: String.raw`y, como ya se vio, normalmente $M_{12} = M_{21} = M$.`,
        },
        {
          type: "h3",
          text: "Factor de dispersión",
        },
        {
          type: "p",
          text: String.raw`Sea $\phi_{d1}$ el flujo disperso del primario: parte del flujo $\phi_{11}$ que se cierra por el aire y por lo tanto no atraviesa el secundario. Lo mismo ocurre con $\phi_{d2}$ en el secundario. El **factor de dispersión** de cada bobinado es la relación entre el flujo disperso y el flujo propio:`,
        },
        {
          type: "eq",
          tex: String.raw`\sigma_1 = \frac{\phi_{d1}}{\phi_{11}} = \frac{\phi_{11} - \phi_{12}}{\phi_{11}} \quad\Rightarrow\quad \phi_{d1} = \sigma_1 \, \phi_{11}`,
        },
        {
          type: "eq",
          tex: String.raw`\sigma_2 = \frac{\phi_{d2}}{\phi_{22}} = \frac{\phi_{22} - \phi_{21}}{\phi_{22}} \quad\Rightarrow\quad \phi_{d2} = \sigma_2 \, \phi_{22}`,
        },
        {
          type: "p",
          text: String.raw`de modo que $\phi_{11} = \phi_{12} + \phi_{d1}$ y $\phi_{22} = \phi_{21} + \phi_{d2}$.`,
        },
      ],
    },
    {
      id: "inductancias-dispersion",
      title: "Inductancias y reactancias de dispersión",
      blocks: [
        {
          type: "p",
          text: String.raw`Con $a = N_1 / N_2$ (relación de transformación), es decir $N_1 = a\, N_2$, la autoinductancia del primario se descompone como:`,
        },
        {
          type: "eq",
          tex: String.raw`L_{11} = N_1 \frac{d(\phi_{12} + \phi_{d1})}{di_1} = a\, N_2 \frac{d\phi_{12}}{di_1} + N_1 \frac{d\phi_{d1}}{di_1} = a\, N_2 \frac{d\phi_{12}}{di_1} + \sigma_1 N_1 \frac{d\phi_{11}}{di_1}`,
        },
        {
          type: "p",
          text: String.raw`Reconociendo $M = N_2 \, d\phi_{12}/di_1$ y $L_{11} = N_1 \, d\phi_{11}/di_1$, resulta:`,
        },
        {
          type: "eq",
          tex: String.raw`L_{11} = a\, M + \sigma_1 L_{11}`,
        },
        {
          type: "p",
          text: String.raw`El término $\sigma_1 L_{11}$ es la **inductancia de dispersión** del primario (sería nula si fuese nulo el flujo disperso), que llamamos $L_1$. Despejando:`,
        },
        {
          type: "eq",
          tex: String.raw`L_1 = L_{11} - a\, M \qquad\Rightarrow\qquad X_1 = \omega\, L_1`,
        },
        {
          type: "p",
          text: String.raw`con $X_1$ la **reactancia de dispersión del primario**.`,
        },
        {
          type: "p",
          text: String.raw`Para el secundario, con $N_2 = N_1 / a$ y $M = M_{21}$:`,
        },
        {
          type: "eq",
          tex: String.raw`L_{22} = N_2 \frac{d(\phi_{21} + \phi_{d2})}{di_2} = \frac{N_1}{a} \frac{d\phi_{21}}{di_2} + \sigma_2 N_2 \frac{d\phi_{22}}{di_2} = \frac{M}{a} + \sigma_2 L_{22}`,
        },
        {
          type: "p",
          text: String.raw`donde $\sigma_2 L_{22}$ es la inductancia de dispersión del secundario, $L_2$:`,
        },
        {
          type: "eq",
          tex: String.raw`L_{22} = \frac{M}{a} + L_2 \quad\Rightarrow\quad L_2 = L_{22} - \frac{M}{a} \qquad\Rightarrow\qquad X_2 = \omega\, L_2`,
        },
        {
          type: "p",
          text: String.raw`con $X_2$ la **reactancia de dispersión del secundario**.`,
        },
      ],
    },
    {
      id: "circuito-equivalente-trafo",
      title: "Circuito equivalente del transformador real",
      blocks: [
        {
          type: "p",
          text: String.raw`A partir del circuito de la bobina real con núcleo ferromagnético, y teniendo en cuenta la reactancia y el flujo de dispersión de ambos bobinados, se obtiene el circuito equivalente exacto de un transformador real **no referido**.`,
        },
        {
          type: "fig",
          src: "/apuntes/u8/trafo-circuito.png",
          alt: "Circuito equivalente exacto del transformador: Rcu1 y X1 en serie, rama paralelo RFe y XM, transformador ideal de relación a, y Rcu2 y X2 en serie con la carga Zc",
          caption:
            "Circuito equivalente exacto del transformador real no referido.",
        },
        {
          type: "ul",
          items: [
            String.raw`$R_{cu1}$: resistencia efectiva del bobinado primario.`,
            String.raw`$X_1$: reactancia de dispersión del primario.`,
            String.raw`$R_{Fe}$: resistencia representativa de las pérdidas en el núcleo por histéresis magnética y corrientes parásitas.`,
            String.raw`$X_M$: reactancia de magnetización.`,
            String.raw`$M$: transformador ideal de relación de transformación $a = N_1/N_2$, cuya única función es dividir por $a$ la fem primaria.`,
            String.raw`$R_{cu2}$: resistencia efectiva del bobinado secundario.`,
            String.raw`$X_2$: reactancia de dispersión del secundario.`,
            String.raw`$\underline{Z}_c$: impedancia de carga.`,
            String.raw`$\bar{I}_1$: corriente absorbida por el primario.`,
            String.raw`$\bar{I}_0$: corriente de vacío.`,
            String.raw`$\bar{I}_p$: corriente de pérdidas en el núcleo.`,
            String.raw`$\bar{I}_{\mu}$: corriente de magnetización de la máquina.`,
            String.raw`$\bar{I}_2$: corriente del secundario; $\bar{I}'_2$: corriente del secundario referida (vista) al primario.`,
            String.raw`$\bar{E}_1$ y $\bar{E}_2$: fem del primario y del secundario.`,
          ],
        },
        {
          type: "box",
          kind: "warn",
          title: "Convenciones de signo",
          body: [
            {
              type: "p",
              text: String.raw`En el primario se adopta convención **consumidora**; en el secundario, convención **generadora**.`,
            },
          ],
        },
        {
          type: "link",
          href: "/simulators/magnetic",
          label: "Simulador de acoplamiento magnético",
          hint: "Transformador con acoplamiento magnético y flujo de dispersión.",
        },
      ],
    },
    {
      id: "ecuaciones-diagrama-trafo",
      title: "Ecuaciones y diagrama fasorial del transformador",
      blocks: [
        {
          type: "p",
          text: String.raw`Aplicando la segunda ley de Kirchhoff en el lado de alta (primario) y en el de baja (secundario):`,
        },
        {
          type: "eq",
          tex: String.raw`\bar{U}_1 = \bar{E}_1 + (R_{cu1} + j X_1)\, \bar{I}_1`,
          label: "1",
        },
        {
          type: "eq",
          tex: String.raw`\bar{U}_2 = \bar{E}_2 - (R_{cu2} + j X_2)\, \bar{I}_2`,
          label: "2",
        },
        {
          type: "p",
          text: String.raw`Además, en el nodo primario se cumple la primera ley de Kirchhoff:`,
        },
        {
          type: "eq",
          tex: String.raw`\bar{I}_1 = \bar{I}_0 + \bar{I}'_2`,
          label: "3",
        },
        {
          type: "eq",
          tex: String.raw`\bar{I}_0 = \bar{I}_p + \bar{I}_{\mu}`,
          label: "4",
        },
        {
          type: "p",
          text: String.raw`donde $\bar{I}_p$ está en fase con $\bar{E}_1$ y la corriente $\bar{I}_{\mu}$ está en atraso $90^\circ$ respecto de $\bar{E}_1$.`,
        },
        {
          type: "h3",
          text: String.raw`Diagrama fasorial con carga $\underline{Z}_{RL}$`,
        },
        {
          type: "p",
          text: String.raw`Se adopta un transformador reductor con $a \cong 1{,}5$ para visualizar mejor los fasores, y una carga $\underline{Z}_{RL} = |\underline{Z}_{RL}| \angle \varphi_{RL}$ con $\varphi_{RL} \cong 30^\circ$. El diagrama se construye a partir de las ecuaciones (1), (2), (3) y (4).`,
        },
        {
          type: "fig",
          src: "/apuntes/u8/trafo-fasorial.svg",
          alt: "Diagrama fasorial del transformador con carga RL: Φ vertical, Ip, Iμ, I0, I2', I2, I1, E1, E2, U1, U2 y las caídas Rcu1·I1, jX1·I1, Rcu2·I2, jX2·I2",
          caption:
            "Diagrama fasorial del transformador con carga RL ($a \\cong 1{,}5$, $\\varphi_{RL} \\cong 30^\\circ$).",
        },
      ],
    },
    {
      id: "perdidas-dominios",
      title: "Pérdidas en núcleos magnéticos: dominios e imanación",
      blocks: [
        {
          type: "p",
          text: String.raw`Cuando un núcleo ferromagnético es atravesado por un flujo magnético **constante**, no se produce calentamiento en su seno. Cuando el flujo es generado por una corriente alterna, el flujo alterno provoca un calentamiento debido a corrientes que aparecen en su interior. Las pérdidas en el núcleo se deben a dos fenómenos: la **histéresis magnética** y las **corrientes de Foucault**.`,
        },
        {
          type: "h3",
          text: "Dominios magnéticos",
        },
        {
          type: "p",
          text: String.raw`Antes de describir ambos fenómenos conviene considerar el comportamiento magnético del material en distintas escalas: componentes del átomo (núcleo y electrones), átomos y, a continuación, los **dominios**. Éstos son partículas subcristalinas de forma y tamaño variable, de volumen del orden de $10^{-9}\,\text{cm}^3$, que contienen alrededor de $10^{15}$ átomos. Un cristal contiene un número de dominios muy variable, y las muestras de materiales magnéticos suelen contener muchos cristales.`,
        },
        {
          type: "p",
          text: String.raw`La red cristalina puede no estar imanada en conjunto, pero existen regiones diminutas (los dominios magnéticos) que están totalmente imanadas. Cada una tiene su momento magnético en una dirección diferente y la resultante en el material es nula: son como diminutos imanes permanentes orientados al azar. Toda sustancia constituida por estos dominios saturados e imanados espontáneamente posee **ferromagnetismo**.`,
        },
        {
          type: "h3",
          text: "Curva de primera imanación y saturación",
        },
        {
          type: "p",
          text: String.raw`Si a un material ferromagnético inicialmente desimanado se le aplica un campo magnético gradualmente creciente, la imanación ocurre por tres modos sucesivos:`,
        },
        {
          type: "ol",
          items: [
            String.raw`**Zona (a):** crece el tamaño de los dominios imanados en la dirección más próxima paralela al campo aplicado, mientras se reduce el de los dominios vecinos. La imanación es leve y el aumento, suave.`,
            String.raw`**Zona (b):** los dominios se reorientan según el eje privilegiado del cristal más próximo a la dirección del campo (reorientación de los ejes de giro de los electrones interiores del dominio, de una posición estable a otra también estable). La inducción $B$ crece por saltos finitos, uno por cada dominio que se reorienta: es el **efecto Barkhausen**.`,
            String.raw`**Zona (c):** el resto de los dominios pasa de una orientación paralela a las aristas cristalinas a otra paralela al campo aplicado, mediante una rotación lenta.`,
          ],
        },
        {
          type: "p",
          text: String.raw`Al finalizar esta etapa todos los dominios están orientados según el campo: el material está **totalmente imantado o saturado**. Aunque se siga aumentando $H$, la inducción llega a su valor máximo en forma prácticamente asintótica; ese valor $B_{m\acute{a}x}$ es el nivel de saturación, correspondiente a un campo $H_{m\acute{a}x}$. La curva $0ab$ trazada al aumentar el campo de cero a $H_{m\acute{a}x}$ se llama **curva de primera imanación**.`,
        },
        {
          type: "fig",
          src: "/apuntes/u8/lazo-primera-imanacion.svg",
          alt: "Curva B-H con la curva de primera imanación 0ab (zonas a, b, c) y el ciclo de histéresis con los puntos c, d, b', c', d', e, con Br, Hc, Bmáx y Hmáx",
          caption:
            "Curva de primera imanación (zonas a, b, c) y ciclo de histéresis.",
        },
      ],
    },
    {
      id: "ciclo-histeresis",
      title: "Ciclo de histéresis",
      blocks: [
        {
          type: "p",
          text: String.raw`Si a partir del punto $b$ (que corresponde a $H_{m\acute{a}x}$) se comienza a disminuir $H$, la relación $B$-$H$ sigue la curva (tramo $bc$) por encima de la curva de primera imanación. Para $H = 0$ queda una inducción $\overline{0c}$ denominada **magnetismo remanente** o **remanencia** ($B_r$). Para eliminarla hay que aplicar un campo de sentido opuesto de magnitud $\overline{0d}$, el **campo coercitivo** ($H_c$).`,
        },
        {
          type: "p",
          text: String.raw`Si $H$ sigue aumentando en sentido opuesto se llega a $-H_{m\acute{a}x}$ por la trayectoria $db'$, y al pasar de $-H_{m\acute{a}x}$ a $+H_{m\acute{a}x}$ por cero la trayectoria es $b'c'd'e'$. Hay poca diferencia entre los puntos $b$ y $e$: el camino aún no forma un lazo cerrado. Si se repiten ciclos idénticos, el camino tiende a una curva fija y tras muchos ciclos se convierte en un lazo cerrado, simétrico respecto del origen. Se dice que el material está en su **condición de imanación simétrica cíclica** para el valor particular de $H_{m\acute{a}x}$. Ese lazo es el **ciclo de histéresis**.`,
        },
        {
          type: "box",
          kind: "def",
          title: "Histéresis",
          body: [
            {
              type: "p",
              text: String.raw`Los valores de inducción de la rama descendente son mayores que los de la rama ascendente: el material tiende a oponerse a la variación de la inducción. A esta propiedad se la denomina **histéresis** y se la define como el **retardo que aparenta la desimantación del núcleo con respecto a la disminución de la intensidad de campo**.`,
            },
          ],
        },
        {
          type: "p",
          text: String.raw`La existencia de un campo magnético indica siempre una acumulación de energía. En el núcleo ferromagnético, según sus características, la energía acumulada no es liberada totalmente al sistema cuando el campo se suprime. Este proceso de acumulación y devolución es totalmente reversible si el medio es el vacío. La diferencia de energía se manifiesta como **calor disipado** en el medio ocupado por el campo.`,
        },
        {
          type: "p",
          text: String.raw`En consecuencia, en una bobina con núcleo ferromagnético alimentada con tensión $\bar{U}$ que absorbe corriente $\bar{I}$, el desfasaje entre $\bar{U}$ e $\bar{I}$ es **menor que $90^\circ$**: existe una potencia activa distinta de cero, aun despreciando la pérdida por efecto Joule en el cobre. Esa potencia activa caracteriza el consumo de energía del proceso de remagnetización del núcleo.`,
        },
      ],
    },
    {
      id: "energia-histeresis",
      title: "Energía de histéresis por ciclo",
      blocks: [
        {
          type: "p",
          text: String.raw`Analicemos el ciclo de histéresis recorrido en el orden de los puntos $1, 2, 3, 4, 5, 6, 7, 8$ (y de vuelta a 1).`,
        },
        {
          type: "fig",
          src: "/apuntes/u8/lazo-area.png",
          alt: "Ciclo de histéresis con los puntos numerados 1 a 8 y las áreas rayadas de las integrales de H dB",
          caption:
            "Ciclo de histéresis recorrido por los puntos 1 a 8 con las áreas de $\\int H\\,dB$.",
        },
        {
          type: "ul",
          items: [
            String.raw`**Tramo 1-2-3-4-5:** el área $12345$ representa la magnetización cuando el núcleo absorbe energía. El campo aumenta de $0$ a $H_{m\acute{a}x}$ y el área es $\int_{-B_r}^{B_{m\acute{a}x}} H\,dB$.`,
            String.raw`**Tramo 3-5 (desimantación):** el campo es positivo pero la variación de $B$ es negativa (porque $B_r < B_{m\acute{a}x}$), por lo que esta área se considera **negativa**: entrega energía.`,
            String.raw`**Área $5678105$:** $\int_{B_r}^{0} H\,dB + \int_{0}^{-B_{m\acute{a}x}} H\,dB$ es positiva.`,
            String.raw`**Tramo 7-8-1:** $\int_{-B_{m\acute{a}x}}^{-B_r} H\,dB$ es negativa, ya que $-B_{m\acute{a}x} < -B_r$.`,
          ],
        },
        {
          type: "box",
          kind: "thm",
          body: [
            {
              type: "p",
              text: String.raw`La energía consumida en el núcleo en un ciclo de remagnetización queda determinada por el **área limitada por el ciclo de histéresis**.`,
            },
          ],
        },
        {
          type: "h3",
          text: "Deducción en un núcleo toroidal",
        },
        {
          type: "fig",
          src: "/apuntes/u8/toroide.svg",
          alt: "Núcleo toroidal con N espiras, diámetro medio D y espesor T, con la tensión u(t), la fem e(t) y la corriente i(t)",
          caption:
            "Núcleo ferromagnético toroidal de $N$ espiras, diámetro medio $D$ y sección de espesor $T \\ll D$.",
        },
        {
          type: "p",
          text: String.raw`Para el toroide de $N$ espiras, con $T \ll D$, la segunda ley de Kirchhoff da $u(t) - R\, i(t) - e(t) = 0$, es decir $u(t) = R\, i(t) + e(t)$, con $u(t) = \hat{U} \sin(\omega t)$. Adoptando $R = 0$ (resistencia del cobre): $u(t) = e(t)$.`,
        },
        {
          type: "p",
          text: String.raw`Por la ley de la corriente total, con longitud media $l = 2\pi r$ y sección $S$:`,
        },
        {
          type: "eq",
          tex: String.raw`\oint H\, dl = N\, i(t) \quad\Rightarrow\quad i(t) = \frac{H\, l}{N} = \frac{H\,(2\pi r)}{N}`,
        },
        {
          type: "eq",
          tex: String.raw`u(t) = e(t) = N \frac{d\phi}{dt} = N \frac{d(B\, S)}{dt} = N\, S \frac{dB}{dt}`,
        },
        {
          type: "p",
          text: "La potencia instantánea y el diferencial de energía son entonces:",
        },
        {
          type: "eq",
          tex: String.raw`p(t) = u(t)\, i(t) = N\, S \frac{dB}{dt} \cdot \frac{H\, l}{N} = S\, l\, H \frac{dB}{dt}`,
        },
        {
          type: "eq",
          tex: String.raw`dW = p(t)\, dt = (2\pi r)\, S\, H\, dB = v\, H\, dB \qquad\Rightarrow\qquad \frac{dW}{v} = H\, dB \qquad\Rightarrow\qquad \frac{W}{v} = \oint H\, dB \quad \left[\frac{\text{J}}{\text{m}^3}\right]`,
        },
        {
          type: "p",
          text: String.raw`con $v = l\, S$ el volumen del núcleo. Es decir, el área encerrada por el ciclo representa la **energía de pérdidas por histéresis magnética, por unidad de volumen y por ciclo**. Las pérdidas por unidad de tiempo (con $f$ ciclos por segundo) son:`,
        },
        {
          type: "eq",
          tex: String.raw`\frac{W}{v} = f \oint H\, dB \quad \left[\frac{\text{W}}{\text{m}^3}\right]`,
        },
        {
          type: "p",
          text: String.raw`Con el peso específico $\gamma = G/v$ (siendo $G$ el peso del núcleo), las pérdidas por kg de material ferromagnético resultan:`,
        },
        {
          type: "eq",
          tex: String.raw`\frac{W}{G} = \frac{W}{v} \cdot \frac{1}{\gamma} = \frac{f}{\gamma} \oint H\, dB \quad \left[\frac{\text{W}}{\text{kg}}\right]`,
        },
      ],
    },
    {
      id: "steinmetz",
      title: "Fórmula empírica de Steinmetz",
      blocks: [
        {
          type: "p",
          text: String.raw`Empíricamente, Steinmetz estableció que el área del lazo de histéresis $S_h$ resulta:`,
        },
        {
          type: "eq",
          tex: String.raw`S_h = \oint H\, dB = \eta\, B_{m\acute{a}x}^{\,n} \qquad\Rightarrow\qquad \frac{W}{G} = \frac{f}{\gamma}\, \eta\, B_{m\acute{a}x}^{\,n}`,
        },
        {
          type: "p",
          text: String.raw`donde $\eta$ es el **coeficiente de Steinmetz**, función del material. Por ejemplo:`,
        },
        {
          type: "table",
          head: ["Material", "$\\eta$"],
          rows: [
            ["Chapa de acero al carbono", String.raw`$2{,}7 \cdot 10^{-8}$`],
            [
              "Chapa de acero al carbono con 2 % de Si",
              String.raw`$1{,}5 \cdot 10^{-8}$`,
            ],
            [
              "Chapa de acero al carbono con 4 % de Si",
              String.raw`$1 \cdot 10^{-8}$`,
            ],
          ],
        },
        {
          type: "p",
          text: String.raw`El exponente $n$ varía entre $1{,}5$ y $2{,}5$:`,
        },
        {
          type: "ul",
          items: [
            String.raw`$n = 1{,}6$ a $1{,}9$ para $B_{m\acute{a}x} \le 10\,000$ Gauss $= 1$ Tesla $= 1\ \text{Wb/m}^2$.`,
            String.raw`$n = 2$ para $B_{m\acute{a}x} > 1$ Tesla.`,
          ],
        },
        {
          type: "p",
          text: String.raw`Es decir, el exponente de Steinmetz $n$ está ligado al estado de saturación del material.`,
        },
      ],
    },
    {
      id: "corrientes-foucault",
      title: "Corrientes de Foucault",
      blocks: [
        {
          type: "p",
          text: String.raw`Sea un núcleo ferromagnético atravesado por un flujo magnético variable. Como consecuencia de la variación del flujo en el tiempo aparece, en el seno del núcleo, un campo eléctrico $E$. Sea $l$ la trayectoria cerrada que limita el área encerrada donde el flujo varía. Por la ley de Faraday:`,
        },
        {
          type: "eq",
          tex: String.raw`\oint_l E\, dl = -\frac{d}{dt} \int_S B\, ds = -\frac{d\phi_C}{dt} \qquad\text{con}\qquad \phi_C = \int_S B\, ds`,
        },
        {
          type: "p",
          text: String.raw`Si el medio magnético es conductor, el camino cerrado $l$ es asiento de una corriente generada por la fem inducida $e = \oint_l E\, dl$. Estas corrientes se denominan **corrientes de Foucault** (o parásitas) y producen en el material las **pérdidas por corrientes parásitas**: por efecto Joule calientan el interior del núcleo donde el flujo varía.`,
        },
        {
          type: "fig",
          src: "/apuntes/u8/foucault-espira.png",
          alt: "Barra cilíndrica de material ferromagnético atravesada por un flujo φ, con una corriente i circulando en torbellino alrededor del eje",
          caption:
            "Corriente de Foucault en una barra atravesada por un flujo variable.",
        },
        {
          type: "p",
          text: String.raw`Si la barra está atravesada por un flujo variable y creciente en el sentido indicado, aparecen corrientes en el núcleo que generan un flujo que **se opone** al flujo entrante (en el esquema, corrientes antihorarias que producen un flujo saliente).`,
        },
        {
          type: "box",
          kind: "note",
          title: "Efecto cortical (pelicular)",
          body: [
            {
              type: "p",
              text: String.raw`Las corrientes de Foucault apantallan el material respecto del flujo variable: la inducción es menor en el centro y el flujo se concentra en la periferia. Es el **efecto cortical** o **pelicular**, que también aparece en los conductores eléctricos. En este análisis no se lo contempla, y aun así los resultados son precisos a frecuencias industriales.`,
            },
          ],
        },
        {
          type: "p",
          text: String.raw`Estas pérdidas disminuyen el rendimiento de las máquinas eléctricas y el aumento de temperatura es una magnitud a considerar en el diseño constructivo. Formas de reducirlas:`,
        },
        {
          type: "ul",
          items: [
            String.raw`**Aumentar la resistencia del camino** de las corrientes: laminar el núcleo y aislar las chapas entre sí (se logra calentando las chapas y dejándolas secar a la intemperie para que se oxide su superficie).`,
            String.raw`**Aumentar la resistividad del núcleo:** agregar silicio al hierro en pequeñas proporciones (1 a 4,5 %). Generalmente no se excede el 5 %, porque las láminas se vuelven quebradizas.`,
          ],
        },
      ],
    },
    {
      id: "calculo-perdidas-foucault",
      title: "Cálculo de las pérdidas por Foucault",
      blocks: [
        {
          type: "p",
          text: String.raw`Se considera una chapa de ancho $a$, longitud $l$ y altura $h$, con $l, h \gg a$, magnetizada longitudinalmente con inducción $B$. Se adopta flujo uniforme (es decir, se desprecia el efecto cortical). Se determina la potencia perdida en un camino elemental y luego se integra en todo el volumen.`,
        },
        {
          type: "fig",
          src: "/apuntes/u8/chapa.png",
          alt: "Chapa de ancho a, longitud l y altura h con un camino elemental de ancho 2x y espesor dx, y la inducción B según el eje z",
          caption:
            "Chapa magnetizada longitudinalmente y camino elemental de Foucault (espira en cortocircuito).",
        },
        {
          type: "p",
          text: String.raw`El camino elemental es una espira en cortocircuito de ancho $2x$, espesor $dx$, altura $h$ y extensión $l$. Concatena el flujo $\phi_x = B\,(2\, x\, h)$, por lo que la fem inducida es:`,
        },
        {
          type: "eq",
          tex: String.raw`e_x = \frac{d\phi_x}{dt} = (2\, x\, h) \frac{dB}{dt}`,
        },
        {
          type: "p",
          text: String.raw`La longitud de la espira es $l_x = 4x + 2h \cong 2h$ (porque $h \gg x$) y la sección por donde circula la corriente es $ds = l\, dx$. Con $\rho$ la resistividad de la chapa, la resistencia del camino es:`,
        },
        {
          type: "eq",
          tex: String.raw`R_x = \rho \frac{l_x}{ds} = \rho \frac{2h}{l\, dx}`,
        },
        {
          type: "p",
          text: "La potencia en la espira elemental resulta:",
        },
        {
          type: "eq",
          tex: String.raw`dp = \frac{e_x^2}{R_x} = \frac{(2 h x)^2 \left(\dfrac{dB}{dt}\right)^2}{\rho \dfrac{2h}{l\, dx}} = \frac{2\, h\, l}{\rho} \left(\frac{dB}{dt}\right)^2 x^2\, dx`,
        },
        {
          type: "p",
          text: String.raw`Integrando en todo el volumen (de $x = 0$ a $x = a/2$) se obtiene la potencia instantánea:`,
        },
        {
          type: "eq",
          tex: String.raw`p(t) = \int dp = \frac{2\, h\, l}{\rho} \left(\frac{dB}{dt}\right)^2 \int_0^{a/2} x^2\, dx = \frac{h\, l\, a^3}{12\, \rho} \left(\frac{dB}{dt}\right)^2 \quad [\text{W}]`,
        },
        {
          type: "p",
          text: String.raw`Con el volumen $v = h\, l\, a$, la potencia instantánea por unidad de volumen es:`,
        },
        {
          type: "eq",
          tex: String.raw`\frac{p(t)}{v} = \frac{a^2}{12\, \rho} \left(\frac{dB}{dt}\right)^2 \quad \left[\frac{\text{W}}{\text{m}^3}\right]`,
        },
        {
          type: "p",
          text: String.raw`Para expresarla en función de la tensión inducida en la bobina, $e(t) = N\, S\, \dfrac{dB}{dt}$, es decir $\left(\dfrac{dB}{dt}\right)^2 = \dfrac{e(t)^2}{N^2 S^2}$:`,
        },
        {
          type: "eq",
          tex: String.raw`\frac{p(t)}{v} = \frac{a^2}{12\, \rho} \cdot \frac{e(t)^2}{N^2 S^2}`,
        },
        {
          type: "p",
          text: String.raw`La potencia media o activa es $P = \dfrac{1}{T}\displaystyle\int_0^T \dfrac{p(t)}{v}\, dt$, y como $\dfrac{1}{T}\displaystyle\int_0^T e(t)^2\, dt = E^2$ (cuadrado del valor eficaz):`,
        },
        {
          type: "eq",
          tex: String.raw`P_F = \frac{a^2}{12\, \rho\, N^2 S^2}\, E^2 \quad \left[\frac{\text{W}}{\text{m}^3}\right]`,
        },
        {
          type: "p",
          text: String.raw`Esta expresión es muy general: no depende de la frecuencia ni de la forma de onda.`,
        },
        {
          type: "h3",
          text: "Caso de alimentación senoidal a frecuencia industrial",
        },
        {
          type: "p",
          text: String.raw`A frecuencia industrial constante, con $u(t)$ senoidal y despreciando la caída óhmica del devanado, el flujo es (casi) senoidal: $\Phi(t) = \hat{\Phi} \sin(\omega t)$. Entonces:`,
        },
        {
          type: "eq",
          tex: String.raw`e(t) = N \frac{d\Phi}{dt} = N\, \hat{\Phi}\, \omega \cos(\omega t) = \hat{E} \cos(\omega t) \qquad\Rightarrow\qquad E = \frac{\hat{E}}{\sqrt{2}} = \frac{N\, \omega\, \hat{\Phi}}{\sqrt{2}}`,
        },
        {
          type: "p",
          text: "Reemplazando en la potencia de pérdidas por corrientes parásitas:",
        },
        {
          type: "eq",
          tex: String.raw`P_F = \frac{a^2}{12\, \rho\, N^2 S^2} \cdot \frac{N^2 (2\pi f)^2 \hat{\Phi}^2}{2} = \frac{a^2 \pi^2}{6\, \rho\, S^2}\, f^2 \hat{\Phi}^2 = \frac{a^2 \pi^2}{6\, \rho}\, f^2 \hat{B}^2`,
        },
        {
          type: "eq",
          tex: String.raw`P_F = k_{PF}\, f^2 \hat{B}^2 \quad \left[\frac{\text{W}}{\text{m}^3}\right] \qquad\text{con}\qquad k_{PF} = \frac{a^2 \pi^2}{6\, \rho}`,
        },
        {
          type: "box",
          kind: "thm",
          title: "Conclusiones",
          body: [
            {
              type: "ul",
              items: [
                String.raw`Las pérdidas por Foucault son proporcionales a $f^2 \hat{B}^2$.`,
                String.raw`$k_{PF}$ es **inversamente proporcional a la resistividad** $\rho$ del material; $\rho$ aumenta con el agregado de silicio.`,
                String.raw`Las pérdidas aumentan con el **cuadrado del espesor** $a$ de la chapa, por eso se busca disminuirlo lo más posible (núcleos laminados).`,
              ],
            },
          ],
        },
        {
          type: "p",
          text: String.raw`Junto con las pérdidas por histéresis ($P_h = k_h\, f\, \eta\, \hat{B}^{\,n}$), ésta es la base del modelo $P_{Fe} \propto f^2 \hat{B}^2$ que justifica la resistencia $R_{Fe}$ en paralelo con $X_M$ en el circuito equivalente.`,
        },
      ],
    },
  ],
};
