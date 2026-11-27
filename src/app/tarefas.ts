//	tarefas.ts
//
//	Este	service	centraliza	o	ESTADO	da	aplicação	usando	Signals.
//	Signals	são	"caixinhas	reativas":	quando	o	valor	muda,	tudo	que
//	depende	dele	é	atualizado	automaticamente	—	sem	precisar	de
//	subscribe/unsubscribe	como	no	RxJS.
import { Injectable, signal, computed } from '@angular/core';
import { Tarefa } from './tarefa.model';
@Injectable({
  providedIn: 'root',	//	continua	funcionando	igual:	singleton	na	aplicação	toda
})
export class Tarefas {
  //	1)	ESTADO	PRIVADO
  //	O	signal()	cria	uma	fonte	de	verdade	reativa.
  //	Deixamos	privado	(só	leitura	fora	da	classe)	para	forçar	que
  //	qualquer	alteração	passe	pelos	métodos	abaixo	—	isso	evita	que
  //	qualquer	componente	altere	o	estado	"escondido".
  private readonly _tarefas = signal<Tarefa[]>([
    { id: 1, titulo: 'Estudar	Signals', concluida: false },
    { id: 2, titulo: 'Estudar	novo	Control	Flow', concluida: false },
  ]);
  //	2)	EXPOSIÇÃO	SOMENTE	LEITURA
  //	.asReadonly()	expõe	o	signal	para	os	componentes	lerem,
  //	mas	impede	que	alguém	de	fora	chame	.set()	ou	.update()	nele.
  readonly tarefas = this._tarefas.asReadonly();
  //	3)	COMPUTED	—	um	"signal	derivado"
  //	computed()	recalcula	automaticamente	sempre	que	_tarefas	mudar.
  //	É	equivalente	a	um	"pipe(map(...))"	do	RxJS,	mas	mais	simples
  //	e	sem	precisar	de	subscribe.
  readonly totalConcluidas = computed(
    () => this._tarefas().filter(t => t.concluida).length
  );
  readonly totalPendentes = computed(
    () => this._tarefas().length - this.totalConcluidas()
  );
  //	4)	MÉTODOS	QUE	ALTERAM	O	ESTADO
  //	Sempre	usamos	.update()	(baseado	no	valor	anterior)	ou	.set()
  //	(substitui	o	valor	inteiro).	Nunca	mutamos	o	array	diretamente.
  adicionar(titulo: string): void {
    const novaTarefa: Tarefa = {
      id: Date.now(),								//	id	simples	baseado	em	timestamp
      titulo,
      concluida: false,
    };
    //	update()	recebe	o	valor	atual	e	retorna	o	novo	valor.
    //	Criamos	um	NOVO	array	(spread)	em	vez	de	dar	push	—
    //	isso	é	importante	para	o	Angular	detectar	a	mudança.
    this._tarefas.update(listaAtual => [...listaAtual, novaTarefa]);
  }
  alternarConcluida(id: number): void {
    this._tarefas.update(listaAtual =>
      listaAtual.map(tarefa =>
        tarefa.id === id
          ? { ...tarefa, concluida: !tarefa.concluida }	//	novo	objeto
          : tarefa
      )
    );
  }
  remover(id: number): void {
    this._tarefas.update(listaAtual =>
      listaAtual.filter(tarefa => tarefa.id !== id)
    );
  }
  editarTitulo(id: number, novoTitulo: string): void {
    this._tarefas.update(listaAtual =>
      listaAtual.map(tarefa =>
        tarefa.id === id ? { ...tarefa, titulo: novoTitulo } : tarefa
      )
    );
  }
}
