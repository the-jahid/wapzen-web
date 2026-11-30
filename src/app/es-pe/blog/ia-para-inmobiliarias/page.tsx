import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/pageMetadata";
import { blogPost } from "@/lib/blogPosts";
import { Comparison } from "@/components/marketing/MarketingPage";
import { ChatExample } from "@/components/marketing/IndustryBlocks";
import { InlineCta, Note } from "@/components/blog/BlogPost";
import { QaPost } from "@/components/blog/QaPost";

// Búsquedas (autocompletado de Google, YouTube y DuckDuckGo con gl=pe, 2026-11-30, ver
// docs/seo-research.md, "Peru round 2 and Dutch posts", y docs/seo-blog-peru-nl-research.mjs pe):
// el grupo inmobiliario sumó 791, el más alto de Perú sin artículo: "crm inmobiliario gratis"
// (56, 3/3), "ia para inmobiliarias" (30, 3/3), "crm inmobiliario" (30, 3/3), "chatbot para
// inmobiliarias" (20), "ia para agentes inmobiliarios" (20), "whatsapp business para
// inmobiliarias" (19). Cifras de mercado: CODIP vía Gestión y Forbes Perú (enero de 2026).
// Texto: Wapzen "gratis" / "totalmente gratis" (regla del usuario del 2026-11-18), nunca
// "ilimitado" ni "para siempre"; sin límites ni riesgo de bloqueo. Sigue diciendo que no es un
// producto oficial de Meta, que no es un CRM y que no escribe primero a gente nueva (los
// seguimientos solo van en chats que ya existen). Usar Take Order para pedidos de visita no
// está probado: el texto pide probarlo. El agente de voz se describe como funcionando y su CTA
// abre WhatsApp. Tarifas de Meta: revisar cada trimestre (1 de ene/abr/jul/oct).
const href = "/es-pe/blog/ia-para-inmobiliarias";
const post = blogPost(href);
const voiceAccess = `https://wa.me/8801701750469?text=${encodeURIComponent("Hola, quiero activar el agente de voz de Wapzen en mi inmobiliaria en Perú.")}`;

export const metadata: Metadata = pageMetadata({ title: post.title, description: post.description, path: href, locale: "es-PE", article: { publishedTime: post.published, modifiedTime: post.updated } });

const answers = [
  ["“¿Cuánto cuesta el depa de 2 dormitorios?”", "Sí", "Con tu lista de precios por tipología y piso"],
  ["“¿Cuándo entregan? ¿Está en planos?”", "Sí", "Con la etapa y la fecha de entrega que le diste"],
  ["“¿Aplica para MiVivienda o Techo Propio?”", "Sí", "Con lo que tú escribiste sobre cada proyecto"],
  ["“¿Cuánto es la inicial? ¿Aceptan crédito de cualquier banco?”", "Sí", "Con tus condiciones de pago y bancos aliados"],
  ["“Mándame el plano y fotos del piloto”", "Sí", "Envía los archivos que subiste en Images & Files"],
  ["“Quiero visitar el piloto el sábado”", "En parte", "Toma el pedido de visita; tu asesor lo confirma"],
  ["“¿Me aprueban el crédito con mi sueldo?”", "No", "No evalúa créditos: lo deriva al asesor o al banco"],
  ["“Te separo hoy si me haces descuento”", "No", "No negocia precios: avisa al asesor al momento"],
];

const qualify = [
  ["Proyecto o zona", "“¿Qué proyecto te interesa, o en qué distrito buscas?”"],
  ["Tipología", "“¿Cuántos dormitorios necesitas?”"],
  ["Presupuesto", "“¿Más o menos qué presupuesto tienes?”"],
  ["Financiamiento", "“¿Comprarías con crédito hipotecario, MiVivienda, Techo Propio o al contado?”"],
  ["Plazo", "“¿Para cuándo quieres mudarte?”"],
  ["Uso", "“¿Es para vivir o para alquilar?”"],
];

