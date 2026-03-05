document.getElementById("title").innerText = "BIRDFLY";

document.getElementById("headerText").innerHTML = `
  La evolución de la comunicación cliente–empresa.<br />
  Comunícate con tus clientes por WhatsApp de forma inteligente y automática.
`;

document.getElementById("headerOffer").innerHTML = `
 
`;

document.getElementById("section1Title").innerText = "Nuestra solución en WhatsApp te ayuda a:";

document.getElementById("card1").innerHTML = `
  <li><strong>Atender mensajes 24/7</strong> sin saturarte, incluso cuando tú no estás.</li>
  <li><strong>Responder al instante</strong> y evitar que los clientes se vayan.</li>
  <li><strong>Reducir costos de atención</strong> sin perder calidad.</li>
`;

document.getElementById("card2").innerHTML = `
  <li><strong>Centralizar toda tu información</strong> (PDFs, precios, políticas, FAQs).</li>
  <li><strong>Dar respuestas consistentes y profesionales</strong>, siempre.</li>
  <li><strong>Vender y atender fuera del horario laboral</strong>.</li>
`;

document.getElementById("section2Title").innerText = "Descubre BIRDFLY en un minuto";
document.getElementById("section2Text").innerText =
  "Mira cómo transformamos la atención al cliente por WhatsApp usando inteligencia artificial.";

document.getElementById("section3Title").innerText = "¿Por qué BIRDFLY?";

document.getElementById("section3Bold").innerHTML =
  "<strong>Automatizamos conversaciones empresariales en WhatsApp con IA entrenada con el conocimiento real de tu empresa.</strong>";

document.getElementById("section3Text").innerHTML = `
  <strong>BIRDFLY</strong> ayuda a las empresas a atender a sus clientes por WhatsApp de forma automática y consistente, usando la información del negocio (productos, precios, políticas y procesos), reduciendo costos operativos y mejorando la experiencia del cliente.
`;

document.getElementById("section4Title").innerText = "Lo que nos diferencia";

document.getElementById("section4Text").innerText =
  "En BIRDFLY no vendemos un chatbot genérico. Creamos una solución diseñada específicamente para tu negocio, lista para operar en tiempo récord.";

const differenceCards = [
  {
    title: "💬 Chatbot desde $3,000 MXN",
    text: "Inicia con una solución profesional y escalable sin pagar costos excesivos. Nuestro enfoque es que la automatización sea accesible y rentable desde el primer mes."
  },
  {
    title: "🛠️ 100% Personalizado",
    text: "No usamos plantillas genéricas. Diseñamos el flujo de conversación y respuestas según tus procesos reales, tu información y tu forma de atender clientes."
  },
  {
    title: "🤝 Trabajo en conjunto contigo",
    text: "No solo instalamos tecnología: trabajamos contigo para construir el asistente ideal. Definimos objetivos, preguntas frecuentes, tono de marca y automatizaciones clave."
  },
  {
    title: "⚡ Listo en 2 semanas",
    text: "Implementación rápida y organizada. En menos de 14 días puedes tener tu chatbot funcionando en WhatsApp, listo para atender y captar clientes 24/7."
  },
  {
    title: "📌 Respuestas basadas en tu negocio",
    text: "Entrenamos tu asistente con la información real de tu empresa: precios, horarios, políticas, PDFs, servicios y procesos. Respuestas claras, consistentes y profesionales."
  },
  {
    title: "🚀 Enfocado en resultados",
    text: "Nuestro objetivo no es que “tengas un bot”, sino que reduzcas carga operativa, respondas más rápido y aumentes conversiones."
  }
];

const container = document.getElementById("differenceCards");

differenceCards.forEach(card => {
  const div = document.createElement("div");
  div.className = "card";
  div.innerHTML = `
    <h3>${card.title}</h3>
    <p>${card.text}</p>
  `;
  container.appendChild(div);
});

document.getElementById("section5Title").innerText = "Nosotros";
document.getElementById("section5Subtitle").innerText = "Misión";

document.getElementById("section5Text").innerText =
  "Nuestra misión es acercar la tecnología y la eficiencia a los negocios mediante soluciones de IA personalizadas.";

document.getElementById("ctaTitle").innerText = "Habla con nosotros por WhatsApp";
document.getElementById("ctaText").innerText =
  "Da el primer paso hacia una atención inteligente y automática.";

const waLogo = `<img src="WhatsApp.svg" class="wa-logo" alt="WhatsApp">`;

document.getElementById("whatsapp1").innerHTML = `${waLogo} 55 7980 6442`;
document.getElementById("whatsapp2").innerHTML = `${waLogo} 55 1567 3313`;


document.getElementById("footerText").innerHTML =
  "<strong>BIRDFLY AI S. de R.L. de C.V.</strong> Todos los derechos reservados";
