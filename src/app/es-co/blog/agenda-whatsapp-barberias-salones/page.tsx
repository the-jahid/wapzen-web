import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/pageMetadata";
import { blogPost } from "@/lib/blogPosts";
import { Comparison } from "@/components/marketing/MarketingPage";
import { ChatExample } from "@/components/marketing/IndustryBlocks";
import { InlineCta, Note } from "@/components/blog/BlogPost";
import { QaPost } from "@/components/blog/QaPost";

// Búsquedas (autocompletado de Google, YouTube y DuckDuckGo con gl=co, 2026-12-02, ver
// docs/seo-research.md, "Colombia, Saudi, Egypt and Malaysia round 2", y
// docs/seo-blog-co-sa-eg-my-research.mjs co): el grupo belleza fue el más alto de Colombia (693):
// "agenda para barberia" (20, 2/3), "agendar citas por whatsapp business" (19, 2/3), "ia para salon
// de belleza" (10). Segunda pasada (2026-12-03): la búsqueda más fuerte es "agendar citas por whatsapp
// business" (28-29, en Google, YouTube y DuckDuckGo), luego "agendar citas por whatsapp" (19), "bot de
// whatsapp para agendar citas" (20), "chatbot whatsapp para agendar citas" (17), "agenda para barberia
// gratis", "software para barberia gratis", "recordatorio de citas por whatsapp gratis", "mensaje para
// agendar citas" y "formato para agendar citas". Por eso el título y el H1 van por "agendar citas por
// WhatsApp" y hay una pregunta con mensajes para copiar. Primera página de Google: Mercately, Kommo,
// Infobip, AgendaPro, Aurora Inbox, SchedulingKit (todas de pago o con plan gratis limitado). Cifras: Confecámaras estimó más de 44.300 peluquerías y empresas del sector en
// 2019, solo 35% formales (vía La República); no se halló una cifra nacional más reciente.
// Wapzen no tiene calendario propio: el agente toma la solicitud de cita y la persona la
// confirma, salvo que la agenda del negocio tenga API. Take Order para citas no está probado a
// fondo: el texto pide probarlo. Texto: "totalmente gratis", sin API de Meta ni clave de API,
// "seguro" explicado por cómo se conecta; sin límites, sin bloqueos, nunca "ilimitado".
const href = "/es-co/blog/agenda-whatsapp-barberias-salones";
const post = blogPost(href);
const voiceAccess = `https://wa.me/8801701750469?text=${encodeURIComponent("Hola, quiero activar el agente de voz de Wapzen en mi barbería o salón en Colombia.")}`;

export const metadata: Metadata = pageMetadata({ title: post.title, description: post.description, path: href, locale: "es-CO", article: { publishedTime: post.published, modifiedTime: post.updated } });

const answers = [
  ["“¿Cuánto vale corte y barba?”", "Sí", "Con tu lista de precios"],
  ["“¿Tienen cupo hoy a las 6?”", "Toma la solicitud", "Tú o tu agenda confirman el cupo"],
  ["“Mándame fotos de cortes”", "Sí", "Envía tu catálogo de fotos como álbum"],
  ["“¿Con quién me puedo hacer las uñas en semipermanente?”", "Sí", "Con tu lista de servicios y quién los hace"],
  ["“¿Dónde quedan? ¿Hay parqueadero?”", "Sí", "Con tu dirección y la ubicación"],
  ["“Me quedó mal el tinte, quiero que me lo arreglen”", "No", "Pasa el reclamo a una persona al momento"],
  ["“Mira esta foto, ¿me queda bien ese corte?”", "Con cuidado", "Lee la foto y propone una cita de asesoría"],
];

const cita = [
  ["Servicio", "“¿Qué te vas a hacer: corte, barba, cejas, color, uñas?”"],
  ["Profesional", "“¿Tienes barbero o estilista de preferencia?”"],
  ["Día y hora", "“¿Qué día y a qué hora te queda bien?”"],
  ["Nombre", "“¿A nombre de quién dejo la cita?”"],
  ["Confirmación", "Repite servicio, profesional, día y hora, y espera el “sí”"],
];