const crm = [
  ["Atender WhatsApp al momento, de día y de noche", "No", "Sí"],
  ["Embudo de ventas, etapas y reportes por asesor", "Sí", "No"],
  ["Calificar al interesado con tus preguntas", "Con formularios", "En la conversación"],
  ["Guardar cada conversación", "Si se integra", "Sí, en el panel"],
  ["Avisar a un asesor por WhatsApp cuando hay un lead caliente", "Depende del CRM", "Sí, con Human Intervention"],
  ["Pasar el lead a tu CRM", "—", "Con una herramienta de API, si tu CRM tiene API"],
];

const costs = [
  ["Para empezar", "Plataforma de pago, casi siempre en dólares, y aprobación de Meta", "Gratis y sin tarjeta"],
  ["Respuesta a un interesado con número peruano", "1,000 gratis al mes por número; luego US$0.030 cada una", "No aplica: no usa la API de Meta"],
  ["Mensaje de marketing a un número peruano", "US$0.0703 cada uno", "No envía campañas"],
  ["Llamadas de WhatsApp", "Plataforma de voz aparte", "Agente de voz incluido"],
  ["Insignia verde y plantillas aprobadas", "Sí", "No"],
];

const prompt = `Eres la asistente virtual de Inmobiliaria Demo, en Lima, Perú.
Di en tu primer mensaje que eres una asistente virtual de Inmobiliaria Demo.
Responde en mensajes cortos, de dos o tres frases, y haz una sola pregunta a la vez.
Usa solo la información que te dimos sobre los proyectos: precios de lista, tipologías, metrajes, etapa, fecha de entrega, inicial, bancos y si el proyecto califica a MiVivienda o Techo Propio. Si no tienes un dato, dilo y ofrece que un asesor responda.
Nunca inventes precios, descuentos, stock de departamentos ni fechas de entrega. Nunca digas que un crédito será aprobado.
Para entender qué busca la persona, pregunta en este orden, solo lo que falte: proyecto o distrito, número de dormitorios, presupuesto aproximado, forma de pago (crédito hipotecario, MiVivienda, Techo Propio o contado) y para cuándo quiere mudarse.
Si la persona quiere visitar el piloto o la sala de ventas, pide día, hora aproximada y nombre completo, repite los datos y pide que los confirme. Avisa que un asesor confirmará la visita por este chat.
Si la persona pide descuento, quiere separar un departamento, pregunta por un trámite legal o se queja, llama a una persona del equipo.
No pidas boletas de pago, estados de cuenta ni el número de DNI por este chat: el asesor los solicita cuando hagan falta.
Horario de la sala de ventas: lunes a sábado de 10:00 a 19:00 y domingos de 10:00 a 14:00, hora del Perú.`;

const turns = [
  { from: "patient" as const, text: "Hola, vi el aviso del Edificio Demo en Lince. ¿Cuánto está el de 2 dormitorios?" },
  { from: "agent" as const, text: "¡Hola! Soy la asistente virtual de Inmobiliaria Demo. Los departamentos de 2 dormitorios del Edificio Demo tienen 64 a 68 m² y su precio de lista empieza en S/ 389,000. ¿Te envío el plano?" },
  { from: "patient" as const, text: "Sí, porfa. ¿Y aplica para MiVivienda?" },
  { from: "agent" as const, text: "Te envío el plano del departamento tipo. Sí, este proyecto califica al Nuevo Crédito MiVivienda en los departamentos dentro del rango de precio del programa. ¿Pensabas comprar con crédito hipotecario?" },
  { from: "patient" as const, text: "Sí, con crédito. ¿Puedo ver el piloto el sábado?" },
  { from: "agent" as const, text: "¡Claro! ¿A qué hora te acomoda el sábado y cuál es tu nombre completo?" },
  { from: "patient" as const, text: "11 am, Rosa Huamán" },
  { from: "agent" as const, text: "Anoto: visita al piloto del Edificio Demo el sábado a las 11:00, Rosa Huamán, compra con crédito hipotecario. ¿Está correcto? Un asesor te confirma por este chat." },
];

