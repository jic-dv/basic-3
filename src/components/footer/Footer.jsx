import { FiMail, FiMapPin } from "react-icons/fi";
import contactMediaData from "../../data/contact-media-data/contact-media-data-01";
import footerData from "../../data/footer-data/footer-data-01";
import socialMediaData from "../../data/social-media-data/social-media-data-01";
import Anchor from "../ui/Anchor";
import Container from "../ui/Container";

const Footer = () => {
  return (
    <footer className="border-t border-white bg-brand-600">
      <Container className="py-10">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            {contactMediaData?.owner && (
              <p className="text-sm font-extrabold text-white">
                {contactMediaData.owner}
              </p>
            )}

            {footerData?.aboutPageDescription && (
              <p className="mt-2 text-sm text-white">
                Si quieres vender o arrendar tu casa o comprar o arrendar una
                propiedad, te entregamos un servicio enfocado en tu necesidad,
                confiable, ágil y profesional.
              </p>
            )}
          </div>

          <div>
            <p className="text-sm font-extrabold text-white">Enlaces rápidos</p>
            <div className="mt-3 flex flex-col gap-2 text-white">
              <Anchor to="/propiedades" className="hover:text-white/80">
                Propiedades
              </Anchor>
              <Anchor to="/nosotros" className="hover:text-white/80">
                Nosotros
              </Anchor>
              <Anchor to="/servicios" className="hover:text-white/80">
                Servicios
              </Anchor>
              <Anchor to="/contacto#formulario" className="hover:text-white/80">
                Contacto
              </Anchor>
            </div>
          </div>

          <div>
            <p className="text-sm font-extrabold text-white">Contacto</p>
            <div className="mt-3 flex flex-col gap-2 text-sm text-white/90">
              {contactMediaData?.email && (
                <span className="inline-flex items-center gap-2">
                  <FiMail /> {contactMediaData?.email}
                </span>
              )}

              {contactMediaData?.address && (
                <span className="inline-flex items-center gap-2">
                  <FiMapPin /> {contactMediaData?.address}
                </span>
              )}

              {contactMediaData && (
                <div>
                  <p>Revisa nuestras redes sociales</p>
                  <div className="flex items-center flex-col gap-2 text-white">
                    {socialMediaData && (
                      <div className="flex gap-4 flex-wrap justify-start w-full mt-3.5">
                        {/* Facebook */}
                        {socialMediaData?.facebook?.url && (
                          <a
                            href={socialMediaData?.facebook?.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group"
                          >
                            <i className="text-xl  text-white hover:text-brand-500 transition duration-200">
                              {socialMediaData?.facebook?.icon}
                            </i>
                          </a>
                        )}

                        {/* Instagram */}
                        {socialMediaData?.instagram?.url && (
                          <a
                            href={socialMediaData?.instagram?.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group"
                          >
                            <i className="text-xl  text-white hover:text-brand-500 transition duration-200">
                              {socialMediaData?.instagram?.icon}
                            </i>
                          </a>
                        )}

                        {/* X */}
                        {socialMediaData?.x?.url && (
                          <a
                            href={socialMediaData?.x?.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group"
                          >
                            <i className="text-xl  text-white hover:text-brand-500 transition duration-200">
                              {socialMediaData?.x?.icon}
                            </i>
                          </a>
                        )}

                        {/* TikTok */}
                        {socialMediaData?.tikTok?.url && (
                          <a
                            href={socialMediaData?.tikTok?.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group"
                          >
                            <i className="text-xl  text-white hover:text-brand-500 transition duration-200">
                              {socialMediaData?.tikTok?.icon}
                            </i>
                          </a>
                        )}

                        {/* LinkedIn */}
                        {socialMediaData?.linkedIn?.url && (
                          <a
                            href={socialMediaData?.linkedIn?.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group"
                          >
                            <i className="text-xl  text-white hover:text-brand-500 transition duration-200">
                              {socialMediaData?.linkedIn?.icon}
                            </i>
                          </a>
                        )}

                        {/* YouTube */}
                        {socialMediaData?.youTube?.url && (
                          <a
                            href={socialMediaData?.youTube?.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group"
                          >
                            <i className="text-xl  text-white hover:text-brand-500 transition duration-200">
                              {socialMediaData?.youTube?.icon}
                            </i>
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/30 pt-6 text-xs text-white sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {contactMediaData?.owner}. Todos los
            derechos reservados.
          </p>
          <p>
            Desarrollada por{" "}
            <a
              href="https://bidata.cl/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline hover:text-white"
            >
              BIDATA SPA
            </a>
            .
          </p>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
