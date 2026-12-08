import type { Unit } from "./types";

const r = String.raw;

export const unit: Unit = {
  slug: "unidad-4",
  n: 4,
  title: "Lugares geométricos y resonancia",
  summary:
    "Método gráfico de los lugares geométricos (inversión en el plano complejo, circuitos serie y motor asincrónico) y estudio de la resonancia serie y paralelo: factor de mérito, curva universal, ancho de banda y energía.",
  sources: [
    "UNIDAD N°4 Lugares geométricos versión 06.pdf",
    "UNIDAD N°4 RESONANCIA versión 05.pdf",
  ],
  sections: [
    {
      id: "inversion-plano-complejo",
      title: "Lugares geométricos e inversión en el plano complejo",
      blocks: [
        {
          type: "p",
          text: r`Al analizar los elementos que forman nuestras redes (instalaciones, equipamiento, cargas conectadas) recurrimos a circuitos equivalentes representativos de motores, transformadores, líneas de transmisión y distribución, bancos de capacitores, etc.`,
        },
        {
          type: "p",
          text: r`El análisis de un motor, por ejemplo, se hace para un **estado de carga fijo**: de ahí se obtienen corriente, potencias activa, reactiva y aparente, factor de potencia, pérdidas, etc. para ese estado en particular. Si varía un parámetro del circuito hay que recalcular todas las variables, y repetirlo para cada estado de carga de interés. Esa metodología se vuelve muy laboriosa y repetitiva cuando el estado de carga es muy variable; en ese caso resulta sumamente útil el método gráfico conocido como **lugares geométricos** o **diagramas circulares**.`,
        },
        {
          type: "box",
          kind: "def",
          title: "Inversión",
          body: [
            {
              type: "p",
              text: r`En un dipolo pasivo, cuando varía un parámetro o la frecuencia, el afijo del vector impedancia $\bar{Z}$ describe un lugar geométrico en el plano complejo $Z$. Si a la impedancia se le aplica la transformación **inversión**`,
            },
            { type: "eq", tex: r`\bar{Y}=\frac{1}{\bar{Z}}` },
            {
              type: "p",
              text: r`resulta un lugar geométrico de admitancia, con correspondencia biunívoca punto a punto con el primero.`,
            },
          ],
        },
        {
          type: "p",
          text: r`Los lugares geométricos de $\bar{Y}$ multiplicados por una tensión constante dan lugares geométricos de corriente ($\bar{I}=\bar{Y}\,\bar{U}$), y éstos, multiplicados nuevamente por $\bar{U}$, lugares geométricos de potencia aparente. Por eso basta trazar el lugar de $\bar{Y}$ y cambiar la escala.`,
        },
        {
          type: "link",
          href: "/simulators/loci",
          label: "Simulador de lugares geométricos",
          hint: "Recorrido de 11 pasos sobre un RLC paralelo: del lugar de impedancia al de admitancia.",
        },
      ],
    },
    {
      id: "lg-resistencia-variable",
      title: "Circuito (R, L) con resistencia variable",
      blocks: [
        {
          type: "p",
          text: r`Sea un dipolo pasivo alimentado con tensión constante $\bar{U}$, con $\bar{Z}=R+jX$ y $\bar{Y}=1/\bar{Z}$, donde varía $R$ y $X$ se mantiene constante. Racionalizando:`,
        },
        {
          type: "eq",
          tex: r`\bar{Y}=\frac{1}{R+jX}\cdot\frac{R-jX}{R-jX}=\frac{R}{R^{2}+X^{2}}-j\,\frac{X}{R^{2}+X^{2}}=G-jB`,
        },
        {
          type: "eq",
          tex: r`G=\frac{R}{R^{2}+X^{2}}=\frac{R}{|\bar{Z}|^{2}}`,
          label: "1",
        },
        {
          type: "eq",
          tex: r`B=\frac{X}{R^{2}+X^{2}}=\frac{X}{|\bar{Z}|^{2}}`,
          label: "2",
        },
        {
          type: "eq",
          tex: r`\frac{R}{G}=\frac{X}{B}=|\bar{Z}|^{2}`,
          label: "3",
        },
        {
          type: "p",
          text: r`Para obtener el lugar geométrico en el plano $Y$ hay que despejar el elemento variable del dipolo (aquí $R$) y reemplazarlo en la expresión de $G$. De (3):`,
        },
        { type: "eq", tex: r`R=\frac{G\,X}{B}`, label: "4" },
        {
          type: "p",
          text: r`Reemplazando (4) en (1):`,
        },
        {
          type: "eq",
          tex: r`G=\frac{\dfrac{G X}{B}}{\dfrac{G^{2}X^{2}}{B^{2}}+X^{2}}=\frac{G X B}{X^{2}\,(G^{2}+B^{2})}\;\Rightarrow\; 1=\frac{B}{X\,(G^{2}+B^{2})}`,
        },
        {
          type: "eq",
          tex: r`G^{2}+B^{2}-\frac{B}{X}=0`,
          label: "5",
        },
        {
          type: "p",
          text: r`Completando cuadrados (sumando y restando $\left(\frac{1}{2X}\right)^{2}$):`,
        },
        {
          type: "eq",
          tex: r`G^{2}+\left(B-\frac{1}{2X}\right)^{2}=\left(\frac{1}{2X}\right)^{2}`,
          label: "6",
        },
        {
          type: "p",
          text: r`Recordando de geometría analítica que $(x-x_1)^2+(y-y_1)^2=r^2$ (7) es una circunferencia de centro $C(x_1;y_1)$ y radio $r$, la expresión (6) es una **circunferencia que pasa por el origen**, de centro $C\left(0;\frac{1}{2X}\right)$ y radio $r=\frac{1}{2X}$ en el plano $Y$.`,
        },
        {
          type: "box",
          kind: "thm",
          title: "Resultado",
          body: [
            {
              type: "p",
              text: r`Una recta del plano $Z$ paralela al eje real (reactancia constante, $R$ variable) se transforma por inversión en una circunferencia que pasa por el origen del plano $Y$, con diámetro $1/X$ sobre el eje imaginario.`,
            },
          ],
        },
        {
          type: "fig",
          src: "/apuntes/u4/lgz-rl.svg",
          alt: "Lugar geométrico de impedancia: dos rectas horizontales, una con reactancia inductiva X_L y otra con reactancia capacitiva -X_C, con R variable de 0 a infinito.",
          caption:
            "Plano Z: dipolo con R variable. En negro, reactancia inductiva constante $X_L$ (puntos 0 a 4); en rojo, reactancia capacitiva constante $-X_C$ (puntos 0' a 3').",
        },
        {
          type: "fig",
          src: "/apuntes/u4/lgy-rl.svg",
          alt: "Plano de admitancia: dos semicircunferencias que pasan por el origen, de diámetros 1/X_L (hacia abajo) y 1/X_C (hacia arriba).",
          caption:
            "Plano Y: aplicando la inversión, las rectas se transforman en circunferencias de diámetros $1/X_L$ (negro, hacia $-jB$) y $1/X_C$ (rojo, hacia $+jB$).",
        },
      ],
    },
    {
      id: "lg-reactancia-variable",
      title: "Circuito (R, X) con reactancia variable",
      blocks: [
        {
          type: "p",
          text: r`Ahora partimos de $\bar{Z}=R+jX$ con $R$ constante y $X$ variable. Valen las mismas expresiones de $G$ y $B$ y la relación (3), de donde $X=R\,B/G$. Reemplazando en la expresión de $B$:`,
        },
        {
          type: "eq",
          tex: r`B=\frac{X}{R^{2}+X^{2}}=\frac{\dfrac{R B}{G}}{R^{2}+\dfrac{R^{2}B^{2}}{G^{2}}}\;\Rightarrow\;1=\frac{G}{R\,(G^{2}+B^{2})}\;\Rightarrow\;G^{2}+B^{2}-\frac{G}{R}=0`,
        },
        {
          type: "p",
          text: r`Completando cuadrados con $2ab=-\frac{G}{R}$, $a=G$, $b=-\frac{1}{2R}$:`,
        },
        {
          type: "eq",
          tex: r`\left(G-\frac{1}{2R}\right)^{2}+B^{2}=\left(\frac{1}{2R}\right)^{2}`,
        },
        {
          type: "p",
          text: r`Es en el plano de admitancia una circunferencia de centro $C\left(\frac{1}{2R};0\right)$ y radio $r=\frac{1}{2R}$, que pasa por el origen y por el punto $1/R$ del eje real.`,
        },
        {
          type: "fig",
          src: "/apuntes/u4/lgz-rx.svg",
          alt: "Plano Z: recta vertical a distancia R del origen, con puntos 1 a 4 arriba (reactancia inductiva) y 5 a 7 abajo (capacitiva) y un 0' sobre el eje real.",
          caption:
            "Plano Z: $R$ constante y reactancia variable. Los puntos 1 a 4 corresponden a $X>0$ (inductiva) y los puntos 5, 6, 7 y $-\\infty$ a reactancia capacitiva (capacidad variando entre $-\\infty$ y cero).",
        },
        {
          type: "fig",
          src: "/apuntes/u4/lgy-rx.svg",
          alt: "Plano Y: circunferencia que pasa por el origen y por 1/R sobre el eje real, con los puntos 0' a 7' homólogos de los del plano Z.",
          caption:
            "Plano Y: la recta se transforma en una circunferencia de diámetro $1/R$. Los puntos $0'$ a $7'$ tienen correspondencia biunívoca con los $0$ a $7$ del plano $Z$.",
        },
        {
          type: "box",
          kind: "note",
          title: "Resumen del método",
          body: [
            {
              type: "ul",
              items: [
                r`Recta paralela al eje real en $Z$ (a distancia $X$ del eje): circunferencia por el origen en $Y$, de diámetro $1/X$ sobre el eje $B$.`,
                r`Recta paralela al eje imaginario en $Z$ (a distancia $R$ del eje): circunferencia por el origen en $Y$, de diámetro $1/R$ sobre el eje $G$.`,
              ],
            },
          ],
        },
      ],
    },
    {
      id: "ejemplo-serie-c-variable",
      title: "Ejemplo: circuito serie con capacidad variable",
      blocks: [
        {
          type: "p",
          text: r`Sea un circuito serie $R$, $L$, $C$ en el que $\bar{U}$ y $f$ son constantes y varía la capacidad $C$ entre cero e infinito, con $R=44\,\Omega$, $X_L=j100\,\Omega$ y $U=100\,\text{V}$. Las tensiones son $\bar{U}_R=R\bar{I}$, $\bar{U}_L=jX_L\bar{I}$, $\bar{U}_C=-jX_C\bar{I}$, y la impedancia es $\bar{Z}=R+j(X_L-X_C)$. Como $\bar{I}=\bar{U}/\bar{Z}=\bar{Y}\,\bar{U}$, aplicando la inversión se obtiene el lugar geométrico de la admitancia al variar $C$.`,
        },
        {
          type: "p",
          text: r`Se comienza definiendo las escalas:`,
        },
        {
          type: "eq",
          tex: r`\text{ESC}_Z=\frac{5\,\Omega}{1\,\text{cm}}\qquad \text{ESC}_Y=\frac{0{,}002\,\text{S}}{1\,\text{cm}}`,
        },
        { type: "h3", text: r`1°) Plano $Z$` },
        {
          type: "p",
          text: r`Para $C=\infty$ resulta $X_C=\frac{1}{\omega C}=0$ y la impedancia es la del circuito $(R,L)$, $\bar{Z}_{RL0}$. Al disminuir $C$, $X_C$ crece y el afijo de $\bar{Z}$ se desplaza por una recta paralela al eje de ordenadas, que pasa por $R$, hasta $-\infty$. En centímetros:`,
        },
        {
          type: "eq",
          tex: r`R_{(\text{cm})}=\frac{44\,\Omega}{5\,\Omega/\text{cm}}=8{,}8\ \text{cm}\qquad X_{L(\text{cm})}=\frac{100\,\Omega}{5\,\Omega/\text{cm}}=20\ \text{cm}`,
        },
        { type: "h3", text: r`2°) Punto inicial y circunferencia en $Y$` },
        {
          type: "p",
          text: r`Midiendo en el gráfico, $\bar{Z}_{RL0}=21{,}9\ \text{cm}\cdot 5\,\Omega/\text{cm}=109{,}5\,\Omega$, es decir:`,
        },
        {
          type: "eq",
          tex: r`\bar{Z}_{RL0}=109{,}5\angle 66{,}5^{\circ}\,\Omega\;\Rightarrow\;\bar{Y}_{RL0}=\frac{1}{109{,}5\angle 66{,}5^{\circ}}=0{,}00913\angle -66{,}5^{\circ}\ \text{S}`,
        },
        {
          type: "eq",
          tex: r`Y_{RL0(\text{cm})}=\frac{0{,}00913\ \text{S}}{0{,}002\ \text{S/cm}}=4{,}56\ \text{cm}\quad\Rightarrow\quad \bar{Y}_{RL0(\text{cm})}=4{,}56\angle -66{,}5^{\circ}\ \text{cm}`,
        },
        {
          type: "p",
          text: r`Como en el plano $Z$ la recta $R=\text{cte}$ no pasa por el origen, su inversa es una circunferencia que sí pasa por el origen, de centro $C\left(\frac{1}{2R};0\right)$ y radio $r=\frac{1}{2R}$:`,
        },
        {
          type: "eq",
          tex: r`r_{(\text{cm})}=\frac{1}{2\cdot 44}\ \text{S}\cdot\frac{1}{0{,}002\ \text{S/cm}}=5{,}68\ \text{cm}\qquad C_{(\text{cm})}=(5{,}68;0)`,
        },
        {
          type: "p",
          text: r`Con $\bar{Y}_{RL0}$, el centro y el radio queda definido el lugar geométrico de la admitancia.`,
        },
        { type: "h3", text: "3°) Escalas de corriente, potencia y tensión" },
        {
          type: "p",
          text: r`Si al lugar geométrico de $\bar{Y}$ se lo multiplica por $\bar{U}$ (constante) se obtiene el de $\bar{I}$; multiplicando éste por $\bar{U}$, el de $\bar{S}$. Además, el lugar de $\bar{I}$ es proporcional (en escala de tensión) al de $\bar{U}_R$.`,
        },
        {
          type: "eq",
          tex: r`\text{ESC}_I=\text{ESC}_Y\cdot U=\frac{0{,}002\ \text{S}}{1\,\text{cm}}\cdot 100\ \text{V}=\frac{0{,}2\ \text{A}}{1\,\text{cm}}\qquad \text{ESC}_S=\text{ESC}_I\cdot U=\frac{20\ \text{VA}}{1\,\text{cm}}`,
        },
        {
          type: "p",
          text: r`Para la escala de tensión se usa que en resonancia $\bar{U}_R=\bar{U}$: se mide $\bar{U}_{R(\text{res})}=11{,}36\ \text{cm}$ y entonces`,
        },
        {
          type: "eq",
          tex: r`\text{ESC}_U=\frac{100\ \text{V}}{11{,}36\ \text{cm}}=\frac{8{,}8\ \text{V}}{1\,\text{cm}}`,
        },
        {
          type: "h3",
          text: r`4°) Lugares geométricos de $\bar{U}_L$ y $\bar{U}_C$`,
        },
        {
          type: "p",
          text: r`En general $\bar{U}_L=jX_L\bar{I}$, $\bar{U}_C=-jX_C\bar{I}$ con $\bar{I}=\bar{U}/(R+jX)$. En resonancia $X_L=X_C\Rightarrow\bar{Z}=R$ y $\bar{I}=\bar{U}/R$, por lo que`,
        },
        {
          type: "eq",
          tex: r`\bar{U}_L=jX_L\frac{\bar{U}}{R}=j\,\frac{X_L}{R}\,\bar{U}=j\,Q\,\bar{U}\qquad \bar{U}_C=-j\,\frac{1}{\omega C R}\,\bar{U}=-j\,Q\,\bar{U}`,
        },
        {
          type: "p",
          text: r`Con $Q=\frac{\omega L}{R}=\frac{100}{44}=2{,}27$ resulta $\bar{U}_L=j\,2{,}27\cdot 100=j227\ \text{V}$, es decir $\bar{U}_{L(\text{cm})}=j\,25{,}8\ \text{cm}$ y $\bar{U}_{C(\text{cm})}=-j\,25{,}8\ \text{cm}$ (pues $\bar{U}_C=-\bar{U}_L$ en resonancia).`,
        },
        {
          type: "p",
          text: r`Esos $25{,}8\ \text{cm}$ son el **diámetro** del lugar geométrico de $\bar{U}_L$, cuyo radio es $12{,}9\ \text{cm}$. Otros puntos de $\bar{U}_L$: con $X_C=0$ ($C=\infty$) es $\bar{U}_L=\bar{U}_{L0}$, y con $X_C=\infty$ ($C=0$, circuito abierto) es $\bar{U}_L=0$.`,
        },
        {
          type: "p",
          text: r`Para $\bar{U}_C$ se buscan tres puntos de la circunferencia: con $X_C=0$ ($C=\infty$) es $\bar{U}_C=0$ (cortocircuito del capacitor); con $X_C=\infty$ ($C=0$, circuito abierto) es $\bar{U}_C=\bar{U}$; y en resonancia $\bar{U}_C=-jQ\bar{U}$. El centro se halla por la intersección de las mediatrices de las cuerdas que van del origen $(0;0)$ a $\bar{U}_{C(\text{res})}=-j\,25{,}8\ \text{cm}$ y al punto $\bar{U}=11{,}36\ \text{cm}$.`,
        },
        {
          type: "fig",
          src: "/apuntes/u4/diagrama-serie-c.png",
          alt: "Diagrama dibujado a mano con los lugares geométricos de Z, Y, I, UR, UL y UC para el circuito serie con capacidad variable.",
          caption:
            "Diagrama completo del ejemplo (dibujado a mano en el apunte): lugares de impedancia, admitancia ($\\bar{I}\\equiv\\bar{S}\\equiv\\bar{U}_R$ en distintas escalas) y de las tensiones $\\bar{U}_L$ y $\\bar{U}_C$.",
        },
      ],
    },
    {
      id: "motor-circuito-equivalente",
      title: "Motor trifásico asincrónico: circuito equivalente",
      blocks: [
        {
          type: "p",
          text: r`El circuito equivalente aproximado del motor trifásico asincrónico se puede construir a partir de los ensayos de vacío y cortocircuito. Una vez obtenidos sus parámetros, la aplicación de lugares geométricos permite estudiar cómo varían todas las magnitudes con el estado de carga, y además afirma conceptos al visualizar todo el comportamiento de la máquina. En este curso se parte del circuito con los parámetros ya calculados y se ocupa de obtener el lugar geométrico y, como ejercitación, de magnitudes como corrientes, potencia activa absorbida, reactiva, aparente, $\cos\varphi$, etc.`,
        },
        {
          type: "p",
          text: r`Se describe la máquina con el **circuito equivalente exacto**: rama serie $R_1$, $X_1$ (estator), rama en derivación $G_p$, $B_m$ (excitación) y rama de rotor $R'_2$, $X'_2$ en serie con la resistencia de carga $R'_C$, todo referido al primario.`,
        },
        {
          type: "ul",
          items: [
            r`$R_1$: resistencia por fase del estator; representa las pérdidas Joule del devanado estatórico (primario): $P_{Cu1}=3I_1^{2}R_1$.`,
            r`$R'_2$: resistencia por fase del rotor referida al primario; representa las pérdidas Joule del devanado rotórico (secundario o inducido): $P_{Cu2}=3I_2^{2}R_2$.`,
            r`$X_1$: reactancia de dispersión del estator (primario o inductor). Representa el flujo magnético que se cierra por el aire (dispersión de ranura, de cabeza de diente y en zig-zag) en lugar de generar el flujo de excitación.`,
            r`$X'_2$: reactancia de dispersión del rotor (secundario o inducido) referida al primario.`,
            r`$G_p$: representa las pérdidas en el hierro, por corrientes de Foucault e histéresis magnética (además de rozamiento y ventilación mecánica).`,
            r`$B_m$: susceptancia de magnetización, $B_m=I_\mu/U_1$.`,
            r`$R'_C$: resistencia de carga referida al primario.`,
          ],
        },
        {
          type: "eq",
          tex: r`P_{fe}=3U_1I_p=3U_1I_0\cos\varphi_0=3U_1\frac{U_1}{R_p}=3U_1^{2}G_p\quad\text{con}\quad G_p=\frac{I_p}{U_1}`,
        },
        {
          type: "eq",
          tex: r`R'_C=R'_2\left(\frac{1}{s}-1\right)`,
        },
        { type: "h3", text: "Resbalamiento" },
        {
          type: "p",
          text: r`Se define el **resbalamiento** $s$ (la velocidad del rotor $\omega$ respecto de la del campo giratorio $\omega_1$):`,
        },
        {
          type: "eq",
          tex: r`s=\frac{\omega_1-\omega}{\omega_1}=1-\frac{\omega}{\omega_1}\;\Rightarrow\;\omega=(1-s)\,\omega_1\quad\text{o también}\quad n=(1-s)\,n_1`,
        },
        {
          type: "p",
          text: r`donde $\omega_1$ es la pulsación de las corrientes del devanado trifásico del estator (de $p$ pares de polos), que crea un campo giratorio de velocidad angular $\Omega_1=\omega_1/p$ en rad/s; expresada en rpm, $\Omega_1=\frac{2\pi n_1}{60}$. Entonces $\frac{2\pi n_1}{60}=\frac{\omega_1}{p}=\frac{2\pi f_1}{p}$, de donde la **velocidad sincrónica** es`,
        },
        { type: "eq", tex: r`n_1=\frac{60\,f_1}{p}\quad[\text{rpm}]` },
        {
          type: "p",
          text: r`El resbalamiento varía en función de la cupla resistente aplicada.`,
        },
      ],
    },
    {
      id: "motor-diagrama-circular",
      title: "Diagrama circular del motor asincrónico",
      blocks: [
        {
          type: "p",
          text: r`Se trabaja con el circuito equivalente aproximado (la rama de excitación $Y_0$ antes de la rama serie) con los parámetros:`,
        },
        {
          type: "eq",
          tex: r`U_1=220\ \text{V},\quad R_1=0{,}15\ \Omega,\quad X_1=j0{,}23\ \Omega,\quad R'_2=0{,}2\ \Omega,\quad X'_2=j0{,}27\ \Omega,\quad G_p=0{,}05\ \text{S},\quad B_m=j0{,}2\ \text{S}`,
        },
        {
          type: "p",
          text: r`Con $\bar{U}_1=\text{cte}$, la rama de vacío es $\bar{Y}_0=G_p-jB_m$ y la rama de carga es $\bar{Y}_{12}=1/\bar{Z}_{12}$, con`,
        },
        {
          type: "eq",
          tex: r`\bar{Z}_{12}=(R_1+R'_2+R'_C)+j(X_1+X'_2)`,
        },
        {
          type: "p",
          text: r`Al variar $R'_C$ varía $\bar{Z}_{12}$ y por lo tanto $\bar{Y}_{12}$; como $\bar{Y}_0$ está en paralelo con ella, la admitancia total es`,
        },
        { type: "eq", tex: r`\bar{Y}_T=\bar{Y}_0+\bar{Y}_{12}` },
        {
          type: "p",
          text: r`Tomando $O$ como origen, el lugar de $\bar{Z}_{12}$ es una semirrecta paralela al eje real que parte del punto $[(R_1+R'_2);\,(X_1+X'_2)]$ y va hacia $+\infty$. Si esa semirrecta partiera de $[0;(X_1+X'_2)]$, su inversa sería una circunferencia por el origen, de radio $r=\frac{1}{2(X_1+X'_2)}$ y centro $\left(0;\frac{1}{2(X_1+X'_2)}\right)$. Por eso hay que invertir además el afijo del vector correspondiente a los parámetros constantes de $\bar{Z}_{12}$:`,
        },
        {
          type: "eq",
          tex: r`\bar{Z}_{12(\text{cte})}=(R_1+R'_2)+j(X_1+X'_2)=\overline{OJ}\;\Rightarrow\;\bar{Y}_{12(\text{cte})}=\frac{1}{Z_{12(\text{cte})}}\angle-\varphi_{12}=\overline{OJ'}`,
        },
        {
          type: "p",
          text: r`El lugar geométrico de $\bar{Y}_{12}$ comienza en la intersección de $\overline{OJ'}$ con la circunferencia, y va de $J'$ a $O$ en el plano de admitancia cuando $R'_C$ va de $J$ a $+\infty$ en el plano de impedancia. Finalmente, para la admitancia total se suma $\bar{Y}_0=G_p-jB_m$. Conviene **desplazar los ejes** a un nuevo origen $O'(-G_p;-B_m)$, de modo que aparezcan puntos característicos fácilmente identificables, representativos de los parámetros y de su significado físico.`,
        },
        { type: "h3", text: "Construcción del diagrama" },
        {
          type: "p",
          text: r`Escalas adoptadas: $\text{ESC}_Z=0{,}1\ \Omega/\text{cm}$ y $\text{ESC}_Y=0{,}07\ \text{S/cm}$.`,
        },
        {
          type: "eq",
          tex: r`X_1+X'_2=0{,}5\ \Omega\to 5\ \text{cm}\qquad R_1+R'_2=0{,}35\ \Omega\to 3{,}5\ \text{cm}`,
        },
        {
          type: "eq",
          tex: r`r=\frac{1}{2(X_1+X'_2)}=1\ \text{S}\;\to\;r_{(\text{cm})}=\frac{1\ \text{S}}{0{,}07\ \text{S/cm}}=14{,}28\ \text{cm}`,
        },
        {
          type: "eq",
          tex: r`\bar{Y}_0=\frac{1}{R_p}+\frac{1}{jX_m}=(0{,}05-j0{,}2)\ \text{S}\;\Rightarrow\;G_p=0{,}714\ \text{cm},\quad B_m=2{,}86\ \text{cm}`,
        },
        {
          type: "eq",
          tex: r`\text{ESC}_I=\text{ESC}_Y\cdot U_1=0{,}07\cdot 220=\frac{15{,}4\ \text{A}}{1\,\text{cm}}\qquad \text{ESC}_S=\text{ESC}_I\cdot 3\,U_{1(\text{fase})}\ \left[\frac{\text{VA}}{\text{cm}}\right]`,
        },
        { type: "h3", text: "Estados de carga particulares" },
        {
          type: "ul",
          items: [
            r`$s=0\Rightarrow R'_C=R'_2\left(\frac{1}{s}-1\right)=\infty\Rightarrow Z_{12}=\infty$, $\;I'_{12}=0$: **funcionamiento en vacío**.`,
            r`$s=1\Rightarrow R'_C=0$, $\;\bar{Z}_{12}=\bar{Z}_{12(\text{cte})}=(R_1+R'_2)+j(X_1+X'_2)$: **rotor bloqueado**.`,
            r`$0\le s\le 1$: **funcionamiento como motor**.`,
          ],
        },
        {
          type: "p",
          text: r`Para un estado de carga dado, por ejemplo $s=0{,}115$:`,
        },
        {
          type: "eq",
          tex: r`R'_C=0{,}2\left(\frac{1}{0{,}115}-1\right)=1{,}539\ \Omega\;\to\;R'_{C(\text{cm})}=\frac{1{,}539}{0{,}1}=15{,}39\ \text{cm}`,
        },
        {
          type: "p",
          text: r`Desde $O'$ y a partir del punto de coordenadas (en cm) $[(R_1+R'_2);(X_1+X'_2)]$, sobre la recta paralela al eje real se lleva el valor $15{,}39\ \text{cm}$. Invirtiendo el afijo así determinado, $\bar{Z}_{12(s=0{,}115)}=\overline{O'A'}$, se obtiene en el plano de admitancia $\bar{Y}_{12(s=0{,}115)}=\overline{OA}$. Ese segmento multiplicado por la escala de corriente representa la corriente absorbida por el motor en ese estado de carga.`,
        },
        { type: "h3", text: "Significado de los segmentos del diagrama" },
        {
          type: "table",
          head: ["Segmento", "Magnitud que representa"],
          rows: [
            [
              r`$\overline{OA}\cdot\text{ESC}_I$`,
              "$I_1$, corriente estatórica",
            ],
            [
              r`$\overline{OO'}\cdot\text{ESC}_I$`,
              "$I_0$, corriente de funcionamiento en vacío",
            ],
            [
              r`$\overline{O'A}\cdot\text{ESC}_I$`,
              "$I'_{12}$, corriente rotórica referida al estator",
            ],
            [
              r`$\overline{OH}\cdot\text{ESC}_I$`,
              "$I_{arr}$, corriente de arranque del motor",
            ],
            [r`$\overline{AB}\cdot\text{ESC}_S$`, "Potencia electromecánica"],
            [
              r`$\overline{BC}\cdot\text{ESC}_S$`,
              "Pérdidas en el cobre del rotor, $P_{Cu2}$",
            ],
            [
              r`$\overline{CD}\cdot\text{ESC}_S$`,
              "Pérdidas en el cobre del estator, $P_{Cu1}$",
            ],
            [
              r`$\overline{DE}\cdot\text{ESC}_S$`,
              "Pérdidas en el hierro, $P_{fe}$",
            ],
            [r`$\overline{AE}\cdot\text{ESC}_S$`, "Potencia activa total"],
            [r`$\overline{OE}\cdot\text{ESC}_S$`, "Potencia reactiva total"],
            [r`$\overline{OA}\cdot\text{ESC}_S$`, "Potencia aparente total"],
          ],
        },
        {
          type: "fig",
          src: "/apuntes/u4/diagrama-motor.png",
          alt: "Diagrama circular del motor asincrónico dibujado a mano, con los puntos s=0, s=1 y s=infinito sobre la circunferencia y los segmentos de corrientes y potencias.",
          caption:
            "Diagrama circular del motor (dibujado a mano en el apunte): puntos de vacío ($s=0$), rotor bloqueado ($s=1$) y $s=\\infty$, y estado de carga $A$.",
        },
        {
          type: "box",
          kind: "note",
          body: [
            {
              type: "p",
              text: r`El apunte incluye además una página con un detalle ampliado del diagrama anterior (manuscrito), que no se reproduce aquí.`,
            },
          ],
        },
      ],
    },
    {
      id: "resonancia-serie",
      title: "Resonancia serie",
      blocks: [
        {
          type: "p",
          text: r`Sea un circuito $R$, $L$, $C$ serie excitado por una fuente de tensión $\bar{U}$, con $\bar{U}_R$, $\bar{U}_L$, $\bar{U}_C$ las caídas en cada elemento.`,
        },
        {
          type: "box",
          kind: "def",
          title: "Condición de resonancia",
          body: [
            {
              type: "p",
              text: r`Un circuito presenta la condición de **resonancia** cuando la fase que ve la fuente es cero. Es decir, si $\bar{Z}=f(R;L;C)$, resulta $\bar{Z}=R$: el circuito se comporta como resistivo puro y $\bar{U}$ e $\bar{I}$ están en fase.`,
            },
          ],
        },
        {
          type: "eq",
          tex: r`\bar{Z}=R+j(X_L-X_C)=R+j\left(\omega L-\frac{1}{\omega C}\right)`,
        },
        {
          type: "p",
          text: r`En resonancia $\bar{Z}=R$ (**impedancia mínima o corriente máxima**), y se cumple`,
        },
        {
          type: "eq",
          tex: r`\omega_0 L-\frac{1}{\omega_0 C}=0\;\Rightarrow\;\omega_0 L=\frac{1}{\omega_0 C}\;\Rightarrow\;\omega_0^{2}=\frac{1}{LC}`,
        },
        {
          type: "eq",
          tex: r`\omega_0=\frac{1}{\sqrt{LC}}\qquad 2\pi f_0=\frac{1}{\sqrt{LC}}\qquad f_0=\frac{1}{2\pi\sqrt{LC}}`,
        },
        { type: "h3", text: "¿Cómo se logra la condición de resonancia?" },
        {
          type: "ul",
          items: [
            r`Variando $L$: sintonizadores de inductancia con núcleo variable (televisores B&N).`,
            r`Variando $C$: dial de capacitor variable de pequeñas radios portátiles.`,
            r`Variando $\omega_0$ ($f_0$): circuitos presintonizados usados en telecomunicaciones.`,
          ],
        },
        { type: "h3", text: "Magnitudes características" },
        {
          type: "p",
          text: r`En general $\bar{I}=\bar{U}/\bar{Z}$; en resonancia $\bar{I}=\bar{U}/R$. Las tensiones son:`,
        },
        {
          type: "eq",
          tex: r`\bar{U}_R=R\bar{I}=\bar{U}\qquad \bar{U}_L=jX_L\bar{I}=j\,\frac{\omega L}{R}\,\bar{U}\qquad \bar{U}_C=-jX_C\bar{I}=-j\,\frac{1}{\omega C R}\,\bar{U}`,
        },
        {
          type: "p",
          text: r`La tensión aplicada cae 100% sobre el elemento resistivo. En resonancia, $X_L=X_C=X$ y entonces $\bar{U}_L=j\frac{X}{R}\bar{U}$, $\bar{U}_C=-j\frac{X}{R}\bar{U}$, o sea $\bar{U}_L=-\bar{U}_C$: igual magnitud y opuestas en fase. En el diagrama fasorial $\bar{U}\equiv\bar{U}_R$ (solo en resonancia) está en fase con $\bar{I}$, mientras que $j\bar{U}_L$ y $-j\bar{U}_C$ quedan en cuadratura con signos opuestos.`,
        },
        {
          type: "eq",
          tex: r`\bar{U}_L=j\,\frac{\omega L}{R}\,\bar{U}=j\,Q_L\,\bar{U}\qquad \bar{U}_C=-j\,\frac{1}{\omega C R}\,\bar{U}=-j\,Q_C\,\bar{U}`,
        },
        {
          type: "p",
          text: r`donde $Q$ es el **factor de mérito** del circuito. Tanto $\bar{U}_L$ como $\bar{U}_C$ pueden presentar **sobretensiones** en cada elemento, debido a la energía almacenada en el sistema y a la energía que se disipa por ciclo en el circuito.`,
        },
        {
          type: "link",
          href: "/labs/resonancia",
          label: "Laboratorio de resonancia (TP1)",
          hint: "RLC serie: barrido de C y de f, medición de sobretensiones y factor de mérito.",
        },
      ],
    },
    {
      id: "curvas-caracteristicas-serie",
      title: "Curvas características del circuito serie",
      blocks: [
        {
          type: "p",
          text: r`En resonancia $\bar{Z}=R$: el circuito es resistivo puro, y generalmente su valor es pequeño. Para frecuencias mayores que la de resonancia, $X_L=\omega L$ aumenta linealmente (recta), con lo que la impedancia $(R;L)$ tiene cada vez más peso de la componente reactiva respecto de la resistencia, pues $X_C$ (hipérbola rectangular) tiende a cero a medida que la frecuencia se aleja de la resonancia. Se considera además que $R$ no varía con la frecuencia.`,
        },
        {
          type: "fig",
          src: "/apuntes/u4/curvas-serie.png",
          alt: "Gráfico de XL (recta), -XC (hipérbola), XL-XC, R constante y el módulo de Z con su mínimo en omega cero.",
          caption:
            "Reactancias y módulo de la impedancia en función de la frecuencia: $|\\bar{Z}|=\\sqrt{R^2+X^2}$ tiene un mínimo (curva V) tangente a $R$ en $\\omega_0$.",
        },
        {
          type: "p",
          text: r`Toda la información importante está en el mínimo de la curva de impedancia (curva V), donde $|\bar{Z}|$ es tangente a $R$, es decir en $\omega_0$, y en su entorno, donde no se aprecia con claridad. Resulta más útil dibujar su recíproca $|\bar{Y}|=1/|\bar{Z}|$.`,
        },
        {
          type: "fig",
          src: "/apuntes/u4/admitancia-serie.png",
          alt: "Dos gráficos en escala logarítmica de frecuencia: módulo de Y con un pico en omega cero y ángulo de Y pasando de 90 a -90 grados, para circuitos sin pérdida, de poca pérdida y de mucha pérdida.",
          caption:
            "Módulo y ángulo de la admitancia en función de $\\log f$ para distintos valores de la pérdida (resistencia $R$).",
        },
        {
          type: "p",
          text: r`De esta forma se observa en $\omega_0$ cómo distintos valores de $R$ afectan al circuito. Además, como la admitancia es muy baja lejos de la resonancia, basta enfocarse en la zona cercana. Para apreciar mejor el fenómeno se usa una **escala de frecuencia extendida**: normalmente se dibuja $\pm 10\%$ a cada lado de $\omega_0$ con escala logarítmica de frecuencia, que hace simétrica a la admitancia respecto del eje en $\omega_0$.`,
        },
        {
          type: "link",
          href: "/simulators/ac",
          label: "Simulador RLC (serie y paralelo)",
          hint: "Barrido en frecuencia, curvas de Bode y fasores para ver el pico de resonancia al variar R, L y C.",
        },
      ],
    },
    {
      id: "desintonizacion-fraccional",
      title: "Formulación: factor de mérito y desintonización fraccional",
      blocks: [
        {
          type: "p",
          text: r`Partimos de $\bar{Z}=R+j\left(\omega L-\frac{1}{\omega C}\right)$. En resonancia $\omega_0 L=\frac{1}{\omega_0 C}$, de donde $C=\frac{1}{\omega_0^{2}L}$. Reemplazando:`,
        },
        {
          type: "eq",
          tex: r`\bar{Z}=R+j\left(\omega L-\frac{\omega_0^{2}}{\omega}\,L\right)=R+j\,\omega_0 L\left(\frac{\omega}{\omega_0}-\frac{\omega_0}{\omega}\right)`,
        },
        {
          type: "p",
          text: r`Se define el factor de mérito en resonancia $Q_0=\dfrac{\omega_0 L}{R_0}$ ($R_0$ es la resistencia en resonancia). Multiplicando y dividiendo el término imaginario por $R_0$ y sacando $R_0$ factor común:`,
        },
        {
          type: "eq",
          tex: r`\bar{Z}=R_0\left[\frac{R}{R_0}+jQ_0\left(\frac{\omega}{\omega_0}-\frac{\omega_0}{\omega}\right)\right]\quad\text{(expresión denominada \textit{nítida})}`,
        },
        {
          type: "p",
          text: r`Cerca de la resonancia $\omega\approx\omega_0$, de modo que el paréntesis es una pequeña diferencia de dos cantidades relativamente grandes. Para trabajarlo se define la **desintonización fraccional**`,
        },
        {
          type: "eq",
          tex: r`\delta=\frac{\omega-\omega_0}{\omega_0}=\frac{\omega}{\omega_0}-1\;\Rightarrow\;\frac{\omega}{\omega_0}=1+\delta,\quad\frac{\omega_0}{\omega}=\frac{1}{1+\delta}`,
        },
        {
          type: "eq",
          tex: r`\frac{\omega}{\omega_0}-\frac{\omega_0}{\omega}=1+\delta-\frac{1}{1+\delta}=\frac{\delta\,(2+\delta)}{1+\delta}\;\Rightarrow\;\bar{Z}=R_0\left[\frac{R}{R_0}+jQ_0\,\delta\,\frac{2+\delta}{1+\delta}\right]`,
        },
        { type: "h3", text: "Aproximaciones" },
        {
          type: "p",
          text: r`Dos posibilidades son de importancia práctica:`,
        },
        {
          type: "ol",
          items: [
            r`$R=R_0$ (se toma $R=\text{cte}$ respecto de la variación de $f$): $\;\bar{Z}=R_0\left[1+jQ_0\,\delta\,\frac{2+\delta}{1+\delta}\right]$. Buena aproximación para bajas audiofrecuencias.`,
            r`$R$ proporcional a la frecuencia, $\frac{R}{R_0}=\frac{\omega}{\omega_0}=1+\delta$: $\;\bar{Z}=R_0\left[(1+\delta)+jQ_0\,\delta\,\frac{2+\delta}{1+\delta}\right]$. Buena aproximación para radiofrecuencias.`,
          ],
        },
        {
          type: "p",
          text: r`Ninguna de las dos es correcta para toda la gama de frecuencias. Pero cerca de $\omega_0$, con $\delta\ll1$ ($2+\delta\approx 2$, $1+\delta\approx 1$):`,
        },
        { type: "eq", tex: r`\bar{Z}=R_0\,(1+j\,2Q_0\,\delta)` },
        {
          type: "p",
          text: r`En resonancia $\delta=0\Rightarrow\bar{Z}=R_0$, como debe ser. En términos de la admitancia, con $Y_0=1/R_0$:`,
        },
        {
          type: "eq",
          tex: r`\bar{Y}=\frac{Y_0}{1+j\,2Q_0\,\delta}\;\Rightarrow\;\frac{\bar{Y}}{Y_0}=\frac{1}{1+j\,2Q_0\,\delta}`,
        },
        {
          type: "p",
          text: r`Es la forma más útil de la admitancia; aunque es una aproximación, resulta satisfactoria si $Q_0=20$ o más. Como $\bar{Y}=G+jB$ (se escribe $\bar{Y}/Y_0=G/Y_0+jB/Y_0$ (1)), racionalizando:`,
        },
        {
          type: "eq",
          tex: r`\frac{\bar{Y}}{Y_0}=\frac{1-j\,2Q_0\delta}{1+(2Q_0\delta)^{2}}=\frac{1}{1+(2Q_0\delta)^{2}}-j\,\frac{2Q_0\delta}{1+(2Q_0\delta)^{2}}`,
        },
        {
          type: "eq",
          tex: r`\frac{G}{Y_0}=\frac{1}{1+(2Q_0\delta)^{2}}\qquad \frac{B}{Y_0}=\frac{-\,2Q_0\delta}{1+(2Q_0\delta)^{2}}`,
        },
        {
          type: "p",
          text: r`La magnitud de la admitancia total es:`,
        },
        {
          type: "eq",
          tex: r`\frac{Y}{Y_0}=\sqrt{\left(\frac{G}{Y_0}\right)^{2}+\left(\frac{B}{Y_0}\right)^{2}}=\frac{\sqrt{1+(2Q_0\delta)^{2}}}{1+(2Q_0\delta)^{2}}=\frac{1}{\sqrt{1+(2Q_0\delta)^{2}}}`,
        },
      ],
    },
    {
      id: "curva-universal-ancho-banda",
      title: "Curva universal de resonancia y ancho de banda",
      blocks: [
        {
          type: "p",
          text: r`La **curva universal de resonancia** es la representación de $\frac{Y}{Y_0}$, $\frac{G}{Y_0}$ y $\frac{B}{Y_0}$ en función de la desintonización fraccional relativa $Q_0\delta$, en escala extendida y en una zona cercana a la frecuencia de resonancia. Es la misma para todos los circuitos: sólo cambia su forma en función de la frecuencia de resonancia y de las pérdidas a través de la resistencia. Al graficar en función de $Q_0\delta$ y no de $\delta$ se obtiene una **sola curva** y no una familia de curvas, una para cada $Q_0$.`,
        },
        {
          type: "p",
          text: r`A medida que aumenta el factor de mérito la curva es más aguda y el circuito más **selectivo**; si $Q$ disminuye la curva es más achatada y la selectividad es menor.`,
        },
        {
          type: "fig",
          src: "/apuntes/u4/curva-universal.png",
          alt: "Curva universal de resonancia: admitancia relativa total, componente real y componente imaginaria en función de la desintonización relativa, de -2 a 2.",
          caption:
            "Curva universal: total ($Y/Y_0$), componente real ($G/Y_0$) e imaginaria ($B/Y_0$) en función de $Q_0\\delta$, abajo y arriba de la resonancia.",
        },
        {
          type: "p",
          text: r`Lejos de la resonancia, la admitancia y la susceptancia son prácticamente iguales y la conductancia muy pequeña. Al acercarse a la frecuencia de resonancia la conductancia crece e iguala a la susceptancia, y más cerca aún sigue creciendo hasta ser máxima en $\omega_0$, mientras que la susceptancia tiende a cero.`,
        },
        { type: "h3", text: "Puntos de media potencia y ancho de banda" },
        {
          type: "p",
          text: r`Cerca de la resonancia existen dos puntos simétricos donde la conductancia y la susceptancia tienen magnitudes iguales. Esto ocurre cuando $Q_0\,\delta=\pm\frac{1}{2}$. En efecto, con $Q_0\delta=\frac{1}{2}$:`,
        },
        {
          type: "eq",
          tex: r`\frac{G}{Y_0}=\frac{1}{1+\left(2\cdot\frac12\right)^{2}}=\frac{1}{2},\qquad \frac{B}{Y_0}=\frac{-2\cdot\frac12}{1+\left(2\cdot\frac12\right)^{2}}=-\frac{1}{2}`,
        },
        {
          type: "p",
          text: r`y con $Q_0\delta=-\frac{1}{2}$ resulta $\frac{G}{Y_0}=\frac12$ y $\frac{B}{Y_0}=+\frac12$. La magnitud de la admitancia:`,
        },
        {
          type: "eq",
          tex: r`\frac{Y}{Y_0}=\frac{1}{\sqrt{1+(2Q_0\delta)^{2}}}=\frac{1}{\sqrt{2}}=0{,}707`,
        },
        {
          type: "p",
          text: r`con ángulo de admitancia de $45^{\circ}$. En términos de la corriente del circuito serie, cuando $Q_0\delta=\pm\frac12$ la corriente es $0{,}707$ de la que se alcanza en resonancia (la magnitud de la admitancia disminuye aproximadamente 30% de su máximo). Por eso se los llama puntos **del 70%**. En términos de potencia, como $P\sim I^{2}$, $(0{,}707)^{2}\approx0{,}5$, se los llama puntos de **media potencia**: si un circuito resonante se desintoniza en esa cantidad, la potencia útil (por ejemplo, de una transmisión) cae a la mitad.`,
        },
        {
          type: "p",
          text: r`La proyección de los puntos 1 y 2 de la curva universal, donde la potencia cae a la mitad, determina la anchura de la curva de resonancia $(\omega_1-\omega_2)$, frecuentemente llamada **ancho de banda**. Una señal fuera de esa banda se transmite con menos de la mitad de la potencia de salida de una señal a la frecuencia de resonancia. En los puntos 1 y 2 (frecuencias $\omega_1$ y $\omega_2$) las desintonizaciones fraccionales son $\delta_1=\frac{\omega_1-\omega_0}{\omega_0}$ y $\delta_2=\frac{\omega_2-\omega_0}{\omega_0}$. Restando:`,
        },
        {
          type: "eq",
          tex: r`\delta_1-\delta_2=\frac{\omega_1-\omega_2}{\omega_0}\;\Rightarrow\;Q_0\,\delta_1-Q_0\,\delta_2=\frac{\omega_1-\omega_2}{\omega_0}\,Q_0`,
        },
        {
          type: "p",
          text: r`Como $Q_0\delta=\pm\frac12$, el miembro izquierdo vale $\frac12-\left(-\frac12\right)=1$. Entonces:`,
        },
        {
          type: "eq",
          tex: r`\frac{\omega_1-\omega_2}{\omega_0}\,Q_0=1\;\Rightarrow\;\frac{\omega_1-\omega_2}{\omega_0}=\frac{1}{Q_0}=\delta`,
        },
        {
          type: "box",
          kind: "thm",
          title: "Ancho de banda y selectividad",
          body: [
            {
              type: "p",
              text: r`El ancho de banda relativo es $\dfrac{\omega_1-\omega_2}{\omega_0}=\dfrac{1}{Q_0}$. Cuanto mayor es el factor de mérito, más selectiva es la sintonización (curva muy aguda) y menor el ancho de banda; al disminuir el factor de mérito, el ancho de banda aumenta y disminuye la selectividad.`,
            },
          ],
        },
      ],
    },
    {
      id: "resonancia-paralelo",
      title: "Resonancia paralelo",
      blocks: [
        {
          type: "p",
          text: r`El circuito $R$, $L$, $C$ paralelo es **dual** del serie y está excitado por una fuente ideal de corriente $\bar{I}$ (con $\bar{I}_R$, $\bar{I}_L$, $\bar{I}_C$ las corrientes de rama y $\bar{U}$ la tensión común). La condición de resonancia es la misma: la fase que ve la fuente es cero. Sumando las admitancias de cada rama:`,
        },
        {
          type: "eq",
          tex: r`\bar{Y}=\frac{1}{R}+\frac{1}{jX_L}+\frac{1}{-jX_C}=\frac{1}{R}-j\frac{1}{X_L}+j\frac{1}{X_C}=\frac{1}{R}-jB_L+jB_C=G-j(B_L-B_C)`,
        },
        {
          type: "p",
          text: r`En resonancia $\bar{Y}=G$ porque $B_L-B_C=0$, es decir $B_L=B_C$:`,
        },
        {
          type: "eq",
          tex: r`\frac{1}{\omega_0 L}=\omega_0 C\;\Rightarrow\;\omega_0^{2}=\frac{1}{LC}\;\Rightarrow\;\omega_0=\frac{1}{\sqrt{LC}},\quad f_0=\frac{1}{2\pi\sqrt{LC}}`,
        },
        {
          type: "p",
          text: r`Esta expresión coincide con la del serie sólo por la naturaleza dual de ambos circuitos; otras configuraciones responden a expresiones distintas de $f_0$.`,
        },
        { type: "h3", text: "Magnitudes características" },
        {
          type: "p",
          text: r`En general $\bar{Y}\bar{U}=\bar{I}$; en resonancia $G\,\bar{U}=\bar{I}$, o sea $\bar{U}=R\,\bar{I}$. En la resistencia:`,
        },
        {
          type: "eq",
          tex: r`\bar{I}_R=G\,\bar{U}=\frac{1}{R}(R\bar{I})\;\Rightarrow\;\bar{I}_R=\bar{I}`,
        },
        {
          type: "p",
          text: r`En resonancia toda la corriente que inyecta la fuente pasa por la resistencia; el capacitor y el inductor no demandan corriente de la fuente. Esto no significa que no circule corriente por ellos:`,
        },
        {
          type: "eq",
          tex: r`\bar{I}_L=-jB_L\bar{U}=-j\frac{R}{\omega L}\,\bar{I}\qquad \bar{I}_C=jB_C\bar{U}=j\,\omega C R\,\bar{I}`,
        },
        {
          type: "p",
          text: r`En resonancia $B_L=B_C=B$, y por lo tanto $\bar{I}_L=-jB\bar{U}$, $\bar{I}_C=jB\bar{U}$, es decir $\bar{I}_C=-\bar{I}_L$. Esto indica que hay circulación de corriente en la malla $LC$, y representa la transferencia de energía reactiva que pasa alternativamente de un elemento al otro cada medio ciclo. En el diagrama fasorial, $\bar{I}=\bar{I}_R$ está en fase con $\bar{U}$, y $j\bar{I}_C$ y $-j\bar{I}_L$ se oponen en cuadratura.`,
        },
        {
          type: "eq",
          tex: r`\bar{I}_L=-j\frac{R}{\omega L}\bar{I}=-jQ\,\bar{I}\quad\left(Q=\frac{R}{\omega L}\right)\qquad \bar{I}_C=j\omega C R\,\bar{I}=jQ\,\bar{I}\quad(Q=\omega C R)`,
        },
        {
          type: "p",
          text: r`$Q$ es el factor de mérito del circuito paralelo. Con $Q$ elevado el circuito presenta **sobrecorrientes** en las ramas $L$ y $C$. Aunque hay una similitud sorprendente con el serie, su comportamiento es muy distinto: este circuito tiene **alta impedancia en resonancia**. En las curvas características se representa la admitancia de entrada, con componentes real e imaginaria $G$ y $B$:`,
        },
        {
          type: "eq",
          tex: r`\bar{Y}=\frac{1}{R}-j\frac{1}{\omega L}+j\omega C=G+j(B_C-B_L),\qquad -B_L=\frac{1}{\omega L},\quad B_C=\omega C`,
        },
        {
          type: "p",
          text: r`La susceptancia capacitiva es positiva y la inductiva negativa, por lo que existe una frecuencia para la cual la fuente ve susceptancia total nula: por definición, la frecuencia de resonancia.`,
        },
        { type: "h3", text: "Formulación de ecuaciones" },
        {
          type: "p",
          text: r`Siguiendo el mismo procedimiento que en el serie, el factor de mérito en resonancia es`,
        },
        {
          type: "eq",
          tex: r`Q_0=\frac{R_0}{\omega_0 L}=\frac{1}{\omega_0 L\,G_0}\qquad Q_0=\omega_0 C R=\frac{\omega_0 C}{G_0}`,
        },
        {
          type: "p",
          text: r`y las ecuaciones resultan análogas. Admitancia e impedancia:`,
        },
        {
          type: "eq",
          tex: r`\bar{Y}=\frac{1}{R}-j\left(\frac{1}{\omega L}-\omega C\right)\qquad \bar{Z}=\frac{1}{\bar{Y}}=\frac{1}{\frac{1}{R}-j\left(\frac{1}{\omega L}-\omega C\right)}`,
        },
        {
          type: "p",
          text: r`Introduciendo $Q_0$ y la desintonización fraccional se obtiene la impedancia relativa $Z/Z_0$ y su parte real e imaginaria (resistencia y reactancia de entrada):`,
        },
        {
          type: "eq",
          tex: r`\frac{Z}{Z_0}=\frac{1}{\sqrt{1+(2Q_0\delta)^{2}}}\qquad \frac{R_{in}}{Z_0}=\frac{1}{1+(2Q_0\delta)^{2}}\qquad \frac{X_{in}}{Z_0}=\frac{-j\,(2Q_0\delta)}{1+(2Q_0\delta)^{2}}`,
        },
        {
          type: "p",
          text: r`La curva universal de resonancia del circuito serie es válida también para éste. Para obtener un $Q$ alto en el paralelo se necesita **baja pérdida**, lo que depende de tener un alto valor de resistencia en paralelo entre los terminales de $L$ y $C$.`,
        },
        {
          type: "link",
          href: "/simulators/loci",
          label: "Resonancia en RLC paralelo (lugares geométricos)",
          hint: "El recorrido del simulador loci estudia justamente la resonancia del RLC paralelo.",
        },
      ],
    },
    {
      id: "circuito-tanque",
      title: "Resonancia paralelo de dos ramas (circuito tanque)",
      blocks: [
        {
          type: "p",
          text: r`En la configuración práctica, la baja pérdida viene dada por la resistencia $R$ de la rama que contiene el inductor, y el alto valor de resistencia en paralelo con las ramas $(R;L)$ y $(C)$ lo da la resistencia de la carga $R_C$ conectada al circuito paralelo, denominado **tanque**. En la práctica se usa entonces un circuito de **dos ramas**: una bobina real $(R,L)$ en paralelo con un capacitor $C$.`,
        },
        {
          type: "p",
          text: r`La resistencia en serie con el inductor representa la resistencia de pérdidas del conductor con que se construye la bobina. El conjunto $L$–$C$ es un circuito de baja pérdida (tanque); el alto $Q$ lo da la alta resistencia de la carga donde se conecta.`,
        },
        {
          type: "p",
          text: r`La admitancia del circuito, con $\bar{I}_{RL}$ e $\bar{I}_C$ las corrientes de cada rama, es:`,
        },
        {
          type: "eq",
          tex: r`\bar{Y}=\frac{1}{\bar{Z}_{RL}}+\frac{1}{-jX_C}=\frac{1}{R+j\omega L}+\frac{1}{-j\frac{1}{\omega C}}`,
        },
        {
          type: "p",
          text: r`Racionalizando ambos términos:`,
        },
        {
          type: "eq",
          tex: r`\frac{1}{\bar{Z}_{RL}}=\frac{R-j\omega L}{R^{2}+(\omega L)^{2}}=\frac{R}{R^{2}+(\omega L)^{2}}-j\frac{\omega L}{R^{2}+(\omega L)^{2}}\qquad \frac{1}{-jX_C}=j\omega C`,
        },
        {
          type: "eq",
          tex: r`\bar{Y}=\frac{R}{R^{2}+(\omega L)^{2}}-j\left[\frac{\omega L}{R^{2}+(\omega L)^{2}}-\omega C\right]`,
        },
        {
          type: "p",
          text: r`La condición de resonancia (parte imaginaria nula) es:`,
        },
        {
          type: "eq",
          tex: r`\frac{\omega_0 L}{R^{2}+(\omega_0 L)^{2}}=\omega_0 C\;\Rightarrow\;R^{2}+(\omega_0 L)^{2}=\frac{L}{C}`,
        },
        {
          type: "eq",
          tex: r`\omega_0^{2}=\frac{1}{LC}-\frac{R^{2}}{L^{2}}\;\Rightarrow\;\omega_0=\sqrt{\frac{1}{LC}-\left(\frac{R}{L}\right)^{2}}`,
        },
        {
          type: "p",
          text: r`Sacando factor común $\frac{1}{LC}$ y extrayéndolo de la raíz:`,
        },
        {
          type: "eq",
          tex: r`f_0=\frac{1}{2\pi\sqrt{LC}}\sqrt{1-R^{2}\,\frac{C}{L}}`,
        },
        {
          type: "box",
          kind: "warn",
          title: "Condición de existencia",
          body: [
            {
              type: "p",
              text: r`El circuito **no resuena para cualquier condición de funcionamiento**: para que exista resonancia el término $R^{2}\frac{C}{L}$ debe ser menor que uno.`,
            },
            {
              type: "eq",
              tex: r`R^{2}\,\frac{C}{L}<1\;\Rightarrow\;R^{2}<\frac{L}{C}\;\Rightarrow\;R<\sqrt{\frac{L}{C}}`,
            },
          ],
        },
        {
          type: "p",
          text: r`Finalmente, si en la expresión general de la frecuencia se hace $R=0$, resulta la misma expresión que para un circuito RLC serie o paralelo puros.`,
        },
        {
          type: "link",
          href: "/simulators/ac",
          label: "Simulador RLC paralelo",
          hint: "Variá R, L y C y mirá cómo se desplaza la frecuencia de resonancia.",
        },
      ],
    },
    {
      id: "energia-resonante",
      title: "Energía en un circuito resonante",
      blocks: [
        {
          type: "p",
          text: r`La energía almacenada en un circuito resonante es **constante**. La energía en el campo magnético de la bobina varía de cero a un máximo y vuelve a cero cada medio ciclo, y la energía en el campo eléctrico del condensador varía de forma similar; la energía total almacenada no cambia con el tiempo. Esta relación de energía es el concepto más fundamental relacionado con la resonancia.`,
        },
        {
          type: "p",
          text: r`La frecuencia de resonancia es aquella a la que la bobina suministra energía tan rápido como el condensador la requiere durante un cuarto de ciclo, y la absorbe justo tan rápido como el condensador la descarga en el siguiente cuarto. Así el circuito externo no suministra energía a la bobina ni al condensador: sólo suministra la que cubre las pérdidas por la resistencia. La potencia reactiva es la energía transferida entre bobina y condensador dentro del circuito resonante, y el circuito externo suministra sólo potencia activa para reemplazar las pérdidas en $R$.`,
        },
        { type: "h3", text: "Energía almacenada" },
        {
          type: "p",
          text: r`Sea $i(t)=\hat{I}\,\text{sen}(\omega t)$. La tensión en el capacitor sale de $q=C\,v_C$, $i=\frac{dq}{dt}=C\frac{dv_C}{dt}$:`,
        },
        {
          type: "eq",
          tex: r`v_C(t)=\frac{1}{C}\int_0^{t} i\,dt=\frac{\hat{I}}{\omega C}\int_0^{t}\text{sen}(\omega t)\,\omega\,dt=-\frac{\hat{I}}{\omega C}\cos(\omega t)`,
        },
        {
          type: "p",
          text: r`(tomando la constante de integración nula). Las energías en la inductancia y en el capacitor son:`,
        },
        {
          type: "eq",
          tex: r`E_L=\tfrac12 L\,i^{2}=\tfrac12 L\,\hat{I}^{2}\,\text{sen}^{2}(\omega t)\qquad E_C=\tfrac12 C\,v_C^{2}=\tfrac12 C\,\frac{\hat{I}^{2}}{\omega^{2}C^{2}}\cos^{2}(\omega t)`,
        },
        {
          type: "p",
          text: r`En resonancia $\omega L=\frac{1}{\omega C}$, o sea $C=\frac{1}{\omega^{2}L}$, y entonces $E_C=\tfrac12 L\,\hat{I}^{2}\cos^{2}(\omega t)$. Por lo tanto, como $\text{sen}^2+\cos^2=1$:`,
        },
        {
          type: "eq",
          tex: r`E_T=E_L+E_C=\tfrac12 L\,\hat{I}^{2}\left[\text{sen}^{2}(\omega t)+\cos^{2}(\omega t)\right]=\tfrac12 L\,\hat{I}^{2}`,
        },
        {
          type: "p",
          text: r`La energía almacenada es constante y no depende del tiempo.`,
        },
        { type: "h3", text: "El factor de mérito en términos de energía" },
        {
          type: "p",
          text: r`La potencia disipada es $P=I^{2}R$ con $I^{2}=\frac{\hat{I}^{2}}{2}$, o sea $P=\frac{\hat{I}^{2}}{2}R$. La energía disipada por ciclo en resonancia ($T=1/f_0$) es`,
        },
        {
          type: "eq",
          tex: r`E_D=P\,T=\frac{\hat{I}^{2}}{2}\,R\,\frac{1}{f_0}`,
        },
        {
          type: "p",
          text: r`La relación entre energía almacenada y energía disipada por ciclo, multiplicada por $2\pi$:`,
        },
        {
          type: "eq",
          tex: r`\frac{E_{almacenada}}{E_{disipada\ por\ ciclo}}\cdot 2\pi=\frac{\tfrac12 L\,\hat{I}^{2}}{\tfrac12\,\hat{I}^{2}\,R\,\frac{1}{f_0}}\cdot2\pi=\frac{2\pi f_0 L}{R}=\frac{\omega_0 L}{R}=Q_0`,
        },
        {
          type: "box",
          kind: "def",
          title: "Factor de mérito (definición energética)",
          body: [
            {
              type: "eq",
              tex: r`Q_0=2\pi\,\frac{\text{Energía almacenada}}{\text{Energía disipada por ciclo}}`,
            },
          ],
        },
      ],
    },
  ],
};
