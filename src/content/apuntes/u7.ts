import type { Unit } from "./types";

export const unit: Unit = {
  slug: "unidad-7",
  n: 7,
  title: "Serie de Fourier y régimen poliarmónico",
  summary:
    "Descomposición de ondas periódicas no senoidales en serie de Fourier (formas trigonométrica, compacta y compleja) y su aplicación a redes eléctricas: cargas alineales, valor eficaz, potencias activa, reactiva, aparente y de deformación, THD y consecuencias en las instalaciones.",
  sources: [
    "UNIDAD N°7 Serie de Fourier Rev.03.pdf",
    "UNIDAD N°7 Poliarmónicas Rev. 07.pdf",
  ],
  sections: [
    {
      id: "serie-de-fourier",
      title: "Serie de Fourier y ortogonalidad",
      blocks: [
        {
          type: "p",
          text: String.raw`Usamos la serie de Fourier como herramienta matemática para analizar funciones periódicas; en nuestro caso magnitudes eléctricas como tensiones o corrientes, aunque el análisis vale para cualquier magnitud física.`,
        },
        {
          type: "box",
          kind: "thm",
          title: "Condiciones de Dirichlet",
          body: [
            {
              type: "p",
              text: String.raw`Cualquier onda, de cualquier forma, puede analizarse como suma de ondas senoidales de diferente frecuencia, siempre que cumpla con las condiciones de Dirichlet:`,
            },
            {
              type: "ol",
              items: [
                String.raw`Si es discontinua, tiene un número finito de discontinuidades en el período $T$.`,
                String.raw`Tiene un valor medio finito en el período $T$.`,
                String.raw`Tiene un número finito de máximos y mínimos, positivos y negativos, en $T$.`,
              ],
            },
          ],
        },
        {
          type: "p",
          text: String.raw`Si se cumplen, la serie de Fourier existe y puede expresarse en forma trigonométrica como:`,
        },
        {
          type: "eq",
          tex: String.raw`f(t)=\frac{a_0}{2}+a_1\cos(\omega_1 t)+a_2\cos(2\omega_1 t)+\dots+a_n\cos(n\omega_1 t)+\dots+b_1\sin(\omega_1 t)+b_2\sin(2\omega_1 t)+\dots+b_n\sin(n\omega_1 t)+\dots`,
        },
        {
          type: "p",
          text: String.raw`con $\omega_1 = 2\pi f_1 = \dfrac{2\pi}{T}$, siendo $T$ el período de la componente fundamental. Para que la serie sea útil debe **converger**: cuantos más armónicos se incluyan, más se aproxima la suma a $f(t)$. Para encontrar la serie de una $f(t)$ cualquiera hay que hallar los coeficientes $a_n$ y $b_n$.`,
        },
        { type: "h3", text: "Ortogonalidad de senos y cosenos" },
        {
          type: "p",
          text: String.raw`El método se basa en que las funciones seno y coseno forman un sistema ortogonal: el promedio de sus productos cruzados es cero. Si $m$ y $n$ son enteros y distintos:`,
        },
        {
          type: "eq",
          tex: String.raw`\int_0^{2\pi}\sin mx\,dx=0\quad;\quad\int_0^{2\pi}\cos mx\,dx=0\quad;\quad\int_0^{2\pi}\sin mx\cos nx\,dx=0`,
        },
        {
          type: "eq",
          tex: String.raw`\int_0^{2\pi}\sin mx\,\sin nx\,dx=0\quad;\quad\int_0^{2\pi}\cos mx\,\cos nx\,dx=0`,
        },
        { type: "p", text: String.raw`Y si $m$ y $n$ son enteros e iguales:` },
        {
          type: "eq",
          tex: String.raw`\int_0^{2\pi}(\sin mx)^2\,dx=\pi\qquad\text{y}\qquad\int_0^{2\pi}(\cos mx)^2\,dx=\pi`,
        },
      ],
    },
    {
      id: "coeficientes",
      title: "Cálculo de los coeficientes",
      blocks: [
        {
          type: "p",
          text: String.raw`Elijamos un coeficiente cualquiera, por ejemplo $a_3$. Con $x=\omega_1 t$, multiplicamos la serie por $\cos 3x$ y la integramos entre $0$ y $2\pi$:`,
        },
        {
          type: "eq",
          tex: String.raw`\int_0^{2\pi} f(x)\cos 3x\,dx=\int_0^{2\pi}\frac{a_0}{2}\cos 3x\,dx+a_1\!\int_0^{2\pi}\!\cos x\cos 3x\,dx+\dots+a_3\!\int_0^{2\pi}\!(\cos 3x)^2dx+\dots+b_n\!\int_0^{2\pi}\!\sin nx\cos 3x\,dx`,
        },
        {
          type: "p",
          text: String.raw`Por ortogonalidad, todas las integrales se anulan salvo la de $(\cos 3x)^2$, que vale $\pi$. Entonces:`,
        },
        {
          type: "eq",
          tex: String.raw`\int_0^{2\pi} f(x)\cos 3x\,dx=a_3\,\pi\quad\Rightarrow\quad a_3=\frac{1}{\pi}\int_0^{2\pi} f(x)\cos 3x\,dx`,
        },
        {
          type: "p",
          text: String.raw`Generalizando para cualquier orden $n$:`,
        },
        {
          type: "eq",
          tex: String.raw`a_n=\frac{1}{\pi}\int_0^{2\pi} f(x)\cos nx\,dx\qquad;\qquad b_n=\frac{1}{\pi}\int_0^{2\pi} f(x)\sin nx\,dx`,
          label: "1",
        },
        {
          type: "eq",
          tex: String.raw`f(x)=\frac{a_0}{2}+\sum_{n=1}^{\infty}\left(a_n\cos nx+b_n\sin nx\right)`,
        },
      ],
    },
    {
      id: "onda-cuadrada",
      title: "Ejemplo: onda cuadrada",
      blocks: [
        {
          type: "p",
          text: String.raw`Calculemos la serie de la onda cuadrada de amplitud $1$ que vale $+1$ entre $0$ y $\pi$ y $-1$ entre $\pi$ y $2\pi$, con $x=\omega_1 t$.`,
        },
        {
          type: "fig",
          src: "/apuntes/u7/onda-cuadrada.svg",
          alt: "Onda cuadrada de amplitud 1, valor +1 entre 0 y pi, valor -1 entre pi y 2pi, y las fórmulas de an y bn",
          caption: String.raw`Onda cuadrada $f(t)$ de amplitud $\pm 1$ en función de $\omega_1 t$.`,
        },
        { type: "h3", text: String.raw`Coeficientes $a_n$ y $a_0$` },
        {
          type: "eq",
          tex: String.raw`a_n=\frac{1}{\pi}\int_0^{\pi}(1)\cos nt\,dt+\frac{1}{\pi}\int_\pi^{2\pi}(-1)\cos nt\,dt=\frac{1}{\pi n}\left[\sin n\pi-\sin 0-\sin 2n\pi+\sin n\pi\right]=\frac{1}{\pi n}\,2\sin n\pi=0`,
        },
        {
          type: "eq",
          tex: String.raw`a_0=\frac{1}{\pi}\int_0^{\pi}dt-\frac{1}{\pi}\int_\pi^{2\pi}dt=\frac{1}{\pi}\left[\pi-0\right]-\frac{1}{\pi}\left[2\pi-\pi\right]=0`,
        },
        {
          type: "p",
          text: String.raw`Es decir $a_0=0$ y $a_n=0$ para todo $n$.`,
        },
        { type: "h3", text: String.raw`Coeficientes $b_n$` },
        {
          type: "eq",
          tex: String.raw`b_n=\frac{1}{\pi}\int_0^{\pi}\sin nt\,dt-\frac{1}{\pi}\int_\pi^{2\pi}\sin nt\,dt=\frac{1}{\pi n}\Big\{\big[-\cos nt\big]_0^{\pi}-\big[-\cos nt\big]_\pi^{2\pi}\Big\}`,
        },
        {
          type: "eq",
          tex: String.raw`b_n=\frac{1}{\pi n}\left[-2\cos n\pi+1+\cos 2n\pi\right]=\frac{2}{\pi n}\left(1-\cos n\pi\right)=\frac{2}{\pi n}\left[1-(-1)^n\right]`,
        },
        {
          type: "p",
          text: String.raw`Como $\cos 2n\pi=1$ para todo $n$ y $\cos n\pi=(-1)^n$: si $n$ es par, $b_n=0$; si $n$ es impar, $[1-(-1)]=2$ y:`,
        },
        {
          type: "eq",
          tex: String.raw`b_n=\frac{4}{\pi n}\quad\forall\, n\ \text{impar}\qquad;\qquad b_n=0\quad\forall\, n\ \text{par}`,
        },
        { type: "p", text: "Finalmente:" },
        {
          type: "eq",
          tex: String.raw`f(t)=\frac{4}{\pi}\sin t+\frac{4}{3\pi}\sin 3t+\frac{4}{5\pi}\sin 5t+\dots=\frac{4}{\pi}\left(\sin t+\frac{1}{3}\sin 3t+\frac{1}{5}\sin 5t+\dots\right)`,
          label: "2",
        },
      ],
    },
    {
      id: "simetrias",
      title: "Simetrías y límites de integración",
      blocks: [
        { type: "h3", text: "Tres clases de simetría" },
        {
          type: "box",
          kind: "def",
          body: [
            {
              type: "ul",
              items: [
                String.raw`Una función es **impar** si $f(x)=-f(-x)$.`,
                String.raw`Una función es **par** si $f(x)=f(-x)$.`,
                String.raw`Una función tiene **simetría de media onda** si el semiciclo negativo es el mismo que el positivo, pero invertido: $f(t)=-f\!\left(t+\dfrac{T}{2}\right)$, con $T$ el período de un ciclo de la fundamental.`,
              ],
            },
          ],
        },
        {
          type: "fig",
          src: "/apuntes/u7/simetria-par-impar.png",
          alt: "Gráficas de sen x (función impar) y cos x (función par)",
          caption: String.raw`$\sin x$ es impar ($f(x)=-f(-x)$) y $\cos x$ es par ($f(x)=f(-x)$).`,
        },
        {
          type: "p",
          text: String.raw`La suma de funciones impares es siempre impar y la suma de funciones pares es siempre par. La onda seno es impar y la coseno es par; ambas tienen la misma forma, de modo que ser par o impar puede depender de dónde se coloque el eje vertical.`,
        },
        { type: "h3", text: "Armónicas ausentes según la simetría" },
        {
          type: "ul",
          items: [
            String.raw`Las series que representan una función **impar** tienen solamente términos seno.`,
            String.raw`Las series que representan una función **par** tienen solamente términos coseno.`,
            String.raw`Si la función tiene **simetría de media onda** solo hay armónicos impares (tanto términos seno como coseno).`,
          ],
        },
        {
          type: "p",
          text: String.raw`Una onda suma de fundamental más segunda armónica no tiene simetría de media onda; una suma de fundamental más tercera armónica sí la tiene. En general, cualquier onda cuya serie contenga solo fundamental, 3ª, 5ª, 7ª, 9ª, etc. (órdenes impares) tiene simetría de media onda; la que contiene 2ª, 4ª, 6ª, etc. (órdenes pares) no la tiene.`,
        },
        {
          type: "box",
          kind: "thm",
          body: [
            {
              type: "p",
              text: String.raw`Cualquier onda, por compleja que sea, que tenga simetría de media onda **no contiene armónicos pares**.`,
            },
          ],
        },
        { type: "h3", text: "Límites de integración" },
        {
          type: "p",
          text: String.raw`Si la onda tiene simetría se puede ahorrar trabajo integrando sobre una parte del ciclo. Como la integración sobre un ciclo completo es correcta para cualquier función, para $a_n$ y $b_n$ se puede integrar entre $-\pi$ y $\pi$ en lugar de entre $0$ y $2\pi$. Además:`,
        },
        {
          type: "ul",
          items: [
            String.raw`Si la función es par o impar se puede integrar entre $0$ y $\pi$ y multiplicar por 2.`,
            String.raw`Si tiene simetría de media onda y además es par o impar, alcanza con integrar entre $0$ y $\pi/2$ y multiplicar por 4:`,
          ],
        },
        {
          type: "eq",
          tex: String.raw`a_n=\frac{4}{\pi}\int_0^{\pi/2} f(x)\cos nx\,dx\qquad;\qquad b_n=\frac{4}{\pi}\int_0^{\pi/2} f(x)\sin nx\,dx`,
        },
      ],
    },
    {
      id: "forma-compacta",
      title: "Serie trigonométrica en forma compacta",
      blocks: [
        {
          type: "p",
          text: String.raw`Para reducir el número de términos se combinan las componentes coseno y seno de la misma frecuencia:`,
        },
        {
          type: "eq",
          tex: String.raw`f(t)=\frac{a_0}{2}+\big[a_1\cos\omega_1 t+b_1\sin\omega_1 t\big]+\big[a_2\cos 2\omega_1 t+b_2\sin 2\omega_1 t\big]+\dots+\big[a_n\cos n\omega_1 t+b_n\sin n\omega_1 t\big]+\dots`,
        },
        {
          type: "p",
          text: String.raw`Si $f(t)$ fuera una corriente, $a_0/2$ representa la **componente de continua**, el primer corchete es la onda **fundamental** (de la misma frecuencia que la onda analizada) y los restantes corresponden a los **armónicos superiores** de frecuencias $2f_1,\,3f_1,\dots,nf_1$. Los pares $(a_n,b_n)$ son las amplitudes de las componentes coseno y seno del armónico de orden $n$.`,
        },
        {
          type: "p",
          text: String.raw`Analicemos el término general $a_n\cos n\omega_1 t+b_n\sin n\omega_1 t$ con $a_n$ y $b_n$ positivos. Una senoide es una cosenoide atrasada $\pi/2$; en el plano complejo se obtiene multiplicando la cosenoide por $-j$, por eso $b_n$ se dibuja hacia $-j$.`,
        },
        {
          type: "fig",
          src: "/apuntes/u7/fasor-an-bn-cn.png",
          alt: "Diagrama fasorial con an sobre el eje real, bn hacia abajo y la resultante Cn con ángulo fi n",
          caption: String.raw`Composición de $a_n$ y $b_n$ en el plano complejo: módulo $C_n$ y ángulo $\varphi_n$.`,
        },
        {
          type: "eq",
          tex: String.raw`C_n=\sqrt{a_n^2+b_n^2}\qquad;\qquad \tan\varphi_n=\frac{b_n}{a_n}`,
        },
        {
          type: "p",
          text: String.raw`Multiplicando y dividiendo el término por $C_n$:`,
        },
        {
          type: "eq",
          tex: String.raw`a_n\cos n\omega_1 t+b_n\sin n\omega_1 t=\sqrt{a_n^2+b_n^2}\left[\frac{a_n}{\sqrt{a_n^2+b_n^2}}\cos n\omega_1 t+\frac{b_n}{\sqrt{a_n^2+b_n^2}}\sin n\omega_1 t\right]=C_n\left[\cos\varphi_n\cos n\omega_1 t+\sin\varphi_n\sin n\omega_1 t\right]`,
        },
        { type: "p", text: "Por lo tanto la forma compacta (en cosenos) es:" },
        {
          type: "eq",
          tex: String.raw`f(t)=\frac{C_0}{2}+\sum_{n=1}^{\infty}C_n\cos\left(n\omega_1 t-\varphi_n\right)`,
          label: "A",
        },
        {
          type: "p",
          text: String.raw`Análogamente, en términos de senos, con $C_n=\sqrt{a_n^2+b_n^2}$ y $\tan\varphi_n=\dfrac{a_n}{b_n}$:`,
        },
        {
          type: "eq",
          tex: String.raw`f(t)=\frac{C_0}{2}+\sum_{n=1}^{\infty}C_n\sin\left(n\omega_1 t+\varphi_n\right)`,
        },
        { type: "h3", text: "Grados armónicos y grados fundamentales" },
        {
          type: "p",
          text: String.raw`En (A), $\varphi_n$ está en **grados de la armónica enésima**: es un desplazamiento medido en la misma escala horizontal que $n\omega_1 t$. Si en cambio se escribe`,
        },
        {
          type: "eq",
          tex: String.raw`f(t)=\frac{C_0}{2}+\sum_{n=1}^{\infty}C_n\cos\left[n\left(\omega_1 t-\frac{\varphi_n}{n}\right)\right]`,
          label: "B",
        },
        {
          type: "p",
          text: String.raw`el ángulo $\varphi_n/n$ está en **grados fundamentales**, medido sobre la escala de $\omega_1 t$. Por ejemplo, una onda de 3ª armónica desplazada $90^\circ$ de tercera armónica está desplazada solo $30^\circ$ fundamentales; una de 5ª armónica desplazada $90^\circ$ de quinta armónica, solo $18^\circ$ fundamentales. Los grados armónicos son más convenientes para calcular y los fundamentales para graficar.`,
        },
      ],
    },
    {
      id: "forma-compleja",
      title: "Serie de Fourier en forma exponencial (compleja)",
      blocks: [
        {
          type: "p",
          text: String.raw`El análisis con exponenciales es muy ventajoso porque la derivada de una exponencial es la misma función. Partimos del término de orden $n$ de la serie trigonométrica y usamos la identidad de Euler:`,
        },
        {
          type: "eq",
          tex: String.raw`\cos(n\omega_1 t)=\frac{e^{jn\omega_1 t}+e^{-jn\omega_1 t}}{2}\qquad;\qquad \sin(n\omega_1 t)=\frac{e^{jn\omega_1 t}-e^{-jn\omega_1 t}}{2j}`,
        },
        {
          type: "eq",
          tex: String.raw`a_n\cos n\omega_1 t+b_n\sin n\omega_1 t=\frac{1}{2}\left(a_n-jb_n\right)e^{jn\omega_1 t}+\frac{1}{2}\left(a_n+jb_n\right)e^{-jn\omega_1 t}=C_n e^{jn\omega_1 t}+C_{-n}e^{-jn\omega_1 t}`,
        },
        {
          type: "p",
          text: String.raw`donde se definen los coeficientes complejos`,
        },
        {
          type: "eq",
          tex: String.raw`C_n=\frac{1}{2}\left(a_n-jb_n\right)\qquad;\qquad C_{-n}=\frac{1}{2}\left(a_n+jb_n\right)=C_n^{*}`,
        },
        {
          type: "p",
          text: String.raw`$C_n$ y $C_{-n}$ son complejos conjugados. Aplicando esto a todos los términos:`,
        },
        {
          type: "eq",
          tex: String.raw`f(t)=\dots+C_{-2}e^{-j2\omega_1 t}+C_{-1}e^{-j\omega_1 t}+C_0+C_1e^{j\omega_1 t}+C_2e^{j2\omega_1 t}+\dots=\sum_{n=-\infty}^{+\infty}C_n\,e^{jn\omega_1 t}`,
        },
        {
          type: "p",
          text: String.raw`Geométricamente, la componente $a_n\cos n\omega_1 t$ es la suma de dos fasores de módulo $a_n/2$ que giran en sentidos opuestos, y $b_n\sin n\omega_1 t$ la suma de dos fasores de módulo $b_n/2$ en cuadratura, que también giran en sentidos opuestos; $C_n$ y $C_{-n}$ son sus resultantes, simétricas respecto del eje real.`,
        },
        {
          type: "p",
          text: "Los coeficientes de la serie exponencial se calculan como:",
        },
        {
          type: "eq",
          tex: String.raw`C_n=\frac{1}{2\pi}\int_0^{2\pi} f(t)\,e^{-jn\omega_1 t}\,d(\omega_1 t)`,
          label: "3",
        },
        {
          type: "p",
          text: String.raw`con $n$ entero positivo, negativo o cero, y $f(t)$ la función a expresar.`,
        },
        { type: "h3", text: "Simetrías en la serie exponencial" },
        {
          type: "p",
          text: String.raw`Valen las mismas simetrías que en la forma trigonométrica:`,
        },
        {
          type: "ul",
          items: [
            String.raw`Si la función es **impar**, todos los $C_n$ son imaginarios puros.`,
            String.raw`Si la función es **par**, todos los $C_n$ son reales puros.`,
            String.raw`Si tiene simetría de media onda, $C_n=0$ para todo $n$ par.`,
          ],
        },
        { type: "h3", text: "Ejemplo: la misma onda cuadrada" },
        {
          type: "eq",
          tex: String.raw`C_n=\frac{1}{2\pi}\int_0^{\pi}e^{-jnx}dx-\frac{1}{2\pi}\int_\pi^{2\pi}e^{-jnx}dx=\frac{1}{2\pi(-jn)}\left[e^{-jn\pi}-1-e^{-jn2\pi}+e^{-jn\pi}\right]=\frac{1}{-jn\pi}\left(e^{-jn\pi}-1\right)`,
        },
        {
          type: "p",
          text: String.raw`Si $n$ es impar, $e^{-jn\pi}=-1$ y $C_n=\dfrac{2}{jn\pi}$. Si $n$ es par, $e^{-jn\pi}=1$ y $C_n=0$. Para $n=0$ resulta $C_0=0$ (valor medio nulo). Entonces:`,
        },
        {
          type: "eq",
          tex: String.raw`f(t)=\sum_{n=-\infty}^{+\infty}\frac{2}{j\pi n}\,e^{jn\omega_1 t}=\frac{2}{j\pi}\left[\dots+\frac{1}{3}e^{-j3\omega_1 t}-e^{-j\omega_1 t}+e^{j\omega_1 t}+\frac{1}{3}e^{j3\omega_1 t}+\dots\right]\qquad(n\ \text{entero impar})`,
        },
        {
          type: "p",
          text: String.raw`Comparando con la forma trigonométrica, para la primera armónica:`,
        },
        {
          type: "eq",
          tex: String.raw`\frac{4}{\pi}\sin\omega_1 t=-\frac{2}{j\pi}e^{-j\omega_1 t}+\frac{2}{j\pi}e^{j\omega_1 t}=\frac{2}{j\pi}\left(e^{j\omega_1 t}-e^{-j\omega_1 t}\right)=\frac{4}{\pi}\cdot\frac{e^{j\omega_1 t}-e^{-j\omega_1 t}}{2j}\;\checkmark`,
        },
      ],
    },
    {
      id: "cargas-alineales",
      title: "Régimen poliarmónico: cargas alineales",
      blocks: [
        {
          type: "p",
          text: String.raw`Consideremos una fuente $u(t)$ que alimenta una carga $\underline{Z}$, con un shunt intercalado y un osciloscopio (ORC) para ver la forma de onda de la corriente $i(t)$. Hasta ahora esperábamos $i(t)=\hat{I}_1\sin(\omega_1 t-\varphi_1)$. Para que eso ocurra deben cumplirse dos premisas:`,
        },
        {
          type: "ol",
          items: [
            String.raw`la excitación debe ser senoidal: $u(t)=\hat{U}_1\sin\omega_1 t$; y`,
            String.raw`la carga debe ser una impedancia **lineal**, de parámetros $R$, $L$, $C$ invariables.`,
          ],
        },
        {
          type: "p",
          text: String.raw`Si no se cumple alguna de las dos, la corriente no tendrá la forma esperada. Como las empresas proveedoras deben garantizar una tensión senoidal, partimos de la premisa A. Con carga lineal (por ejemplo $\underline{Z}=f(R;L)$) la corriente es senoidal, desfasada un ángulo $\varphi_1$ impuesto por la carga.`,
        },
        {
          type: "p",
          text: String.raw`Si en cambio la excitación es senoidal y la carga es **alineal** (por ejemplo, un transformador en vacío), la corriente se deforma. Pero tanto $u(t)$ como $i(t)$, aun deformada, siguen siendo **funciones periódicas**.`,
        },
        {
          type: "fig",
          src: "/apuntes/u7/carga-alineal-vacio.png",
          alt: "Circuito con fuente senoidal, shunt y transformador en vacío, con la oscilografía de tensión senoidal y corriente deformada",
          caption: String.raw`Transformador en vacío: la tensión es senoidal y la corriente, deformada.`,
        },
        {
          type: "p",
          text: String.raw`Hay otros ejemplos en que, aun con carga lineal, la corriente no es senoidal porque sobre $R_C$ se aplica una tensión no senoidal: la corriente sobre la resistencia de carga de un rectificador de media onda, de onda completa o trifásico de media onda.`,
        },
        {
          type: "fig",
          src: "/apuntes/u7/rectificadores.png",
          alt: "Rectificador de media onda y de onda completa con la forma de onda de la corriente sobre la resistencia de carga",
          caption: String.raw`Corriente sobre $R_C$ en rectificadores de media onda y de onda completa.`,
        },
        {
          type: "box",
          kind: "note",
          body: [
            {
              type: "p",
              text: String.raw`Si a una carga **lineal** se le aplica una tensión **no senoidal pero periódica**, se obtiene una corriente no senoidal, también periódica. Ese caso se estudia más adelante.`,
            },
          ],
        },
        {
          type: "fig",
          src: "/apuntes/u7/captura-analizador.png",
          alt: "Captura de un analizador de red con formas de onda de tensiones y corrientes deformadas en un sistema trifásico",
          caption:
            "Formas de onda de tensiones y corrientes capturadas con un analizador de red.",
        },
        { type: "h3", text: "Preguntas que surgen" },
        {
          type: "ol",
          items: [
            "¿Qué tipo de cargas son?",
            "¿Cuándo aparecieron?",
            "¿Por qué tienen esta característica?",
            "¿Cómo las vamos a estudiar y medir?",
            "¿Qué consecuencias provocan en las instalaciones eléctricas y su equipamiento?",
          ],
        },
        {
          type: "p",
          text: String.raw`**Qué y cuándo.** Las cargas alineales aparecieron con el aumento progresivo de la electrónica de potencia, a partir de 1980 en Estados Unidos y poco después en nuestro país: computadoras, scanners, impresoras, unidades de discos, UPS, arrancadores suaves, rectificadores, centros informáticos, iluminación fluorescente, lámparas de descarga y hoy iluminación led. A esto se suma la característica de magnetización de los núcleos ferromagnéticos.`,
        },
        {
          type: "p",
          text: String.raw`**Por qué.** La onda de corriente se deforma por el modo de trabajo de estas cargas: los componentes de electrónica de potencia trabajan en modo **interrupción**, con dos estados, conducción y bloqueo, como en los ejemplos de rectificación y rectificación controlada.`,
        },
        {
          type: "p",
          text: String.raw`**Cómo estudiarlas.** Aunque no sea senoidal, la corriente es periódica con $T=20\ \mathrm{ms}$: $f(t)=f(t+T)$. Se recurre al desarrollo en serie de Fourier, que existe si se cumplen las condiciones de Dirichlet:`,
        },
        {
          type: "eq",
          tex: String.raw`i(t)=\frac{a_0}{2}+\sum_{n=1}^{\infty}\left(A_n\cos n\omega_1 t+B_n\sin n\omega_1 t\right)`,
        },
        {
          type: "p",
          text: String.raw`Se trata de reconstruir la serie obteniendo los coeficientes $A_n$ y $B_n$ de todo el espectro de frecuencias presentes. En la práctica se usan **analizadores de redes**, que capturan la forma de onda y registran en todo momento amplitud y fase de cada armónica. No todas las funciones tienen todos los armónicos: dependen de su simetría.`,
        },
        {
          type: "ul",
          items: [
            String.raw`Función par, $f(t)=f(-t)$: solo términos coseno, $B_n=0\ \forall n$.`,
            String.raw`Función impar, $f(t)=-f(-t)$: solo términos seno, $A_n=0\ \forall n$.`,
            String.raw`Simetría de media onda, $f(t)=-f\!\left(t+\tfrac{T}{2}\right)$: solo armónicos impares (tanto seno como coseno).`,
            String.raw`Simetría de media onda e impar: solo términos seno y además $B_n=0$ para $n$ par.`,
          ],
        },
      ],
    },
    {
      id: "trifasica-con-neutro",
      title: "Carga alineal en una red trifásica con neutro",
      blocks: [
        {
          type: "p",
          text: String.raw`Sea una carga alineal idéntica entre cada fase y neutro, $\underline{Z}_{AL(R)}=\underline{Z}_{AL(S)}=\underline{Z}_{AL(T)}$, alimentada por un sistema de generación perfecto:`,
        },
        {
          type: "eq",
          tex: String.raw`u_R(t)=\hat{U}_{1R}\sin\omega_1 t\quad;\quad u_S(t)=\hat{U}_{1S}\sin(\omega_1 t-120^\circ)\quad;\quad u_T(t)=\hat{U}_{1T}\sin(\omega_1 t-240^\circ)`,
        },
        {
          type: "p",
          text: String.raw`Supongamos que en la fase R la composición armónica de la corriente es:`,
        },
        {
          type: "eq",
          tex: String.raw`i_R(t)=\hat{I}_{1R}\cos\omega_1 t+\hat{I}_{2R}\cos 2\omega_1 t+\hat{I}_{3R}\cos 3\omega_1 t+\hat{I}_{9R}\cos 9\omega_1 t`,
        },
        {
          type: "p",
          text: String.raw`Al ser las impedancias iguales, en S y T las corrientes tienen las mismas amplitudes pero con $\omega_1 t$ retrasado $120^\circ$ y $240^\circ$ en cada término:`,
        },
        {
          type: "eq",
          tex: String.raw`i_S(t)=\hat{I}_{1S}\cos(\omega_1 t-120^\circ)+\hat{I}_{2S}\cos 2(\omega_1 t-120^\circ)+\hat{I}_{3S}\cos 3(\omega_1 t-120^\circ)+\hat{I}_{9S}\cos 9(\omega_1 t-120^\circ)`,
        },
        {
          type: "eq",
          tex: String.raw`i_T(t)=\hat{I}_{1T}\cos(\omega_1 t-240^\circ)+\hat{I}_{2T}\cos 2(\omega_1 t-240^\circ)+\hat{I}_{3T}\cos 3(\omega_1 t-240^\circ)+\hat{I}_{9T}\cos 9(\omega_1 t-240^\circ)`,
        },
        {
          type: "p",
          text: String.raw`Representemos vectorialmente, en $t=0$, cada armónico de las tres fases.`,
        },
        {
          type: "fig",
          src: "/apuntes/u7/armonicos-trifasica.png",
          alt: "Circuito trifásico con neutro y carga alineal, y diagramas fasoriales de los armónicos de orden 1, 2, 3 y 9 en las fases R, S y T",
          caption: String.raw`Fasores de los armónicos $n=1,2,3,9$ en $t=0$: los de orden 3 y 9 quedan en fase en las tres fases.`,
        },
        {
          type: "p",
          text: String.raw`Para $n=1$ y $n=2$ las amplitudes (o valores eficaces) son iguales y están desfasadas $120^\circ$, de modo que su suma vectorial es nula:`,
        },
        {
          type: "eq",
          tex: String.raw`\underline{I}_{1R}+\underline{I}_{1S}+\underline{I}_{1T}=0\qquad;\qquad \underline{I}_{2R}+\underline{I}_{2T}+\underline{I}_{2S}=0`,
        },
        {
          type: "p",
          text: String.raw`Un observador parado sobre el eje real ve pasar los máximos de los fasores en la secuencia R, S, T: **secuencia directa**. Para que el mismo observador vea la misma secuencia R, S, T con los fasores del segundo armónico, el sentido de giro de la pulsación debe ser antihorario: **secuencia inversa**.`,
        },
        {
          type: "p",
          text: String.raw`Para el tercer armónico, al multiplicarse por tres los ángulos de $120^\circ$ y $240^\circ$:`,
        },
        {
          type: "eq",
          tex: String.raw`i_{R3}(t)=\hat{I}_{3R}\cos 3\omega_1 t\quad;\quad i_{S3}(t)=\hat{I}_{3S}\cos 3(\omega_1 t-120^\circ)\quad;\quad i_{T3}(t)=\hat{I}_{3T}\cos 3(\omega_1 t-240^\circ)`,
        },
        {
          type: "p",
          text: String.raw`En $t=0$ resulta $\cos 3(-120^\circ)=\cos 3(-240^\circ)=\cos 0^\circ$: los tres fasores quedan en fase, y la suma es algebraica:`,
        },
        {
          type: "eq",
          tex: String.raw`\underline{I}_{3R}+\underline{I}_{3S}+\underline{I}_{3T}=3\,\underline{I}_3`,
        },
        {
          type: "p",
          text: String.raw`(si las tres amplitudes son iguales, tres veces el tercer armónico de una fase). Estos armónicos son de **secuencia homopolar** o **secuencia cero**. Lo mismo vale para el 9º: $\underline{I}_{9R}+\underline{I}_{9S}+\underline{I}_{9T}=3\,\underline{I}_9$, y en general para todos los órdenes múltiplos de tres.`,
        },
        {
          type: "table",
          head: ["Secuencia", "Orden $n$ del armónico"],
          rows: [
            ["Directa", "1, 4, 7, 10, 13, 16, 19, ..."],
            ["Inversa", "2, 5, 8, 11, 14, 17, 20, ..."],
            ["Homopolar", "3, 6, 9, 12, 15, 18, 21, ..."],
          ],
        },
        { type: "h3", text: "Corriente por el neutro y valores eficaces" },
        {
          type: "p",
          text: String.raw`Si una pinza amperométrica mide todos los armónicos, ¿qué indica en R, S, T o N? Por la primera ley de Kirchhoff en el nodo $0'$:`,
        },
        {
          type: "eq",
          tex: String.raw`i_N(t)=i_R(t)+i_S(t)+i_T(t)=3\hat{I}_3\cos 3\omega_1 t+3\hat{I}_9\cos 9\omega_1 t`,
        },
        {
          type: "p",
          text: String.raw`El instrumento mide el valor eficaz de $i_N(t)$: $I_N^2=\dfrac{1}{T}\displaystyle\int_0^T i_N^2(t)\,dt$. Al desarrollar el cuadrado aparece un término cruzado cuya integral es nula, porque el valor medio del producto de senoides de distinta frecuencia es cero en $T$. Quedan dos integrales:`,
        },
        {
          type: "eq",
          tex: String.raw`I_N^2=\frac{1}{T}\int_0^T\left(3\hat{I}_3\right)^2\cos^2 3\omega_1 t\,dt+\frac{1}{T}\int_0^T\left(3\hat{I}_9\right)^2\cos^2 9\omega_1 t\,dt=\left(\frac{3\hat{I}_3}{\sqrt{2}}\right)^2+\left(\frac{3\hat{I}_9}{\sqrt{2}}\right)^2`,
        },
        {
          type: "p",
          text: String.raw`En general, con una impedancia alineal idéntica en cada fase, la corriente eficaz por el neutro es:`,
        },
        {
          type: "eq",
          tex: String.raw`I_{N\,\mathrm{RMS}}=3\sqrt{\sum_{k=0}^{\infty}\left(\frac{\hat{I}_{(6k+3)}}{\sqrt{2}}\right)^2}`,
        },
        {
          type: "p",
          text: String.raw`Los valores eficaces en las fases R, S y T son iguales entre sí:`,
        },
        {
          type: "eq",
          tex: String.raw`I_R=I_S=I_T=\sqrt{\left(\frac{\hat{I}_1}{\sqrt{2}}\right)^2+\left(\frac{\hat{I}_2}{\sqrt{2}}\right)^2+\left(\frac{\hat{I}_3}{\sqrt{2}}\right)^2+\left(\frac{\hat{I}_9}{\sqrt{2}}\right)^2}\ \Rightarrow\ I_{\mathrm{FASE\,RMS}}=\sqrt{\sum_{n=1}^{\infty}\left(\frac{\hat{I}_n}{\sqrt{2}}\right)^2}`,
        },
        {
          type: "box",
          kind: "warn",
          body: [
            {
              type: "p",
              text: String.raw`En una instalación con cargas alineales, aun con cargas equilibradas, la corriente de neutro puede ser mayor que las de fase, porque los armónicos de orden múltiplo de 3 se suman algebraicamente en el neutro.`,
            },
          ],
        },
        {
          type: "link",
          href: "/simulators/three-phase",
          label: "Simulador trifásico RST",
          hint: "Sistema trifásico, secuencias y corriente de neutro.",
        },
      ],
    },
    {
      id: "potencia-fuente-senoidal",
      title: "Potencias con tensión senoidal y corriente deformada",
      blocks: [
        {
          type: "p",
          text: String.raw`Para la potencia media o activa, en la fase R con $u_R(t)=\hat{U}_{1R}\sin\omega_1 t$ y la corriente $i_R(t)$ del apartado anterior, $p(t)=u(t)\,i(t)$ y $P=\dfrac{1}{T}\displaystyle\int_0^T p(t)\,dt$. Al distribuir el producto, todas las integrales son nulas salvo la del término fundamental, por ser productos de senoides de distinta frecuencia:`,
        },
        {
          type: "eq",
          tex: String.raw`P_1=U_{1R}\,I_{1R}\cos\varphi_{1R}\qquad\text{con}\quad U_{1R}=\frac{\hat{U}_{1R}}{\sqrt{2}},\ \ I_{1R}=\frac{\hat{I}_{1R}}{\sqrt{2}}`,
        },
        {
          type: "p",
          text: String.raw`Análogamente, la reactiva es $Q_1=U_{1R}I_{1R}\sin\varphi_{1R}$. La potencia aparente por fase es el producto de los valores eficaces de tensión aplicada y corriente:`,
        },
        {
          type: "eq",
          tex: String.raw`S=U_{\mathrm{RMS}}\,I_{\mathrm{RMS}}=\frac{\hat{U}_{1R}}{\sqrt{2}}\sqrt{\left(\frac{\hat{I}_{1R}}{\sqrt{2}}\right)^2+\left(\frac{\hat{I}_{2R}}{\sqrt{2}}\right)^2+\left(\frac{\hat{I}_{3R}}{\sqrt{2}}\right)^2+\left(\frac{\hat{I}_{9R}}{\sqrt{2}}\right)^2}`,
        },
        {
          type: "p",
          text: String.raw`y en general, para cualquier composición armónica con excitación senoidal:`,
        },
        {
          type: "eq",
          tex: String.raw`S=U_{1R}\sqrt{\sum_{k=1}^{\infty}\left(\frac{\hat{I}_k}{\sqrt{2}}\right)^2}`,
        },
        {
          type: "p",
          text: String.raw`Una carga alineal impacta en la potencia aparente, que está directamente relacionada con el dimensionamiento de los conductores. Y ya no se cumple $S^2=P^2+Q^2$: hay que agregar un término $D$.`,
        },
        {
          type: "box",
          kind: "def",
          title: "Potencia de deformación",
          body: [
            {
              type: "p",
              text: String.raw`La **potencia de deformación** $D$ tiene en cuenta los armónicos superiores de la corriente y caracteriza el grado de diferencia entre la onda de tensión (aquí senoidal pura) y la de corriente deformada:`,
            },
            {
              type: "eq",
              tex: String.raw`S^2=P^2+Q^2+D^2\qquad\Rightarrow\qquad D=\sqrt{S^2-P^2-Q^2}\quad[\mathrm{VAD}]`,
            },
            {
              type: "p",
              text: String.raw`Si $D=0$, la carga conectada es lineal.`,
            },
          ],
        },
      ],
    },
    {
      id: "circuitos-lineales-poliarmonicos",
      title: "Circuitos lineales con tensión poliarmónica",
      blocks: [
        {
          type: "p",
          text: String.raw`Estudiemos ahora una excitación poliarmónica aplicada sobre una impedancia lineal $\underline{Z}=f(R;L;C)$. Hasta aquí la excitación era $u(t)=\hat{U}_1\sin(\omega_1 t+\varphi_{V1})$. Si se aplica una tensión no senoidal (por ejemplo una onda cuadrada) se establece una corriente poliarmónica. Se procede así:`,
        },
        {
          type: "ol",
          items: [
            String.raw`Se descompone $u(t)$ en serie de Fourier como suma de senoides de distinta frecuencia.`,
            String.raw`Se calcula la respuesta del circuito a cada componente armónica de la excitación.`,
            String.raw`Por **superposición**, $i(t)$ es la suma algebraica de las respuestas a cada excitación que compone $u(t)$.`,
          ],
        },
        {
          type: "eq",
          tex: String.raw`u(t)=U_0+\hat{U}_1\sin(\omega_1 t+\varphi_{1V})+\hat{U}_2\sin(2\omega_1 t+\varphi_{2V})+\dots+\hat{U}_n\sin(n\omega_1 t+\varphi_{nV})=u_0+u_1(t)+\dots+u_n(t)`,
        },
        {
          type: "p",
          text: String.raw`La fuente no senoidal equivale a una fuente de continua $U_0$ en serie con fuentes senoidales de las frecuencias presentes. Como la impedancia es lineal, hay una respuesta parcial para cada una:`,
        },
        {
          type: "eq",
          tex: String.raw`i(t)=I_0+\hat{I}_1\sin(\omega_1 t-\varphi_{1i})+\hat{I}_2\sin(2\omega_1 t-\varphi_{2i})+\dots+\hat{I}_n\sin(n\omega_1 t-\varphi_{ni})`,
        },
        {
          type: "p",
          text: String.raw`Para resolver cada circuito se tiene en cuenta cómo se comporta la carga con la frecuencia de cada excitación:`,
        },
        {
          type: "eq",
          tex: String.raw`\underline{Z}_n=R_n+j\left(X_{Ln}-X_{Cn}\right)\qquad\text{con}\quad X_{Ln}=n\,X_{L1}=n\omega_1 L\quad\text{y}\quad X_{Cn}=\frac{X_{C1}}{n}=\frac{1}{n\omega_1 C}`,
        },
        {
          type: "p",
          text: String.raw`Se considera $R_n\cong R$: aunque la resistencia aumenta con la frecuencia por efecto pelicular, se la toma aproximadamente constante para frecuencias no muy altas. Para continua ($n=0$) el inductor es un cortocircuito y el capacitor un circuito abierto.`,
        },
        {
          type: "box",
          kind: "warn",
          body: [
            {
              type: "p",
              text: String.raw`La suma $i(t)=i_0+i_1(t)+\dots+i_n(t)$ debe hacerse **en el dominio del tiempo**: no pueden sumarse fasorialmente porque corresponden a distintas frecuencias, es decir, cada fasor gira a una velocidad angular distinta.`,
            },
          ],
        },
        {
          type: "link",
          href: "/labs/poliarmonicas/simulator",
          label: "Simulador de poliarmónicas",
          hint: "Descomponé una onda en armónicos y mirá la respuesta de la carga.",
        },
      ],
    },
    {
      id: "potencias-poliarmonicas",
      title: "Potencias en corrientes poliarmónicas",
      blocks: [
        {
          type: "p",
          text: String.raw`Dada la excitación poliarmónica $u(t)=\sum_{n=0}^{\infty}\hat{U}_n\sin(n\omega_1 t+\varphi_{Vn})$, circula una corriente $i(t)=\sum_{n=0}^{\infty}\hat{I}_n\sin(n\omega_1 t+\varphi_{Vn}-\varphi_{in})$. La potencia activa es $P=\dfrac{1}{T}\displaystyle\int_0^T u(t)\,i(t)\,dt$. Como el valor medio de los productos de senoides de distinta frecuencia es cero, solo sobreviven los productos de armónicos del mismo orden:`,
        },
        {
          type: "eq",
          tex: String.raw`P=U_0I_0+\sum_{n=1}^{\infty}\frac{\hat{U}_n\hat{I}_n}{2}\cos\varphi_n=\sum_{n=0}^{\infty}U_nI_n\cos\varphi_n=\sum_{n=0}^{\infty}P_n`,
        },
        {
          type: "p",
          text: String.raw`con $\varphi_n=\varphi_{Vn}-\varphi_{in}$ el desfasaje del armónico $n$. Es decir, la potencia activa de una corriente poliarmónica es la suma de las potencias activas de los armónicos presentes. De forma análoga se define la reactiva:`,
        },
        {
          type: "eq",
          tex: String.raw`Q=\sum_{n=1}^{\infty}\frac{\hat{U}_n\hat{I}_n}{2}\sin\varphi_n=\sum_{n=1}^{\infty}U_nI_n\sin\varphi_n=\sum_{n=1}^{\infty}Q_n`,
        },
        {
          type: "p",
          text: String.raw`La suma parte de $n=1$ porque no puede existir potencia reactiva en la componente de continua. Por analogía con el régimen senoidal, la potencia aparente es:`,
        },
        {
          type: "eq",
          tex: String.raw`S=U_{ef}\,I_{ef}=\sqrt{\sum_{n=0}^{\infty}U_n^2}\;\sqrt{\sum_{n=0}^{\infty}I_n^2}`,
        },
        {
          type: "p",
          text: String.raw`La potencia activa es siempre menor que la aparente, salvo que la carga sea resistiva pura, en cuyo caso $S=P$. En corrientes no senoidales:`,
        },
        {
          type: "eq",
          tex: String.raw`S^2=P^2+Q^2+D^2\qquad\Rightarrow\qquad D=\sqrt{S^2-P^2-Q^2}`,
        },
        {
          type: "p",
          text: String.raw`La potencia de deformación o distorsión se interpreta como la puesta en juego para alterar la forma de la señal de respuesta respecto de la excitación. Gráficamente es una tercera dimensión del diagrama de potencias en régimen poliarmónico.`,
        },
        {
          type: "fig",
          src: "/apuntes/u7/tetraedro-potencias.svg",
          alt: "Diagrama tridimensional de potencias con los ejes P, Q y D y la potencia aparente S como diagonal",
          caption: String.raw`Diagrama de potencias poliarmónico: $S$ es la diagonal del paralelepípedo de aristas $P$, $Q$ y $D$.`,
        },
        {
          type: "p",
          text: String.raw`Para que $D$ sea nula, las formas de onda de tensión y corriente no deben diferir entre sí; circuitalmente, la carga debe ser resistiva pura. Por analogía con el régimen senoidal se define el **factor de potencia**:`,
        },
        {
          type: "eq",
          tex: String.raw`\lambda=\frac{P}{S}`,
        },
        {
          type: "p",
          text: String.raw`como relación entre la potencia activa y la aparente calculada.`,
        },
      ],
    },
    {
      id: "conductores-y-rectificadores",
      title: "Consecuencias en conductores, rectificadores y UPS",
      blocks: [
        {
          type: "p",
          text: String.raw`Antes, el diseño de una instalación eléctrica (por ejemplo la elección de conductores) suponía cargas lineales. Con el crecimiento del equipamiento electrónico cambió el concepto de diseño de las redes, internas y externas, y es muy importante cuantificar el peso de las cargas alineales frente a las lineales.`,
        },
        { type: "h3", text: "En los conductores" },
        {
          type: "p",
          text: String.raw`En los alimentadores hay que tener especial cuidado con el dimensionamiento del **neutro** en instalaciones con alto contenido de armónicos, aun con cargas equilibradas: puede sobrecalentarse, sobre todo ante fuerte presencia de 3º armónico. Los fabricantes de conductores (y la reglamentación de la AEA) dan resistencia y reactancia para $f_1=50\ \mathrm{Hz}$ y la temperatura máxima admisible en servicio continuo, es decir, para cargas lineales. Ambos parámetros aumentan con la frecuencia.`,
        },
        {
          type: "p",
          text: String.raw`La resistencia crece por **efecto pelicular**. En continua, con densidad de corriente uniforme, $R=\dfrac{\rho L}{S}$; en alterna, $R=\xi\,\dfrac{\rho L}{S}$, donde la densidad aumenta hacia la periferia y disminuye en el centro del conductor. Esto ocurre porque los hilos del centro concatenan más flujo alterno que los de la periferia, y por lo tanto sufren mayor fuerza contraelectromotriz. A mayor frecuencia el flujo es mayor y el efecto crece: la sección efectiva disminuye, aumenta la densidad de corriente en la periferia, aumentan los choques de los electrones libres con los iones de la estructura, crece la agitación térmica y con ella $\rho$.`,
        },
        {
          type: "table",
          head: ["$f$ [Hz]", "Orden $n$", "$\\lambda$", "$\\xi$"],
          rows: [
            ["50", "1", "0,676", "1"],
            ["100", "2", "0,956", "1"],
            ["150", "3", "1,17", "1,02"],
            ["200", "4", "1,35", "1,05"],
            ["450", "9", "2", "1,18"],
            ["750", "15", "2,61", "1,4"],
            ["1050", "21", "3", "1,55"],
          ],
          caption: String.raw`Variación de $\xi$ con la frecuencia, para un conductor de cobre de $S=100\ \mathrm{mm^2}$, con $\lambda=d\sqrt{\gamma\mu}\sqrt{f}$ ($\gamma$: conductividad, $\mu$: permeabilidad magnética, $d$: diámetro) y $\sqrt{\gamma\mu}=0{,}0846$.`,
        },
        {
          type: "fig",
          src: "/apuntes/u7/efecto-pelicular.svg",
          alt: "Gráfica del factor xi en función del parámetro lambda, creciente, con xi=1,18 en lambda=2 y xi=1,55 en lambda=3",
          caption: String.raw`Factor $\xi$ en función de $\lambda$.`,
        },
        {
          type: "p",
          text: String.raw`Además, por el **efecto proximidad** dos conductores cercanos se influyen mutuamente en la distribución de la corriente en su sección (distinto según la corriente circule en el mismo sentido o en sentido opuesto). La reactancia también crece con la frecuencia: $X_{Ln}=nX_{L1}=n\omega_1 L=2\pi n f_1 L$. Con la caída de tensión porcentual`,
        },
        {
          type: "eq",
          tex: String.raw`\Delta u\% =\frac{k\,l\,I}{U_n}\left(R\cos\varphi+X\sin\varphi\right)\cdot 100\%`,
        },
        {
          type: "p",
          text: String.raw`y $R\uparrow$, $X\uparrow$, aumenta la caída de tensión en los conductores; por ejemplo, en un centro informático $\Delta u\%$ aumenta entre 3 y 4 veces.`,
        },
        { type: "h3", text: "En rectificadores y UPS" },
        {
          type: "p",
          text: String.raw`Son fuente de generación de armónicos que inyectan en la red principalmente los de orden 5º (250 Hz) y 7º (350 Hz). Del análisis de Fourier, para un rectificador de $p$ pulsos los armónicos presentes son de orden:`,
        },
        {
          type: "eq",
          tex: String.raw`n=k\,p\pm 1\qquad\text{con}\quad p\neq 1,\ \ k=1,2,3,\dots`,
        },
        {
          type: "table",
          head: ["Pulsos $p$", "Armónicos", "THD", "FP"],
          rows: [
            [
              "6",
              "h5, h7, h11, h13, h17, h19, ...",
              "$\\le 30\\%$",
              "$\\ge 0{,}82$",
            ],
            ["12", "h11, h13, h23, h25, ...", "$\\le 11\\%$", "$\\ge 0{,}85$"],
            ["24", "h23, h25, ...", "$\\le 4\\%$", "$\\ge 0{,}85$"],
          ],
        },
        {
          type: "p",
          text: String.raw`El más usado es el hexafásico, con $H_1=95\%$, $H_5=25\%$, $H_7=14\%$, $H_{11}=9\%$, $H_{13}=8\%$ y $H_{17}=6\%$: la 5ª y 7ª son las de mayor peso.`,
        },
        {
          type: "p",
          text: String.raw`Los armónicos de secuencia directa crean campos que rotan en el mismo sentido que la fundamental; los de secuencia inversa, en sentido opuesto; los de secuencia cero (homopolar) no crean campos rotantes. Por eso el 5º armónico, de secuencia negativa, tiende a girar el rotor de un motor en sentido contrario al normal, incrementando la corriente y sobrecalentando los bobinados. Además, los pulsos de conmutación de los tiristores provocan perturbaciones, del orden de algunos kHz, que se propagan a la red externa e interfieren con otros usuarios de baja tensión, pudiendo afectar equipamiento audiovisual y contadores electrónicos. Hoy se exige que para UPS de más de 100 kVA el rectificador sea de $p=12$ pulsos.`,
        },
      ],
    },
    {
      id: "transformadores-generadores-capacitores",
      title: "Transformadores, grupos electrógenos, motores y capacitores",
      blocks: [
        { type: "h3", text: "Transformadores" },
        {
          type: "p",
          text: String.raw`Los transformadores de distribución, en especial los conectados a cargas alineales en edificios comerciales y oficinas, suelen tener gran parte de su potencia afectada a este tipo de cargas. Normalmente son de conexión $\Delta Y$ (primario en triángulo, secundario en estrella). Las cargas monofásicas alineales producen armónicos de orden 3º y múltiplos, que se suman algebraicamente en el neutro; esa corriente se refleja en el primario, circula por él y lo sobrecalienta. Además, las pérdidas por histéresis dependen de la frecuencia y las de Foucault del cuadrado de la frecuencia: aumentan considerablemente las pérdidas en hierro y cobre, con sobrecalentamiento y falla aun sin trabajar a plena carga.`,
        },
        {
          type: "p",
          text: String.raw`La potencia de diseño se establece para una corriente de fase de 50 Hz; una corriente armónica de mayor frecuencia produce más calentamiento para la misma corriente. Por eso se debe **desclasificar** el transformador, afectando su potencia nominal $S_{NT}$ por un factor de reducción:`,
        },
        {
          type: "eq",
          tex: String.raw`\mathrm{THDF}=\frac{\sqrt{2}\;I_{RMS}\ (\text{corriente eficaz promedio})}{\hat{I}\ (\text{corriente instantánea pico de la fase promedio})}\qquad 0\le \mathrm{THDF}\le 1`,
        },
        {
          type: "p",
          text: String.raw`Normalmente resulta entre 0,5 y 0,9; con carga senoidal pura, $\mathrm{THDF}=1$. Se miden la corriente eficaz y la corriente pico en cada fase, se promedian ambas y se aplica la fórmula para obtener el porcentaje de $S_{NT}$ a no exceder.`,
        },
        { type: "h3", text: "Grupos electrógenos y motores" },
        {
          type: "p",
          text: String.raw`En los grupos electrógenos la problemática es idéntica: un grupo que alimenta una carga no lineal de un centro informático debe calcularse para 1,5 a 1,9 veces la potencia informática a alimentar en emergencia. El regulador automático de tensión (R.A.T.) y el control de velocidad suelen basarse en detectar el cruce por cero de la onda a 50 Hz; con armónicos la medición no es precisa y resulta inestabilidad en la velocidad y el control de frecuencia. Los armónicos de secuencia inversa producen campos giratorios opuestos al de la fundamental, lo que se traduce en corrientes armónicas en el inductor del generador (o en el rotor, en un motor) y en vibraciones y ruido anormal. Motores y generadores aumentan sus pérdidas por histéresis y Foucault, igual que el transformador. En la práctica, si el $\mathrm{THD}_I$ supera el 20% de la corriente del generador, éste se debe desclasificar.`,
        },
        { type: "h3", text: "Bancos de capacitores" },
        {
          type: "p",
          text: String.raw`Con cargas alineales circulan corrientes armónicas por la red, que se desvían hacia el banco de capacitores porque su impedancia disminuye con la frecuencia: $I_C=\dfrac{U}{X_C}=U\omega C$. Para una armónica de orden $k$, $\omega_k=2\pi f_k=2\pi f_1 k$, y:`,
        },
        {
          type: "eq",
          tex: String.raw`I_{Ck}=U\,C\,2\pi f_1\,k`,
        },
        {
          type: "p",
          text: String.raw`La corriente crece con el orden del armónico: el banco se comporta como un **sumidero de corrientes armónicas de orden superior**, con sobrecalentamiento y envejecimiento prematuro. Medir la tensión en bornes nada dice del sobrecalentamiento; medir corrientes permite conocer el recorrido de los armónicos. Además, para cierta frecuencia de armónica puede haber **resonancia** del banco $C$ con la inductancia $L$ equivalente de la fuente (transformador) en paralelo; en ese caso la corriente de ese orden se amplifica notablemente y puede destruir el banco.`,
        },
        {
          type: "p",
          text: String.raw`Límites a respetar: $U_{\max}\le 1{,}1\,U_N$; en el banco $I_{\max}\le 1{,}3\,I_N$; y distorsión total armónica de tensión $\mathrm{THD}_{U\max}\le 8\%$. En redes con alto contenido de armónicos se deben elegir capacitores de dieléctrico reforzado, que soporten en forma continua $I_{\max}=1{,}7\,I_N$.`,
        },
        {
          type: "link",
          href: "/simulators/ac",
          label: "Simulador RLC (resonancia)",
          hint: "Resonancia de un circuito LC y respuesta en frecuencia.",
        },
      ],
    },
    {
      id: "polucion-y-medicion",
      title: "Polución armónica, THD y medición",
      blocks: [
        {
          type: "p",
          text: String.raw`Las corrientes con alto contenido de armónicos circulan por la instalación eléctrica (I.E.) y, aun conectadas a una fuente senoidal pura, la distorsionan, transformándola en una onda deformada no senoidal. Esta perturbación introducida a la red de distribución se llama **polución**. Su impacto depende de la magnitud de la potencia electrónica respecto de la disponible en el **PCC** (punto común de conexión). Las perturbaciones provienen tanto de la red externa como de las propias cargas: si hablamos de polución en la red externa, en la red interna hablamos de **autopolución**. En la red externa, la corriente armónica de la I.E. interna provoca en la fuente principal una tensión armónica residual que se suma al suministro, aplanando los extremos de la onda senoidal; son las propias cargas generadoras de armónicos las que sufren las consecuencias, caso típico las computadoras.`,
        },
        { type: "h3", text: "Distorsión armónica total" },
        {
          type: "p",
          text: String.raw`Para cuantificar el grado de polución hay que medir el verdadero valor eficaz de $U_{rms}$ e $I_{rms}$ y determinar la distorsión total armónica en tensión y en corriente. Para una corriente:`,
        },
        {
          type: "eq",
          tex: String.raw`\mathrm{THD}_I\%=\frac{\sqrt{\left(\dfrac{\hat{I}_2}{\sqrt{2}}\right)^2+\left(\dfrac{\hat{I}_3}{\sqrt{2}}\right)^2+\dots+\left(\dfrac{\hat{I}_n}{\sqrt{2}}\right)^2}}{\dfrac{\hat{I}_1}{\sqrt{2}}}\cdot 100\%`,
        },
        {
          type: "p",
          text: String.raw`El THD cuantifica la distorsión de la onda no senoidal. La medición de la tensión armónica indica la distorsión en tensión y por lo tanto el grado de polución; medida en el PCC entre el establecimiento y la red externa permite saber si se satisfacen los límites. Por ejemplo, $\mathrm{THD}_{I\,TOTAL}\%\le 20\%$ para T2 y T3 en BT y MT.`,
        },
        { type: "h3", text: "Factor de cresta e instrumentos" },
        {
          type: "p",
          text: String.raw`Una forma rápida de detectar armónicos es medir en distintos puntos de la I.E. el valor pico instantáneo y el verdadero valor eficaz, para obtener el **factor de cresta**. Para una senoidal pura vale $\sqrt{2}$; si resulta diferente hay armónicos, y cuanto más difiere de $\sqrt{2}$, mayor es el contenido armónico. En tensión el factor de cresta resulta inferior a $\sqrt{2}$ (curva achatada en los extremos). El instrumento debe admitir un factor de cresta de 3 a la lectura máxima de la escala.`,
        },
        {
          type: "ul",
          items: [
            String.raw`Los instrumentos que indican la media aritmética (valor medio rectificado calibrado en eficaz) pueden medir hasta un 50% menos, según la cantidad y magnitud de los armónicos: hay que usar instrumentos de **verdadero valor eficaz** (valor de calentamiento equivalente).`,
            String.raw`Los analógicos de tipo electrodinámico indican el verdadero valor eficaz, pero generalmente leen hasta la quinta armónica.`,
            String.raw`Los instrumentos RMS que emplean un sensor que registra la elevación de temperatura de una resistencia leen la corriente con todos sus armónicos, pero no son aptos para consumos de rápida variación porque registran una medición cada 1 o 2 segundos.`,
            String.raw`Para un estudio exhaustivo se usan **analizadores de red**: miden y registran forma de onda, magnitud y fase de cada armónico hasta orden 63, además de $P$, $Q$, $S$ y THD.`,
          ],
        },
        {
          type: "link",
          href: "/labs/poliarmonicas",
          label: "TP4: Poliarmónicas",
          hint: "Capturas del analizador Fluke 435: armónicas, THD y potencias.",
        },
        {
          type: "link",
          href: "/labs/poliarmonicas/ensayos",
          label: "Ensayos del TP de poliarmónicas",
          hint: "Resultados de los ensayos con cargas alineales.",
        },
      ],
    },
    {
      id: "proteccion-y-tableros",
      title: "Equipos de maniobra, protección y tableros",
      blocks: [
        { type: "h3", text: "Interruptor diferencial" },
        {
          type: "p",
          text: String.raw`En instalaciones con equipamiento informático o donde hay rectificadores o corrientes pulsantes, los armónicos pueden provocar **disparos intempestivos** del interruptor diferencial: la tensión armónica produce corrientes de fuga capacitivas que se suman a la de fuga a 50 Hz pero amplificadas, porque la reactancia capacitiva a tierra disminuye con la frecuencia. También, con corrientes de fuga de alta frecuencia, puede producirse el bloqueo del diferencial (tetanización del relé de disparo). Esto se evita con núcleos magnéticos de alta calidad (ciclo de histéresis más lineal y de mayor pendiente). Ambos fenómenos causan interrupción del servicio, pérdida de horas hombre y pérdida de seguridad de las personas.`,
        },
        {
          type: "p",
          text: String.raw`Un diferencial puede disparar en un rango de $(0{,}5\ \text{a}\ 1)\,\Delta I_n$. Cuando las fugas permanentes alcanzan el 30% de su sensibilidad, cualquier transitorio adicional (como en redes con alto contenido armónico) puede provocar el disparo. Cada computadora personal (PC) aporta una fuga de 0,3 a 1,5 mA a través del capacitor de su placa electrónica: con 6 PC, $6\times 1{,}5\ \mathrm{mA}=9\ \mathrm{mA}$, que es el 30% de la sensibilidad. Con más de 6 PC por circuito hay riesgo de disparo intempestivo.`,
        },
        { type: "h3", text: "Neutro, tableros y barras" },
        {
          type: "p",
          text: String.raw`Con estas cargas, la corriente de neutro en instalaciones de 4 hilos puede ser mayor incluso que las de los conductores activos. Si el interruptor termomagnético que supervisa la instalación no prevé protección para el neutro, éste queda sometido a una sobrecarga continua y su calentamiento lo deteriora rápidamente, con pérdida del vínculo con el neutro del sistema. Además, la corriente de neutro provoca caídas de tensión superiores a lo normal entre neutro y tierra.`,
        },
        {
          type: "p",
          text: String.raw`En los tableros, las barras de distribución y los cables de alimentación se dimensionan para el valor máximo de las corrientes de fase, de modo que la barra de neutro y sus conductores quedan subdimensionados. Lo que se hace es dimensionar las cuatro barras y sus conductores de alimentación por la magnitud de la corriente de neutro y no por la de las fases. Visualmente, un calentamiento de la barra de neutro se evidencia por un oscurecimiento. En los gabinetes puede observarse vibración debida a los campos magnéticos de las corrientes armónicas de alta frecuencia, que entran en resonancia con la frecuencia natural del gabinete.`,
        },
      ],
    },
  ],
};
