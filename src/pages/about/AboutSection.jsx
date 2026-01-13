import { FiArrowUpRight } from "react-icons/fi";
import { Link } from "react-router-dom";
import MotionReveal from "../../components/motion/MotionReveal";
import Container from "../../components/ui/Container";
import Section from "../../components/ui/Section";

const AboutSection = ({ data }) => {
  const IconItem = ({ item }) => {
    const Icon = item.icon;

    return (
      <li className="group relative overflow-hidden rounded-3xl border border-zinc-200 bg-white p-6 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl">
        <div className="flex items-start gap-4">
          {/* Icon */}
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-500/10 text-brand-600 transition-colors duration-300 group-hover:bg-brand-500 group-hover:text-white">
            {Icon ? <Icon className="h-6 w-6" /> : null}
          </div>

          {/* Content */}
          <div>
            <h3 className="text-base font-extrabold text-zinc-900 sm:text-lg">
              {item.title}
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-zinc-600">
              {item.description}
            </p>
          </div>
        </div>

        {/* Accent line */}
        <span className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 bg-brand-500 scale-x-0 transition-transform duration-300 group-hover:scale-x-100" />
      </li>
    );
  };

  return (
    <Section className="bg-white py-14">
      <Container>
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:gap-10">
          {/* Texto + beneficios */}
          <MotionReveal className="lg:w-2/3 lg:order-1">
            <h1 className="text-3xl font-extrabold leading-tight text-zinc-900 sm:text-4xl">
              {data.title}
              <br />
              <span className="text-brand-500">{data.titleSpan}</span>
            </h1>

            <p className="mt-6 text-base leading-7 text-zinc-600 sm:text-lg">
              {data.description}
            </p>

            <ul className="mt-12 grid gap-6 sm:grid-cols-2">
              {(data.benefits || []).map((b) => (
                <IconItem key={b.id} item={b} />
              ))}
            </ul>

            <div className="mt-10">
              <Link
                to={data?.cta?.to || "/contacto#formulario"}
                className="inline-flex items-center gap-2 rounded-2xl bg-brand-600 px-7 py-3 text-sm font-extrabold text-white shadow-sm transition hover:bg-brand-700"
              >
                {data?.cta?.label || "Contactar"}
                <FiArrowUpRight className="h-5 w-5" />
              </Link>
            </div>
          </MotionReveal>

          {/* Imagen */}
          <div className="lg:order-2 lg:w-1/3">
            <div className="mx-auto w-full max-w-sm">
              <img
                src={data?.image?.src}
                alt={data?.image?.alt || "Nosotros"}
                className="w-full rounded-3xl border border-zinc-200 bg-white shadow-lg"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
};

export default AboutSection;
