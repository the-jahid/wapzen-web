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
// "ia para contadores" (30, 3/3), "ia para contadores peru" (18, 2/3), "ia para contadores
// gratis" (17), "ia para abogados" (30, 3/3; abogados se dejó fuera por el secreto profesional y
// porque sus consultas no se repiten como las de un estudio contable). Cifras: Produce vía
// Andina (2.34 millones de empresas formales en 2024, 99.1% mypes); cronograma de SUNAT 2026
// por último dígito del RUC (SUNAT y El Peruano). No se cita el número de contadores
// colegiados: la única cifra hallada (63 mil) es de 2023 y del CCPL. No se citan multas ni
// fechas concretas de vencimiento: no se pudieron leer en la fuente.
// Texto: Wapzen "gratis" / "totalmente gratis" (regla del usuario del 2026-11-18), nunca
// "ilimitado" ni "para siempre"; sin límites ni riesgo de bloqueo. Sigue diciendo que no es un
// producto oficial de Meta, que no declara ni se conecta a SUNAT y que no da asesoría
// tributaria. El agente de voz se describe como funcionando y su CTA abre WhatsApp.
// Tarifas de Meta: revisar cada trimestre (1 de ene/abr/jul/oct).
const href = "/es-pe/blog/ia-para-contadores";
const post = blogPost(href);
const voiceAccess = `https://wa.me/8801701750469?text=${encodeURIComponent("Hola, quiero activar el agente de voz de Wapzen en mi estudio contable en Perú.")}`;

export const metadata: Metadata = pageMetadata({ title: post.title, description: post.description, path: href, locale: "es-PE", article: { publishedTime: post.published, modifiedTime: post.updated } });

const uses = [
  ["Atender el WhatsApp del estudio a toda hora", "Agente de IA de WhatsApp, como Wapzen", "Responde con tu información y avisa al contador"],
  ["Redactar correos, cartas y resúmenes", "Asistente general de IA", "Revisa todo antes de enviarlo"],
  ["Ordenar comprobantes y registros", "Tu sistema contable y el SIRE de SUNAT", "La IA no reemplaza el registro formal"],
  ["Interpretar una norma o calcular un impuesto", "Tú, con la norma a la vista", "Una IA puede equivocarse: el criterio es tuyo"],
];

const answers = [
  ["“¿Qué te mando para la declaración del mes?”", "Sí", "Con la lista de documentos que tú escribiste"],
  ["“¿Cuándo vence mi declaración? Mi RUC termina en 4”", "Sí", "Con el cronograma de SUNAT que le subiste"],
  ["“¿Cuánto cobran por llevar mi contabilidad?”", "Sí", "Con tus tarifas por régimen y volumen"],
  ["“Ya te mandé las facturas de compras”", "Sí", "Lee la foto o el PDF y confirma que llegó"],
  ["“¿A qué hora atienden? ¿Dónde queda la oficina?”", "Sí", "Con tu horario y dirección"],
  ["“¿Cuánto IGV voy a pagar este mes?”", "No", "No calcula impuestos: lo pasa al contador"],
  ["“Me llegó una esquela de SUNAT, ¿qué hago?”", "No", "Avisa al contador al momento"],
  ["“Te mando mi Clave SOL”", "No", "Nunca la pide: dice que el estudio la gestiona por otro canal"],
];

const prospect = [
  ["Tipo de contribuyente", "“¿Eres persona natural con negocio o empresa?”"],
  ["Régimen", "“¿En qué régimen estás: Nuevo RUS, RER, Régimen MYPE Tributario o General?”"],
  ["Volumen", "“¿Cuántos comprobantes emites y recibes al mes, más o menos?”"],
  ["Planilla", "“¿Tienes trabajadores en planilla? ¿Cuántos?”"],
  ["Urgencia", "“¿Tienes declaraciones atrasadas o alguna notificación de SUNAT?”"],
];

const costs = [
  ["Para empezar", "Plataforma de pago, casi siempre en dólares, y aprobación de Meta", "Gratis y sin tarjeta"],
  ["Respuesta a un cliente con número peruano", "1,000 gratis al mes por número; luego US$0.030 cada una", "No aplica: no usa la API de Meta"],
  ["Recordatorio de vencimiento a todos tus clientes", "Plantilla de utilidad, US$0.030 cada una", "No envía mensajes masivos"],
  ["Insignia verde y plantillas aprobadas", "Sí", "No"],
];

