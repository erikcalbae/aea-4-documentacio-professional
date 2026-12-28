/**
 * Funció pura: transforma el text reconegut en un tipus de comanda.
 * No depèn de Vue, del micròfon ni de la interfície.
 */
export function parseCommand(text) {
  const command = text.toLowerCase().trim()

  if (command.includes('saluda')) return { type: 'greet' }
  if (command.includes('ajuda')) return { type: 'help' }
  if (command.includes('esborra') || command.includes('borrar')) return { type: 'clear' }
  if (command.includes('mode fosc')) return { type: 'dark' }
  if (command.includes('mode clar')) return { type: 'light' }

  return { type: 'unknown', text }
}
