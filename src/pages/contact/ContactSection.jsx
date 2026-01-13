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
    <Section id="formulario" className="scroll-mt-28">
      <Container>
        <MotionReveal>
          <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-soft sm:w-xl mx-auto">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="flex flex-col gap-10"
            >
              <div>
                <h1 className="text-2xl font-extrabold">Contáctanos</h1>
                <p className="mt-2 text-lg text-zinc-600">
                  ¿Tienes preguntas? Escríbenos
                </p>
              </div>

              {/* Nombre */}
              <div className="flex flex-col gap-3">
                <label className="mt-2 text-m text-zinc-600 font-semibold">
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
                  className={`
                    w-full rounded-xl border px-4 py-3 text-base bg-zinc-50 transition
                    focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500
                    ${
                      errors.name || errors.nameShort
                        ? "border-red-500 focus:ring-red-500"
                        : "border-zinc-300"
                    }
                  `}
                />

                {errors.name && (
                  <p className="text-sm text-red-500">
                    El nombre es obligatorio.
                  </p>
                )}

                {errors.nameShort && (
                  <p className="text-sm text-red-500">
                    El nombre debe tener 3 caracteres de longitud mínima.
                  </p>
                )}
              </div>

              {/* Email */}
              <div className="flex flex-col gap-3">
                <label className="mt-2 text-m text-zinc-600 font-semibold">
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
                  className={`
                    w-full rounded-xl border px-4 py-3 text-base bg-zinc-50 transition
                    focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500
                    ${
                      errors.email
                        ? "border-red-500 focus:ring-red-500"
                        : "border-zinc-300"
                    }
                  `}
                />

                {errors.email && (
                  <p className="text-sm text-red-500">
                    El correo es obligatorio y debe tener formato correcto.
                  </p>
                )}
              </div>

              {/* Teléfono */}
              <div className="flex flex-col gap-3">
                <label className="mt-2 text-m text-zinc-600 font-semibold">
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
                  className={`
                    w-full rounded-xl border px-4 py-3 text-base bg-zinc-50 transition
                    focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500
                    ${
                      errors.phone || errors.phoneInvalid
                        ? "border-red-500 focus:ring-red-500"
                        : "border-zinc-300"
                    }
                  `}
                />

                {(errors.phone || errors.phoneInvalid) && (
                  <p className="text-sm text-red-500">
                    {errors.phone
                      ? "El teléfono es obligatorio."
                      : "Número inválido. Ej: 912345678, 56912345678, +56912345678 o 1212345678."}
                  </p>
                )}
              </div>

              {/* Mensaje */}
              <div className="flex flex-col gap-3">
                <label className="mt-2 text-m text-zinc-600 font-semibold">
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
                  className={`
                    w-full min-h-40 rounded-xl border px-4 py-3 text-base bg-zinc-50 resize-none transition
                    focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500
                    ${
                      errors.message || errors.messageShort
                        ? "border-red-500 focus:ring-red-500"
                        : "border-zinc-300"
                    }
                  `}
                />

                {errors.message && (
                  <p className="text-sm text-red-500">
                    El mensaje es obligatorio.
                  </p>
                )}

                {errors.messageShort && (
                  <p className="text-sm text-red-500">
                    El nombre debe tener 10 caracteres de longitud mínima.
                  </p>
                )}
              </div>

              {/* Enviar */}
              <button type="submit">
                <div className="flex items-center py-3 gap-2 justify-center hover:bg-brand-600 bg-brand-500 rounded-xl">
                  <p className="text-lg text-white font-bold">Enviar</p>
                  <BsSendCheck size={25} className="invert" />
                </div>
              </button>

              {/* Footer info + redes */}
              <div className="flex items-center flex-col gap-2">
                <div className="mb-4">
                  {contactMediaData?.address && (
                    <p className="text-md font-semibold text-zinc-600">
                      {contactMediaData?.address}
                    </p>
                  )}
                </div>

                {socialMediaData && (
                  <div className="flex gap-4 flex-wrap">
                    {/* Facebook */}
                    {socialMediaData?.facebook?.url && (
                      <a
                        href={socialMediaData?.facebook?.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group"
                      >
                        <i className="text-xl md:text-2xl text-zinc-600 hover:text-brand-500 transition duration-200">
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
                        <i className="text-xl md:text-2xl text-zinc-600 hover:text-brand-500 transition duration-200">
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
                        <i className="text-xl md:text-2xl text-zinc-600 hover:text-brand-500 transition duration-200">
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
                        <i className="text-xl md:text-2xl text-zinc-600 hover:text-brand-500 transition duration-200">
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
                        <i className="text-xl md:text-2xl text-zinc-600 hover:text-brand-500 transition duration-200">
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
                        <i className="text-xl md:text-2xl text-zinc-600 hover:text-brand-500 transition duration-200">
                          {socialMediaData?.youTube?.icon}
                        </i>
                      </a>
                    )}
                  </div>
                )}
              </div>
            </form>
          </div>
        </MotionReveal>
      </Container>
    </Section>
  );
};

export default ContactSection;
