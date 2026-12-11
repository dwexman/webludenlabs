// Datos de contacto públicos de Luden Labs.
// Se usan en todos los botones de contacto del sitio.

const whatsappNumber = "56997835010";
const whatsappMessage =
  "Hola Luden Labs, quiero conversar sobre un proyecto.";

export const contact = {
  email: "ludenlabs.agencia@gmail.com",
  whatsappUrl: `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    whatsappMessage
  )}`,
};
