// ============================================================
//  VEBAUTI Consulting — ARCHIVO DE DATOS DEL SITIO
//  Aquí cambias tus datos del negocio, los mensajes de WhatsApp
//  y las preguntas de los formularios de cotización.
//
//  Reglas para no romper nada:
//   1. Cambia solo el texto que está ENTRE comillas "así".
//   2. No borres comas, llaves { } ni corchetes [ ].
//   3. Si quieres usar comillas dentro de un texto, usa « » o ' '.
//
//  Para tu bot de WhatsApp: todo lo que va después de
//  "window.CONTENIDO = " y antes del último ";" es JSON válido.
// ============================================================
window.CONTENIDO = {
  "negocio": {
    "nombreComercial": "VEBAUTI CONSULTING",
    "lema": "Tecnología, cumplimiento y experiencia que impulsan tu negocio.",
    "nombreFiscal": "VEBAUTI CONSULTING",
    "calleYNumero": "CIRCUITO CUERAMO 68",
    "colonia": "SAN GUILLERMO",
    "codigoPostal": "CP 58100",
    "domicilioCompleto": "CIRCUITO CUERAMO 68, SAN GUILLERMO, C.P.58100, Morelia, Michoacán, México",
    "atencionPresencial": "Morelia, Michoacán",
    "telefono": "443 128 1947",
    "whatsapp": "443 128 1947",
    "correo": "[informacion@vebauticonsulting.mx]",
    "dominio": "vebauticonsulting.mx",
    "horario": "Lunes a viernes de 9:00 a 18:00 h",
    "registroSTPS": "[número de registro como agente capacitador externo]",
    "web3formsKey": "ecd1672d-052a-4910-bb47-bd573cfa3aac",
    "fundador": {
      "nombre": "VEBAUTI CONSULTING",
      "cargo": "Fundador y director de proyectos",
      "foto": ""
    },
    "especialista": {
      "nombre": "Dra. Patricia",
      "cargo": "Especialista en salud ambiental",
      "foto": ""
    }
  },
  "whatsapp": {
    "general": "Hola, vengo del sitio web de VEBAUTI Consulting y me gustaría recibir información.",
    "tecnologia": "Hola, vengo del sitio web. Me interesa una solución de tecnología o automatización para mi negocio.",
    "proyectos": "Hola, vengo del sitio web. Me interesa la dirección de un proyecto de sistemas (SAP u otra tecnología).",
    "albercas": "Hola, vengo del sitio web. Me interesa un servicio de calidad del agua en albercas (NOM-245).",
    "rpbi": "Hola, vengo del sitio web. Me interesa un servicio de manejo de RPBI (NOM-087)."
  },
  "formularios": {
    "albercas": {
      "titulo": "Agua de calidad en albercas",
      "campos": [
        {
          "id": "servicio",
          "etiqueta": "¿En cuál de nuestros servicios estás interesado?",
          "tipo": "opciones",
          "requerido": true,
          "opciones": [
            "Capacitación teórica del personal (NOM-245 y percepción de riesgos)",
            "Visita de asesoría técnica o auditoría sanitaria en sitio",
            "Taller práctico de medición de parámetros y tratamiento químico",
            "Paquete integral para apertura o regularización ante la autoridad sanitaria"
          ]
        },
        {
          "id": "establecimiento",
          "etiqueta": "¿Para qué tipo de establecimiento requieres el servicio?",
          "tipo": "opciones",
          "requerido": true,
          "opciones": [
            "Balneario o parque acuático",
            "Hotel o motel",
            "Escuela de natación o club deportivo",
            "Alberca residencial o privada",
            "Otro"
          ]
        },
        {
          "id": "albercas",
          "etiqueta": "¿Cuántas albercas o cuerpos de agua tienen tus instalaciones?",
          "tipo": "opciones",
          "requerido": true,
          "opciones": [
            "1 alberca",
            "De 2 a 5 albercas",
            "Más de 5 albercas"
          ]
        },
        {
          "id": "agua",
          "etiqueta": "¿Qué tipo de agua utilizan principalmente?",
          "tipo": "opciones",
          "requerido": true,
          "opciones": [
            "Agua fría o templada con caldera",
            "Agua termal o de manantial"
          ],
          "nota": {
            "cuando": "Agua termal o de manantial",
            "texto": "Las aguas termales y templadas requieren un enfoque prioritario en la prevención de Amibas de Vida Libre (AVL), eje central de nuestras capacitaciones."
          }
        },
        {
          "id": "motivo",
          "etiqueta": "¿Cuál es el motivo principal por el que buscas asesoría?",
          "tipo": "opciones",
          "requerido": true,
          "opciones": [
            "Prepararme para una inspección o verificación sanitaria",
            "Problemas recurrentes con el agua (turbiedad, control de cloro)",
            "Capacitar al personal de nuevo ingreso",
            "Mejorar los protocolos de seguridad biológica y la salud de los usuarios"
          ]
        },
        {
          "id": "personas",
          "etiqueta": "¿Cuántas personas tomarían la capacitación o el taller?",
          "tipo": "opciones",
          "requerido": true,
          "opciones": [
            "De 1 a 3 personas",
            "De 4 a 10 personas",
            "Más de 10 personas (grupo corporativo)"
          ]
        },
        {
          "id": "modalidad",
          "etiqueta": "¿En qué modalidad prefieres la actividad?",
          "tipo": "opciones",
          "requerido": true,
          "opciones": [
            "Presencial en mis instalaciones",
            "En línea (solo teoría)",
            "Híbrida"
          ]
        },
        {
          "id": "ubicacion",
          "etiqueta": "Estado y municipio donde se encuentra tu alberca o negocio",
          "tipo": "texto",
          "requerido": true,
          "ejemplo": "Michoacán, Morelia"
        },
        {
          "id": "fecha",
          "etiqueta": "¿Para cuándo lo necesitas?",
          "tipo": "opciones",
          "requerido": true,
          "opciones": [
            "Lo antes posible (esta semana)",
            "En los próximos 15 días",
            "El siguiente mes",
            "Solo quiero una cotización informativa"
          ]
        },
        {
          "id": "nombre",
          "etiqueta": "Nombre completo",
          "tipo": "texto",
          "requerido": true,
          "ejemplo": "María López"
        },
        {
          "id": "correo",
          "etiqueta": "Correo electrónico",
          "tipo": "correo",
          "requerido": true,
          "ejemplo": "nombre@tuempresa.com"
        },
        {
          "id": "whatsapp",
          "etiqueta": "WhatsApp (10 dígitos)",
          "tipo": "telefono",
          "requerido": true,
          "ejemplo": "443 123 4567"
        }
      ]
    },
    "rpbi": {
      "titulo": "Manejo de RPBI",
      "campos": [
        {
          "id": "servicio",
          "etiqueta": "¿Qué servicio te interesa?",
          "tipo": "opciones",
          "requerido": true,
          "opciones": [
            "Curso teórico-práctico de 4 horas",
            "Auditoría en sitio con checklist y dictamen de hallazgos",
            "Diseño de la ruta de recolección interna",
            "Paquete integral (curso, auditoría y ruta)"
          ]
        },
        {
          "id": "establecimiento",
          "etiqueta": "Tipo de establecimiento",
          "tipo": "opciones",
          "requerido": true,
          "opciones": [
            "Clínica u hospital",
            "Consultorio médico o dental",
            "Laboratorio clínico o banco de sangre",
            "Clínica veterinaria",
            "Estudio de tatuaje o perforaciones",
            "Otro"
          ]
        },
        {
          "id": "nivel",
          "etiqueta": "Nivel de generador según la NOM-087",
          "tipo": "opciones",
          "requerido": true,
          "opciones": [
            "Nivel I",
            "Nivel II",
            "Nivel III",
            "No lo sé; necesito que me ayuden a determinarlo"
          ]
        },
        {
          "id": "personas",
          "etiqueta": "¿Cuántas personas se capacitarían?",
          "tipo": "opciones",
          "requerido": true,
          "opciones": [
            "De 1 a 5 personas",
            "De 6 a 15 personas",
            "Más de 15 personas"
          ]
        },
        {
          "id": "modalidad",
          "etiqueta": "Modalidad",
          "tipo": "opciones",
          "requerido": true,
          "opciones": [
            "Presencial en mis instalaciones",
            "En línea (solo teoría)",
            "Híbrida"
          ]
        },
        {
          "id": "ubicacion",
          "etiqueta": "Estado y municipio",
          "tipo": "texto",
          "requerido": true,
          "ejemplo": "Michoacán, Uruapan"
        },
        {
          "id": "fecha",
          "etiqueta": "¿Para cuándo lo necesitas?",
          "tipo": "opciones",
          "requerido": true,
          "opciones": [
            "Lo antes posible (esta semana)",
            "En los próximos 15 días",
            "El siguiente mes",
            "Solo quiero una cotización informativa"
          ]
        },
        {
          "id": "nombre",
          "etiqueta": "Nombre completo",
          "tipo": "texto",
          "requerido": true,
          "ejemplo": "María López"
        },
        {
          "id": "correo",
          "etiqueta": "Correo electrónico",
          "tipo": "correo",
          "requerido": true,
          "ejemplo": "nombre@tuempresa.com"
        },
        {
          "id": "whatsapp",
          "etiqueta": "WhatsApp (10 dígitos)",
          "tipo": "telefono",
          "requerido": true,
          "ejemplo": "443 123 4567"
        }
      ]
    },
    "proyectos": {
      "titulo": "Dirección de proyectos y consultoría de sistemas",
      "campos": [
        {
          "id": "servicio",
          "etiqueta": "¿Qué necesitas?",
          "tipo": "opciones",
          "requerido": true,
          "opciones": [
            "Dirección de un proyecto de implementación",
            "Migración a SAP S/4HANA",
            "PMO o rescate de un proyecto desviado",
            "Mapeo y rediseño de procesos",
            "Gestión del cambio y capacitación de usuarios",
            "Integración de especialistas para mi equipo"
          ]
        },
        {
          "id": "sistema",
          "etiqueta": "¿Qué sistema o tecnología involucra?",
          "tipo": "opciones",
          "requerido": true,
          "opciones": [
            "SAP",
            "Otro ERP",
            "CRM",
            "Inteligencia artificial o automatización",
            "Nube (Azure u otra)",
            "Aún no lo definimos"
          ]
        },
        {
          "id": "etapa",
          "etiqueta": "¿En qué etapa está el proyecto?",
          "tipo": "opciones",
          "requerido": true,
          "opciones": [
            "Lo estamos evaluando",
            "Por iniciar",
            "En curso",
            "En curso, pero con retrasos o desviaciones",
            "Ya en operación; buscamos mejorar"
          ]
        },
        {
          "id": "empresa",
          "etiqueta": "Empresa",
          "tipo": "texto",
          "requerido": true,
          "ejemplo": "Nombre de tu empresa"
        },
        {
          "id": "tamano",
          "etiqueta": "Tamaño de la empresa",
          "tipo": "lista",
          "requerido": false,
          "opciones": [
            "Menos de 50 personas",
            "De 50 a 250 personas",
            "Más de 250 personas"
          ]
        },
        {
          "id": "detalle",
          "etiqueta": "Cuéntanos brevemente tu proyecto",
          "tipo": "parrafo",
          "requerido": false,
          "ejemplo": "Qué buscan lograr, fechas clave, módulos o áreas involucradas"
        },
        {
          "id": "nombre",
          "etiqueta": "Nombre completo",
          "tipo": "texto",
          "requerido": true,
          "ejemplo": "María López"
        },
        {
          "id": "correo",
          "etiqueta": "Correo electrónico",
          "tipo": "correo",
          "requerido": true,
          "ejemplo": "nombre@tuempresa.com"
        },
        {
          "id": "whatsapp",
          "etiqueta": "WhatsApp (10 dígitos)",
          "tipo": "telefono",
          "requerido": true,
          "ejemplo": "443 123 4567"
        }
      ]
    },
    "tecnologia": {
      "titulo": "Soluciones tecnológicas a la medida",
      "campos": [
        {
          "id": "solucion",
          "etiqueta": "¿Qué te gustaría resolver?",
          "tipo": "opciones",
          "requerido": true,
          "opciones": [
            "Atención automática por WhatsApp",
            "Tablero web o portal con usuarios y permisos",
            "Registro de clientes sin duplicados y asignación a vendedores",
            "Recordatorios de cita, calendario, reportes o comisiones",
            "Automatización con Airtable",
            "Desarrollo a la medida en .NET o Azure",
            "Solución con inteligencia artificial",
            "Aún no estoy seguro"
          ]
        },
        {
          "id": "giro",
          "etiqueta": "Giro de tu negocio",
          "tipo": "texto",
          "requerido": true,
          "ejemplo": "Inmobiliaria, clínica, distribuidora…"
        },
        {
          "id": "equipo",
          "etiqueta": "¿Cuántas personas usarían la solución?",
          "tipo": "opciones",
          "requerido": true,
          "opciones": [
            "De 1 a 5",
            "De 6 a 20",
            "De 21 a 50",
            "Más de 50"
          ]
        },
        {
          "id": "herramientas",
          "etiqueta": "¿Qué herramientas usan hoy?",
          "tipo": "texto",
          "requerido": false,
          "ejemplo": "Excel, WhatsApp Business, Google Calendar…"
        },
        {
          "id": "fecha",
          "etiqueta": "¿Para cuándo lo necesitas?",
          "tipo": "opciones",
          "requerido": true,
          "opciones": [
            "Lo antes posible",
            "En el próximo mes",
            "En los próximos 3 meses",
            "Solo quiero una cotización informativa"
          ]
        },
        {
          "id": "detalle",
          "etiqueta": "Cuéntanos más (opcional)",
          "tipo": "parrafo",
          "requerido": false,
          "ejemplo": "Qué te quita más tiempo hoy y qué te gustaría que pasara"
        },
        {
          "id": "nombre",
          "etiqueta": "Nombre completo",
          "tipo": "texto",
          "requerido": true,
          "ejemplo": "María López"
        },
        {
          "id": "correo",
          "etiqueta": "Correo electrónico",
          "tipo": "correo",
          "requerido": true,
          "ejemplo": "nombre@tuempresa.com"
        },
        {
          "id": "whatsapp",
          "etiqueta": "WhatsApp (10 dígitos)",
          "tipo": "telefono",
          "requerido": true,
          "ejemplo": "443 123 4567"
        }
      ]
    },
    "contacto": {
      "titulo": "Contacto general",
      "campos": [
        {
          "id": "interes",
          "etiqueta": "¿Sobre qué tema nos escribes?",
          "tipo": "lista",
          "requerido": true,
          "opciones": [
            "Soluciones tecnológicas",
            "Dirección de proyectos / SAP",
            "Calidad del agua en albercas",
            "Manejo de RPBI",
            "Otro"
          ]
        },
        {
          "id": "nombre",
          "etiqueta": "Nombre completo",
          "tipo": "texto",
          "requerido": true,
          "ejemplo": "María López"
        },
        {
          "id": "correo",
          "etiqueta": "Correo electrónico",
          "tipo": "correo",
          "requerido": true,
          "ejemplo": "nombre@tuempresa.com"
        },
        {
          "id": "whatsapp",
          "etiqueta": "WhatsApp (10 dígitos)",
          "tipo": "telefono",
          "requerido": true,
          "ejemplo": "443 123 4567"
        },
        {
          "id": "mensaje",
          "etiqueta": "Mensaje",
          "tipo": "parrafo",
          "requerido": true,
          "ejemplo": "¿En qué podemos ayudarte?"
        }
      ]
    }
  }
};
