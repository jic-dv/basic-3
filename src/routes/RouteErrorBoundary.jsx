import { isRouteErrorResponse, Link, useRouteError } from "react-router-dom";
import { PATHS } from "./paths";

const RouteErrorBoundary = () => {
  const error = useRouteError();

  const title = isRouteErrorResponse(error)
    ? `${error.status} ${error.statusText}`
    : "Ocurrió un error";

  const description = isRouteErrorResponse(error)
    ? error.data?.message || "La página tuvo un problema al cargarse."
    : error?.message || "Error inesperado.";

  return (
    <div className="min-h-[60vh] grid place-items-center px-6">
      <div className="w-full max-w-xl rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
        <h1 className="text-xl font-extrabold text-neutral-900">{title}</h1>
        <p className="mt-2 text-sm text-neutral-600">{description}</p>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            to={PATHS.HOME}
            className="rounded-xl bg-brand-500 px-4 py-2 text-sm font-semibold text-neutral-900 hover:bg-brand-600 transition"
          >
            Volver al inicio
          </Link>

          <button
            onClick={() => window.location.reload()}
            className="rounded-xl border border-neutral-200 px-4 py-2 text-sm font-semibold text-neutral-800 hover:bg-neutral-50 transition"
          >
            Recargar
          </button>
        </div>
      </div>
    </div>
  );
};

export default RouteErrorBoundary;
