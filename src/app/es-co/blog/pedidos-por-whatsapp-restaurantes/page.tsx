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
// docs/seo-blog-co-sa-eg-my-research.mjs co): "pedidos por whatsapp" (30, 3/3), "ia para
// restaurantes" (30, 3/3), "pedidos por whatsapp admin" (27), "chatbot para restaurantes" (20),
// "agente ia para restaurantes" (17), "sistema de pedidos por whatsapp" (15), "domicilios por
// whatsapp" (10). Segunda pasada (2026-12-03): "recibir pedidos por whatsapp" y "como recibir pedidos
// por whatsapp" (con "gratis" en la sugerencia), "chatbot whatsapp para restaurantes", "chatbot ia
// para restaurantes", "bot de whatsapp para restaurantes", "menu digital por whatsapp", "carta digital
// para restaurantes gratis", "pedidos por whatsapp business". En la primera página de Google para
// estas búsquedas solo hay plataformas de pago (Cliengo, SleekFlow, respond.io, Aurora Inbox,
// Infobip): ninguna respuesta gratis con IA. Tarifas de Meta para Colombia: lista del 1 de octubre de 2026 vía Zernio
// (US$0.0125 marketing, US$0.0008 utilidad y servicio): en Colombia la tarifa de Meta es baja, así
// que el texto no vende ahorro en Meta sino no pagar plataforma ni comisión.
// Texto (reglas del usuario): Wapzen "totalmente gratis", sin tarjeta, sin API de Meta y sin clave
// de API de Meta; "seguro" explicado por cómo se conecta; nunca "ilimitado" ni "para siempre"; sin
// límites ni bloqueos. No verifica pagos ni se conecta a tu POS sin una herramienta de API.
const href = "/es-co/blog/pedidos-por-whatsapp-restaurantes";
const post = blogPost(href);
const voiceAccess = `https://wa.me/8801701750469?text=${encodeURIComponent("Hola, quiero activar el agente de voz de Wapzen en mi restaurante en Colombia.")}`;

export const metadata: Metadata = pageMetadata({ title: post.title, description: post.description, path: href, locale: "es-CO", article: { publishedTime: post.published, modifiedTime: post.updated } });

const answers = [
  ["“¿Qué tienen de almuerzo hoy?”", "Sí", "Con el menú del día que subiste o la foto que mandas"],
  ["“Mándame la carta”", "Sí", "Envía las fotos de la carta juntas, como álbum"],
  ["“¿Cuánto vale el domicilio a Laureles?”", "Sí", "Con tu tabla de barrios y tarifas"],
  ["“Una hamburguesa doble y dos limonadas”", "Sí", "Toma el pedido, lo repite y lo guarda al confirmar"],
  ["“¿Reciben Nequi?”", "Sí", "Con los medios de pago que escribiste"],
  ["“Ya te pagué, mira el comprobante”", "No", "No verifica pagos: lo revisa una persona"],
  ["“El pedido llegó frío y faltó una gaseosa”", "No", "Pasa el reclamo a una persona al momento"],
  ["“¿Dónde viene mi domiciliario?”", "No", "No ve tu sistema de despachos: avisa al equipo"],
];

const steps = [
  ["Saludo y menú", "Responde al instante y manda la carta o el menú del día"],
  ["Pedido", "Anota platos, cantidades y notas (“sin cebolla”, “salsa aparte”)"],
  ["Dirección", "Pide barrio, dirección completa y un punto de referencia"],
  ["Pago", "Pregunta si paga en efectivo, Nequi, Daviplata o datáfono"],
  ["Confirmación", "Repite el pedido con el total y espera el “sí”"],
  ["Aviso a cocina", "Guarda el pedido y lo manda al WhatsApp de tu cocina o caja"],
];

