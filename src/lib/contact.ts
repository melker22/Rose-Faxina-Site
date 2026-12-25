export const contact = {
  whatsapp: '5564999601220',
  phoneLabel: '(64) 99960-1220',
  email: 'rose.faxina.contato@gmail.com',
  hours: 'Segunda a sábado, 7h às 20h',
  city: 'Mineiros, GO',
  instagram: 'https://www.instagram.com/rosefaxina.servicos/',
  facebook: 'https://www.facebook.com/profile.php?id=61582200557232',
} as const;

/** Opens the WhatsApp chat with the message already written. */
export function whatsappLink(message = 'Olá! Quero agendar uma faxina.'): string {
  return `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(message)}`;
}
