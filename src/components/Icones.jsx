// Ícones em SVG (traço simples), usados no lugar de emojis.
// Herdam a cor do texto (currentColor); o tamanho vem da prop className.
function Icone({ className = 'h-4 w-4', preenchido = false, children }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill={preenchido ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {children}
    </svg>
  )
}

export const IconeSacola = (p) => (
  <Icone {...p}><path d="M6 7h12l-1 13H7L6 7Z" /><path d="M9 7a3 3 0 0 1 6 0" /></Icone>
)
export const IconeMais = (p) => <Icone {...p}><path d="M12 5v14M5 12h14" /></Icone>
export const IconeMenos = (p) => <Icone {...p}><path d="M5 12h14" /></Icone>
export const IconeCheck = (p) => <Icone {...p}><path d="m5 12.5 4.5 4.5L19 7.5" /></Icone>
export const IconeFechar = (p) => <Icone {...p}><path d="M6 6l12 12M18 6 6 18" /></Icone>
export const IconeMenu = (p) => <Icone {...p}><path d="M4 7h16M4 12h16M4 17h16" /></Icone>
export const IconeLixeira = (p) => (
  <Icone {...p}><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3" /></Icone>
)
export const IconeBusca = (p) => (
  <Icone {...p}><circle cx="11" cy="11" r="6" /><path d="m20 20-4.5-4.5" /></Icone>
)
export const IconeSetaEsquerda = (p) => <Icone {...p}><path d="M19 12H5M11 6l-6 6 6 6" /></Icone>
export const IconeSetaDireita = (p) => <Icone {...p}><path d="M5 12h14M13 6l6 6-6 6" /></Icone>
export const IconeExterno = (p) => <Icone {...p}><path d="M14 5h5v5M19 5l-8 8M18 14v5H5V6h5" /></Icone>
export const IconeAlerta = (p) => (
  <Icone {...p}><path d="M12 4 2.5 20h19L12 4Z" /><path d="M12 10v4M12 17h.01" /></Icone>
)
export const IconeInfo = (p) => (
  <Icone {...p}><circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 8h.01" /></Icone>
)
export const IconeCirculoCheck = (p) => (
  <Icone {...p}><circle cx="12" cy="12" r="9" /><path d="m8.5 12.5 2.5 2.5 4.5-5" /></Icone>
)
export const IconeCirculoX = (p) => (
  <Icone {...p}><circle cx="12" cy="12" r="9" /><path d="m9 9 6 6M15 9l-6 6" /></Icone>
)
export const IconeRelogio = (p) => (
  <Icone {...p}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></Icone>
)
export const IconeSol = (p) => (
  <Icone {...p}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </Icone>
)
export const IconeLua = (p) => <Icone {...p}><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z" /></Icone>
export const IconeCoracao = (p) => (
  <Icone {...p}><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" /></Icone>
)
export const IconeEstrela = (p) => (
  <Icone {...p}><path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9L12 3.5Z" /></Icone>
)
export const IconeTela = (p) => (
  <Icone {...p}><rect x="3" y="5" width="18" height="12" rx="1.5" /><path d="M8 21h8M12 17v4" /></Icone>
)
export const IconeUsuario = (p) => (
  <Icone {...p}><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></Icone>
)
export const IconeLivro = (p) => (
  <Icone {...p}><path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3V4Z" /><path d="M5 17a3 3 0 0 1 3-3h11" /></Icone>
)
export const IconeCodigo = (p) => <Icone {...p}><path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" /></Icone>
export const IconeBlocos = (p) => (
  <Icone {...p}>
    <rect x="4" y="4" width="7" height="7" rx="1" /><rect x="13" y="4" width="7" height="7" rx="1" />
    <rect x="4" y="13" width="7" height="7" rx="1" /><rect x="13" y="13" width="7" height="7" rx="1" />
  </Icone>
)
export const IconePacote = (p) => (
  <Icone {...p}><path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5v-9Z" /><path d="M3 7.5 12 12l9-4.5M12 12v9" /></Icone>
)
export const IconePaleta = (p) => (
  <Icone {...p}>
    <path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.6-.9 1.2-1.8-.5-1.1.2-2.2 1.4-2.2H17a4 4 0 0 0 4-4c0-5.5-4-10-9-10Z" />
    <circle cx="7.5" cy="11" r="1" /><circle cx="10.5" cy="7.5" r="1" /><circle cx="15" cy="7.5" r="1" />
  </Icone>
)