const sources = [
  { label: "Gestión: mercado inmobiliario en Lima 2025, ventas récord y zonas que lideraron, según CODIP (enero de 2026)", href: "https://gestion.pe/economia/empresas/mercado-inmobiliario-en-lima-2025-ventas-record-y-zonas-que-lideraron-noticia/" },
  { label: "Forbes Perú: la venta de viviendas en Lima aumentó un 19% en 2025 (enero de 2026)", href: "https://forbes.pe/negocios/2026-01-27/la-venta-de-viviendas-en-lima-aumento-un-19-en-2025/" },
  { label: "Ley 29080, Ley de creación del Registro del Agente Inmobiliario del Ministerio de Vivienda", href: "https://peru.justia.com/federales/leyes/29080-sep-7-2007/gdoc" },
  { label: "Meta: precios de la plataforma de WhatsApp Business", href: "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing" },
  { label: "Zernio: tarifas de WhatsApp por país, lista del 1 de octubre de 2026", href: "https://zernio.com/whatsapp-api-pricing" },
  { label: "El Peruano: Indecopi confirma multa por enviar publicidad sin consentimiento (marzo de 2026)", href: "https://elperuano.pe/noticia/292050-indecopi-confirma-multa-a-claro-por-enviar-publicidad-sin-consentimiento" },
  { label: "El Peruano: el Libro de Reclamaciones y la plataforma gratuita de Indecopi (diciembre de 2025)", href: "https://elperuano.pe/noticia/284176-mas-orden-mas-clientes-activa-tu-libro-de-reclamaciones-sin-pagar-un-sol" },
  { label: "Gob.pe: Decreto Supremo N.° 016-2024-JUS, reglamento de la Ley 29733", href: "https://www.gob.pe/institucion/anpd/normas-legales/6554453-16-2024-jus" },
];

