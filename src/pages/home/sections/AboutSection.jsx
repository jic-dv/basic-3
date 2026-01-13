import { FiArrowUpRight } from "react-icons/fi";
import { Link } from "react-router-dom";
import MotionReveal from "../../../components/motion/MotionReveal";
import Container from "../../../components/ui/Container";
import Section from "../../../components/ui/Section";
//React Icons
import { LuHandshake } from "react-icons/lu";
import { MdAutoGraph, MdOutlineSecurity } from "react-icons/md";

const AboutSection = () => {
  return (
    <>
      <Section className="bg-white">
        <Container>
          <div className="flex flex-col lg:flex-row lg:space-x-8">
            {/* Contenido de Texto y Beneficios */}
            <MotionReveal className="lg:w-2/3 lg:order-1">
              <h1 className="text-3xl sm:text-4xl font-extrabold text-zinc-900 leading-tight">
                Más que una Corredora
                <br />
                <span className="text-brand-500">Tu Aliado Inmobiliario</span>
              </h1>

              <p className="mt-6 text-lg text-zinc-600">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
                enim ad minim veniam, quis nostrud exercitation ullamco laboris
                nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor
                in reprehenderit in voluptate velit esse cillum dolore eu fugiat
                nulla pariatur.
              </p>

              {/* Contenedor para los beneficios (íconos y texto) */}
              <ul className="mt-10 space-y-8">
                <li className="flex items-start space-x-4">
                  <MdOutlineSecurity className="w-8 h-8 shrink-0 mt-1 rounded-full shadow-md" />
                  <div>
                    <h3 className="text-xl font-semibold text-zinc-800">
                      Seguridad
                    </h3>
                    <p className="mt-2 text-base text-zinc-600">
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit,
                      sed do eiusmod tempor incididunt ut labore et dolore magna
                      aliqua. Ut enim ad minim veniam, quis nostrud exercitation
                      ullamco laboris nisi ut aliquip ex ea commodo consequat.
                    </p>
                  </div>
                </li>

                <li className="flex items-start space-x-4">
                  <LuHandshake className="w-8 h-8 shrink-0 mt-1 rounded-full shadow-md" />
                  <div>
                    <h3 className="text-xl font-semibold text-zinc-800">
                      Experiencia
                    </h3>
                    <p className="mt-2 text-base text-zinc-600">
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit,
                      sed do eiusmod tempor incididunt ut labore et dolore magna
                      aliqua. Ut enim ad minim veniam, quis nostrud exercitation
                      ullamco laboris nisi ut aliquip ex ea commodo consequat.
                    </p>
                  </div>
                </li>

                <li className="flex items-start space-x-4">
                  <MdAutoGraph className="w-8 h-8 shrink-0 mt-1 rounded-full shadow-md" />
                  <div>
                    <h3 className="text-xl font-semibold text-zinc-800">
                      Ayuda dirigida
                    </h3>
                    <p className="mt-2 text-base text-zinc-600">
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit,
                      sed do eiusmod tempor incididunt ut labore et dolore magna
                      aliqua. Ut enim ad minim veniam, quis nostrud exercitation
                      ullamco laboris nisi ut aliquip ex ea commodo consequat.
                    </p>
                  </div>
                </li>
              </ul>

              <br />

              {/* Boton de contacto */}
              <div className="inline-block items-center py-3 px-8 text-lg font-bold text-white bg-brand-600 rounded-2xl shadow-md transition duration-300 hover:bg-brand-700">
                <Link to="/contacto#formulario">
                  Contactar
                  <FiArrowUpRight className=" inline-block items-center w-5 h-5 ml-1" />
                </Link>
              </div>
            </MotionReveal>

            {/* Contenedor de la Imagen */}
            <div className="mt-10 lg:mt-0 lg:w-1/3 lg:order-2 flex justify-center items-center">
              <img
                src="/images/nosotros/nosotros.png"
                alt="Descripción relevante de la empresa o el equipo"
                className="max-w-full h-auto rounded-xl shadow-2xl lg:max-w-xs xl:max-w-sm"
                loading="lazy"
              />
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
};

export default AboutSection;