const costs = [
  ["Para empezar", "Plataforma de pago, casi siempre en dólares, y aprobación de Meta", "Gratis, sin tarjeta"],
  ["Clave de API de Meta y número verificado", "Sí, hace falta", "No hace falta"],
  ["Respuestas a clientes en Colombia", "1.000 gratis al mes por número; luego US$0,0008 cada una", "No aplica: no usa la API de Meta"],
  ["Promoción a tus clientes", "US$0,0125 por mensaje, con plantilla aprobada", "No envía mensajes masivos"],
  ["IA que responde", "Casi siempre un plan aparte o créditos", "Incluida, gratis"],
];

const prompt = `Eres el asistente virtual de Asadero La Brasa Demo, en Medellín, Colombia.
Di en tu primer mensaje que eres el asistente virtual del restaurante.
Responde corto, en dos o tres frases, con una sola pregunta a la vez.
Usa solo la información que te dimos: carta, precios, menú del día, barrios con domicilio y su tarifa, horario y medios de pago. Si algo no está, dilo y ofrece que una persona responda.
Cuando pidan la carta, envía las fotos de la carta. Cuando pregunten por el almuerzo, envía el menú del día.
Para tomar un pedido pregunta, en este orden y solo lo que falte: platos y cantidades, notas de preparación, barrio y dirección completa con punto de referencia, y forma de pago (efectivo, Nequi, Daviplata o datáfono).
Antes de guardar el pedido, repítelo completo con el total, incluido el domicilio, y pide que el cliente responda "sí".
Nunca confirmes un pago: di que la caja lo revisa. Nunca prometas un tiempo de entrega distinto a 40 a 60 minutos.
Si hay un reclamo, un pedido de más de 20 personas o el cliente pide hablar con alguien, llama a una persona del equipo.
Horario: todos los días de 11:00 a 21:30. Domicilio a Laureles, Estadio y Belén: $5.000. Envigado: $8.000.`;

const turns = [
  { from: "patient" as const, text: "Buenas, ¿qué tienen de almuerzo hoy? Es para domicilio a Laureles" },
  { from: "agent" as const, text: "¡Hola! Soy el asistente virtual de La Brasa Demo. Hoy hay bandeja de pollo asado con arroz, papa salada y ensalada a $22.000, y te mando la foto del menú. El domicilio a Laureles vale $5.000. ¿Cuántos almuerzos quieres?" },
  { from: "patient" as const, text: "Dos, uno sin ensalada. Pago por Nequi" },
  { from: "agent" as const, text: "Listo. ¿Me das la dirección completa con un punto de referencia?" },
  { from: "patient" as const, text: "Cra 76 # 33-20, apto 502, frente al parque" },
  { from: "agent" as const, text: "Tu pedido: 2 bandejas de pollo asado (una sin ensalada), $44.000, más domicilio $5.000. Total $49.000, pago por Nequi, a Cra 76 # 33-20, apto 502. ¿Confirmas? Responde sí." },
];

const sources = [
  { label: "Meta: precios de la plataforma de WhatsApp Business", href: "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing" },
  { label: "Zernio: tarifas de WhatsApp por país, lista del 1 de octubre de 2026", href: "https://zernio.com/whatsapp-api-pricing" },
  { label: "Función Pública: Ley 1581 de 2012, protección de datos personales", href: "https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=49981" },
  { label: "WhatsApp: cómo vincular un dispositivo", href: "https://faq.whatsapp.com/1317564962315842" },
  { label: "WhatsApp Business: la app gratis para negocios", href: "https://business.whatsapp.com/products/business-app" },
  { label: "WhatsApp Business: política de mensajes", href: "https://whatsappbusiness.com/policy/" },
];

