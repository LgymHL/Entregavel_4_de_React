import { useEffect, useState } from 'react'
import ExercicioLifting from './components/ExercicioLifting.jsx'
import Formulario from './components/Formulario.jsx'
import Lista from './components/Lista.jsx'
import TempoNaPagina from './components/TempoNaPagina.jsx'

const tarefasIniciais = [
  { id: 1, texto: 'Ler sobre Lifting State Up', concluida: true },
  { id: 2, texto: 'Praticar useEffect', concluida: false },
  { id: 3, texto: 'Entregar a atividade da semana 11', concluida: false },
]

const botoesFiltro = [
  { valor: 'todas', rotulo: 'Todas' },
  { valor: 'pendentes', rotulo: 'Pendentes' },
  { valor: 'concluidas', rotulo: 'Concluídas' },
]

function App() {
  // O PAI guarda o estado compartilhado pelos filhos Formulario e Lista
  const [tarefas, setTarefas] = useState(tarefasIniciais)
  const [filtro, setFiltro] = useState('todas')

  const pendentes = tarefas.filter((t) => !t.concluida).length

  // Efeito colateral: sincroniza o título da aba com a quantidade de tarefas pendentes
  useEffect(() => {
    document.title =
      pendentes === 0
        ? 'Tudo feito'
        : `${pendentes} ${pendentes === 1 ? 'tarefa pendente' : 'tarefas pendentes'}`
  }, [pendentes]) // roda só quando "pendentes" muda

  function adicionarTarefa(texto) {
    setTarefas((atuais) => [...atuais, { id: crypto.randomUUID(), texto, concluida: false }])
  }

  function alternarTarefa(id) {
    setTarefas((atuais) => atuais.map((t) => (t.id === id ? { ...t, concluida: !t.concluida } : t)))
  }

  function removerTarefa(id) {
    setTarefas((atuais) => atuais.filter((t) => t.id !== id))
  }

  const tarefasVisiveis = tarefas.filter((t) => {
    if (filtro === 'pendentes') return !t.concluida
    if (filtro === 'concluidas') return t.concluida
    return true
  })

  return (
    <div className="min-h-screen">
      <header className="border-b border-zinc-800">
        <div className="mx-auto flex max-w-2xl items-center justify-between px-5 py-3">
          <span className="text-sm font-semibold tracking-tight">tarefas</span>
          <TempoNaPagina />
        </div>
      </header>

      <main className="mx-auto max-w-2xl space-y-8 px-5 py-10">
        <section>
          <div className="flex items-baseline justify-between">
            <h1 className="text-2xl font-semibold tracking-tight">Minhas tarefas</h1>
            <span className="text-sm tabular-nums text-zinc-500">
              {pendentes} de {tarefas.length} pendente{pendentes !== 1 && 's'}
            </span>
          </div>

          <div className="mt-6">
            <Formulario onAdicionar={adicionarTarefa} />
          </div>

          <div className="mt-5 flex gap-1 border-b border-zinc-800">
            {botoesFiltro.map((b) => (
              <button
                key={b.valor}
                onClick={() => setFiltro(b.valor)}
                className={`-mb-px border-b px-3 py-2 text-sm transition ${
                  filtro === b.valor ? 'border-zinc-100 text-zinc-100' : 'border-transparent text-zinc-500 hover:text-zinc-300'
                }`}
              >
                {b.rotulo}
              </button>
            ))}
          </div>

          <Lista tarefas={tarefasVisiveis} onAlternar={alternarTarefa} onRemover={removerTarefa} />
        </section>

        <ExercicioLifting />

        <p className="text-center text-xs text-zinc-600">
          O título da aba mostra quantas tarefas estão pendentes.
        </p>
      </main>
    </div>
  )
}

export default App
