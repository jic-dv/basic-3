import Container from "../../components/ui/Container";
import Section from "../../components/ui/Section";
import ServiceCard from "./ServiceCard";

const ServicesSection = ({ data }) => {
  const heading = data?.heading;
  const items = data?.items || [];

  return (
    <Section className="relative overflow-hidden bg-linear-to-b from-zinc-50 to-white py-16 sm:py-20">
      {/* decorative blobs */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-brand-500/10 blur-3xl" />
        <div className="absolute -bottom-24 -left-10 h-72 w-72 rounded-full bg-zinc-200/40 blur-3xl" />
        <div className="absolute top-20 -right-12 h-64 w-64 rounded-full bg-brand-700/10 blur-3xl" />
      </div>

      <Container className="relative">
        {/* Heading */}
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white/70 px-4 py-2 text-xs font-extrabold text-zinc-700 shadow-sm backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-brand-600" />
            Servicios inmobiliarios
          </div>

          <h2 className="mt-5 text-2xl font-extrabold tracking-tight text-zinc-900 sm:text-4xl">
            {heading?.title}
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-base leading-7 text-zinc-600 sm:text-lg">
            {heading?.subtitle}
          </p>

          <div className="mx-auto mt-6 h-px w-40 bg-linear-to-r from-transparent via-zinc-200 to-transparent" />
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
          {items.map((item) => (
            <ServiceCard key={item.id} item={item} />
          ))}
        </div>
      </Container>
    </Section>
  );
};

export default ServicesSection;
