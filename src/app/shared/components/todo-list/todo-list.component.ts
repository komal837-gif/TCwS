import { Component, Input, OnInit } from '@angular/core';
import { Itodo } from '../../models/todo';
import { TodoService } from '../../services/todo.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmedComponent } from '../get-confirmed/get-confirmed.component';
import { SnackBarService } from '../../services/snack-bar.service';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {
@Input() todoInfo:Array<Itodo> = []
@Input() todoInfo1:Array<Itodo> = []
@Input() todoInfo3:Array<Itodo> = []
  constructor(private todoService:TodoService,
    private matDialog:MatDialog,
    private snack:SnackBarService
  ) { }

  ngOnInit(): void {
  }

  onRemove(id:string){
    let matConfig = new MatDialogConfig()
    matConfig.width = '500px';
    matConfig.disableClose=true;
    matConfig.data = `Are you sure you want remove this todo with id ${id}`;
    let matDialogRef = this.matDialog.open(GetConfirmedComponent,matConfig)
    matDialogRef.afterClosed().subscribe(res=>{
      if(res){
        this.todoService.RemoveTodo(id).subscribe({
          next:res=>{
            console.log(res)
            this.snack.ShowSuccess(`The todo item with id ${id} is removed successfully!!`)
            
          },
          error:err=>{
            this.snack.ShowError()
          }
        })
      }
    })
  }

  onEdit(todo:Itodo){
    this.todoService.getEditTodo(todo)
  }

  onRemove1(todo:Itodo){
    let matConfig = new MatDialogConfig()
    matConfig.width = '500px'
    matConfig.disableClose=true
    matConfig.data=`Are you sure you want to remove this todo item with id ${todo.todoId}`
    let matDialogRef = this.matDialog.open(GetConfirmedComponent,matConfig)
    matDialogRef.afterClosed().subscribe(res=>{
      if(res){
        this.todoService.removeTodo1(todo.todoId).subscribe(res=>{
          console.log(res)
          this.snack.ShowSuccess(`The todo Item with id ${res.todoId} is removed successfully!!`)
        })
      }
    })
  }

  onEdit1(todo:Itodo){
    this.todoService.getEditTodo1(todo)
  }

  onRemove3(todo:Itodo){
    let matConfig = new MatDialogConfig()
    matConfig.width = '500px'
    matConfig.data=`Are you sure you want to remove this todo item with id ${todo.todoId}`
    matConfig.disableClose = true
   let matDialogRef = this.matDialog.open(GetConfirmedComponent,matConfig)
   matDialogRef.afterClosed().subscribe(res=>{
    if(res){
      this.todoService.todoRemove3(todo.todoId).subscribe(res=>{
        console.log(res)
      })
    }
   })
  }

  onEdit3(todo:Itodo){
    this.todoService.getEditTodo3(todo)
  }

  trackById(index:number,todo:Itodo){
    return todo.todoId
  }

  trackById1(index:number,todo1:Itodo){
    return todo1.todoId
  }

  trackById3(index:number,todo3:Itodo){
    return todo3.todoId
  }
    
}
