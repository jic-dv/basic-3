import { LuHandshake } from "react-icons/lu";
import { MdAutoGraph, MdOutlineSecurity } from "react-icons/md";

const aboutData = {
  content: {
    hero: {
      carousel: {
        slide1: {
          id: "a1",
          image: {
            src: "/images/hero/hero-nosotros.png",
            alt: "Asesoría inmobiliaria profesional",
          },
          eyebrow: "Nosotros",
          title: "Andares Propiedades",
          description:
            "Acompañamos tu compra, venta o arriendo con un servicio claro, seguro y centrado en tus objetivos.",
        },
      },
    },

    main: {
      section1: {
        title: "Más que una Corredora",
        titleSpan: "Tu Aliado Inmobiliario",
        description:
          "En Andares Propiedades tenemos como propósito brindar un servicio inmobiliario personalizado, cercano y de alta calidad, acompañando nuestros clientes en cada etapa de Venta o Arriendo. Asimismo, apoyamos a quienes buscan una propiedad, ayudándolos a encontrar el espacio ideal para convertirlo en su nuevo hogar.",
        benefits: [
          {
            id: "b1",
            title: "Seguridad jurídica y reducción de riesgos",
            description:
              "Contratos bien redactados y actualizados de acuerdo con la normativa vigente. Verificación de antecedentes de las propiedades o arrendatarios. Cumplimiento legal (contratos, certificados y escrituras).",
            icon: MdOutlineSecurity,
          },
          {
            id: "b2",
            title: "Gestión profesional y marketing",
            description:
              "Publicación en portales inmobiliarios relevantes. Fotografías, videos, tours virtuales y una adecuada presentación del inmueble. Red de contactos (otros corredores, inversionistas y empresas).",
            icon: LuHandshake,
          },
          {
            id: "b3",
            title: "Transparencia y comunicación",
            description:
              "Información clara sobre avances y retroalimentación del mercado. Reportes de visitas, ofertas y comentarios de los interesados. Recomendaciones para mejorar la propiedad antes de vender o arrendar.",
            icon: MdAutoGraph,
          },
        ],

        cta: {
          label: "Contactar",
          to: "/contacto#formulario",
        },

        image: {
          src: "/images/nosotros/nosotros.png",
          alt: "Equipo y asesoría inmobiliaria",
        },
      },
    },
  },
};

export default aboutData;