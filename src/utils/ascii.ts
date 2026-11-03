export const TRIDENT = [
  '^    ^    ^',
  '|    |    |',
  '|    |    |',
  "'----+----'",
  '     |',
  '     |',
].join('\n')

// Mesmo desenho do comentário no topo do index.html, para quem abre o DevTools
export function logSignature() {
  const art = `${TRIDENT}\n~^~~~|~~~^~\n~~~~~|~~~~~`
  console.log(
    `%c${art}\n\n%cCurioso? Me chama: matheuspossidoniom@outlook.com`,
    // O DevTools tem tema próprio: esse azul é legível tanto no fundo claro quanto no escuro
    'color: #1f9fd0; font-family: monospace',
    'color: inherit',
  )
}