const mensajes = [
  ["Bienvenida", "“¡Hola! Gracias por escribir a Barbería El Parche. ¿Qué te quieres hacer y para qué día?”"],
  ["Pedir los datos", "“Para agendarte necesito el servicio, tu barbero de preferencia, el día y la hora, y tu nombre.”"],
  ["Confirmar la cita", "“Listo, Santiago: corte y barba con Kevin el sábado a las 6:00 p. m. Te esperamos en la Cra 15 # 85-20. Si no puedes venir, avísanos por aquí.”"],
  ["Recordatorio", "“Hola, Santiago, te recordamos tu cita de mañana a las 6:00 p. m. con Kevin. ¿Nos confirmas que vienes?”"],
  ["Reprogramar", "“Sin problema, Santiago. ¿Qué otro día y hora te sirven? Te busco cupo con Kevin.”"],
  ["Después del servicio", "“Gracias por venir, Santiago. Si te gustó el corte, ¿nos dejas una reseña en Google? Nos ayuda mucho.”"],
];

const costs = [
  ["Para empezar", "Plataforma de pago y aprobación de Meta", "Gratis, sin tarjeta"],
  ["Clave de API de Meta y número verificado", "Sí, hace falta", "No hace falta"],
  ["Respuestas a clientes en Colombia", "1.000 gratis al mes por número; luego US$0,0008 cada una", "No aplica: no usa la API de Meta"],
  ["Recordatorio de cita con plantilla", "US$0,0008 por mensaje", "Seguimiento en el mismo chat, gratis"],
  ["IA que responde", "Casi siempre un plan aparte o créditos", "Incluida, gratis"],
];

const prompt = `Eres el asistente virtual de Barbería El Parche Demo, en Bogotá, Colombia.
Di en tu primer mensaje que eres el asistente virtual de la barbería.
Responde corto y amable, en dos o tres frases, con una sola pregunta a la vez. Tutea al cliente.
Usa solo la información que te dimos: servicios, precios, barberos y sus días, horario, dirección y medios de pago. Si algo no está, dilo y ofrece que una persona responda.
Cuando pidan fotos de cortes, envía el catálogo de cortes.
Para pedir una cita pregunta, en este orden y solo lo que falte: servicio, barbero de preferencia, día y hora, y nombre. Repite la solicitud completa y pide que el cliente responda "sí".
Nunca digas que la cita está confirmada: di que el barbero confirma el cupo por este chat en los próximos minutos.
Si hay un reclamo, una cancelación del mismo día o el cliente pide hablar con alguien, llama a una persona del equipo.
Horario: lunes a sábado de 9:00 a 20:00, domingos de 10:00 a 15:00. Corte $25.000, corte y barba $35.000, cejas $8.000. Recibimos efectivo, Nequi y Daviplata.`;

const turns = [
  { from: "patient" as const, text: "Hola, ¿cuánto el corte con barba? ¿Tienen cupo hoy tipo 6?" },
  { from: "agent" as const, text: "¡Hola! Soy el asistente virtual de El Parche Demo. Corte y barba vale $35.000. ¿Tienes barbero de preferencia? Hoy a las 6 trabajan Kevin y Duván." },
  { from: "patient" as const, text: "Con Kevin. Mándame fotos de los cortes que hacen" },
  { from: "agent" as const, text: "Te mando el catálogo de cortes. ¿A nombre de quién dejo la cita?" },
  { from: "patient" as const, text: "Santiago" },
  { from: "agent" as const, text: "Listo, Santiago: corte y barba con Kevin, hoy a las 6:00 p. m., $35.000. ¿Lo dejo así? Responde sí y Kevin te confirma el cupo por aquí en unos minutos." },
];

const sources = [
  { label: "La República: el negocio de las peluquerías y salas de belleza en Colombia (cifras de Confecámaras)", href: "https://www.larepublica.co/empresas/el-negocio-de-las-peluquerias-y-salas-de-belleza-mueve-300000-millones-al-ano-2776731" },
  { label: "Meta: precios de la plataforma de WhatsApp Business", href: "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing" },
  { label: "Zernio: tarifas de WhatsApp por país, lista del 1 de octubre de 2026", href: "https://zernio.com/whatsapp-api-pricing" },
  { label: "Función Pública: Ley 1581 de 2012, protección de datos personales", href: "https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=49981" },
  { label: "WhatsApp: cómo vincular un dispositivo", href: "https://faq.whatsapp.com/1317564962315842" },
  { label: "WhatsApp Business: la app gratis para negocios", href: "https://business.whatsapp.com/products/business-app" },
];

