import katex from "katex";
import "katex/dist/katex.min.css";

function render(tex: string, display: boolean): string {
  return katex.renderToString(tex, {
    displayMode: display,
    throwOnError: false,
    strict: "ignore",
    trust: false,
  });
}

/** Una fórmula LaTeX (en línea, o centrada si `block`). */
export function Tex({ tex, block = false }: { tex: string; block?: boolean }) {
  return (
    <span
      className={block ? "block overflow-x-auto py-1 text-center" : undefined}
      dangerouslySetInnerHTML={{ __html: render(tex, block) }}
    />
  );
}

/**
 * Texto con matemática en línea entre `$...$` y **negrita** entre `**...**`.
 * Para un signo pesos literal usar `\$`.
 */
export function Rich({ text }: { text: string }) {
  // Primero la negrita (que puede contener fórmulas $...$), luego las fórmulas.
  return (
    <>
      {text.split(/\*\*([\s\S]+?)\*\*/).map((part, i) =>
        i % 2 === 1 ? (
          <strong key={i}>
            <Inline text={part} />
          </strong>
        ) : (
          <Inline key={i} text={part} />
        ),
      )}
    </>
  );
}

function Inline({ text }: { text: string }) {
  const parts = text.replace(/\\\$/g, "\u0000").split(/\$([^$]+)\$/);
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <Tex key={i} tex={part.replace(/\u0000/g, "\\$")} />
        ) : (
          <span key={i}>{part.replace(/\u0000/g, "$")}</span>
        ),
      )}
    </>
  );
}

/** Texto plano (sin `$` ni `**`) para metadatos como <title> y description. */
export function plain(text: string): string {
  return text.replace(/\*\*/g, "").replace(/\$/g, "");
}
