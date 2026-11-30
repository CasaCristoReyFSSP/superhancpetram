/*
  SUPER HANC PETRAM — Donaciones con Stripe (Payment Links)
  ---------------------------------------------------------
  Pega aquí los enlaces que crees en el panel de Stripe:
  https://dashboard.stripe.com/payment-links

  unica:     enlace «Customers choose what to pay» (el donante elige el monto, pago único).
  mensuales: un enlace por monto, cada uno con un producto de precio RECURRENTE mensual
             (Stripe no permite que el donante elija el monto en donaciones recurrentes).
  portal:    enlace del portal de clientes de Stripe, para que los donantes mensuales
             cambien su tarjeta o cancelen su donación
             (Configuración → Facturación → Portal de clientes → «Enlace de inicio de sesión»).
  Mientras un enlace esté vacío, su botón aparece como «Próximamente».
*/
window.SHP_DONACIONES = {
  titulo: "Sostén Super Hanc Petram",
  texto: "Super Hanc Petram es gratuito para todos. Tu donativo nos permite sostener a quien revisa y prepara cada día los textos, el Oficio, la biblioteca y los videos, y seguir añadiendo recursos de formación.",
  moneda: "MXN",
  unica: "",
  mensuales: [
    { monto: "$200",   nota: "al mes", enlace: "" },
    { monto: "$500",   nota: "al mes", enlace: "", destacado: true },
    { monto: "$1,000", nota: "al mes", enlace: "" }
  ],
  portal: "",
  otrasFormas: "También puedes donar por transferencia bancaria. Escríbenos a difusion@fssp.mx para recibir los datos."
};
