import { FiArrowUpRight } from "react-icons/fi";
import { Link } from "react-router-dom";
import MotionReveal from "../../components/motion/MotionReveal";
import Container from "../../components/ui/Container";
import Section from "../../components/ui/Section";

const AboutSection = ({ data }) => {
  const IconItem = ({ item }) => {
    const Icon = item.icon;

    return (
      <li className="group relative overflow-hidden rounded-3xl border border-zinc-200/70 bg-white/70 p-6 shadow-sm backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-zinc-200 hover:bg-white hover:shadow-xl">
        {/* soft highlight */}
        <span className="pointer-events-none absolute -top-20 -right-20 h-40 w-40 rounded-full bg-brand-500/10 blur-2xl transition-opacity duration-300 group-hover:opacity-100 opacity-70" />

        <div className="relative flex items-start gap-4">
          {/* Icon */}
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-zinc-200 bg-linear-to-br from-white to-zinc-50 text-brand-700 shadow-sm transition-all duration-300 group-hover:border-brand-200 group-hover:shadow">
            {Icon ? <Icon className="h-6 w-6" /> : null}
          </div>

          {/* Content */}
          <div className="min-w-0">
            <h3 className="text-base font-extrabold text-zinc-900 sm:text-lg">
              {item.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-600">
              {item.description}
            </p>
          </div>
        </div>

        {/* bottom accent */}
        <span className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-linear-to-r from-brand-500 via-brand-600 to-brand-700 transition-transform duration-300 group-hover:scale-x-100" />
      </li>
    );
  };

  return (
    <Section className="relative overflow-hidden bg-linear-to-b from-zinc-50 to-white py-14 sm:py-20">
      {/* decorative blobs */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-brand-500/10 blur-3xl" />
        <div className="absolute -bottom-24 -left-10 h-72 w-72 rounded-full bg-zinc-200/40 blur-3xl" />
        <div className="absolute top-16 -right-12 h-64 w-64 rounded-full bg-brand-700/10 blur-3xl" />
      </div>

      <Container>
        <div className="relative grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left: copy + benefits */}
          <MotionReveal className="lg:col-span-7">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white/70 px-4 py-2 text-xs font-extrabold text-zinc-700 shadow-sm backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-brand-600" />
              Corretaje inmobiliario profesional
            </div>

            <h1 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-zinc-900 sm:text-4xl">
              {data.title}{" "}
              <span className="block text-brand-600">{data.titleSpan}</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-7 text-zinc-600 sm:text-lg">
              {data.description}
            </p>

            {/* Benefits */}
            <div className="mt-10">
              <div className="flex items-end justify-between gap-4">
                <h2 className="text-sm font-extrabold uppercase tracking-wide text-zinc-900/80">
                  Lo que te entregamos
                </h2>
                <div className="hidden h-px flex-1 bg-linear-to-r from-zinc-200 to-transparent sm:block" />
              </div>

              <ul className="mt-6 grid gap-6 sm:grid-cols-2">
                {(data.benefits || []).map((b) => (
                  <IconItem key={b.id} item={b} />
                ))}
              </ul>
            </div>

            {/* CTA */}
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                to={data?.cta?.to || "/contacto#formulario"}
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-brand-600 px-7 py-3 text-sm font-extrabold text-white shadow-sm transition hover:bg-brand-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-600/40 focus-visible:ring-offset-2"
              >
                {data?.cta?.label || "Contactar"}
                <FiArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>

              <p className="text-xs leading-relaxed text-zinc-500 sm:max-w-xs">
                Respuesta ágil y asesoría clara para comprar, vender o arrendar.
              </p>
            </div>
          </MotionReveal>

          {/* Right: image */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <div className="relative overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-xl">
                {/* top bar detail */}
                <div className="flex items-center gap-2 border-b border-zinc-200 bg-zinc-50 px-4 py-3">
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-300" />
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-300" />
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-300" />
                  <span className="ml-2 text-xs font-bold text-zinc-500">
                    {data?.image?.label || "Nuestra experiencia"}
                  </span>
                </div>

                <img
                  src={data?.image?.src}
                  alt={data?.image?.alt || "Nosotros"}
                  className="h-[320px] w-full object-cover sm:h-[380px] lg:h-[520px]"
                  loading="lazy"
                />

                {/* subtle overlay */}
                <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-zinc-900/10 via-transparent to-transparent" />
              </div>

              {/* mini stat row */}
              <div className="mt-4 grid grid-cols-3 gap-3">
                <div className="rounded-2xl border border-zinc-200 bg-white/70 p-4 text-center shadow-sm backdrop-blur">
                  <p className="text-xs font-bold text-zinc-500">Gestión</p>
                  <p className="mt-1 text-sm font-extrabold text-zinc-900">
                    Ordenada
                  </p>
                </div>
                <div className="rounded-2xl border border-zinc-200 bg-white/70 p-4 text-center shadow-sm backdrop-blur">
                  <p className="text-xs font-bold text-zinc-500">Proceso</p>
                  <p className="mt-1 text-sm font-extrabold text-zinc-900">
                    Transparente
                  </p>
                </div>
                <div className="rounded-2xl border border-zinc-200 bg-white/70 p-4 text-center shadow-sm backdrop-blur">
                  <p className="text-xs font-bold text-zinc-500">Soporte</p>
                  <p className="mt-1 text-sm font-extrabold text-zinc-900">
                    Cercano
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
};

export default AboutSection;

// import { FiArrowUpRight } from "react-icons/fi";
// import { Link } from "react-router-dom";
// import MotionReveal from "../../components/motion/MotionReveal";
// import Container from "../../components/ui/Container";
// import Section from "../../components/ui/Section";

// const AboutSection = ({ data }) => {
//   const IconItem = ({ item }) => {
//     const Icon = item.icon;

//     return (
//       <li className="group relative overflow-hidden rounded-3xl border border-zinc-200 bg-white p-6 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl">
//         <div className="flex items-start gap-4">
//           {/* Icon */}
//           <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-500/10 text-brand-600 transition-colors duration-300 group-hover:bg-brand-500 group-hover:text-white">
//             {Icon ? <Icon className="h-6 w-6" /> : null}
//           </div>

//           {/* Content */}
//           <div>
//             <h3 className="text-base font-extrabold text-zinc-900 sm:text-lg">
//               {item.title}
//             </h3>

//             <p className="mt-2 text-sm leading-relaxed text-zinc-600">
//               {item.description}
//             </p>
//           </div>
//         </div>

//         {/* Accent line */}
//         <span className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 bg-brand-500 scale-x-0 transition-transform duration-300 group-hover:scale-x-100" />
//       </li>
//     );
//   };

//   return (
//     <Section className="bg-white py-14">
//       <Container>
//         <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:gap-10">
//           {/* Texto + beneficios */}
//           <MotionReveal className="lg:w-2/3 lg:order-1">
//             <h1 className="text-3xl font-extrabold leading-tight text-zinc-900 sm:text-4xl">
//               {data.title}
//               <br />
//               <span className="text-brand-500">{data.titleSpan}</span>
//             </h1>

//             <p className="mt-6 text-base leading-7 text-zinc-600 sm:text-lg">
//               {data.description}
//             </p>

//             <ul className="mt-12 grid gap-6 sm:grid-cols-2">
//               {(data.benefits || []).map((b) => (
//                 <IconItem key={b.id} item={b} />
//               ))}
//             </ul>

//             <div className="mt-10">
//               <Link
//                 to={data?.cta?.to || "/contacto#formulario"}
//                 className="inline-flex items-center gap-2 rounded-2xl bg-brand-600 px-7 py-3 text-sm font-extrabold text-white shadow-sm transition hover:bg-brand-700"
//               >
//                 {data?.cta?.label || "Contactar"}
//                 <FiArrowUpRight className="h-5 w-5" />
//               </Link>
//             </div>
//           </MotionReveal>

//           {/* Imagen */}
//           <div className="lg:order-2 lg:w-1/3">
//             <div className="mx-auto w-full max-w-sm">
//               <img
//                 src={data?.image?.src}
//                 alt={data?.image?.alt || "Nosotros"}
//                 className="w-full rounded-3xl border border-zinc-200 bg-white shadow-lg"
//                 loading="lazy"
//               />
//             </div>
//           </div>
//         </div>
//       </Container>
//     </Section>
//   );
// };

// export default AboutSection;
