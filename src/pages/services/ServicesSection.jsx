import Container from "../../components/ui/Container";
import Section from "../../components/ui/Section";
import ServiceCard from "./ServiceCard";

const ServicesSection = ({ data }) => {
  const heading = data?.heading;
  const items = data?.items || [];

  return (
    <Section className="py-16">
      <Container className="content-center">
        <div className="mb-12 text-center">
          <h1 className="text-2xl font-extrabold mb-2">{heading?.title}</h1>
          <h2 className="text-base text-zinc-600">{heading?.subtitle}</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {items.map((item) => (
            <ServiceCard key={item.id} item={item} />
          ))}
        </div>
      </Container>
    </Section>
  );
};

export default ServicesSection;