const questions = [
  {
    id: "existe",
    q: "¿Existe una IA para inmobiliarias en Perú que atienda por WhatsApp?",
    answer: "Sí. Wapzen pone un agente de IA en el WhatsApp de tu inmobiliaria o de tu proyecto: responde precios, metrajes, fecha de entrega y financiamiento con tu información, envía planos y fotos, califica al interesado y toma pedidos de visita, a cualquier hora. Es gratis, sin tarjeta, en el número que ya usas y sin clave de API de Meta.",
    body: <>
      <p>El mercado se mueve. Según la Confederación de Desarrolladores Inmobiliarios del Perú (CODIP), en 2025 se vendieron <strong>24,713 viviendas en Lima</strong>, un 19% más que en 2024, con una facturación de más de S/ 11,000 millones. El ticket promedio fue de unos <strong>S/ 456,000</strong> por un departamento de 66 m², y el 68.1% de las ventas estuvo en los rangos de Vivienda de Interés Social.</p>
      <p>Con tickets así, cada interesado cuenta. Y la mayoría escribe por WhatsApp fuera de horario: de noche, después del trabajo o el domingo, cuando la sala de ventas está cerrada. Le escribe a varias inmobiliarias a la vez, y la que responde primero con datos claros consigue la visita.</p>
      <p>Un agente de IA responde en ese momento. En <strong>Wapzen</strong> lo conectas al número de tu inmobiliaria o de tu asesor, le das la información de tus proyectos y atiende por ti. <strong>Es gratis y sin tarjeta</strong>, y la IA ya viene incluida.</p>
    </>,
  },
  {
    id: "responde",
    q: "¿Qué responde un agente de IA a quien pregunta por un departamento?",
    answer: "Responde lo que el asesor contesta veinte veces al día: precio de lista por tipología, metraje, piso, etapa del proyecto, fecha de entrega, cuota inicial, bancos y si califica a MiVivienda o Techo Propio. No negocia descuentos ni evalúa créditos: esos casos los pasa a un asesor.",
    body: <>
      <p>Así conversa el agente, en el ejemplo de una inmobiliaria inventada:</p>
      <ChatExample
        business="Inmobiliaria Demo"
        labels={{ subtitle: "WhatsApp · agente de IA", agent: "Agente: ", patient: "Interesada: " }}
        turns={turns}
        caption="Conversación ilustrativa de una inmobiliaria ficticia, un martes a las 10:40 de la noche. Precios, metrajes y programas salen de la información que sube la inmobiliaria."
        points={[
          { title: "Responde de noche", body: "La interesada escribió con la sala de ventas cerrada y recibió precio y plano al momento." },
          { title: "Califica sin interrogar", body: "Averigua la forma de pago dentro de la conversación, con una pregunta a la vez." },
          { title: "Deja la visita lista", body: "Día, hora, nombre y forma de pago quedan en el chat para que el asesor confirme." },
          { title: "Usa tu lista de precios", body: "Si un dato no está en tu información, lo dice en lugar de inventar." },
        ]}
      />
      <Comparison caption="Qué responde un agente de IA de WhatsApp en una inmobiliaria" columns={["¿Responde?", "Cómo"]} rows={answers} />
    </>,
  },
  {
    id: "calificar",
    q: "¿Cómo califica a los interesados antes de pasarlos a un asesor?",
    answer: "Con las preguntas que tú le escribes en las instrucciones, una a la vez y dentro de la conversación: proyecto o distrito, número de dormitorios, presupuesto, forma de pago y plazo. Cuando alguien quiere separar, pide descuento o está listo para visitar, la función Human Intervention avisa a tu asesor por WhatsApp con el nombre, el número y el motivo.",
    body: <>
      <Comparison caption="Seis preguntas para calificar a un interesado en un departamento" columns={["Pregunta que hace el agente"]} rows={qualify} />
      <ul>
        <li><strong>No hace un formulario.</strong> El agente pregunta solo lo que falta. Si la persona ya dijo “busco 3 dormitorios en Surco”, no lo vuelve a preguntar.</li>
        <li><strong>Avisa al asesor correcto.</strong> En Human Intervention describes cuándo llamar a una persona (“cuando alguien quiera separar o pida descuento”) y el número de WhatsApp que recibe el aviso. El aviso trae el nombre del cliente, su número con enlace directo, el motivo y su último mensaje.</li>
        <li><strong>El asesor toma el chat.</strong> Si activas el interruptor, la IA deja de responder a ese cliente después del aviso, y el asesor sigue la conversación desde el mismo número. En la página Conversations la ves marcada en rojo.</li>
      </ul>
    </>,
  },
  {
    id: "visitas",
    q: "¿Puede agendar visitas al piloto o a la sala de ventas?",
    answer: "Puede tomar el pedido de visita: día, hora, nombre y proyecto, repetidos para que el interesado los confirme. Con la herramienta Take Order ese pedido se guarda en la página Orders y llega al WhatsApp que elijas. La agenda la confirma tu asesor, porque Wapzen no trae calendario propio, salvo que conectes el tuyo con una herramienta de API.",
    body: <>
      <ol>
        <li><strong>Horarios fijos:</strong> escribe en las instrucciones los días y horas de la sala de ventas. El agente sabe la fecha y la hora del Perú, así que no ofrece un domingo por la tarde si cierras a las 14:00.</li>
        <li><strong>Pedido de visita:</strong> el agente repite los datos y los guarda cuando el interesado confirma.</li>
        <li><strong>Aviso inmediato:</strong> cada pedido nuevo llega al número de WhatsApp que pongas, por ejemplo el del asesor de turno.</li>
        <li><strong>Confirmación:</strong> el asesor confirma por el mismo chat.</li>
      </ol>
      <Note>Take Order se pensó para pedidos de productos. Pruébalo con dos o tres visitas de prueba antes de depender de él, y deja claro en las instrucciones que la visita queda firme cuando el asesor la confirma.</Note>
    </>,
  },
  {
    id: "planos",
    q: "¿Envía planos, fotos y la ficha del proyecto?",
    answer: "Sí. En Images & Files subes los planos de cada tipología, fotos del piloto y de las áreas comunes, la ficha del proyecto en PDF y la ubicación, cada uno con una nota de cuándo enviarlo, y el agente los manda cuando el interesado los pide. También puede leer tu página web con la tarjeta Web Search, y entiende las notas de voz y las fotos que te envían.",
    body: <>
      <ul>
        <li><strong>Un archivo por tipología</strong>, con su nota: “envíalo cuando pregunten por el de 3 dormitorios del Edificio Demo”.</li>
        <li><strong>La ficha del proyecto en PDF,</strong> con acabados, áreas comunes y forma de pago.</li>
        <li><strong>Tu web como fuente.</strong> Si tus proyectos están en tu página, el agente puede leerlos. Haz preguntas de prueba y revisa que responda lo mismo que dice la web.</li>
        <li><strong>Notas de voz y capturas.</strong> Muchos interesados mandan un audio o la captura del aviso que vieron. El agente transcribe el audio, lee la imagen y responde por texto.</li>
      </ul>
      <p>Cuando cambie la lista de precios o se agote una tipología, actualiza tu información: el agente responde con lo que le diste.</p>
    </>,
  },
  {
    id: "seguimiento",
    q: "¿Hace seguimiento a los interesados que dejaron de responder?",
    answer: "Sí, en los chats que ya existen. En la página Follow-ups escribes con tus palabras a quién hacer seguimiento, cuándo y qué decir, por ejemplo a quien pidió el plano y no agendó visita. La IA lee cada conversación y escribe un mensaje corto sobre el departamento que esa persona preguntó. Puedes revisar los borradores antes o dejar que se envíen solos.",
    body: <>
      <ul>
        <li><strong>Sobre lo que se habló.</strong> El seguimiento menciona el proyecto y la tipología de ese chat, no un texto igual para todos.</li>
        <li><strong>Con frecuencia a tu elección:</strong> cada 6, 12, 24 o 48 horas, o el intervalo que pongas.</li>
        <li><strong>Con respeto.</strong> Envía como máximo un seguimiento por cada mensaje del cliente, se salta los chats cerrados, los grupos y los chats donde apagaste la IA, y no escribe a quien pidió que no le escriban más.</li>
        <li><strong>No escribe a gente nueva.</strong> Wapzen no envía campañas ni mensajes masivos: solo responde y hace seguimiento en conversaciones que el cliente empezó.</li>
      </ul>
      <InlineCta title="Responde a cada interesado en el momento" body="Gratis: sin tarjeta, sin clave de API de Meta y en el número que ya tienes." label="Empieza gratis" />
    </>,
  },
  {
    id: "crm",
    q: "¿Reemplaza a un CRM inmobiliario gratis?",
    answer: "No, y no lo intenta. Un CRM inmobiliario ordena el embudo, las etapas y los reportes por asesor. Wapzen atiende el WhatsApp: responde al momento, califica, guarda cada conversación y avisa al asesor. Se complementan. Si tu CRM tiene una API, una herramienta de API puede pasarle cada lead calificado.",
    body: <>
      <Comparison caption="CRM inmobiliario frente a un agente de IA de WhatsApp como Wapzen" columns={["CRM inmobiliario", "Wapzen"]} rows={crm} />
      <p>Si hoy no tienes CRM y tus leads viven en el WhatsApp del asesor, Wapzen ya te da orden: cada conversación queda guardada en el panel, los pedidos de visita en Orders y los leads calientes marcados en rojo. Cuando el volumen crezca, sumas un CRM sin cambiar de número.</p>
    </>,
  },
  {
    id: "costo",
    q: "¿Cuánto cuesta la API de WhatsApp Business para una inmobiliaria en Perú?",
    answer: "Con la API oficial, Meta cobra por mensaje: US$0.030 por cada respuesta a un número peruano después de las primeras 1,000 gratis al mes por número, y US$0.0703 por cada mensaje de marketing, más la plataforma que contrates. Wapzen no usa la API oficial: no hay tarifa de Meta por mensaje y es gratis.",
    body: <>
      <Comparison caption="Atender interesados por WhatsApp en Perú: API oficial frente a Wapzen" columns={["API oficial de WhatsApp Business", "Wapzen"]} rows={costs} />
      <h3>Un ejemplo con números</h3>
      <p>Una inmobiliaria con dos proyectos en venta atiende 40 conversaciones al día, con 10 respuestas en promedio. Son <strong>12,000 respuestas al mes</strong>:</p>
      <ul>
        <li>Se descuentan las 1,000 gratis: quedan 11,000 respuestas.</li>
        <li>11,000 × US$0.030 = <strong>US$330 al mes solo para Meta</strong>, unos S/ 1,139 con el dólar a S/ 3.45, antes de pagar la plataforma y la IA.</li>
        <li><strong>Con Wapzen:</strong> US$0 en tarifas de Meta, porque tu número se conecta como dispositivo vinculado, igual que WhatsApp Web.</li>
      </ul>
      <Note>Tarifas de Meta en dólares de la lista del 1 de octubre de 2026; Meta las revisa cada trimestre. El tipo de cambio es referencial. Si necesitas la insignia verde, plantillas aprobadas o enviar campañas, la API oficial es el camino.</Note>
    </>,
  },
  {
    id: "voz",
    q: "¿También contesta las llamadas de WhatsApp?",
    answer: "Sí. Wapzen tiene un agente de voz con IA que contesta las llamadas de WhatsApp al número de tu inmobiliaria con la misma información del chat, y puede devolver la llamada por WhatsApp a quien lo pidió. Funciona solo con llamadas de WhatsApp, cada agente de voz habla un idioma y no transfiere la llamada a una persona; cada llamada queda con su transcripción.",
    body: <>
      <p>Muchos compradores prefieren llamar antes de visitar un proyecto. El agente de voz responde precio, metraje y fecha de entrega en una conversación hablada, con una pausa de uno o dos segundos antes de cada frase, y tu asesor lee la transcripción después.</p>
      <InlineCta href={voiceAccess} title="Contesta también a quien prefiere llamar" body="Escríbenos por WhatsApp y activamos el agente de voz en tu número." label="Escríbenos por WhatsApp" />
    </>,
  },
  {
    id: "reglas",
    q: "¿Qué reglas aplican en Perú a una inmobiliaria que atiende por WhatsApp?",
    answer: "Cuatro principales. La Ley 29080 creó el Registro del Agente Inmobiliario del Ministerio de Vivienda. El Código de Protección y Defensa del Consumidor exige información cierta sobre precio y condiciones, Libro de Reclamaciones y consentimiento previo para enviar publicidad. Y la Ley 29733 protege los datos personales de tus interesados.",
    body: <>
      <p>Esto es orientación general, no asesoría legal:</p>
      <ul>
        <li><strong>Registro del Agente Inmobiliario.</strong> Si tú o tu empresa están inscritos, dale el número al agente: muchos compradores preguntan si eres formal antes de separar.</li>
        <li><strong>Lo que el agente ofrece te compromete.</strong> Precio, metraje, acabados y fecha de entrega son información al consumidor. Mantén tu lista al día y evita frases como “precio final” si hay gastos aparte.</li>
        <li><strong>Libro de Reclamaciones.</strong> Los reclamos se responden en un plazo máximo de 15 días hábiles. El agente puede indicar dónde está el libro, pero el reclamo lo responde tu equipo.</li>
        <li><strong>Promociones solo con permiso.</strong> El artículo 58.1, literal e, del Código prohíbe enviar comunicaciones comerciales sin el consentimiento previo del consumidor. Por eso los seguimientos deben tratar sobre lo que la persona preguntó.</li>
        <li><strong>Datos personales.</strong> DNI, sueldo y deudas son datos sensibles para el comprador. Pídelos solo cuando hagan falta, por un canal seguro. La base de datos principal de Wapzen está en Singapur, sus servidores en Singapur y Alemania, los archivos de Images & Files se guardan en Corea del Sur, y los proveedores de IA pueden procesar mensajes en Estados Unidos. Los detalles están en la <Link href="/privacy">política de privacidad</Link>, en inglés.</li>
      </ul>
    </>,
  },
  {
    id: "no-hace",
    q: "¿Qué no hace Wapzen en una inmobiliaria?",
    answer: "No es un CRM, no evalúa créditos hipotecarios, no negocia precios, no separa departamentos ni cobra, no ve el stock en tiempo real salvo que conectes tu sistema con una herramienta de API, y no envía campañas ni escribe a números nuevos. Tampoco es un producto oficial de Meta: no trae insignia verde ni plantillas aprobadas.",
    body: <>
      <ul>
        <li><strong>Stock de departamentos:</strong> el agente responde con la información que le diste. Si vendes rápido, actualízala a diario o conecta tu sistema con una herramienta de API.</li>
        <li><strong>Portales y anuncios:</strong> si tu aviso en un portal o tu anuncio en Facebook o Instagram lleva a tu WhatsApp, el agente atiende esos mensajes. No lee los mensajes que llegan dentro del portal o por correo.</li>
        <li><strong>Se conecta como dispositivo vinculado,</strong> igual que WhatsApp Web, en tu número personal o de WhatsApp Business. Sigues usando WhatsApp en tu celular.</li>
        <li><strong>El panel está en inglés;</strong> el agente responde en el idioma del cliente.</li>
        <li>Wapzen es un producto independiente: no pertenece a Meta ni a WhatsApp.</li>
      </ul>
    </>,
  },
  {
    id: "activar",
    q: "¿Cómo activo un agente de IA en el WhatsApp de mi inmobiliaria?",
    answer: "Creas tu cuenta gratis, vinculas tu número con un código de vinculación desde el celular o con un código QR desde la computadora, pegas tus instrucciones, subes la información de cada proyecto y configuras Human Intervention con el número de tu asesor. Después lo pruebas desde otro número con las preguntas difíciles.",
    body: <>
      <ol>
        <li><strong>Crea tu cuenta gratis.</strong> Sin tarjeta y sin clave de API.</li>
        <li><strong>Ten listas las instrucciones.</strong> El agente empieza a responder en cuanto vinculas el número, así que adapta antes el ejemplo de abajo.</li>
        <li><strong>Vincula tu número.</strong> En New chat agent escribes tu número y recibes un código de 8 caracteres. En WhatsApp: Dispositivos vinculados → Vincular un dispositivo → Vincular con el número de teléfono. En una computadora también puedes escanear el código QR.</li>
        <li><strong>Sube tu información.</strong> Una ficha por proyecto con precios de lista, tipologías, metrajes, etapa, entrega, inicial, bancos y programas, en texto, PDF o Word. Los planos y las fotos van en Images & Files.</li>
        <li><strong>Configura Human Intervention</strong> con el número del asesor y cuándo avisarle, y la alerta de Take Order para los pedidos de visita.</li>
        <li><strong>Pruébalo</strong> desde otro número: pide descuento, pregunta por un proyecto que no tienes y manda un audio.</li>
      </ol>
      <p>Estas instrucciones son de una inmobiliaria inventada. Cámbialas por las de tu negocio:</p>
      <pre>{prompt}</pre>
    </>,
  },
];