const questions = [
  {
    id: "gratis",
    q: "¿Cómo recibir pedidos por WhatsApp gratis, con IA, en un restaurante en Colombia?",
    answer: "Sí. Wapzen pone un agente de IA en el WhatsApp que tu restaurante ya usa: responde la carta y el menú del día, toma el pedido con dirección y forma de pago, lo confirma con el cliente y lo manda al WhatsApp de tu cocina. Es totalmente gratis, sin tarjeta, sin la API de WhatsApp Business de Meta y sin clave de API de Meta.",
    body: <>
      <p>En Colombia el domicilio se pide por WhatsApp. El cliente escribe “¿qué hay de almuerzo?”, pide la carta, pregunta cuánto vale el envío a su barrio y si recibes Nequi. A la hora del almuerzo llegan veinte chats a la vez, y quien atiende el celular también está empacando. El cliente que espera diez minutos le escribe al asadero de la otra cuadra.</p>
      <p>Un agente de IA responde todos esos chats al mismo tiempo, con tus precios. Tú sigues usando WhatsApp en tu celular, y la cocina recibe el pedido ya ordenado.</p>
    </>,
  },
  {
    id: "whatsapp-business",
    q: "¿WhatsApp Business sirve para recibir pedidos de un restaurante? ¿Qué le falta?",
    answer: "Sirve para empezar: la app gratis de WhatsApp Business trae catálogo, mensaje de bienvenida, mensaje de ausencia, respuestas rápidas y etiquetas. Lo que no hace es leer un pedido escrito con palabras, preguntar lo que falta, sumar el total ni avisar a la cocina: alguien tiene que contestar cada chat. Wapzen pone un chatbot con IA en ese mismo número, gratis.",
    body: <>
      <ul>
        <li><strong>Mensaje de bienvenida y de ausencia:</strong> mandan siempre el mismo texto, pregunte lo que pregunte el cliente.</li>
        <li><strong>Respuestas rápidas:</strong> ahorran escribir, pero alguien tiene que elegir cuál mandar en cada chat.</li>
        <li><strong>Catálogo:</strong> muestra platos y precios; el cliente igual escribe “una doble sin cebolla a Laureles” y espera respuesta.</li>
        <li><strong>Con un chatbot con IA:</strong> el agente entiende ese mensaje, pregunta dirección y forma de pago, repite el total y manda el pedido a la cocina.</li>
      </ul>
      <p>No tienes que elegir: Wapzen funciona en tu número de WhatsApp Business (o en uno personal), y sigues usando tus etiquetas y tu catálogo en el celular. Tampoco necesitas pasarte a la API de WhatsApp Business ni sacar una clave de API de Meta.</p>
    </>,
  },
  {
    id: "que-responde",
    q: "¿Qué responde un chatbot con IA para restaurantes en WhatsApp?",
    answer: "Las preguntas que se repiten todo el día: menú del día, carta y precios, si hay domicilio a un barrio y cuánto vale, horario, medios de pago, combos y promociones. También manda las fotos de la carta, entiende notas de voz y toma el pedido. No verifica pagos ni sabe dónde va el domiciliario: esos casos los pasa a una persona.",
    body: <>
      <p>Así conversa el agente en un restaurante inventado:</p>
      <ChatExample
        business="Asadero La Brasa Demo"
        labels={{ subtitle: "WhatsApp · agente de IA", agent: "Agente: ", patient: "Cliente: " }}
        turns={turns}
        caption="Conversación ilustrativa de un restaurante ficticio en Medellín. Precios, barrios y tarifas salen de la información que sube el restaurante."
        points={[
          { title: "Manda el menú del día", body: "La foto del menú está en Images & Files con la nota “envíala cuando pregunten por el almuerzo”." },
          { title: "Sabe la tarifa del barrio", body: "La tabla de barrios y precios de domicilio está en su información." },
          { title: "Una pregunta a la vez", body: "Pide cantidad, dirección y pago en orden, como lo haría tu cajera." },
          { title: "Repite antes de guardar", body: "El pedido se guarda solo cuando el cliente responde sí." },
        ]}
      />
      <Comparison caption="Qué responde un agente de IA de WhatsApp en un restaurante" columns={["¿Responde?", "Cómo"]} rows={answers} />
    </>,
  },
  {
    id: "tomar-pedido",
    q: "¿Cómo automatiza los pedidos por WhatsApp y cómo le llegan a la cocina?",
    answer: "Con la herramienta Take Order. El agente pregunta platos, notas, dirección y forma de pago, repite el pedido con el total y lo guarda cuando el cliente confirma. El pedido queda en la página Orders y llega al instante al número de WhatsApp que elijas, por ejemplo el celular de la cocina o de la caja.",
    body: <>
      <Comparison caption="Los seis pasos de un pedido por WhatsApp con IA" columns={["Qué hace el agente"]} rows={steps} />
      <ul>
        <li><strong>Escribes tú qué pedir.</strong> En las instrucciones de Take Order dices qué datos necesitas: barrio, dirección, punto de referencia, forma de pago, para cuántas personas.</li>
        <li><strong>Aviso al WhatsApp de la cocina.</strong> Cada pedido confirmado llega como mensaje, con nombre, número del cliente y detalle. Si el cliente mandó una foto (por ejemplo, del plato que quiere), la foto llega también.</li>
        <li><strong>Un registro de pedidos.</strong> En la página Orders ves todos los pedidos del día y los puedes exportar a CSV.</li>
      </ul>
      <Note>Take Order guarda el pedido y lo avisa; no lo pasa a tu POS ni a tu sistema de despachos. Si tu sistema tiene API, se conecta con una herramienta de API.</Note>
    </>,
  },
  {
    id: "carta",
    q: "¿Puede mandar la carta o menú digital por WhatsApp, y el menú del día?",
    answer: "Sí. En Images & Files subes tu carta digital (en fotos o en PDF), fotos de los platos o el menú del día, cada uno con una nota de cuándo enviarlo. Con la opción Multiple subes hasta 50 fotos bajo una sola nota y el agente las manda juntas, como álbum de WhatsApp. El menú del día lo cambias cada mañana en un minuto.",
    body: <>
      <ul>
        <li><strong>La carta completa</strong> como álbum: “envía estas fotos cuando pidan la carta”. Si tu carta es un PDF, la manda como documento.</li>
        <li><strong>El menú del día</strong> como una sola foto, que reemplazas cada mañana.</li>
        <li><strong>Tu página web.</strong> Si tienes web, la tarjeta Web Search deja que el agente la lea para responder.</li>
        <li><strong>Notas de voz.</strong> Muchos clientes piden por audio: el agente lo transcribe y responde por texto.</li>
      </ul>
    </>,
  },
  {
    id: "apps",
    q: "¿Reemplaza a Rappi o DiDi Food?",
    answer: "No, se complementan. Las apps te traen clientes nuevos y cobran comisión por pedido. Tus clientes de siempre ya te escriben por WhatsApp: ahí cada pedido es tuyo, sin comisión. El agente de IA hace que ese canal responda tan rápido como una app, a toda hora.",
    body: <>
      <p>Una estrategia común en Colombia: estar en las apps para que te descubran, y en cada bolsa de domicilio poner una tarjeta con tu WhatsApp y un código QR para el próximo pedido. Crea el enlace y el QR gratis con el <Link href="/tools/whatsapp-link-generator">generador de enlaces</Link> y el <Link href="/tools/whatsapp-qr-code-generator">generador de QR</Link>, en inglés.</p>
      <InlineCta title="Tu restaurante responde cada pedido al instante" body="Totalmente gratis: sin tarjeta, sin API de Meta y sin clave de API, en el número que ya usas." label="Empieza gratis" />
    </>,
  },
  {
    id: "persona",
    q: "¿Cuándo pasa la conversación a una persona?",
    answer: "Cuando tus instrucciones lo dicen: un reclamo, un pedido grande o para evento, un comprobante de pago, o un cliente que pide hablar con alguien. Human Intervention te avisa por WhatsApp con el nombre, el número y el motivo, y puede apagar la IA en ese chat para que sigas tú.",
    body: <>
      <ul>
        <li><strong>El chat queda marcado</strong> en la página Conversations hasta que lo atiendas.</li>
        <li><strong>Apaga la IA para un cliente</strong> cuando quieras, y vuélvela a encender después.</li>
        <li><strong>Reglas fijas</strong> en la caja Agent Rules: por ejemplo, nunca dar descuentos ni prometer tiempos de entrega.</li>
      </ul>
    </>,
  },
  {
    id: "seguimiento",
    q: "¿Puede escribirle al cliente que preguntó y no pidió?",
    answer: "Sí, en ese mismo chat. En la página Follow-ups escribes con tus palabras a quién hacer seguimiento, por ejemplo a quien pidió precio y no confirmó. La IA lee el chat y escribe un mensaje corto sobre lo que quedó pendiente. Puedes revisar cada borrador o dejar que se envíen solos.",
    body: <>
      <ul>
        <li><strong>Con contexto:</strong> “Hola, Andrés, ¿te guardo las dos bandejas para hoy? Cerramos cocina a las 9:30.”</li>
        <li><strong>Con respeto:</strong> como máximo un seguimiento por cada mensaje del cliente, nunca a quien pidió que no le escriban, y nunca en grupos.</li>
        <li><strong>No son promociones masivas.</strong> Wapzen no escribe a números nuevos ni manda mensajes a toda tu lista.</li>
      </ul>
    </>,
  },
  {
    id: "costo",
    q: "¿Cuánto cuesta un sistema de pedidos por WhatsApp para un restaurante?",
    answer: "Con la API oficial de WhatsApp Business pagas una plataforma, casi siempre en dólares cada mes, más la tarifa de Meta: en Colombia es baja, US$0,0008 por respuesta después de las primeras 1.000 gratis al mes por número. Wapzen no usa la API de Meta y es totalmente gratis: sin plataforma, sin tarifa por mensaje y sin clave de API.",
    body: <>
      <Comparison caption="Recibir pedidos por WhatsApp en Colombia: API oficial frente a Wapzen" columns={["API oficial de WhatsApp Business", "Wapzen"]} rows={costs} />
      <p>En Colombia lo caro de la API no es Meta, es todo lo demás: la plataforma, la IA, la aprobación y el tiempo de configuración. Con Wapzen tu número se conecta como dispositivo vinculado, igual que WhatsApp Web, y empiezas el mismo día.</p>
      <Note>Tarifas de Meta en dólares de la lista del 1 de octubre de 2026; Meta las revisa cada trimestre. Si necesitas enviar promociones a miles de clientes con plantillas aprobadas, la API oficial es el camino.</Note>
    </>,
  },
  {
    id: "llamadas",
    q: "¿También contesta las llamadas de WhatsApp?",
    answer: "Sí. El agente de voz de Wapzen contesta las llamadas de WhatsApp a tu número con la misma información del chat: menú, precios, domicilios y horario. Funciona solo con llamadas de WhatsApp, no con líneas normales, y no transfiere la llamada a una persona; cada llamada queda con su transcripción.",
    body: <>
      <p>Sirve para el cliente que prefiere llamar “para preguntar si hay domicilio” justo cuando la cocina está llena.</p>
      <InlineCta href={voiceAccess} title="Contesta también a quien prefiere llamar" body="Escríbenos por WhatsApp y activamos el agente de voz en tu número." label="Escríbenos por WhatsApp" />
    </>,
  },
  {
    id: "seguro",
    q: "¿Es seguro conectar el WhatsApp de mi restaurante?",
    answer: "Sí. Wapzen se conecta como dispositivo vinculado, igual que WhatsApp Web: no pide tu contraseña, no cambia tu número y sigues usando WhatsApp en tu celular. Puedes desvincularlo cuando quieras desde Dispositivos vinculados. El agente solo responde con la información que tú le das, y puedes apagar la IA en cualquier chat.",
    body: <>
      <ul>
        <li><strong>Tu número sigue siendo tuyo:</strong> personal o de WhatsApp Business, sin migrarlo a ninguna API.</li>
        <li><strong>Cada cliente, su chat.</strong> El agente recuerda solo la conversación con esa persona.</li>
        <li><strong>Datos personales.</strong> Nombre, celular y dirección son datos personales bajo la Ley 1581 de 2012. Úsalos para el pedido y ten una política de tratamiento de datos.</li>
        <li><strong>Dónde están los datos.</strong> La base de datos principal de Wapzen está en Singapur, sus servidores en Singapur y Alemania, y los proveedores de IA pueden procesar mensajes en Estados Unidos. Los detalles están en la <Link href="/privacy">política de privacidad</Link>, en inglés.</li>
        <li>Wapzen es un producto independiente: no pertenece a Meta ni a WhatsApp.</li>
      </ul>
    </>,
  },
  {
    id: "activar",
    q: "¿Cómo activo los pedidos por WhatsApp con IA en mi restaurante?",
    answer: "Creas tu cuenta gratis, vinculas tu número con un código de vinculación desde el celular o con un código QR desde el computador, pegas tus instrucciones, subes la carta, los precios y las tarifas de domicilio, activas Take Order con el WhatsApp de la cocina y lo pruebas desde otro número. Son unos minutos.",
    body: <>
      <ol>
        <li><strong>Crea tu cuenta gratis.</strong> Sin tarjeta, sin API de Meta y sin clave de API.</li>
        <li><strong>Ten listas las instrucciones.</strong> El agente empieza a responder en cuanto vinculas el número, así que adapta antes el ejemplo de abajo.</li>
        <li><strong>Vincula tu número.</strong> En New chat agent escribes tu número y recibes un código de 8 caracteres. En WhatsApp: Dispositivos vinculados → Vincular un dispositivo → Vincular con el número de teléfono. En un computador también puedes escanear el QR.</li>
        <li><strong>Sube tu información:</strong> carta con precios, barrios y tarifas de domicilio, horario y medios de pago. Las fotos de la carta van en Images & Files.</li>
        <li><strong>Activa Take Order</strong> con tus instrucciones de pedido y el número de la cocina para los avisos.</li>
        <li><strong>Pruébalo</strong> desde otro número: pide un almuerzo, cambia la dirección y manda un audio.</li>
      </ol>
      <p>Estas instrucciones son de un restaurante inventado. Cámbialas por las del tuyo:</p>
      <pre>{prompt}</pre>
    </>,
  },
];