const prompt = `Eres la asistente virtual de Estudio Contable Demo, en Arequipa, Perú.
Di en tu primer mensaje que eres una asistente virtual del estudio.
Responde en mensajes cortos, de dos o tres frases, y haz una sola pregunta a la vez.
Usa solo la información que te dimos: servicios, tarifas por régimen, lista de documentos que el cliente debe enviar cada mes, fecha límite interna para recibirlos, cronograma de SUNAT del año, horario y dirección. Si no tienes un dato, dilo y ofrece que el contador responda.
Para saber la fecha de vencimiento, pide el último dígito del RUC y responde con el cronograma de SUNAT que te dimos. Recomienda confirmarla también en el cronograma personalizado de SUNAT.
Nunca calcules impuestos, multas ni intereses. Nunca interpretes normas tributarias ni des asesoría: di que el contador lo revisa.
Nunca pidas la Clave SOL, contraseñas ni datos bancarios. Si alguien los envía, dile que no los mande por este chat y que el estudio lo coordinará por un canal seguro.
Cuando un cliente diga que envió documentos, revisa qué envió y confirma que llegó. No digas que la declaración ya está presentada.
Si alguien menciona una esquela, una fiscalización, una multa, un embargo o una cobranza coactiva, llama a una persona del equipo de inmediato.
Si es un posible cliente nuevo, pregunta en este orden, solo lo que falte: tipo de contribuyente, régimen, comprobantes al mes, trabajadores en planilla y si tiene declaraciones atrasadas. Luego llama a una persona del equipo.
Horario del estudio: lunes a viernes de 9:00 a 18:00, hora del Perú. Recibimos documentos del mes hasta el día 5.`;

const turns = [
  { from: "patient" as const, text: "Buenas, ¿qué te mando este mes para la declaración? Mi RUC termina en 4" },
  { from: "agent" as const, text: "¡Hola! Soy la asistente virtual de Estudio Contable Demo. Envíanos tus facturas y boletas de compras, el reporte de ventas de tu sistema y los recibos de servicios del negocio, hasta el día 5. Te envío el cronograma de SUNAT 2026 para ver tu fecha con el dígito 4." },
  { from: "patient" as const, text: "[Foto de 3 facturas de compras]" },
  { from: "agent" as const, text: "Recibí 3 facturas de compras de noviembre. Falta el reporte de ventas de tu sistema. ¿Lo puedes enviar hoy?" },
  { from: "patient" as const, text: "Sí, en la tarde. ¿Y cuánto voy a pagar de IGV?" },
  { from: "agent" as const, text: "El monto lo calcula el contador cuando tenga ventas y compras completas. Te lo enviamos por este chat antes de la fecha de tu cronograma." },
];

const sources = [
  { label: "SUNAT: cronograma de obligaciones mensuales, ejercicio 2026", href: "https://www.sunat.gob.pe/orientacion/cronogramas/2026/cObligacionMensual2026.html" },
  { label: "El Peruano: impuestos 2026, conoce tu fecha de declaración según tu RUC (febrero de 2026)", href: "https://elperuano.pe/noticia/289534-impuestos-2026-conoce-tu-fecha-de-declaracion-segun-tu-ruc-y-evita-multas-por-atraso" },
  { label: "Andina: el Perú cerró 2024 con 2.34 millones de empresas formales, según Produce", href: "https://andina.pe/agencia/noticia-peru-numero-empresas-formales-crecio-2024-y-suman-234-millones-1029970.aspx" },
  { label: "Meta: precios de la plataforma de WhatsApp Business", href: "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing" },
  { label: "Zernio: tarifas de WhatsApp por país, lista del 1 de octubre de 2026", href: "https://zernio.com/whatsapp-api-pricing" },
  { label: "El Peruano: Indecopi confirma multa por enviar publicidad sin consentimiento (marzo de 2026)", href: "https://elperuano.pe/noticia/292050-indecopi-confirma-multa-a-claro-por-enviar-publicidad-sin-consentimiento" },
  { label: "Gob.pe: Decreto Supremo N.° 016-2024-JUS, reglamento de la Ley 29733", href: "https://www.gob.pe/institucion/anpd/normas-legales/6554453-16-2024-jus" },
];

