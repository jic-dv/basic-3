import { useState } from "react";
import { BsSendCheck } from "react-icons/bs";
import MotionReveal from "../../components/motion/MotionReveal";
import Container from "../../components/ui/Container";
import Section from "../../components/ui/Section";

const ContactSection = ({ socialMediaData, contactMediaData }) => {
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState({});

  const supportEmail = contactMediaData.email;

  const isValidEmail = (value) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
  };

  const sanitizePhone = (value) => value.trim().replace(/\s+/g, "");

  // Válidos:
  //  - 912345678
  //  - 56912345678
  //  - +56912345678
  //  - 1212345678
  const isValidPhone = (raw) => {
    const v = sanitizePhone(raw);

    // Solo '+' al inicio y dígitos
    if (!/^\+?\d+$/.test(v)) return false;

    // móvil local: 9 dígitos y empieza con 9
    if (/^9\d{8}$/.test(v)) return true;

    // móvil Chile sin +: 56 + 9 + 8 dígitos => 11 dígitos
    if (/^56(9\d{8})$/.test(v)) return true;

    // móvil Chile con +: +56 + 9 + 8 dígitos => + seguido de 11 dígitos
    if (/^\+56(9\d{8})$/.test(v)) return true;

    // fijo: 1 + 9 dígitos => 10 dígitos total
    if (/^1\d{9}$/.test(v)) return true;

    return false;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {};

    if (!name) newErrors.name = true;
    if (name && name.trim().length < 3) newErrors.nameShort = true;

    if (!email) newErrors.email = true;
    if (email && !isValidEmail(email)) newErrors.email = true;

    if (!phone) newErrors.phone = true;
    if (phone && !isValidPhone(phone)) newErrors.phoneInvalid = true;

    if (!message) newErrors.message = true;
    if (message && message.trim().length < 10) newErrors.messageShort = true;

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});

    const subject = `Contacto desde Web: ${contactMediaData.fromSubject}`;
    const body = `
Email: ${email}
Teléfono: ${phone}
Nombre: ${name || "(Sin nombre)"}
Mensaje:
${message}
    `.trim();

    const mailtoLink = `mailto:${supportEmail}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoLink;
  };

  return (
    <Section
      id="formulario"
      className="relative scroll-mt-28 overflow-hidden bg-gradient-to-b from-zinc-50 to-white py-16 sm:py-20"
    >
      {/* Decorative blobs */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-brand-500/10 blur-3xl" />
        <div className="absolute -bottom-24 -left-10 h-72 w-72 rounded-full bg-zinc-200/40 blur-3xl" />
        <div className="absolute top-20 -right-12 h-64 w-64 rounded-full bg-brand-700/10 blur-3xl" />
      </div>

      <Container className="relative">
        <MotionReveal>
          <div className="mx-auto w-full max-w-3xl">
            <div className="relative overflow-hidden rounded-3xl border border-zinc-200/70 bg-white/70 shadow-xl backdrop-blur">
              {/* soft highlight */}
              <span className="pointer-events-none absolute -top-20 -right-20 h-44 w-44 rounded-full bg-brand-500/10 blur-2xl opacity-70" />

              {/* Header bar */}
              <div className="flex items-center justify-between gap-4 border-b border-zinc-200/80 bg-white/60 px-6 py-5 backdrop-blur">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white/70 px-4 py-2 text-xs font-extrabold text-zinc-700 shadow-sm">
                    <span className="h-2 w-2 rounded-full bg-brand-600" />
                    Contacto
                  </div>

                  <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-zinc-900 sm:text-3xl">
                    Contáctanos
                  </h1>
                  <p className="mt-1 text-base text-zinc-600">
                    ¿Tienes preguntas? Escríbenos
                  </p>
                </div>

                <div className="hidden sm:block">
                  <div className="rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-right">
                    <p className="text-xs font-extrabold text-zinc-500">
                      Respuesta ágil
                    </p>
                    <p className="text-sm font-extrabold text-zinc-900">
                      Atención profesional
                    </p>
                  </div>
                </div>
              </div>

              <form
                onSubmit={handleSubmit}
                noValidate
                className="relative grid gap-6 px-6 py-6 sm:px-8 sm:py-8"
              >
                {/* Fields grid */}
                <div className="grid gap-6 lg:grid-cols-2">
                  {/* Nombre */}
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-extrabold text-zinc-800">
                      Nombre
                    </label>

                    <input
                      id="name"
                      type="text"
                      name="name"
                      value={name}
                      placeholder="Ingrese su Nombre"
                      required
                      onChange={(e) => {
                        setErrors((prev) => ({
                          ...prev,
                          name: false,
                          nameShort: false,
                        }));
                        setName(e.target.value);
                      }}
                      className={[
                        "w-full rounded-2xl border bg-white px-4 py-3 text-base text-zinc-900 shadow-sm transition",
                        "placeholder:text-zinc-400",
                        "focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500",
                        errors.name || errors.nameShort
                          ? "border-red-500 focus:ring-red-500/30 focus:border-red-500"
                          : "border-zinc-200 hover:border-zinc-300",
                      ].join(" ")}
                    />

                    {errors.name ? (
                      <p className="text-xs font-bold text-red-600">
                        El nombre es obligatorio.
                      </p>
                    ) : null}

                    {errors.nameShort ? (
                      <p className="text-xs font-bold text-red-600">
                        El nombre debe tener 3 caracteres de longitud mínima.
                      </p>
                    ) : null}
                  </div>

                  {/* Email */}
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-extrabold text-zinc-800">
                      Dirección de correo electrónico
                    </label>

                    <input
                      id="email"
                      name="email"
                      value={email}
                      type="email"
                      placeholder="Ingrese su Correo electrónico"
                      required
                      onChange={(e) => {
                        setErrors((prev) => ({ ...prev, email: false }));
                        setEmail(e.target.value);
                      }}
                      className={[
                        "w-full rounded-2xl border bg-white px-4 py-3 text-base text-zinc-900 shadow-sm transition",
                        "placeholder:text-zinc-400",
                        "focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500",
                        errors.email
                          ? "border-red-500 focus:ring-red-500/30 focus:border-red-500"
                          : "border-zinc-200 hover:border-zinc-300",
                      ].join(" ")}
                    />

                    {errors.email ? (
                      <p className="text-xs font-bold text-red-600">
                        El correo es obligatorio y debe tener formato correcto.
                      </p>
                    ) : null}
                  </div>

                  {/* Teléfono */}
                  <div className="flex flex-col gap-2 lg:col-span-2">
                    <label className="text-sm font-extrabold text-zinc-800">
                      Teléfono / Celular
                    </label>

                    <input
                      id="phone"
                      name="phone"
                      value={phone}
                      type="tel"
                      required
                      placeholder="Ej: 912345678 o +56912345678"
                      inputMode="numeric"
                      autoComplete="tel"
                      onChange={(e) => {
                        const raw = e.target.value;

                        // Permite solo + al inicio y dígitos, elimina espacios
                        const normalized = raw.replace(/\s+/g, "");
                        if (!/^\+?\d*$/.test(normalized)) return;

                        setErrors((prev) => ({
                          ...prev,
                          phone: false,
                          phoneInvalid: false,
                        }));
                        setPhone(normalized);
                      }}
                      className={[
                        "w-full rounded-2xl border bg-white px-4 py-3 text-base text-zinc-900 shadow-sm transition",
                        "placeholder:text-zinc-400",
                        "focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500",
                        errors.phone || errors.phoneInvalid
                          ? "border-red-500 focus:ring-red-500/30 focus:border-red-500"
                          : "border-zinc-200 hover:border-zinc-300",
                      ].join(" ")}
                    />

                    {errors.phone || errors.phoneInvalid ? (
                      <p className="text-xs font-bold text-red-600">
                        {errors.phone
                          ? "El teléfono es obligatorio."
                          : "Número inválido. Ej: 912345678, 56912345678, +56912345678 o 1212345678."}
                      </p>
                    ) : null}
                  </div>

                  {/* Mensaje */}
                  <div className="flex flex-col gap-2 lg:col-span-2">
                    <label className="text-sm font-extrabold text-zinc-800">
                      Mensaje
                    </label>

                    <textarea
                      name="message"
                      value={message}
                      placeholder="Ingrese el detalle de su solicitud"
                      required
                      onChange={(e) => {
                        setErrors((prev) => ({
                          ...prev,
                          message: false,
                          messageShort: false,
                        }));
                        setMessage(e.target.value);
                      }}
                      className={[
                        "w-full min-h-44 resize-none rounded-2xl border bg-white px-4 py-3 text-base text-zinc-900 shadow-sm transition",
                        "placeholder:text-zinc-400",
                        "focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500",
                        errors.message || errors.messageShort
                          ? "border-red-500 focus:ring-red-500/30 focus:border-red-500"
                          : "border-zinc-200 hover:border-zinc-300",
                      ].join(" ")}
                    />

                    {errors.message ? (
                      <p className="text-xs font-bold text-red-600">
                        El mensaje es obligatorio.
                      </p>
                    ) : null}

                    {errors.messageShort ? (
                      <p className="text-xs font-bold text-red-600">
                        El nombre debe tener 10 caracteres de longitud mínima.
                      </p>
                    ) : null}
                  </div>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-600 px-7 py-3 text-sm font-extrabold text-white shadow-sm transition hover:bg-brand-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-600/40 focus-visible:ring-offset-2"
                >
                  Enviar
                  <BsSendCheck className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5" />
                </button>

                {/* Footer info + redes */}
                <div className="mt-2 flex flex-col items-center gap-4">
                  {contactMediaData?.address ? (
                    <div className="w-full rounded-2xl border border-zinc-200 bg-zinc-50 px-5 py-4 text-center">
                      <p className="text-sm font-extrabold text-zinc-900">
                        Dirección
                      </p>
                      <p className="mt-1 text-sm text-zinc-600">
                        {contactMediaData.address}
                      </p>
                    </div>
                  ) : null}

                  {socialMediaData ? (
                    <div className="flex flex-wrap justify-center gap-3">
                      {/* Facebook */}
                      {socialMediaData?.facebook?.url ? (
                        <a
                          href={socialMediaData.facebook.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="Facebook"
                          className="group inline-flex h-11 w-11 items-center justify-center rounded-full border border-zinc-200 bg-white shadow-sm transition hover:border-brand-200 hover:bg-brand-600 hover:text-white"
                        >
                          <i className="text-xl text-zinc-700 transition-transform duration-300 group-hover:scale-110 group-hover:text-white">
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
                          className="group inline-flex h-11 w-11 items-center justify-center rounded-full border border-zinc-200 bg-white shadow-sm transition hover:border-brand-200 hover:bg-brand-600 hover:text-white"
                        >
                          <i className="text-xl text-zinc-700 transition-transform duration-300 group-hover:scale-110 group-hover:text-white">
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
                          className="group inline-flex h-11 w-11 items-center justify-center rounded-full border border-zinc-200 bg-white shadow-sm transition hover:border-brand-200 hover:bg-brand-600 hover:text-white"
                        >
                          <i className="text-xl text-zinc-700 transition-transform duration-300 group-hover:scale-110 group-hover:text-white">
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
                          className="group inline-flex h-11 w-11 items-center justify-center rounded-full border border-zinc-200 bg-white shadow-sm transition hover:border-brand-200 hover:bg-brand-600 hover:text-white"
                        >
                          <i className="text-xl text-zinc-700 transition-transform duration-300 group-hover:scale-110 group-hover:text-white">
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
                          className="group inline-flex h-11 w-11 items-center justify-center rounded-full border border-zinc-200 bg-white shadow-sm transition hover:border-brand-200 hover:bg-brand-600 hover:text-white"
                        >
                          <i className="text-xl text-zinc-700 transition-transform duration-300 group-hover:scale-110 group-hover:text-white">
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
                          className="group inline-flex h-11 w-11 items-center justify-center rounded-full border border-zinc-200 bg-white shadow-sm transition hover:border-brand-200 hover:bg-brand-600 hover:text-white"
                        >
                          <i className="text-xl text-zinc-700 transition-transform duration-300 group-hover:scale-110 group-hover:text-white">
                            {socialMediaData.youTube.icon}
                          </i>
                        </a>
                      ) : null}
                    </div>
                  ) : null}
                </div>
              </form>
            </div>
          </div>
        </MotionReveal>
      </Container>
    </Section>
  );
};

export default ContactSection;