export default function PedidosWhatsappRestaurantesCoPage() {
  return <QaPost
    href={href}
    heading={<>Pedidos por WhatsApp para restaurantes.<br /><span>Un chatbot con IA gratis que atiende cada domicilio.</span></>}
    lead="A la hora del almuerzo el WhatsApp del restaurante no para: qué hay hoy, mándame la carta, cuánto vale el domicilio, ¿reciben Nequi? Aquí respondemos, una por una, las preguntas de restaurantes, asaderos y cocinas de domicilios en Colombia antes de poner un chatbot con IA en su número: qué le falta a WhatsApp Business, qué responde el agente, cómo toma el pedido, cuánto cuesta y cómo empezar gratis."
    verdict={{
      title: "La respuesta corta",
      body: <>Sí, un restaurante en Colombia puede recibir pedidos por WhatsApp con IA usando <strong>Wapzen</strong>: responde la carta, el menú del día y las tarifas de domicilio, toma el pedido con dirección y forma de pago, lo confirma y lo manda al WhatsApp de la cocina. <strong>Es totalmente gratis</strong>, en el número que ya usas, sin la API de Meta y sin clave de API de Meta.</>,
    }}
    facts={[["Precio", "Totalmente gratis"], ["API de Meta", "No hace falta"], ["Clave de API", "No hace falta"], ["Horario", "24 horas"]]}
    indexTitle="Las 12 preguntas de esta guía"
    answerLabel="Respuesta"
    questions={questions}
    sources={sources}
    related={["/es-co/blog/agenda-whatsapp-barberias-salones", "/es-co/blog/chatbot-whatsapp-contraentrega"]}
    product="/es/chatbot-whatsapp-gratis"
    cta={{ heading: <>Cada domicilio respondido al instante.<br /><span>Empieza gratis hoy.</span></>, body: "Crea tu agente de IA, súbele la carta y las tarifas de domicilio, y vincula tu número en minutos. Sin tarjeta, sin API de Meta y sin clave de API." }}
  />;
}