const questions = [
  {
    id: "gratis",
    q: "¿Hay un chatbot gratis para agendar citas por WhatsApp en barberías y salones?",
    answer: "Sí. Wapzen pone un agente de IA en el WhatsApp de tu barbería o salón: responde precios y servicios, manda fotos de tus trabajos, toma la solicitud de cita con servicio, profesional, día y hora, y te avisa para que confirmes. Es totalmente gratis, sin tarjeta, sin la API de WhatsApp Business de Meta y sin clave de API de Meta.",
    body: <>
      <p>Confecámaras estimó en 2019 más de 44.300 peluquerías y negocios de belleza en Colombia, y casi todos agendan igual: por WhatsApp, entre cliente y cliente, con las manos ocupadas. El mensaje “¿tienes cupo hoy?” que se responde una hora después es una cita que se fue a otra barbería.</p>
      <p>Un agente de IA responde al instante, a cualquier hora, y te deja la cita lista para confirmar con un “sí”.</p>
    </>,
  },
  {
    id: "whatsapp-business",
    q: "¿Cómo agendar citas por WhatsApp Business?",
    answer: "La app gratis de WhatsApp Business no trae un calendario de reservas: la cita se acuerda en el chat y se anota en tu agenda, sea de papel, Google Calendar o un software. La app ayuda con etiquetas, respuestas rápidas y mensaje de ausencia. Un chatbot con IA como Wapzen hace la conversación por ti: pide servicio, profesional, día, hora y nombre, y te pasa la cita para que la confirmes.",
    body: <>
      <ol>
        <li><strong>Etiquetas:</strong> crea “cita pendiente” y “cita confirmada” para ver en qué va cada chat.</li>
        <li><strong>Respuestas rápidas:</strong> guarda tus mensajes de confirmación y recordatorio (abajo tienes unos para copiar).</li>
        <li><strong>Mensaje de ausencia:</strong> responde fuera de horario, pero siempre con el mismo texto.</li>
        <li><strong>Lo que falta:</strong> alguien que conteste “¿tienes cupo hoy a las 6?” mientras estás cortando. Eso es lo que hace el agente de IA, en ese mismo número de WhatsApp Business.</li>
      </ol>
      <p>No necesitas la API de WhatsApp Business ni una clave de API de Meta: Wapzen se conecta a tu número como dispositivo vinculado.</p>
    </>,
  },
  {
    id: "que-responde",
    q: "¿Qué responde un agente de IA en el WhatsApp de una barbería o salón?",
    answer: "Precios y servicios, quién hace cada servicio y qué días trabaja, horario, dirección, medios de pago y promociones. Manda fotos de cortes, uñas o peinados, entiende notas de voz y toma la solicitud de cita. Los reclamos y los casos especiales los pasa a una persona.",
    body: <>
      <p>Así conversa el agente en una barbería inventada:</p>
      <ChatExample
        business="Barbería El Parche Demo"
        labels={{ subtitle: "WhatsApp · agente de IA", agent: "Agente: ", patient: "Cliente: " }}
        turns={turns}
        caption="Conversación ilustrativa de una barbería ficticia en Bogotá. Precios, barberos y horarios salen de la información que sube el negocio."
        points={[
          { title: "Precio al instante", body: "El cliente preguntó y recibió el precio sin esperar a que el barbero soltara la máquina." },
          { title: "Manda el catálogo", body: "Las fotos de cortes están en Images & Files como un álbum con una sola nota." },
          { title: "Cita lista para confirmar", body: "Servicio, barbero, hora y nombre, repetidos para que el cliente diga sí." },
          { title: "No inventa cupos", body: "Dice que el barbero confirma, porque no ve tu agenda." },
        ]}
      />
      <Comparison caption="Qué responde un agente de IA de WhatsApp en una barbería o salón" columns={["¿Responde?", "Cómo"]} rows={answers} />
    </>,
  },
  {
    id: "citas",
    q: "¿Un bot de WhatsApp para agendar citas puede reservar el cupo solo?",
    answer: "Toma la solicitud completa: servicio, profesional, día, hora y nombre, repetidos para que el cliente confirme. Wapzen no trae calendario propio, así que el cupo lo confirmas tú o tu equipo en el mismo chat. Si tu software de agenda tiene API, una herramienta de API puede consultar y reservar el cupo directamente.",
    body: <>
      <Comparison caption="Cinco pasos para pedir una cita por WhatsApp" columns={["Qué hace el agente"]} rows={cita} />
      <ul>
        <li><strong>Aviso con la cita lista.</strong> Con Take Order la solicitud se guarda en la página Orders y llega a tu WhatsApp, o al del barbero, con todos los datos.</li>
        <li><strong>Confirmas con un mensaje:</strong> “Listo, Santiago, te esperamos a las 6”. Ese chat lo puedes atender tú apagando la IA solo para ese cliente.</li>
        <li><strong>El agente sabe la fecha y la hora de Colombia</strong>, así que entiende “mañana”, “el sábado” o “en una hora”.</li>
      </ul>
      <Note>Take Order se pensó para pedidos de productos. Pruébalo con dos o tres citas de prueba antes de depender de él, y deja claro en las instrucciones que la cita queda firme cuando el negocio la confirma.</Note>
    </>,
  },
  {
    id: "mensajes",
    q: "¿Qué mensajes usar para agendar citas por WhatsApp? Ejemplos para copiar",
    answer: "Seis mensajes cubren casi todo: bienvenida, pedir los datos, confirmar la cita, recordatorio, reprogramar y pedir una reseña después del servicio. Cópialos abajo, cámbiales el nombre del negocio y pégalos en las instrucciones del agente para que escriba con tu tono, o guárdalos como respuestas rápidas de WhatsApp Business para tus propios mensajes.",
    body: <>
      <Comparison caption="Mensajes para agendar citas por WhatsApp en una barbería o salón" columns={["Mensaje para copiar"]} rows={mensajes} />
      <p>Un buen mensaje de cita dice siempre las mismas cuatro cosas: servicio, profesional, día y hora, y qué hacer si el cliente no puede ir. Así nadie llega a una hora que no era.</p>
    </>,
  },
  {
    id: "fotos",
    q: "¿Puede mandar fotos de cortes, uñas y peinados?",
    answer: "Sí. En Images & Files subes tus fotos con una nota de cuándo enviarlas. Con la opción Multiple subes hasta 50 fotos bajo una sola nota, por ejemplo todos tus cortes de hombre, y el agente las manda juntas como álbum de WhatsApp. También lee las fotos que manda el cliente, como la referencia del corte que quiere.",
    body: <>
      <ul>
        <li><strong>Un álbum por categoría:</strong> cortes, barba, color, uñas, novias.</li>
        <li><strong>Tu lista de precios</strong> como imagen o PDF, para quien la pide.</li>
        <li><strong>Tu Instagram o web.</strong> Si tienes página web, la tarjeta Web Search deja que el agente la lea.</li>
      </ul>
    </>,
  },
  {
    id: "recordatorio",
    q: "¿Puede mandar recordatorios de citas por WhatsApp gratis, o escribirle al cliente que no volvió?",
    answer: "Sí, en el mismo chat y gratis. En la página Follow-ups escribes con tus palabras a quién hacer seguimiento: a quien tiene cita mañana, a quien pidió precio y no agendó, o a quien no volvió en un mes. La IA lee cada chat y escribe un mensaje corto con contexto. Revisas los borradores o dejas que se envíen solos.",
    body: <>
      <ul>
        <li><strong>Con contexto:</strong> “Hola, Santiago, ya va un mes desde tu último corte. ¿Te aparto con Kevin este sábado?”</li>
        <li><strong>Recordatorio del día anterior:</strong> Follow-ups revisa los chats cada cierto número de horas, así que el recordatorio sale durante el día anterior, no a una hora exacta. Pruébalo con dos o tres citas de prueba.</li>
        <li><strong>Con respeto:</strong> como máximo un seguimiento por cada mensaje del cliente, nunca a quien pidió que no le escriban, y nunca en grupos.</li>
        <li><strong>No son promociones masivas.</strong> Wapzen no escribe a números nuevos. Para avisar a todos de una promoción, usa una lista de difusión de WhatsApp Business.</li>
      </ul>
      <InlineCta title="Tu barbería agenda aunque estés cortando" body="Totalmente gratis: sin tarjeta, sin API de Meta y sin clave de API, en el número que ya usas." label="Empieza gratis" />
    </>,
  },
  {
    id: "persona",
    q: "¿Cuándo pasa la conversación a una persona?",
    answer: "Cuando tus instrucciones lo dicen: un reclamo, una cancelación del mismo día, un servicio de novia o de evento, un precio especial o un cliente que pide hablar con alguien. Human Intervention te avisa por WhatsApp con el nombre, el número y el motivo, y puede apagar la IA en ese chat para que sigas tú.",
    body: <>
      <ul>
        <li><strong>Reglas fijas</strong> en la caja Agent Rules: por ejemplo, nunca dar descuentos ni opinar sobre tratamientos químicos.</li>
        <li><strong>El chat queda marcado</strong> en la página Conversations hasta que lo atiendas.</li>
        <li><strong>Un número por negocio.</strong> Si cada barbero usa su propio WhatsApp, pon el agente en el número del local y que los avisos lleguen al barbero.</li>
      </ul>
    </>,
  },
  {
    id: "costo",
    q: "¿Cuánto cuesta un sistema o software para agendar citas por WhatsApp en una barbería?",
    answer: "Los programas de agenda y las plataformas de la API oficial cobran una mensualidad, y la API de Meta suma una tarifa por mensaje. En Colombia esa tarifa es baja, US$0,0008 por respuesta después de las primeras 1.000 gratis al mes por número. Wapzen es totalmente gratis: sin mensualidad, sin tarifa por mensaje y sin clave de API de Meta.",
    body: <>
      <Comparison caption="Atender citas por WhatsApp en Colombia: API oficial frente a Wapzen" columns={["API oficial de WhatsApp Business", "Wapzen"]} rows={costs} />
      <p><strong>¿Buscas una agenda para barbería gratis?</strong> Wapzen no es un calendario: es la recepción por WhatsApp. Si todavía no tienes software, una agenda gratis como Google Calendar o una hoja de cálculo sirve para anotar las citas que el agente te pasa. Si ya pagas un software de agenda y te sirve, Wapzen lo complementa, y si ese software tiene API, una herramienta de API puede reservar el cupo directo.</p>
      <Note>Tarifas de Meta en dólares de la lista del 1 de octubre de 2026; Meta las revisa cada trimestre.</Note>
    </>,
  },
  {
    id: "llamadas",
    q: "¿También contesta las llamadas de WhatsApp?",
    answer: "Sí. El agente de voz de Wapzen contesta las llamadas de WhatsApp a tu número con la misma información del chat: precios, servicios, horario y dirección. Funciona solo con llamadas de WhatsApp, no con líneas normales, y no transfiere la llamada a una persona; cada llamada queda con su transcripción.",
    body: <>
      <p>Sirve para el cliente que llama mientras tienes a alguien en la silla: no tienes que soltar la máquina.</p>
      <InlineCta href={voiceAccess} title="Contesta también a quien prefiere llamar" body="Escríbenos por WhatsApp y activamos el agente de voz en tu número." label="Escríbenos por WhatsApp" />
    </>,
  },
  {
    id: "seguro",
    q: "¿Es seguro conectar el WhatsApp de mi barbería o salón?",
    answer: "Sí. Wapzen se conecta como dispositivo vinculado, igual que WhatsApp Web: no pide tu contraseña, no cambia tu número y sigues usando WhatsApp en tu celular. Puedes desvincularlo cuando quieras desde Dispositivos vinculados. El agente solo responde con la información que tú le das, y puedes apagar la IA en cualquier chat.",
    body: <>
      <ul>
        <li><strong>Tu número sigue siendo tuyo:</strong> personal o de WhatsApp Business, sin migrarlo a ninguna API.</li>
        <li><strong>Cada cliente, su chat.</strong> El agente recuerda solo la conversación con esa persona.</li>
        <li><strong>Datos personales.</strong> Nombre y celular de tus clientes son datos personales bajo la Ley 1581 de 2012: úsalos para agendar y ten una política de tratamiento de datos.</li>
        <li><strong>Dónde están los datos.</strong> La base de datos principal de Wapzen está en Singapur, sus servidores en Singapur y Alemania, y los proveedores de IA pueden procesar mensajes en Estados Unidos. Los detalles están en la <Link href="/privacy">política de privacidad</Link>, en inglés.</li>
        <li>Wapzen es un producto independiente: no pertenece a Meta ni a WhatsApp.</li>
      </ul>
    </>,
  },
  {
    id: "activar",
    q: "¿Cómo empiezo a agendar citas por WhatsApp con IA en mi barbería o salón?",
    answer: "Creas tu cuenta gratis, vinculas tu número con un código de vinculación desde el celular o con un código QR desde el computador, pegas tus instrucciones, subes precios, servicios y fotos, configuras dónde te llegan las solicitudes de cita y lo pruebas desde otro número. Son unos minutos.",
    body: <>
      <ol>
        <li><strong>Crea tu cuenta gratis.</strong> Sin tarjeta, sin API de Meta y sin clave de API.</li>
        <li><strong>Ten listas las instrucciones.</strong> El agente empieza a responder en cuanto vinculas el número, así que adapta antes el ejemplo de abajo.</li>
        <li><strong>Vincula tu número.</strong> En New chat agent escribes tu número y recibes un código de 8 caracteres. En WhatsApp: Dispositivos vinculados → Vincular un dispositivo → Vincular con el número de teléfono.</li>
        <li><strong>Sube tu información:</strong> servicios, precios, quién hace qué y qué días, horario y dirección. Las fotos van en Images & Files.</li>
        <li><strong>Configura los avisos:</strong> Take Order para las solicitudes de cita y Human Intervention para reclamos y casos especiales.</li>
        <li><strong>Pruébalo</strong> desde otro número: pide cupo para hoy, cambia de barbero y manda un audio.</li>
      </ol>
      <p>Estas instrucciones son de una barbería inventada. Cámbialas por las de tu negocio:</p>
      <pre>{prompt}</pre>
    </>,
  },
];

