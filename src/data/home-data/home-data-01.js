import { FaArrowRight } from "react-icons/fa";

const homeData = {
  content: {
    hero: {
      carousel: {
        slide1: {
          id: "s1",
          image: { src: "/images/hero/hero-1.png", alt: "Skyline nocturno" },
          eyebrow: "LA MEJOR FORMA DE",
          title: "Encontrar la Casa de Tus Sueños",
          description: "Contamos con Casas, Departamentos y más.",
        },
        slide2: {
          id: "s2",
          image: {
            src: "/images/hero/hero-depto.png",
            alt: "Interior moderno",
          },
          eyebrow: "ASESORÍA PERSONALIZADA",
          title: "Compra y Arriendo con Seguridad",
          description:
            "Te acompañamos en todo el proceso: visita, negociación, documentación y cierre.",
        },
        slide3: {
          id: "s3",
          image: {
            src: "/images/hero/hero-oficina.png",
            alt: "Edificios y ciudad",
          },
          eyebrow: "OPORTUNIDADES REALES",
          title: "Propiedades que Calzan Contigo",
          description:
            "Filtra por ubicación, tipo y presupuesto para encontrar tu mejor opción en minutos.",
        },
      },
    },

    main: {
      section1: {
        heading: {
          title: "Nuestros servicios",
          subtitle: "Contamos con importantes servicios para tu comodidad",
        },

        items: [
          {
            id: "buy",
            image: {
              src: "/images/servicios/comprarInmueble.png",
              alt: "Comprar inmueble",
              className: "w-64 h-48 object-contain mb-6",
            },
            title: "Comprar inmueble",
            description: "explicacion basica del servicio como funciona y etc",
            cta: {
              label: "Encuentra tu hogar",
              to: "/contacto#formulario",
              icon: FaArrowRight,
            },
          },
          {
            id: "sell",
            image: {
              src: "/images/servicios/vender.png",
              alt: "Vender inmueble",
              className: "w-64 h-48 object-contain mb-6",
            },
            title: "Vender inmueble",
            description: "explicacion basica del servicio como funciona y etc",
            cta: {
              label: "Vende con nosotros",
              to: "/contacto#formulario",
              icon: FaArrowRight,
            },
          },
          {
            id: "rent",
            image: {
              src: "/images/servicios/arrendar.png",
              alt: "Arrendar inmueble",
              className: "w-64 h-48 object-contain mb-6",
            },
            title: "Arrendar inmueble",
            description: "explicacion basica del servicio como funciona y etc",
            cta: {
              label: "Encontrar arriendo",
              to: "/contacto#formulario",
              icon: FaArrowRight,
            },
          },
        ],
      },
    },
  },
};

export default homeData;
