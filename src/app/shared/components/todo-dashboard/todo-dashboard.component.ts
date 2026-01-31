import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { Itodo } from '../../models/todo';
import { TodoService } from '../../services/todo.service';
import { SnackBarService } from '../../services/snack-bar.service';

@Component({
  selector: 'app-todo-dashboard',
  templateUrl: './todo-dashboard.component.html',
  styleUrls: ['./todo-dashboard.component.scss']
})
export class TodoDashboardComponent implements OnInit {
todoData:Array<Itodo>  = []
  constructor(private _todoService:TodoService,
    private snack:SnackBarService
  ) { }

  ngOnInit(): void {

    this._todoService.fetchAll().subscribe({
      next:res=>{
        this.todoData = res
        console.log(res)
      },
      error:err=>{
        console.log(err)
      }
    })
  }

  OntodoAdd(todo:Itodo){
    this.todoData.push(todo)
  }

  ontodoAdd1(todo:Itodo){
    this.todoData.push(todo)
    this.snack.ShowSuccess(`The todo item with id ${todo.todoId} is added successfully!!`)
  }

  onTodoAdd3(todo:Itodo){
    this.todoData.push(todo)
    this.snack.ShowSuccess(`The todo item with id ${todo.todoId} is added successfully!!`)
  }

}
