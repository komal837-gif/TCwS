import { Injectable } from '@angular/core';
import { Itodo } from '../models/todo';
import { Observable, of, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TodoService {

  todoArr:Array<Itodo> = [
    {
      todoItem:"JS",
      todoId:'101'
    },
    {
      todoItem:"Ts",
      todoId:'102'
    },
    {
      todoItem:"Css",
      todoId:'103'
    },
    
  ]

private EditTodo3$:Subject<Itodo> = new Subject<Itodo>();
public EditTodoObj3$:Observable<Itodo> = this.EditTodo3$.asObservable()

getEditTodo3(todo:Itodo){
  return this.EditTodo3$.next(todo)
}

  private EditTodo1$:Subject<Itodo> = new Subject<Itodo>();
  public EditTodoObj1$:Observable<Itodo>= this.EditTodo1$.asObservable()

  getEditTodo1(todo:Itodo){
    this.EditTodo1$.next(todo)
  }

 private EditTodo$:Subject<Itodo> = new Subject<Itodo>();
 EditTodoObj$:Observable<Itodo> = this.EditTodo$.asObservable()

  constructor() { }

  getEditTodo(todo:Itodo){
    this.EditTodo$.next(todo)
  }

  fetchAll(){
    return of(this.todoArr)
  }

  createTodo(todo:Itodo):Observable<Itodo>{
    return of(todo)
  }

  RemoveTodo(id:string):Observable<Itodo>{
    let index = this.todoArr.findIndex(todo=>todo.todoId === id)
    let todos = this.todoArr.splice(index,1)
    return of(todos[0])
  }

  UpdatedTodo(todo:Itodo){
    let getIndex = this.todoArr.findIndex(t=> t.todoId === todo.todoId)
    this.todoArr[getIndex] = todo;
    return of(todo)
  }

getTodo1(todo:Itodo):Observable<Itodo>{
  return of(todo)
}  

removeTodo1(id:string):Observable<Itodo>{
  let getIndex = this.todoArr.findIndex(t=>t.todoId === id)
  let todos = this.todoArr.splice(getIndex,1)
  return of(todos[0])
}

updatedTodo1(todo:Itodo):Observable<Itodo>{
  let getIndex = this.todoArr.findIndex(t=>t.todoId === todo.todoId)
  this.todoArr[getIndex] = todo;
  return of(todo)
}

createTodo3(todo:Itodo):Observable<Itodo>{
  return of(todo)
}

todoRemove3(id:string):Observable<Itodo>{
  let getIndex = this.todoArr.findIndex(t=>t.todoId === id)
   let todos = this.todoArr.splice(getIndex,1)
  return of(todos[0])
}

updateTodo3(todo:Itodo){
  let getIndex = this.todoArr.findIndex(t=> t.todoId === todo.todoId)
  this.todoArr[getIndex] = todo
  return of(todo)
}

}
