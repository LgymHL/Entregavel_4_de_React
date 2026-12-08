import { IconeCheck, IconeFechar } from './Icones.jsx'

// Filho 2: recebe o ARRAY de tarefas (dados descem) e funções para avisar o pai (eventos sobem)
function Lista({ tarefas, onAlternar, onRemover }) {
  if (tarefas.length === 0) {
    return <p className="py-8 text-center text-sm text-zinc-500">Nenhuma tarefa aqui.</p>
  }

  return (
    <ul className="divide-y divide-zinc-800/70">
      {tarefas.map((tarefa) => (
        <li key={tarefa.id} className="group flex items-center gap-3 py-2.5">
          <button
            onClick={() => onAlternar(tarefa.id)}
            role="checkbox"
            aria-checked={tarefa.concluida}
            aria-label={`Marcar "${tarefa.texto}" como concluída`}
            className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border transition ${
              tarefa.concluida ? 'border-zinc-100 bg-zinc-100 text-zinc-900' : 'border-zinc-600 hover:border-zinc-400'
            }`}
          >
            {tarefa.concluida && <IconeCheck className="h-3 w-3" />}
          </button>
          <span className={`flex-1 text-sm ${tarefa.concluida ? 'text-zinc-600 line-through' : 'text-zinc-200'}`}>
            {tarefa.texto}
          </span>
          <button
            onClick={() => onRemover(tarefa.id)}
            className="text-zinc-600 opacity-0 transition hover:text-red-400 focus:opacity-100 group-hover:opacity-100"
            aria-label={`Remover "${tarefa.texto}"`}
          >
            <IconeFechar />
          </button>
        </li>
      ))}
    </ul>
  )
}

export default Lista
