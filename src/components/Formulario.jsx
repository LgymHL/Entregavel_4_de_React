import { useState } from 'react'
import { IconeMais } from './Icones.jsx'

// Filho 1: recebe do pai apenas a FUNÇÃO para adicionar (evento sobe)
function Formulario({ onAdicionar }) {
  const [texto, setTexto] = useState('')
  const [erro, setErro] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    if (texto.trim() === '') {
      setErro('Digite o nome da tarefa.')
      return
    }
    onAdicionar(texto.trim())
    setTexto('')
    setErro('')
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-1.5">
      <div className="flex gap-2">
        <input
          value={texto}
          onChange={(e) => {
            setTexto(e.target.value)
            if (erro) setErro('')
          }}
          placeholder="Nova tarefa"
          aria-label="Nova tarefa"
          className={`h-9 flex-1 rounded-md border bg-zinc-900 px-3 text-sm outline-none placeholder:text-zinc-600 ${
            erro ? 'border-red-500' : 'border-zinc-800 focus:border-zinc-500'
          }`}
        />
        <button type="submit" className="flex h-9 items-center gap-1.5 rounded-md bg-zinc-100 px-3 text-sm font-medium text-zinc-900 hover:bg-white">
          <IconeMais /> Adicionar
        </button>
      </div>
      {erro && <p className="text-xs text-red-400">{erro}</p>}
    </form>
  )
}

export default Formulario
