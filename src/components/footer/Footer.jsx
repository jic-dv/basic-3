import { FiMail, FiMapPin } from "react-icons/fi";
import contactMediaData from "../../data/contact-media-data/contact-media-data-01";
import footerData from "../../data/footer-data/footer-data-01";
import socialMediaData from "../../data/social-media-data/social-media-data-01";
import Anchor from "../ui/Anchor";
import Container from "../ui/Container";

const Footer = () => {
  return (
    <footer className="relative overflow-hidden border-t border-zinc-200 bg-linear-to-b from-brand-700 to-brand-900 text-white">
      {/* Decorative blobs */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-black/25 blur-3xl" />
        <div className="absolute top-16 -right-16 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
      </div>

      <Container className="relative py-14">
        {/* Top grid */}
        <div className="grid gap-10 md:grid-cols-3">
          {/* Brand/About */}
          <div>
            {contactMediaData?.owner ? (
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-extrabold shadow-sm backdrop-blur">
                <span className="h-2 w-2 rounded-full bg-white/80" />
                {contactMediaData.owner}
              </div>
            ) : null}

            {footerData?.aboutPageDescription ? (
              <p className="mt-5 max-w-md text-sm leading-6 text-white/85">
                Si quieres vender o arrendar tu casa o comprar o arrendar una
                propiedad, te entregamos un servicio enfocado en tu necesidad,
                confiable, ágil y profesional.
              </p>
            ) : null}

            <div className="mt-6 h-px w-32 bg-linear-to-r from-transparent via-white/25 to-transparent" />
          </div>

          {/* Quick links */}
          <div>
            <p className="text-sm font-extrabold text-white">Enlaces rápidos</p>
            <div className="mt-4 flex flex-col gap-3 text-sm">
              <Anchor
                to="/propiedades"
                className="w-fit text-white/85 transition hover:text-white"
              >
                Propiedades
              </Anchor>
              <Anchor
                to="/nosotros"
                className="w-fit text-white/85 transition hover:text-white"
              >
                Nosotros
              </Anchor>
              <Anchor
                to="/servicios"
                className="w-fit text-white/85 transition hover:text-white"
              >
                Servicios
              </Anchor>
              <Anchor
                to="/contacto#formulario"
                className="w-fit text-white/85 transition hover:text-white"
              >
                Contacto
              </Anchor>
            </div>
          </div>

          {/* Contact + Social */}
          <div>
            <p className="text-sm font-extrabold text-white">Contacto</p>

            <div className="mt-4 flex flex-col gap-3 text-sm text-white/85">
              {contactMediaData?.email ? (
                <span className="inline-flex items-center gap-2">
                  <span className="flex h-9 w-9 items-center justify-center rounded-2xl border border-white/15 bg-white/10 shadow-sm backdrop-blur">
                    <FiMail className="h-4 w-4" />
                  </span>
                  <span className="wrap-break-words">
                    {contactMediaData.email}
                  </span>
                </span>
              ) : null}

              {contactMediaData?.address ? (
                <span className="inline-flex items-center gap-2">
                  <span className="flex h-9 w-9 items-center justify-center rounded-2xl border border-white/15 bg-white/10 shadow-sm backdrop-blur">
                    <FiMapPin className="h-4 w-4" />
                  </span>
                  <span className="wrap-break-words">
                    {contactMediaData.address}
                  </span>
                </span>
              ) : null}

              <div className="mt-2">
                <p className="text-xs font-extrabold tracking-wide text-white/80">
                  Revisa nuestras redes sociales
                </p>

                {socialMediaData ? (
                  <div className="mt-4 flex flex-wrap gap-3">
                    {/* Facebook */}
                    {socialMediaData?.facebook?.url ? (
                      <a
                        href={socialMediaData.facebook.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Facebook"
                        className="group inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/10 shadow-sm backdrop-blur transition hover:bg-white hover:text-brand-800"
                      >
                        <i className="text-xl transition-transform duration-300 group-hover:scale-110">
                          {socialMediaData.facebook.icon}
                        </i>
                      </a>
                    ) : null}

                    {/* Instagram */}
                    {socialMediaData?.instagram?.url ? (
                      <a
                        href={socialMediaData.instagram.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Instagram"
                        className="group inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/10 shadow-sm backdrop-blur transition hover:bg-white hover:text-brand-800"
                      >
                        <i className="text-xl transition-transform duration-300 group-hover:scale-110">
                          {socialMediaData.instagram.icon}
                        </i>
                      </a>
                    ) : null}

                    {/* X */}
                    {socialMediaData?.x?.url ? (
                      <a
                        href={socialMediaData.x.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="X"
                        className="group inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/10 shadow-sm backdrop-blur transition hover:bg-white hover:text-brand-800"
                      >
                        <i className="text-xl transition-transform duration-300 group-hover:scale-110">
                          {socialMediaData.x.icon}
                        </i>
                      </a>
                    ) : null}

                    {/* TikTok */}
                    {socialMediaData?.tikTok?.url ? (
                      <a
                        href={socialMediaData.tikTok.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="TikTok"
                        className="group inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/10 shadow-sm backdrop-blur transition hover:bg-white hover:text-brand-800"
                      >
                        <i className="text-xl transition-transform duration-300 group-hover:scale-110">
                          {socialMediaData.tikTok.icon}
                        </i>
                      </a>
                    ) : null}

                    {/* LinkedIn */}
                    {socialMediaData?.linkedIn?.url ? (
                      <a
                        href={socialMediaData.linkedIn.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="LinkedIn"
                        className="group inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/10 shadow-sm backdrop-blur transition hover:bg-white hover:text-brand-800"
                      >
                        <i className="text-xl transition-transform duration-300 group-hover:scale-110">
                          {socialMediaData.linkedIn.icon}
                        </i>
                      </a>
                    ) : null}

                    {/* YouTube */}
                    {socialMediaData?.youTube?.url ? (
                      <a
                        href={socialMediaData.youTube.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="YouTube"
                        className="group inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/10 shadow-sm backdrop-blur transition hover:bg-white hover:text-brand-800"
                      >
                        <i className="text-xl transition-transform duration-300 group-hover:scale-110">
                          {socialMediaData.youTube.icon}
                        </i>
                      </a>
                    ) : null}
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col gap-2 border-t border-white/15 pt-6 text-xs text-white/80 sm:flex-row sm:items-center sm:justify-between">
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
              className="font-bold text-white/90 transition hover:text-white hover:underline"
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
