import Link from "next/link";
import { SubBar } from "@/components/ui/SubBar";

const REPO = "https://github.com/navarroaxel/casio-electrotecnia";
// la última release: cada .g1m y todos juntos en un zip
const LATEST = `${REPO}/releases/latest/download`;

interface Program {
  name: "POLIARM" | "TRIFAS" | "POLITRI";
  kb: string;
  does: string;
  links: { href: string; label: string }[];
}

const PROGRAMS: Program[] = [
  {
    name: "POLIARM",
    kb: "4,2 KB",
    does: "Circuitos no senoidales: una fuente que alimenta ramas R-L-C lineales en paralelo y una carga de corrientes armónicas conocidas. Con el capacitor fuera (“L abierta”) y compensando una parte de Q (“L cerrada”): amperímetro (corriente eficaz), vatímetro (P), Q (Budeanu), S, potencia de deformación D, factor de potencia, THD de corriente y de tensión, y el capacitor C.",
    links: [
      { href: "/notes/unidad-7", label: "Apuntes · Unidad 7" },
      { href: "/labs/poliarmonicas", label: "Laboratorio de poliarmónicas" },
    ],
  },
  {
    name: "TRIFAS",
    kb: "18,3 KB",
    does: "Sistemas trifásicos: estrella con neutro (4 hilos), estrella sin neutro (3 hilos, desplazamiento del neutro) o triángulo, equilibrados o no. Corrientes de línea, de neutro y de fase; P, Q, S; banco de capacitores en triángulo (dado C o un factor de potencia objetivo); diagrama fasorial en pantalla; dos vatímetros sobre la carga real (con cualquier fase común, con o sin banco) y carga equilibrada con un vatímetro (Q/√3) o conexión Aron.",
    links: [
      { href: "/notes/unidad-6", label: "Apuntes · Unidad 6" },
      { href: "/labs/trifasica", label: "Laboratorio de trifásica" },
    ],
  },
  {
    name: "POLITRI",
    kb: "4,1 KB",
    does: "Sistemas trifásicos con armónicas (ejercicios 704–706 de la guía): estrella equilibrada con la corriente de la carga dada o con R, XL, XC por fase, con neutro conectado o no (corriente de línea, corriente de neutro, P, Q, S, D, factor de potencia, corriente de cada armónica) y tres corrientes de cualquier forma (eficaz de cada fase, corriente de neutro, fase más cargada).",
    links: [
      { href: "/notes/unidad-6", label: "Apuntes · Unidad 6" },
      { href: "/notes/unidad-7", label: "Apuntes · Unidad 7" },
    ],
  },
];

const linkCls = "font-medium text-blue-600 hover:underline dark:text-blue-400";
const codeCls =
  "rounded bg-neutral-100 px-1 py-0.5 font-mono text-[13px] dark:bg-neutral-800";

function Example({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="my-4 rounded-xl border border-neutral-200 bg-neutral-50 p-4 text-sm dark:border-neutral-800 dark:bg-neutral-900">
      <p className="mb-2 font-semibold">{title}</p>
      <div className="space-y-2 text-neutral-700 dark:text-neutral-300">
        {children}
      </div>
    </div>
  );
}

