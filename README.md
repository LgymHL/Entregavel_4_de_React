# Entregável 4 – Lifting State Up e useEffect

**Gerenciador de tarefas** em React + Tailwind CSS, com estado compartilhado entre componentes (lifting state up) e efeitos colaterais com `useEffect`.

## O que foi feito

- **Parte 1 – Exercício guiado (`ExercicioLifting.jsx`):** o estado `cor`, que antes ficava preso dentro do filho `SeletorCor`, foi movido para o componente pai e passado via props para os irmãos `SeletorCor` (recebe `cor` e `onMudarCor`) e `PreviewCor` (recebe `cor`). O "antes e depois" está comentado no arquivo.
- **Parte 2 – Mini projeto:**
  - `App` (pai) guarda o estado `tarefas`;
  - `Formulario` (filho 1) recebe a função `onAdicionar` via props;
  - `Lista` (filho 2) recebe o array `tarefas` e as funções `onAlternar`/`onRemover`;
  - `useEffect` atualiza o **título da aba** com o número de pendentes (ex.: "3 tarefas pendentes").
  - Extras: filtro (todas/pendentes/concluídas) e validação do campo vazio.
- **Parte 3 – Desafio (`TempoNaPagina.jsx`):** `useEffect` com `setInterval` que conta o tempo de página aberta, limpando o timer com `clearInterval` no `return` (cleanup).

## Estrutura

```
src/
├── App.jsx                       # pai: estado das tarefas + useEffect do título
└── components/
    ├── ExercicioLifting.jsx      # parte 1
    ├── Formulario.jsx            # filho 1
    ├── Lista.jsx                 # filho 2
    └── TempoNaPagina.jsx         # desafio: setInterval + cleanup
```

## Como rodar

```bash
npm install
npm run dev
```

## Parte 4 – Reflexão

**O que acontece se omitirmos o array de dependências do `useEffect`?**

Sem o array, o efeito roda **depois de todo render** do componente — na montagem e em cada atualização de estado ou props. Isso pode gerar trabalho desnecessário e até **loops infinitos**: se o efeito chama um `setState`, ele causa um novo render, que roda o efeito de novo, e assim por diante. No caso de um `setInterval`, seria criado e destruído um intervalo a cada render. Resumo das três formas:

| Forma | Quando o efeito roda |
| --- | --- |
| `useEffect(fn)` | após **todo** render |
| `useEffect(fn, [])` | só uma vez, na montagem (cleanup na desmontagem) |
| `useEffect(fn, [a, b])` | na montagem e sempre que `a` ou `b` mudarem |

**Como funciona o fluxo de dados no lifting state up?**

O React tem fluxo de dados **unidirecional**: os dados descem do pai para os filhos via props. Quando dois componentes irmãos precisam do mesmo dado, o estado é "levantado" para o ancestral comum mais próximo. Esse pai passa o **valor** para quem precisa exibir (`<Lista tarefas={tarefas} />`) e passa **funções** para quem precisa alterar (`<Formulario onAdicionar={adicionarTarefa} />`). Quando o filho chama essa função, o evento "sobe", o pai atualiza seu estado, renderiza de novo e os novos dados "descem" para todos os filhos. Assim existe uma **única fonte da verdade** e os componentes ficam sempre sincronizados: *dados para baixo, eventos para cima*.
