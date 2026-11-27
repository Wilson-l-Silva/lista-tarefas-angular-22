//	lista-tarefas.ts
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Tarefas } from '../tarefas';

@Component({
  selector: 'app-lista-tarefas',
  imports: [FormsModule],							//	standalone:	importamos	o	que	o	template	usa
  templateUrl: './lista-tarefas.html',
  styleUrl: './lista-tarefas.css',
})
export class ListaTarefas {
  //	ANTES	(Angular	"clássico"),	você	escreveria:
  //
  //			constructor(private	tarefasService:	TarefasService)	{}
  //
  //	AGORA,	com	inject(),	fazemos	isso	fora	do	construtor:
  protected readonly tarefasService = inject(Tarefas);

  //	Sinal	local	(não	vive	no	service)	para	o	campo	de	texto	do
  //	formulário	de	nova	tarefa.	Isso	é	"estado	de	UI",	não	estado
  //	de	negócio	—	por	isso	fica	no	componente,	não	no	service.
  protected novoTitulo = signal('');

  //	Sinal	local	para	controlar	qual	tarefa	está	em	modo	de	edição
  protected idEmEdicao = signal<number | null>(null);
  protected tituloEditado = signal('');

  protected adicionarTarefa(): void {
    const titulo = this.novoTitulo().trim();
    if (!titulo) return; // não adiciona tarefa vazia

    this.tarefasService.adicionar(titulo);
    this.novoTitulo.set(''); // limpa o campo de entrada

  };

  protected iniciarEdicao(id: number, tituloOriginal: string): void {
    this.idEmEdicao.set(id);
    this.tituloEditado.set(tituloOriginal);
  };

  protected salvarEdicao(id: number): void {
    const novoTitulo = this.tituloEditado().trim();
    if (novoTitulo) {
      this.tarefasService.editarTitulo(id, novoTitulo);
    }

    this.idEmEdicao.set(null);

  };

  protected cancelarEdicao(): void {
    this.idEmEdicao.set(null);
  }
};
