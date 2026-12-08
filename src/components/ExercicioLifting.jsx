import { useState } from 'react'

/*
  Parte 1 – Exercício guiado: Lifting State Up

  ANTES (problema): o estado "cor" ficava DENTRO do SeletorCor.
  O irmão PreviewCor não tinha como saber qual cor foi escolhida.

    function SeletorCor() {
      const [cor, setCor] = useState('#e4e4e7')   // estado preso no filho
      ...
    }

  DEPOIS (solução): o estado sobe para o pai mais próximo em comum (ExercicioLifting)
  e desce via props: o valor vai para os dois irmãos e a função atualizadora vai para quem altera.
*/

const opcoes = ['#e4e4e7', '#38bdf8', '#34d399', '#f87171', '#fbbf24']

function SeletorCor({ cor, onMudarCor }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {opcoes.map((opcao) => (
        <button
          key={opcao}
          onClick={() => onMudarCor(opcao)}
          style={{ backgroundColor: opcao }}
          className={`h-6 w-6 rounded-full ring-offset-2 ring-offset-zinc-950 transition ${cor === opcao ? 'ring-2 ring-zinc-400' : ''}`}
          aria-label={`Escolher a cor ${opcao}`}
        />
      ))}
      <input
        type="color"
        value={cor}
        onChange={(e) => onMudarCor(e.target.value)}
        className="h-6 w-8 cursor-pointer rounded border border-zinc-700 bg-transparent"
        aria-label="Escolher outra cor"
      />
    </div>
  )
}

function PreviewCor({ cor }) {
  return (
    <div className="flex items-center gap-3 rounded-md border border-zinc-800 px-3 py-2 text-sm">
      <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: cor }} />
      <span className="text-zinc-400">Cor selecionada</span>
      <code className="ml-auto font-mono text-xs text-zinc-300">{cor}</code>
    </div>
  )
}

function ExercicioLifting() {
  // Estado "levantado" para o pai: os dois filhos compartilham o mesmo valor
  const [cor, setCor] = useState(opcoes[0])

  return (
    <section className="rounded-lg border border-zinc-800 p-5">
      <h2 className="text-sm font-medium">Lifting State Up</h2>
      <p className="mt-1 text-xs text-zinc-500">
        O estado fica no pai e é compartilhado por <code className="text-zinc-400">SeletorCor</code> e{' '}
        <code className="text-zinc-400">PreviewCor</code>.
      </p>
      <div className="mt-4 space-y-3">
        <SeletorCor cor={cor} onMudarCor={setCor} />
        <PreviewCor cor={cor} />
      </div>
    </section>
  )
}

export default ExercicioLifting
