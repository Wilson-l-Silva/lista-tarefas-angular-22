import { Component, signal } from '@angular/core';
import	{	ListaTarefas	}	from	'./lista-tarefas/lista-tarefas';

@Component({
  imports: [ListaTarefas],	//	importa	o	componente	standalone	diretamente
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('lista-tarefas');
}
