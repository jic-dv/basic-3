import { FaArrowRight } from "react-icons/fa";
import { Link } from "react-router-dom";
import Container from "../../../components/ui/Container";
import Section from "../../../components/ui/Section";

const ServicesSection = () => {
  return (
    <Section className="py-16 bg-zinc-800">
      <Container className="content-center">
        <div className="mb-12 text-center">
          <h1 className="text-2xl font-extrabold mb-2 text-white">
            Nuestros servicios
          </h1>
          <h2 className="text-base text-zinc-200">
            Contamos con importantes servicios para tu comodidad
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 ">
          <div className="bg-white rounded-xl shadow-md p-6 flex flex-col items-center text-center border border-zinc-200">
            <img
              className="w-64 h-48 object-contain mb-6"
              src="/images/servicios/comprarInmueble.png"
              alt="Comprar inmueble"
            />
            <h3 className="text-lg font-bold mb-3">Comprar inmueble</h3>
            <p className="text-sm mb-6 text-zinc-600">
              explicacion basica del servicio como funciona y etc
            </p>
            <Link to="/contacto#formulario" className="group">
              <button className="mt-auto inline-flex cursor-pointer items-center justify-center gap-2 px-6 py-2 rounded-md border border-brand-500 text-brand-500 font-semibold hover:bg-brand-500 hover:text-white transition-all duration-300">
                <span>Encuentra tu hogar</span>
                <FaArrowRight className="text-sm transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </Link>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 flex flex-col items-center text-center border border-zinc-200">
            <img
              className="w-64 h-48 object-contain mb-6"
              src="/images/servicios/vender.png"
              alt="Vender inmueble"
            />

            <h3 className="text-lg font-bold mb-3">Vender inmueble</h3>

            <p className="text-sm mb-6  text-zinc-600">
              explicacion basica del servicio como funciona y etc
            </p>

            <Link to="/contacto#formulario" className="group">
              <button className="mt-auto inline-flex cursor-pointer items-center justify-center gap-2 px-6 py-2 rounded-md border border-brand-500 text-brand-500 font-semibold hover:bg-brand-500 hover:text-white transition-all duration-300">
                <span>Vende con nosotros</span>
                <FaArrowRight className="text-sm transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </Link>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 flex flex-col items-center text-center border-zinc-200">
            <img
              className="w-64 h-48 object-contain mb-6"
              src="/images/servicios/arrendar.png"
              alt="Arrendar inmueble"
            />

            <h3 className="text-lg font-bold mb-3">Arrendar inmueble</h3>

            <p className="text-sm mb-6  text-zinc-600">
              explicacion basica del servicio como funciona y etc
            </p>

            <Link to="/contacto#formulario" className="group">
              <button className="mt-auto inline-flex cursor-pointer items-center justify-center gap-2 px-6 py-2 rounded-md border border-brand-500 text-brand-500 font-semibold hover:bg-brand-500 hover:text-white transition-all duration-300">
                <span>Encontrar arriendo </span>
                <FaArrowRight className="text-sm transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </Link>
          </div>
        </div>
      </Container>
    </Section>
  );
};

export default ServicesSection;
