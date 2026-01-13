import { MdHome } from "react-icons/md";
import { Link } from "react-router-dom";
import MotionReveal from "../../components/motion/MotionReveal";
import Container from "../../components/ui/Container";
import Section from "../../components/ui/Section";

const NotFoundPage = () => {
  return (
    <Section className="min-h-dvh">
      <Container className="min-h-dvh">
        {/* Wrapper centrado */}
        <div className="grid min-h-dvh place-items-center px-4 py-10">
          <MotionReveal>
            {/* Overlay suave SOLO para el contenido */}
            <div className="mx-auto w-full max-w-3xl rounded-3xl bg-white/75 p-6 text-center backdrop-blur-md shadow-lg sm:p-8 md:p-10">
              {/* Badge */}
              <div className="mx-auto inline-flex items-center justify-center rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-2">
                <span className="text-xs font-extrabold tracking-widest text-zinc-700">
                  ERROR
                </span>
                <span className="mx-2 h-4 w-px bg-zinc-200" />
                <span className="text-xs font-extrabold tracking-widest text-zinc-700">
                  404
                </span>
              </div>

              {/* Número */}
              <p className="mt-6 text-[56px] font-extrabold leading-none tracking-tight text-zinc-900 sm:text-[72px] md:text-[88px]">
                404
              </p>

              {/* Texto */}
              <h1 className="mt-4 text-lg font-extrabold tracking-tight text-zinc-900 sm:text-xl md:text-2xl">
                Página no encontrada
              </h1>

              <p className="mx-auto mt-2 max-w-2xl text-sm leading-relaxed text-zinc-600 sm:text-base md:text-lg">
                Lo sentimos, la página que estás buscando no existe o fue
                movida. Puedes volver al inicio o continuar explorando
                propiedades.
              </p>

              {/* Acciones */}
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-center">
                <Link
                  to="/"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-brand-500 px-6 text-sm font-extrabold text-white shadow-sm transition hover:bg-brand-600 focus:outline-none focus:ring-4 focus:ring-brand-500/20"
                >
                  <MdHome className="text-lg" aria-hidden />
                  Volver al inicio
                </Link>

                <Link
                  to="/propiedades"
                  className="inline-flex h-12 items-center justify-center rounded-xl border border-zinc-200 bg-white px-6 text-sm font-extrabold text-zinc-800 transition hover:bg-zinc-50 focus:outline-none focus:ring-4 focus:ring-zinc-200/40"
                >
                  Ver propiedades
                </Link>
              </div>

              {/* Hint */}
              <p className="mt-6 text-xs text-zinc-500 sm:text-sm">
                ¿Crees que es un error? Escríbenos desde{" "}
                <Link
                  to="/contacto#formulario"
                  className="font-bold text-brand-600 hover:underline"
                >
                  Contacto
                </Link>
                .
              </p>
            </div>
          </MotionReveal>
        </div>
      </Container>
    </Section>
  );
};

export default NotFoundPage;
