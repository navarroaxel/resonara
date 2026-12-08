import Link from "next/link";

/**
 * Segunda barra bajo el header del sitio: enlace de vuelta a la sección y, a
 * la derecha, la navegación propia de la página (pestañas). La usan
 * Laboratorios, Apuntes, Exámenes y Resueltos para que se vea igual.
 */
export function SubBar({
  backHref,
  backLabel,
  children,
}: {
  backHref: string;
  backLabel: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <div className="border-b border-neutral-200 dark:border-neutral-800">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-1 gap-y-1 px-4 py-2 sm:px-6">
        <Link
          href={backHref}
          className="mr-1 inline-flex items-center gap-1 text-sm font-medium text-blue-600 hover:underline dark:text-blue-400"
        >
          <span aria-hidden="true">←</span>
          {backLabel}
        </Link>
        {children ? (
          <>
            <span
              aria-hidden="true"
              className="mx-2 h-5 w-px bg-neutral-300 dark:bg-neutral-700"
            />
            {children}
          </>
        ) : null}
      </nav>
    </div>
  );
}