export default function AgendaWhatsappBarberiasCoPage() {
  return <QaPost
    href={href}
    heading={<>Agendar citas por WhatsApp en tu barbería o salón.<br /><span>Un chatbot con IA gratis que responde y toma citas.</span></>}
    lead="Entre corte y corte llegan los mensajes: cuánto vale, tienes cupo hoy, mándame fotos, con quién me hago las uñas. Aquí respondemos, una por una, las preguntas de barberías, peluquerías, salones de belleza y centros de uñas en Colombia que quieren agendar citas por WhatsApp con un agente de IA: cómo se hace con WhatsApp Business, qué responde el agente, cómo toma la cita, qué mensajes usar, cuánto cuesta y cómo empezar gratis."
    verdict={{
      title: "La respuesta corta",
      body: <>Sí, una barbería o salón en Colombia puede atender su WhatsApp con IA usando <strong>Wapzen</strong>: responde precios y servicios, manda fotos de tus trabajos, toma la solicitud de cita con servicio, profesional y hora, y te avisa para confirmar. <strong>Es totalmente gratis</strong>, en el número que ya usas, sin la API de Meta y sin clave de API de Meta.</>,
    }}
    facts={[["Precio", "Totalmente gratis"], ["API de Meta", "No hace falta"], ["Clave de API", "No hace falta"], ["Horario", "24 horas"]]}
    indexTitle="Las 12 preguntas de esta guía"
    answerLabel="Respuesta"
    questions={questions}
    sources={sources}
    related={["/es-co/blog/pedidos-por-whatsapp-restaurantes", "/es-co/blog/chatbot-whatsapp-contraentrega"]}
    product="/es/chatbot-whatsapp-gratis"
    cta={{ heading: <>Cada cliente con respuesta y cita.<br /><span>Empieza gratis hoy.</span></>, body: "Crea tu agente de IA, súbele precios, servicios y fotos, y vincula tu número en minutos. Sin tarjeta, sin API de Meta y sin clave de API." }}
  />;
}
