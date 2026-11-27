<div align="center">

# ✅ To-Do List | Angular 22

**Gerenciamento de tarefas com reatividade nativa e arquitetura standalone.**

Uma aplicação front-end desenvolvida para explorar, na prática, os principais recursos do Angular moderno, com foco em gerenciamento de estado, organização de código e carregamento sob demanda.

![Angular](https://img.shields.io/badge/Angular-22-DD0031?style=for-the-badge&logo=angular&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css&logoColor=white)
![Signals](https://img.shields.io/badge/Angular-Signals-7C3AED?style=for-the-badge)
![Standalone](https://img.shields.io/badge/Architecture-Standalone-0891B2?style=for-the-badge)

[Sobre](#-sobre-o-projeto) • [Funcionalidades](#-funcionalidades) • [Tecnologias](#-tecnologias-e-recursos) • [Arquitetura](#-arquitetura) • [Executar](#-como-executar)

</div>

---

## 📌 Sobre o projeto

A **To-Do List** é uma aplicação de gerenciamento de tarefas que permite criar, visualizar, editar, concluir e remover atividades de maneira simples e intuitiva.

Mais do que uma lista de tarefas, o projeto é um laboratório de **Angular moderno**, demonstrando como construir uma aplicação reativa utilizando Signals para o estado, componentes standalone e a sintaxe declarativa de controle de fluxo nos templates.

O objetivo é aplicar conceitos de separação de responsabilidades, encapsulamento de estado, imutabilidade e atualização reativa da interface, sem depender de `BehaviorSubject` ou subscriptions manuais para o gerenciamento de estado síncrono.

## 🚀 Funcionalidades

- ➕ **Adicionar tarefas:** cadastrar novas atividades com validação de títulos vazios.
- 📋 **Listar tarefas:** visualizar todas as atividades cadastradas.
- ✅ **Concluir tarefas:** marcar ou desmarcar uma atividade como concluída.
- ✏️ **Editar tarefas:** alterar o título diretamente na lista, com opções de salvar ou cancelar.
- 🗑️ **Remover tarefas:** excluir atividades individualmente.
- 📊 **Contadores reativos:** acompanhar a quantidade de tarefas pendentes e concluídas.
- 💬 **Estado vazio:** exibir uma mensagem quando não houver tarefas cadastradas.
- 🧹 **Limpeza automática:** redefinir o campo de cadastro após adicionar uma tarefa.

**Recurso complementar do tutorial:** painel de estatísticas detalhadas com carregamento tardio via `@defer`, incluindo estados de espera, carregamento e erro.

## 🛠️ Tecnologias e recursos

| Tecnologia / recurso | Aplicação no projeto |
| --- | --- |
| **Angular 22** | Framework utilizado como referência para a construção da aplicação. |
| **TypeScript** | Tipagem estática, interfaces e implementação da lógica de negócio. |
| **HTML5 e CSS3** | Estrutura e estilização da interface. |
| **Angular CLI** | Geração de componentes, serviços, execução e build. |
| **Node.js e npm** | Ambiente de desenvolvimento e gerenciamento de dependências. |
| **Standalone Components** | Componentes com dependências declaradas diretamente em `imports`, sem um `AppModule`. |
| **Angular Signals** | Gerenciamento reativo do estado compartilhado e do estado local da interface. |
| **`computed()`** | Cálculo derivado dos totais de tarefas pendentes e concluídas. |
| **`inject()`** | Injeção de dependências do serviço de tarefas. |
| **Control Flow** | Renderização condicional e iteração com `@if`, `@else` e `@for`. |
| **Angular Forms** | Integração entre formulários e Signals por meio de `ngModel` e `ngModelChange`. |
| **Zoneless** | Abordagem de detecção de mudanças sem dependência de Zone.js, conforme a configuração proposta no tutorial. |
| **`@defer` (complementar)** | Carregamento declarativo sob demanda do painel de estatísticas. |

## 🧠 Principais conceitos aplicados

### 1. Gerenciamento reativo de estado com Signals

O serviço `Tarefas` centraliza o estado da aplicação, mantendo um Signal privado como fonte de verdade e expondo uma versão somente leitura para os componentes.

```typescript
private readonly _tarefas = signal<Tarefa[]>([]);

readonly tarefas = this._tarefas.asReadonly();
```

Essa abordagem concentra as alterações de estado nos métodos do serviço e impede que consumidores chamem `set()` ou `update()` diretamente no Signal exposto. O exemplo acima foi simplificado; o tutorial inicializa a lista com duas tarefas de demonstração.

### 2. Estado derivado com computed()

Os indicadores são calculados a partir do estado principal, sem a necessidade de manter contadores independentes ou atualizá-los manualmente.

```typescript
readonly totalConcluidas = computed(
  () => this._tarefas().filter(tarefa => tarefa.concluida).length
);

readonly totalPendentes = computed(
  () => this._tarefas().length - this.totalConcluidas()
);
```

Os valores derivados são memoizados e recalculados sob demanda quando suas dependências mudam.

### 3. Imutabilidade nas atualizações

As operações utilizam `update()`, spread operator, `map()` e `filter()` para produzir novas referências em vez de modificar diretamente o array original.

```typescript
alternarConcluida(id: number): void {
  this._tarefas.update(listaAtual =>
    listaAtual.map(tarefa =>
      tarefa.id === id
        ? { ...tarefa, concluida: !tarefa.concluida }
        : tarefa
    )
  );
}
```

### 4. Standalone Components e injeção de dependências

Os componentes declaram seus próprios imports, e a aplicação é inicializada por `bootstrapApplication()`. O acesso ao serviço é realizado com a função `inject()`:

```typescript
protected readonly tarefasService = inject(Tarefas);
```

O estado da interface, como o título digitado e o identificador da tarefa em edição, permanece no componente por meio de Signals locais.

### 5. Control Flow declarativo

A renderização da lista utiliza a sintaxe nativa do Angular, incluindo `track` para identificar os elementos por seu ID.

```html
@if (tarefasService.tarefas().length === 0) {
  <p>Nenhuma tarefa ainda.</p>
} @else {
  @for (tarefa of tarefasService.tarefas(); track tarefa.id) {
    <p>{{ tarefa.titulo }}</p>
  }
}
```

### 6. Carregamento sob demanda com @defer

Como exercício complementar, o painel de estatísticas pode ser carregado quando o navegador estiver ocioso, reduzindo a quantidade de código necessária no carregamento inicial quando o componente atende aos requisitos de deferimento do Angular.

```html
@defer (on idle) {
  <app-estatisticas />
} @placeholder {
  <p>Estatísticas detalhadas disponíveis em breve...</p>
} @loading (minimum 300ms) {
  <p>Carregando estatísticas...</p>
} @error {
  <p>Não foi possível carregar as estatísticas.</p>
}
```

## 🏗️ Arquitetura

A aplicação utiliza uma estrutura baseada em componentes e serviço de estado compartilhado, separando a apresentação da lógica de gerenciamento das tarefas.

```mermaid
flowchart TD
    U[Usuário] --> C[ListaTarefas]
    C -->|Adicionar, editar, concluir, remover| S[Serviço Tarefas]
    S -->|update| A[Signal privado]
    A --> B[Signal somente leitura]
    A --> D[Computed Signals]
    B -->|Lista reativa| C
    D -->|Contadores| C
    D -.-> E[Painel de estatísticas - complementar]
```

| Camada | Responsabilidade |
| --- | --- |
| **Model** | Define o contrato de dados de uma tarefa. |
| **Service** | Gerencia o estado compartilhado, operações CRUD e valores derivados. |
| **Component** | Controla o estado local da interface e interações do usuário. |
| **Template** | Apresenta os dados e vincula eventos da interface. |

### Estrutura de pastas

Estrutura de referência apresentada no tutorial (arquivos principais):

```text
lista-tarefas/
├── src/
│   ├── app/
│   │   ├── lista-tarefas/
│   │   │   ├── lista-tarefas.ts
│   │   │   ├── lista-tarefas.html
│   │   │   └── lista-tarefas.css
│   │   ├── estatisticas/          # Recurso complementar
│   │   │   ├── estatisticas.ts
│   │   │   └── estatisticas.html
│   │   ├── tarefa.model.ts
│   │   ├── tarefas.ts
│   │   ├── app.ts
│   │   ├── app.html
│   │   ├── app.css
│   │   └── app.config.ts
│   └── main.ts
├── angular.json
├── package.json
└── README.md
```

### Modelo de dados

```typescript
export interface Tarefa {
  id: number;
  titulo: string;
  concluida: boolean;
}
```

### Operações do serviço

| Método | Responsabilidade |
| --- | --- |
| `adicionar(titulo)` | Cria uma nova tarefa. |
| `alternarConcluida(id)` | Alterna o status de conclusão. |
| `editarTitulo(id, novoTitulo)` | Atualiza o título da tarefa. |
| `remover(id)` | Exclui uma tarefa da lista. |

## ⚡ Angular moderno na prática

| Abordagem tradicional | Abordagem adotada |
| --- | --- |
| `AppModule` e `declarations` | Standalone Components |
| `BehaviorSubject` para estado síncrono | `signal()` |
| Operadores para derivar contadores | `computed()` |
| Injeção via construtor | `inject()` |
| `*ngIf` e `*ngFor` | `@if`, `@else` e `@for` |
| `trackBy` | `track tarefa.id` |
| `async` pipe para leitura do estado | Leitura direta do Signal: `tarefas()` |
| Lazy loading por rotas | `@defer` para blocos da interface (complementar) |

A proposta não é substituir o RxJS em todos os cenários. Signals atendem ao estado síncrono desta aplicação, enquanto RxJS continua adequado para fluxos assíncronos, como requisições HTTP, debounce e WebSockets.

## 💻 Como executar

### Pré-requisitos

- Git (caso seja necessário clonar o repositório).
- Node.js em versão compatível com o Angular utilizado no projeto.
- npm.

### Instalação e execução

Com o repositório clonado ou baixado, abra o terminal na raiz do projeto:

```bash
npm install
```

Inicie o servidor de desenvolvimento:

```bash
npx ng serve
```

Acesse a aplicação em **[http://localhost:4200](http://localhost:4200)**.

### Build de produção

```bash
npx ng build
```

Os artefatos compilados são gerados no diretório de saída configurado no `angular.json` (normalmente dentro de `dist/`).

## 📈 Próximas evoluções

- [ ] Busca de tarefas com debounce utilizando RxJS.
- [ ] Persistência de tarefas por meio de uma API REST.
- [ ] Integração com um backend de demonstração usando JSON Server.
- [ ] Exploração de gerenciamento de estado com NgRx SignalStore.
- [ ] Ampliação da cobertura de testes unitários e de integração.

> **Escopo atual:** a versão descrita no tutorial mantém os dados em memória. As alterações são perdidas ao recarregar a aplicação. Backend, banco de dados e persistência não fazem parte da implementação básica.

## 🎯 Objetivos de aprendizado

Este projeto foi concebido para consolidar conhecimentos em reatividade nativa, encapsulamento de estado, separação entre estado de negócio e estado de interface, componentes standalone, detecção de mudanças e otimização do carregamento de componentes.

---

<div align="center">

**Angular moderno • Código organizado • Estado reativo**

Projeto de estudo e prática de desenvolvimento front-end.

</div>