const questions = [
  {
    id: "ia",
    q: "¿Qué IA sirve a un contador en Perú?",
    answer: "Depende de la tarea. Para atender el WhatsApp del estudio, un agente de IA como Wapzen responde a tus clientes con tu información a toda hora y te avisa cuando un caso necesita al contador. Para redactar o resumir sirve un asistente general de IA. Calcular impuestos e interpretar normas sigue siendo trabajo del contador.",
    body: <>
      <p>El Perú cerró 2024 con <strong>2,346,592 empresas formales</strong>, según el Ministerio de la Producción, y el 99.1% son micro y pequeñas empresas. Casi todas tienen un contador externo, y casi todas le escriben por WhatsApp: qué documentos mandar, cuándo vence, si ya se pagó, cuánto cuesta el servicio.</p>
      <Comparison caption="Dónde ayuda la IA en un estudio contable del Perú, y dónde no" columns={["Herramienta", "Ojo con"]} rows={uses} />
      <p>Esta guía trata la primera fila: poner un agente de IA en el WhatsApp del estudio con <strong>Wapzen</strong>, que es <strong>gratis y sin tarjeta</strong>, en el número que ya usas.</p>
    </>,
  },
  {
    id: "responde",
    q: "¿Qué preguntas de los clientes responde un agente de IA en WhatsApp?",
    answer: "Las que se repiten cada mes: qué documentos enviar y hasta cuándo, en qué fecha vence su declaración según el último dígito del RUC, cuánto cobra el estudio, horario y dirección. También confirma qué documentos llegaron. No calcula impuestos, no interpreta normas y no responde notificaciones de SUNAT: esos casos los pasa al contador.",
    body: <>
      <p>Así conversa el agente, en el ejemplo de un estudio inventado:</p>
      <ChatExample
        business="Estudio Contable Demo"
        labels={{ subtitle: "WhatsApp · agente de IA", agent: "Agente: ", patient: "Cliente: " }}
        turns={turns}
        caption="Conversación ilustrativa de un estudio contable ficticio, un sábado por la mañana. La lista de documentos y el cronograma salen de la información que sube el estudio."
        points={[
          { title: "Responde el sábado", body: "La clienta preguntó con la oficina cerrada y recibió la lista de documentos al momento." },
          { title: "Envía el cronograma", body: "El PDF del cronograma de SUNAT estaba en Images & Files con la nota de cuándo enviarlo." },
          { title: "Lee la foto", body: "Reconoce las facturas que llegaron y dice qué falta, sin registrar nada en tu sistema." },
          { title: "No calcula impuestos", body: "Las instrucciones se lo prohíben: el monto lo da el contador." },
        ]}
      />
      <Comparison caption="Qué responde un agente de IA de WhatsApp en un estudio contable" columns={["¿Responde?", "Cómo"]} rows={answers} />
    </>,
  },
  {
    id: "cronograma",
    q: "¿Puede responder las fechas del cronograma de SUNAT?",
    answer: "Sí, si le das el cronograma. SUNAT publica cada año el cronograma de obligaciones mensuales, con la fecha límite según el último dígito del RUC. Subes el cronograma como archivo y en texto, y el agente responde la fecha del cliente con su dígito. Las fechas salen de lo que subiste: si SUNAT lo cambia, actualízalo.",
    body: <>
      <ul>
        <li><strong>En texto, para responder:</strong> copia la tabla del año en la información del agente, mes por mes y dígito por dígito.</li>
        <li><strong>En PDF, para enviar:</strong> en Images & Files, con la nota “envíalo cuando pregunten por fechas de vencimiento”.</li>
        <li><strong>Buenos contribuyentes:</strong> tienen un vencimiento especial. Si tienes clientes con ese estado, díselo al agente o pídele que siempre recomiende confirmar en el cronograma personalizado de SUNAT.</li>
        <li><strong>Tu fecha interna.</strong> Lo útil para el estudio es la fecha en que necesitas los documentos, por ejemplo el día 5. El agente la repite en cada conversación.</li>
      </ul>
      <Note>El agente sabe la fecha y la hora del Perú, así que puede decir “te quedan tres días” con el cronograma que le diste. Revisa que el cronograma del año siguiente esté cargado antes de enero.</Note>
    </>,
  },
  {
    id: "documentos",
    q: "¿Puede recibir comprobantes, fotos y audios?",
    answer: "Sí. Los documentos siguen llegando a tu WhatsApp como siempre, porque el agente trabaja en tu mismo número. Además lee las fotos y los PDF que manda el cliente y transcribe sus notas de voz, así que puede confirmar qué llegó y qué falta. No registra los comprobantes en tu sistema contable ni los envía a SUNAT.",
    body: <>
      <ul>
        <li><strong>Confirma la recepción:</strong> “Recibí 3 facturas de compras. Falta el reporte de ventas.”</li>
        <li><strong>Entiende audios:</strong> muchos clientes explican su caso con una nota de voz. El agente la transcribe y responde por texto.</li>
        <li><strong>Envía tus formatos:</strong> la ficha de datos para clientes nuevos, tu lista de requisitos o tu propuesta de servicios, desde Images & Files.</li>
      </ul>
      <p>El registro de compras y ventas lo sigues haciendo en tu sistema y en el SIRE. El agente te quita las preguntas, no la contabilidad.</p>
    </>,
  },
  {
    id: "seguimiento",
    q: "¿Puede recordar a mis clientes que me envíen sus documentos?",
    answer: "Sí, en los chats que ya existen y sobre lo que se habló. En la página Follow-ups escribes con tus palabras a quién hacer seguimiento, por ejemplo a quien prometió mandar el reporte de ventas y no lo mandó. La IA lee cada chat y escribe un mensaje corto sobre lo pendiente. No envía un recordatorio masivo a toda tu cartera.",
    body: <>
      <ul>
        <li><strong>Un mensaje con contexto:</strong> “Hola, Carmen, ¿pudiste enviar el reporte de ventas de noviembre? Lo necesitamos hasta el día 5.”</li>
        <li><strong>Borradores o envío automático:</strong> revisas cada borrador antes de enviarlo, o dejas que se envíen solos.</li>
        <li><strong>Con respeto:</strong> como máximo un seguimiento por cada mensaje del cliente; se salta grupos, chats cerrados y chats donde apagaste la IA, y no escribe a quien pidió que no le escriban.</li>
        <li><strong>No es una campaña.</strong> Wapzen no escribe a números nuevos ni envía mensajes masivos. Para avisar a todos tus clientes de un cambio, usa una lista de difusión de WhatsApp Business o la API oficial.</li>
      </ul>
    </>,
  },
  {
    id: "clientes",
    q: "¿Me ayuda a conseguir clientes nuevos?",
    answer: "Sí. Quien busca contador escribe a varios estudios a la vez, y gana el que responde primero con un precio claro. El agente responde tus tarifas por régimen, hace cinco preguntas para entender el caso y, con Human Intervention, te avisa por WhatsApp con el nombre, el número y el resumen del posible cliente.",
    body: <>
      <Comparison caption="Cinco preguntas para entender a un posible cliente" columns={["Pregunta que hace el agente"]} rows={prospect} />
      <ul>
        <li><strong>Tarifas claras.</strong> Escribe tus precios por régimen y volumen, por ejemplo “Régimen MYPE Tributario, hasta 50 comprobantes al mes, sin planilla: desde S/ 250 mensuales”. Si prefieres no publicarlos, indica que el contador cotiza tras conocer el caso.</li>
        <li><strong>El aviso llega con contexto.</strong> El mensaje de Human Intervention trae el nombre, el número con enlace directo, el motivo y el último mensaje.</li>
        <li><strong>Pon tu WhatsApp donde te buscan:</strong> perfil de Google, Facebook, tu web. Crea el enlace y el QR gratis con el <Link href="/tools/whatsapp-link-generator">generador de enlaces</Link> y el <Link href="/tools/whatsapp-qr-code-generator">generador de QR</Link>, en inglés.</li>
      </ul>
      <InlineCta title="Tu estudio responde WhatsApp a toda hora" body="Gratis: sin tarjeta, sin clave de API de Meta y en el número que ya tienes." label="Empieza gratis" />
    </>,
  },
  {
    id: "contador",
    q: "¿Cuándo pasa la conversación al contador?",
    answer: "Cuando tus instrucciones lo dicen: una esquela o notificación de SUNAT, una multa, una fiscalización, una consulta tributaria, un reclamo o un cliente nuevo listo para contratar. Human Intervention te avisa por WhatsApp y puede apagar la IA para ese cliente, para que sigas tú. También puedes apagar la IA de un contacto cuando quieras desde la página Conversations.",
    body: <>
      <ul>
        <li><strong>Describe los casos</strong> en la tarjeta Human Intervention: “cuando el cliente mencione SUNAT, multa, esquela, fiscalización o coactiva”.</li>
        <li><strong>El chat queda marcado en rojo</strong> en Conversations hasta que lo atiendas.</li>
        <li><strong>Reglas fijas:</strong> en la caja Agent Rules escribes lo que el agente nunca debe hacer, como calcular impuestos o pedir la Clave SOL.</li>
      </ul>
    </>,
  },
  {
    id: "reserva",
    q: "¿Es seguro para la información de mis clientes?",
    answer: "Depende de cómo lo configures. El agente ve las conversaciones del número vinculado, así que dale solo la información general del estudio, nunca datos de otros clientes. Prohíbele pedir la Clave SOL, contraseñas o datos bancarios. La Ley 29733 protege los datos personales de tus clientes, y tu deber de reserva profesional sigue siendo tuyo.",
    body: <>
      <p>Esto es orientación general, no asesoría legal:</p>
      <ul>
        <li><strong>Información del estudio, no de clientes.</strong> El agente responde con lo que subes: servicios, tarifas, cronograma. No subas balances, declaraciones ni listas de clientes.</li>
        <li><strong>Cada cliente, su chat.</strong> El agente recuerda solo la conversación con esa persona: no mezcla datos de un cliente en el chat de otro.</li>
        <li><strong>Clave SOL fuera del chat.</strong> Indica al agente que nunca la pida y que, si alguien la envía, le diga que el estudio la coordinará por un canal seguro.</li>
        <li><strong>Promociones solo con permiso.</strong> El artículo 58.1, literal e, del Código de Protección y Defensa del Consumidor prohíbe enviar comunicaciones comerciales sin consentimiento previo.</li>
        <li><strong>Dónde están los datos.</strong> La base de datos principal de Wapzen está en Singapur, sus servidores en Singapur y Alemania, los archivos de Images & Files se guardan en Corea del Sur, y los proveedores de IA pueden procesar mensajes en Estados Unidos. Los detalles están en la <Link href="/privacy">política de privacidad</Link>, en inglés. Informa a tus clientes que un asistente virtual responde tu WhatsApp.</li>
      </ul>
    </>,
  },
  {
    id: "costo",
    q: "¿Cuánto cuesta la API de WhatsApp Business para un estudio contable en Perú?",
    answer: "Con la API oficial, Meta cobra US$0.030 por cada respuesta a un número peruano después de las primeras 1,000 gratis al mes por número, y lo mismo por cada recordatorio con plantilla de utilidad, más la plataforma que contrates. Wapzen no usa la API oficial: no hay tarifa de Meta por mensaje y es gratis.",
    body: <>
      <Comparison caption="Atender clientes por WhatsApp en Perú: API oficial frente a Wapzen" columns={["API oficial de WhatsApp Business", "Wapzen"]} rows={costs} />
      <h3>Un ejemplo con números</h3>
      <p>Un estudio con 120 clientes recibe 30 conversaciones al día, con 6 respuestas en promedio. Son <strong>5,400 respuestas al mes</strong>:</p>
      <ul>
        <li>Se descuentan las 1,000 gratis: quedan 4,400 respuestas.</li>
        <li>4,400 × US$0.030 = <strong>US$132 al mes solo para Meta</strong>, unos S/ 455 con el dólar a S/ 3.45, antes de pagar la plataforma y la IA.</li>
        <li><strong>Con Wapzen:</strong> US$0 en tarifas de Meta, porque tu número se conecta como dispositivo vinculado, igual que WhatsApp Web.</li>
      </ul>
      <Note>Tarifas de Meta en dólares de la lista del 1 de octubre de 2026; Meta las revisa cada trimestre. El tipo de cambio es referencial. Si necesitas enviar recordatorios a toda tu cartera con plantillas aprobadas, la API oficial es el camino.</Note>
    </>,
  },
  {
    id: "voz",
    q: "¿También contesta las llamadas de WhatsApp?",
    answer: "Sí. Wapzen tiene un agente de voz con IA que contesta las llamadas de WhatsApp al número del estudio con la misma información del chat: horario, documentos, tarifas y fechas. Funciona solo con llamadas de WhatsApp, cada agente de voz habla un idioma y no transfiere la llamada a una persona; cada llamada queda con su transcripción.",
    body: <>
      <p>Sirve para el cliente que prefiere llamar “solo para una consultita” mientras estás en otra reunión. El agente responde lo general y tú lees la transcripción después.</p>
      <InlineCta href={voiceAccess} title="Contesta también a quien prefiere llamar" body="Escríbenos por WhatsApp y activamos el agente de voz en tu número." label="Escríbenos por WhatsApp" />
    </>,
  },
  {
    id: "no-hace",
    q: "¿Qué no hace Wapzen en un estudio contable?",
    answer: "No presenta declaraciones, no se conecta a SUNAT ni al SIRE, no calcula impuestos, multas ni intereses, no registra comprobantes en tu sistema, no cobra ni confirma pagos y no envía mensajes masivos. Tampoco es un producto oficial de Meta: no trae insignia verde ni plantillas aprobadas.",
    body: <>
      <ul>
        <li><strong>Es tu recepcionista en WhatsApp,</strong> no tu software contable. Responde, confirma, recuerda y te avisa.</li>
        <li><strong>Puede equivocarse.</strong> Dale instrucciones claras, prueba las preguntas difíciles y lee sus conversaciones las primeras semanas.</li>
        <li><strong>Se conecta como dispositivo vinculado,</strong> igual que WhatsApp Web, en tu número personal o de WhatsApp Business. Sigues usando WhatsApp en tu celular.</li>
        <li><strong>El panel está en inglés;</strong> el agente responde en español o en el idioma del cliente.</li>
        <li>Wapzen es un producto independiente: no pertenece a Meta ni a WhatsApp.</li>
      </ul>
    </>,
  },
  {
    id: "activar",
    q: "¿Cómo activo un agente de IA en el WhatsApp de mi estudio contable?",
    answer: "Creas tu cuenta gratis, vinculas tu número con un código de vinculación desde el celular o con un código QR desde la computadora, pegas tus instrucciones, subes tus servicios, tarifas y el cronograma de SUNAT, y configuras Human Intervention con tu número. Después lo pruebas desde otro número con las preguntas difíciles.",
    body: <>
      <ol>
        <li><strong>Crea tu cuenta gratis.</strong> Sin tarjeta y sin clave de API.</li>
        <li><strong>Ten listas las instrucciones.</strong> El agente empieza a responder en cuanto vinculas el número, así que adapta antes el ejemplo de abajo.</li>
        <li><strong>Vincula tu número.</strong> En New chat agent escribes tu número y recibes un código de 8 caracteres. En WhatsApp: Dispositivos vinculados → Vincular un dispositivo → Vincular con el número de teléfono. En una computadora también puedes escanear el código QR.</li>
        <li><strong>Sube tu información:</strong> servicios, tarifas, lista de documentos por régimen, tu fecha interna y el cronograma de SUNAT del año, en texto, PDF o Word.</li>
        <li><strong>Configura Human Intervention</strong> con tu número y los casos que siempre quieres atender tú.</li>
        <li><strong>Pruébalo</strong> desde otro número: pregunta cuánto IGV pagarás, menciona una esquela y manda una foto de una factura.</li>
      </ol>
      <p>Estas instrucciones son de un estudio inventado. Cámbialas por las de tu negocio:</p>
      <pre>{prompt}</pre>
    </>,
  },
];