export default function IaInmobiliariasPePage() {
  return <QaPost
    href={href}
    heading={<>IA para inmobiliarias en Perú.<br /><span>Un agente de WhatsApp que atiende cada lead, gratis.</span></>}
    lead="El interesado escribe por WhatsApp de noche o el domingo: precio, metraje, si aplica a MiVivienda, cuándo puede ver el piloto. Aquí respondemos, una por una, las preguntas de inmobiliarias, constructoras y agentes inmobiliarios del Perú antes de poner un agente de IA en su número: qué responde, cómo califica, cómo avisa al asesor, qué no hace y cómo empezar gratis."
    verdict={{
      title: "La respuesta corta",
      body: <>Sí, una inmobiliaria en Perú puede atender su WhatsApp con IA usando <strong>Wapzen</strong>: responde precios y condiciones de cada proyecto al momento, envía planos y fotos, califica al interesado, toma pedidos de visita, hace seguimiento y avisa a tu asesor cuando hay un lead caliente. <strong>Es gratis y sin tarjeta</strong>, en el número que ya usas, sin clave de API de Meta y sin tarifas de Meta por mensaje.</>,
    }}
    facts={[["Precio", "Gratis"], ["Tarjeta", "No hace falta"], ["Horario", "24 horas"], ["API de Meta", "No hace falta"]]}
    indexTitle="Las 12 preguntas de esta guía"
    answerLabel="Respuesta"
    questions={questions}
    sources={sources}
    related={["/es-pe/blog/ia-para-contadores", "/es-pe/blog/como-vender-por-whatsapp"]}
    product="/es/chatbot-whatsapp-gratis"
    cta={{ heading: <>Que ningún interesado se quede sin respuesta.<br /><span>Empieza gratis hoy.</span></>, body: "Crea tu agente de IA, súbele tus proyectos y vincula tu número en minutos. Sin tarjeta y sin API de Meta." }}
  />;
}