export default function CasioProgramsPage() {
  return (
    <>
      <SubBar backHref="/" backLabel="Inicio" />
      <main className="mx-auto max-w-4xl space-y-10 px-4 py-10 sm:px-6">
        <header>
          <p className="text-xs font-semibold tracking-wide text-blue-600 uppercase">
            fx-9860G
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight">
            Programas para la calculadora Casio
          </h1>
          <p className="mt-3 text-neutral-600 dark:text-neutral-300">
            Programas en Basic para las Casio fx-9860G, fx-9750GII y modelos de
            la misma familia: circuitos poliarmónicos y sistemas trifásicos.
            Cada programa es un menú que se maneja con las flechas y{" "}
            <code className={codeCls}>EXE</code> (o con el número chico de cada
            ítem); solo se tipean valores.
          </p>
          <p className="mt-3 text-sm">
            <a
              href={REPO}
              target="_blank"
              rel="noopener noreferrer"
              className={linkCls}
            >
              Código fuente en GitHub ↗
            </a>
          </p>
        </header>

        <section aria-labelledby="progs">
          <h2 id="progs" className="mb-3 text-xl font-semibold">
            Los programas
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b-2 border-neutral-300 dark:border-neutral-600">
                  <th className="py-2 pr-3">Programa</th>
                  <th className="py-2 pr-3">Qué hace</th>
                  <th className="py-2">Descarga</th>
                </tr>
              </thead>
              <tbody>
                {PROGRAMS.map((p) => (
                  <tr
                    key={p.name}
                    className="border-b border-neutral-200 align-top dark:border-neutral-800"
                  >
                    <th
                      scope="row"
                      className="py-3 pr-3 font-mono font-semibold"
                    >
                      {p.name}
                      <span className="block text-xs font-normal text-neutral-500">
                        {p.kb}
                      </span>
                    </th>
                    <td className="py-3 pr-3 text-neutral-700 dark:text-neutral-300">
                      {p.does}
                      <span className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
                        {p.links.map((l) => (
                          <Link key={l.href} href={l.href} className={linkCls}>
                            {l.label}
                          </Link>
                        ))}
                      </span>
                    </td>
                    <td className="py-3 font-mono text-[13px]">
                      <a href={`${LATEST}/${p.name}.g1m`} className={linkCls}>
                        {p.name}.g1m
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section aria-labelledby="install" className="space-y-3">
          <h2 id="install" className="text-xl font-semibold">
            Cómo cargarlos
          </h2>
          <p className="text-neutral-700 dark:text-neutral-300">
            Copiá los <code className={codeCls}>.g1m</code> a la carpeta{" "}
            <code className={codeCls}>@MainMem</code> de la calculadora por USB
            (si tu modelo no muestra la unidad, usá el software FA-124 de
            Casio). Si preferís tipearlos, el listado de cada programa está en
            la carpeta <code className={codeCls}>listings/</code> del
            repositorio, para escribir en el modo{" "}
            <code className={codeCls}>PRGM</code>.
          </p>
          <p>
            <a
              href={`${LATEST}/casio-electrotecnia.zip`}
              className="inline-block rounded-md border border-blue-600 px-3 py-1.5 text-sm font-medium text-blue-600 hover:bg-blue-50 dark:border-blue-400 dark:text-blue-400 dark:hover:bg-neutral-800"
            >
              Descargar los tres (.zip)
            </a>
            <a
              href={`${REPO}/releases/latest`}
              target="_blank"
              rel="noopener noreferrer"
              className={`${linkCls} ml-4 text-sm`}
            >
              Ver la release ↗
            </a>
          </p>
          <p className="text-neutral-700 dark:text-neutral-300">
            La memoria principal es chica y los programas la comparten con las
            listas y con cualquier otro programa. Los datos de POLIARM y TRIFAS
            quedan guardados en listas: el primer menú pregunta{" "}
            <strong>NUEVOS</strong> o <strong>SEGUIR GUARDADOS</strong> (
            <code className={codeCls}>EXIT</code> es “seguir”, nunca borra). Los
            senos, cosenos y arcotangentes se calculan con series propias, así
            que no dependen del modo de ángulo (Deg / Rad).
          </p>
        </section>

        <section aria-labelledby="poliarm" className="space-y-3">
          <h2 id="poliarm" className="text-xl font-semibold">
            POLIARM: circuito poliarmónico
          </h2>
          <p className="text-neutral-700 dark:text-neutral-300">
            Menú: <strong>ARMONICOS</strong> (valores pico o eficaces,
            frecuencia y, por cada armónica, orden, U y su fase, I de la carga y
            su fase; ángulos en grados), <strong>RAMAS R L C</strong> (hasta 3
            ramas lineales con R, XL y XC <em>a la fundamental</em>: el programa
            escala XL·h y XC/h; XC = 0 es sin capacitor),{" "}
            <strong>SIN COMPENSAR</strong>, <strong>COMPENSAR C</strong> (pide
            qué parte de Q compensar, 0 = 100 %), <strong>POR ARMONICO</strong>{" "}
            y <strong>BORRAR TODO</strong>.
          </p>
          <Example title="Ejemplo de examen (u = 311·sen ωt, 50 Hz)">
            <p>
              Rama 1: R = 10 Ω, X<sub>L</sub> = 17,32 Ω. Rama 2: R = 20 Ω. Carga
              i<sub>3</sub> = 42,42·sen 314t + 35,35·sen(628t − 30°) +
              14,142·sen(942t + 60°). Después de{" "}
              <code className={codeCls}>1</code> (NUEVOS):{" "}
              <code className={codeCls}>ARMONICOS</code> → 1 (pico), 50, 3
              armónicas: <code className={codeCls}>1, 311, 0, 42.42, 0</code> /{" "}
              <code className={codeCls}>2, 0, 35.35, −30</code> /{" "}
              <code className={codeCls}>3, 0, 14.142, 60</code>;{" "}
              <code className={codeCls}>RAMAS</code> → 2 ramas:{" "}
              <code className={codeCls}>10, 17.32, 0</code> /{" "}
              <code className={codeCls}>20, 0, 0</code>.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-neutral-300 dark:border-neutral-600">
                    <th className="py-1 pr-3" />
                    <th className="py-1 pr-3">L abierta</th>
                    <th className="py-1">L cerrada (100 %)</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Amperímetro (I eficaz)", "54,56 A", "53,72 A"],
                    ["P (vatímetro)", "10 223 W", "10 223 W"],
                    ["Q", "2 094 var", "0"],
                    ["S", "11 998 VA", "11 814 VA"],
                    ["D", "5 920 var", "5 920 var"],
                    ["Factor de potencia", "0,852", "0,865"],
                    ["THD I", "56,7 %", "57,9 %"],
                    ["C", "", "137,8 µF"],
                  ].map(([k, a, b]) => (
                    <tr
                      key={k}
                      className="border-b border-neutral-200 dark:border-neutral-800"
                    >
                      <td className="py-1 pr-3">{k}</td>
                      <td className="py-1 pr-3">{a}</td>
                      <td className="py-1">{b}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-neutral-500">
              Con los valores redondeados del examen (220 V, 30 A, 25 A, 10 A) a
              mano da 54,57 A, 10 230 W y 12 005 VA: la diferencia viene de
              tipear 311 y 42,42 como picos.
            </p>
          </Example>
        </section>

        <section aria-labelledby="trifas" className="space-y-3">
          <h2 id="trifas" className="text-xl font-semibold">
            TRIFAS: sistemas trifásicos
          </h2>
          <p className="text-neutral-700 dark:text-neutral-300">
            Menú: <strong>TENSIONES</strong> (secuencia RST o RTS y una tensión
            de referencia con su valor y su ángulo; las otras cinco se deducen),{" "}
            <strong>CARGA</strong> (estrella con neutro, estrella sin neutro o
            triángulo; simétrica o no; dada por impedancia, por S, por P, por
            varias cargas en paralelo o por un motor más una carga monofásica en
            cada fase), <strong>RESOLVER</strong> (corrientes de línea, I
            <sub>N</sub> o desplazamiento del neutro, P, Q, S, tensiones sobre
            la carga, vatímetros con cualquier fase común y P, Q, S de cada
            fase), <strong>BANCO C</strong> (tres capacitores iguales en
            triángulo, dado C o un cos φ objetivo), <strong>FASORIAL</strong>{" "}
            (el diagrama en la pantalla gráfica, con zoom y desplazamiento) y{" "}
            <strong>VATIMETROS</strong> (un vatímetro en carga equilibrada,
            Aron, o dos vatímetros sobre la carga real). Corré primero{" "}
            <strong>TENSIONES</strong> y <strong>CARGA</strong>, después{" "}
            <strong>RESOLVER</strong>.
          </p>
          <Example title="Ejemplo 1: cuatro hilos desequilibrado">
            <p>
              U<sub>ST</sub> = 294,2 ∠0°, secuencia RST, Z<sub>R</sub> = 10 ∠0°,
              Z<sub>S</sub> = 15 ∠30°, Z<sub>T</sub> = 10 ∠−30°.{" "}
              <code className={codeCls}>TENSIONES</code> → 1 (RST), 6 (U
              <sub>ST</sub>), 294.2, 0; <code className={codeCls}>CARGA</code> →
              1 (estrella con neutro), 2 (no simétrica), 1 (por impedancia), 10,
              0, 15, 30, 10, −30; <code className={codeCls}>RESOLVER</code>:
            </p>
            <p>
              I<sub>R</sub> = 16,99 ∠90°, I<sub>S</sub> = 11,32 ∠−60°, I
              <sub>T</sub> = 16,99 ∠−120°, I<sub>N</sub> = 8,05 ∠−110,6°.
            </p>
          </Example>
          <Example title="Ejemplo 2: carga de 100 kVA, φ = 60° inductivo, banco en triángulo">
            <p>
              Carga equilibrada, U<sub>R</sub> = 220 ∠90°, secuencia directa,
              vatímetros W<sub>1</sub> y W<sub>3</sub> con fase común S.{" "}
              <code className={codeCls}>TENSIONES</code> → 1, 1;{" "}
              <code className={codeCls}>CARGA</code> → 1 (estrella con neutro),
              1 (simétrica), 2 (por S), 100000, 60;{" "}
              <code className={codeCls}>RESOLVER</code>;{" "}
              <code className={codeCls}>VATIMETROS</code> → 3, fase común 2:{" "}
              <strong>
                W<sub>RS</sub> = 0
              </strong>
              ,{" "}
              <strong>
                W<sub>TS</sub> = 50 000 W
              </strong>
              .
            </p>
            <p>
              <code className={codeCls}>BANCO C</code> → 2 (cos φ objetivo), 0
              (50 Hz), 1: C = 632,8 µF, I<sub>LR</sub> = 75,76 ∠90° (en fase con
              U<sub>R</sub>), Q = 0. Vatímetros de nuevo:{" "}
              <strong>
                W<sub>RS</sub> = W<sub>TS</sub> = 25 000 W
              </strong>
              .
            </p>
          </Example>
        </section>

        <section aria-labelledby="politri" className="space-y-3">
          <h2 id="politri" className="text-xl font-semibold">
            POLITRI: trifásico con armónicas
          </h2>
          <p className="text-neutral-700 dark:text-neutral-300">
            Menú: <strong>1 EQUILIBRADA</strong> (estrella equilibrada: se da
            solo la fase R y las otras son la misma onda corrida un tercio de
            período; la armónica n de S se desplaza −120°·n y la de T +120°·n) o{" "}
            <strong>2 DESEQUILIBRADA</strong> (por armónica, I y ángulo de R, S
            y T). Valores pico (1) o eficaces (2), hasta 7 armónicas, ángulos en
            grados; no guarda nada. La corriente de neutro en la equilibrada es
            3·√(Σ I<sub>n</sub>²) sobre las armónicas múltiplos de 3 (las demás
            se anulan entre las tres fases).
          </p>
          <Example title="Ejercicio 705 de la guía (valores eficaces)">
            <p>
              <code className={codeCls}>2</code>,{" "}
              <code className={codeCls}>2</code> (eficaces), 4 armónicas, por
              armónica I<sub>R</sub>, ∠, I<sub>S</sub>, ∠, I<sub>T</sub>, ∠:{" "}
              <code className={codeCls}>20,30,20,−90,20,150</code> /{" "}
              <code className={codeCls}>12,0,8,120,4,−120</code> /{" "}
              <code className={codeCls}>6,0,4,0,2,0</code> /{" "}
              <code className={codeCls}>2,30,2,30,2,30</code>.
            </p>
            <p>
              I<sub>R</sub> = <strong>24,17 A</strong> (guía 24,16), I
              <sub>S</sub> = <strong>22 A</strong>, I<sub>T</sub> ={" "}
              <strong>20,59 A</strong> (guía 20,6), I<sub>N</sub> ={" "}
              <strong>15,1 A</strong> (guía 15); la fase más cargada es R.
            </p>
          </Example>
          <Example title="Ejercicio 706 de la guía (R = 1 Ω, XL = 0,314 Ω)">
            <p>
              I de línea = <strong>202,0 A</strong>, I de neutro = 3·√(I
              <sub>3</sub>² + I<sub>9</sub>²) = <strong>107,5 A</strong>. La
              guía da 203,6 A porque redondea z<sub>1</sub> a 1,04 (el valor
              exacto es √(1 + 0,314²) = 1,048). Con el neutro desconectado no
              hay I<sub>3</sub> ni I<sub>9</sub> y la corriente de neutro es
              cero; la guía no da respuesta para ese caso, el programa aplica la
              regla de arriba.
            </p>
          </Example>
        </section>
      </main>
    </>
  );
}