export default function IaContadoresPePage() {
  return <QaPost
    href={href}
    heading={<>IA para contadores en Perú.<br /><span>El WhatsApp de tu estudio, atendido gratis.</span></>}
    lead="Cada mes, las mismas preguntas por WhatsApp: qué documentos mando, cuándo vence, ya te envié las facturas, cuánto cobras. Aquí respondemos, una por una, las preguntas de contadores y estudios contables del Perú antes de poner un agente de IA en su número: qué responde, qué nunca debe hacer, cómo cuida la información de los clientes y cómo empezar gratis."
    verdict={{
      title: "La respuesta corta",
      body: <>Sí, un contador o estudio contable en Perú puede atender su WhatsApp con IA usando <strong>Wapzen</strong>: responde qué documentos enviar y cuándo vence cada declaración con tu cronograma, confirma lo que llegó, atiende a posibles clientes, hace seguimiento a lo pendiente y te avisa cuando un caso necesita al contador. No calcula impuestos ni se conecta a SUNAT. <strong>Es gratis y sin tarjeta</strong>, en el número que ya usas y sin clave de API de Meta.</>,
    }}
    facts={[["Precio", "Gratis"], ["Tarjeta", "No hace falta"], ["Horario", "24 horas"], ["API de Meta", "No hace falta"]]}
    indexTitle="Las 12 preguntas de esta guía"
    answerLabel="Respuesta"
    questions={questions}
    sources={sources}
    related={["/es-pe/blog/ia-para-inmobiliarias", "/es-pe/blog/chatbot-whatsapp-para-clinicas"]}
    product="/es/chatbot-whatsapp-gratis"
    cta={{ heading: <>Menos preguntas repetidas, más tiempo para contabilidad.<br /><span>Empieza gratis hoy.</span></>, body: "Crea tu agente de IA, súbele tus servicios y el cronograma, y vincula tu número en minutos. Sin tarjeta y sin API de Meta." }}
  />;
}
