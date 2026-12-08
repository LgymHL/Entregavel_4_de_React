import { useEffect, useState } from 'react'
import { IconeRelogio } from './Icones.jsx'

function formatarTempo(totalSegundos) {
  const h = String(Math.floor(totalSegundos / 3600)).padStart(2, '0')
  const m = String(Math.floor((totalSegundos % 3600) / 60)).padStart(2, '0')
  const s = String(totalSegundos % 60).padStart(2, '0')
  return `${h}:${m}:${s}`
}

// Parte 3 – Desafio: conta o tempo com a página aberta usando setInterval + cleanup
function TempoNaPagina() {
  const [segundos, setSegundos] = useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      // Forma funcional: não depende do valor "capturado" no momento em que o efeito rodou
      setSegundos((s) => s + 1)
    }, 1000)

    // Cleanup: roda quando o componente é desmontado, evitando vazamento de memória
    return () => clearInterval(id)
  }, []) // [] -> o intervalo é criado uma única vez, na montagem

  return (
    <div className="flex items-center gap-2 text-xs text-zinc-500" title="Tempo com a página aberta">
      <IconeRelogio className="h-3.5 w-3.5" />
      <span className="font-mono tabular-nums text-zinc-300">{formatarTempo(segundos)}</span>
    </div>
  )
}

export default TempoNaPagina
