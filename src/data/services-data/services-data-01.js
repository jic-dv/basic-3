import { FaArrowRight } from "react-icons/fa";

const servicesData = {
  content: {
    hero: {
      carousel: {
        slide1: {
          id: "s1",
          image: { src: "/images/hero/hero-servicios.png", alt: "Servicios" },
          eyebrow: "Servicios",
          title: "Nuestros Servicios",
          description: "Contamos con importantes servicios para tu comodidad",
        },
      },
    },

    main: {
      section1: {
        heading: {
          title: "Nuestros servicios",
          subtitle: "Ofrecemos un servicio integral en corretaje de propiedades, enfocado en entregar seguridad, transparencia y resultados concretos en cada operación.",
        },

        items: [
          {
            id: "buy",
            image: {
              src: "/images/servicios/comprarInmueble.png",
              alt: "Compra de inmuebles",
              className: "w-64 h-48 object-contain mb-6",
            },
            title: "Compra de inmuebles",
            description:
              "Comprar tu propiedad, paso a paso y con respaldo. Ofrecemos búsqueda personalizada, visitas, negociación, promesa y escrituración.",
            cta: {
              label: "Encuentra tu hogar",
              to: "/contacto#formulario",
              icon: FaArrowRight,
            },
            subItemsList: [
              {
                id: "1",
                title: "Definición de lo que buscas",
                description:
                  "Conversamos sobre tus necesidades, presupuesto y plazos para encontrar propiedades que realmente se ajusten a lo que estás buscando.",
              },
              {
                id: "2",
                title: "Búsqueda y selección de propiedades",
                description:
                  "Te presentamos opciones acordes a tu perfil, analizando ubicación, precio de mercado y potencial de la propiedad.",
              },
              {
                id: "3",
                title: "Visitas y evaluación",
                description:
                  "Coordinamos visitas y revisamos en conjunto cada alternativa, resolviendo dudas técnicas y comerciales antes de avanzar.",
              },
              {
                id: "4",
                title: "Ofertas y negociación",
                description:
                  "Te asesoramos en la presentación de la oferta y en la negociación del precio y condiciones, siempre cuidando tus intereses.",
              },
              {
                id: "5",
                title: "Promesa, escrituración y cierre",
                description:
                  "Acompañamos todo el proceso legal y notarial, desde la promesa de compraventa hasta la firma de la escritura y entrega de la propiedad.",
              },
            ],
          },
          {
            id: "sell",
            image: {
              src: "/images/servicios/vender.png",
              alt: "Venta de inmuebles",
              className: "w-64 h-48 object-contain mb-6",
            },
            title: "Venta de inmuebles",
            description: "Vendemos tu propiedad con un proceso claro y seguro. Ofrecemos evaluación y precio de mercado, preparación y publicación, gestión de interesados y visitas, negociación y promesa de compraventa.",
            subItemsList: [
              {
                id: "1",
                title: "Evaluación y canon de arriendo",
                description:
                  "Analizamos tu propiedad y el mercado local para definir un valor de arriendo competitivo y acorde a la demanda.",
              },
              {
                id: "2",
                title: "Preparación y publicación",
                description:
                  "Presentamos tu propiedad con fotografías profesionales y una descripción clara, publicándola en los principales portales inmobiliarios y redes sociales.",
              },
              {
                id: "3",
                title: "Gestión de interesados y visitas",
                description:
                  "Coordinamos visitas y respondemos consultas, filtrando a los interesados para asegurar perfiles adecuados.",
              },
              {
                id: "4",
                title: "Evaluación de arrendatarios",
                description:
                  "Revisamos antecedentes comerciales, laborales y financieros para reducir riesgos y proteger tu propiedad.",
              },
              {
                id: "5",
                title: "Contrato y entrega",
                description:
                  "Gestionamos el contrato de arriendo, la firma notarial, el inventario escrito y fotográfico y la entrega formal de la propiedad.",
              },
            ],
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
              alt: "Arrendar tu inmueble",
              className: "w-64 h-48 object-contain mb-6",
            },
            title: "Arrienda tu inmueble",
            description: "Te ayudamos a arrendar tu propiedad de forma segura y eficiente. Nos encargamos del proceso completo para que arriendes con tranquilidad, cuidando tu inversión y seleccionando arrendatarios confiables.",
            subItemsList: [
              {
                id: "1",
                title: "Evaluación y canon de arriendo",
                description:
                  "Analizamos tu propiedad y el mercado local para definir un valor de arriendo competitivo y acorde a la demanda.",
              },
              {
                id: "2",
                title: "Preparación y publicación",
                description:
                  "Presentamos tu propiedad con fotografías profesionales y una descripción clara, publicándola en los principales portales inmobiliarios y redes sociales.",
              },
              {
                id: "3",
                title: "Gestión de interesados y visitas",
                description:
                  "Coordinamos visitas y respondemos consultas, filtrando a los interesados para asegurar perfiles adecuados.",
              },
              {
                id: "4",
                title: "Evaluación de arrendatarios",
                description:
                  "Revisamos antecedentes comerciales, laborales y financieros para reducir riesgos y proteger tu propiedad.",
              },
              {
                id: "5",
                title: "Contrato y entrega",
                description:
                  "Gestionamos el contrato de arriendo, la firma notarial, el inventario escrito y fotográfico y la entrega formal de la propiedad.",
              },
            ],
            cta: {
              label: "Arrendar tu propiedad",
              to: "/contacto#formulario",
              icon: FaArrowRight,
            },
          },
          {
            id: "rentlook",
            image: {
              src: "/images/servicios/arrendarBuscando.png",
              alt: "Arrendar inmueble",
              className: "w-64 h-48 object-contain mb-6",
            },
            title: "Arrendar inmueble",
            description: "Te acompañamos a encontrar el arriendo adecuado. Te ayudamos a encontrar una propiedad que se ajuste a tu presupuesto y necesidades, guiándote en cada etapa del proceso.",
            subItemsList: [
              {
                id: "1",
                title: "Definición de búsqueda",
                description:
                  "Conversamos sobre ubicación, presupuesto, plazos y requisitos para enfocar la búsqueda correctamente.",
              },
              {
                id: "2",
                title: "Selección de propiedades",
                description:
                  "Te presentamos opciones reales y disponibles, evitando pérdidas de tiempo y falsas expectativas.",
              },
              {
                id: "3",
                title: "Visitas y resolución de dudas",
                description:
                  "Coordinamos visitas y revisamos condiciones del arriendo, gastos asociados y requisitos.",
              },
              {
                id: "4",
                title: "Postulación y negociación",
                description:
                  "Te asesoramos en la postulación y, cuando corresponde, en la negociación de condiciones con el propietario.",
              },
              {
                id: "5",
                title: "Firma de contrato y entrega",
                description:
                  "Acompañamos a las partes a la firma del contrato, reunimos la documentación necesaria y hacemos la entrega de la propiedad.",
              },
            ],
            cta: {
              label: "Encontrar arriendo",
              to: "/contacto#formulario",
              icon: FaArrowRight,
            },
          },
          {
            id: "asesoria",
            image: {
              src: "/images/servicios/asesoria.png",
              alt: "Asesoría legal inmobiliaria",
              className: "w-64 h-48 object-contain mb-6",
            },
            title: "Asesoría legal inmobiliaria",
            description: "Ofrecemos asesoría legal inmobiliaria con un proceso claro, acompañado y seguro, respaldado por un abogado especialista que revisa y asesora todas las etapas legales para garantizar operaciones claras, seguras y conformes a la normativa vigente.",
            subItemsList: [
              {
                id: "1",
                title: "Respaldo de un abogado especialista en derecho inmobiliario.",
                description:
                  "",
              },
              {
                id: "2",
                title: "Revisión y asesoría en todas las etapas legales del proceso.",
                description:
                  "",
              },
              {
                id: "3",
                title: "Revisión de promesas de compraventa.",
                description:
                  "",
              },
              {
                id: "4",
                title: "Estudio de títulos.",
                description:
                  "",
              },
              {
                id: "5",
                title: "Revisión de contratos de compraventa inmobiliaria.",
                description:
                  "",
              },
              {
                id: "6",
                title: "Anticipación de riesgos y resguardo de los intereses del cliente.",
                description:
                  "",
              },
              {
                id: "7",
                title: "Acompañamiento legal durante todo el proceso de compra o venta.",
                description:
                  "",
              },
            ],
            cta: {
              label: "Solicitar asesoría",
              to: "/contacto#formulario",
              icon: FaArrowRight,
            },
          },
          {
            id: "tasaciones",
            image: {
              src: "/images/servicios/tasacion.png",
              alt: "Tasación profesional de propiedades",
              className: "w-64 h-48 object-contain mb-6",
            },
            title: "Tasación profesional de propiedades",
            description: "Nuestro servicio de tasación está orientado a propietarios que buscan tomar decisiones informadas, ya sea para venta, arriendo, herencias, regularizaciones o procesos financieros. La tasación permite definir un valor real y competitivo, clave para vender o arrendar en plazos razonables y con respaldo técnico. Determinamos el valor real de tu propiedad para que tomes decisiones seguras y bien informadas.",
            subItemsList: [
              {
                id: "1",
                title: "Tasador profesional",
                description:
                  "Contamos con un tasador profesional que realiza evaluaciones objetivas y fundamentadas, considerando el mercado actual, la ubicación, las características del inmueble y ventas comparables en la zona.",
              },
              {
                id: "2",
                title: "Análisis del mercado inmobiliario local",
                description:
                  "",
              },
              {
                id: "3",
                title: "Revisión de propiedades comparables",
                description:
                  "",
              },
              {
                id: "4",
                title: "Características técnicas y estado del inmueble",
                description:
                  "",
              },
              {
                id: "5",
                title: "Ubicación, entorno y plusvalía",
                description:
                  "",
              },
              {
                id: "6",
                title: "Normativa y antecedentes disponibles",
                description:
                  "",
              },
            ],
            cta: {
              label: "Solicitar tasación",
              to: "/contacto#formulario",
              icon: FaArrowRight,
            },
          },
        ],
      },
    },
  },
};

export default servicesData;
