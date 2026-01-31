import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Itodo } from '../../models/todo';
import { UuidService } from '../../services/uuid.service';
import { TodoService } from '../../services/todo.service';
import { SnackBarService } from '../../services/snack-bar.service';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnInit {
@ViewChild ('TodoForm') TodoForm!:NgForm
@ViewChild ('TodoForm1') TodoForm1!:NgForm
@Output() emitNewTodo:EventEmitter<Itodo> = new EventEmitter<Itodo>()
@Output() emitNewTodo1:EventEmitter<Itodo> = new EventEmitter<Itodo>()
@ViewChild ('TodoForm3') TodoForm3!:NgForm; 
@Output() EmitNewTodo3:EventEmitter<Itodo> = new EventEmitter<Itodo>()

isInEditMode1:boolean = false;
EditId1!:string
isInEditMode3:boolean = false;
EditId3!:string;
  constructor(private uuid:UuidService,
    private todoService:TodoService,
    private snackBar:SnackBarService
  ) { }

  isInEditMode:boolean = false;
  editId!:string;

  ngOnInit(): void {

    this.todoService.EditTodoObj$.subscribe(res=>{
      if(res){
        this.editId= res.todoId
        this.isInEditMode=true;
        this.TodoForm.form.patchValue(res)
      }
    })

    this.todoService.EditTodoObj1$.subscribe(res=>{
      if(res){
        this.isInEditMode1 = true
        this.EditId1 = res.todoId
        this.TodoForm1.form.patchValue(res)
      }
    })

    this.todoService.EditTodoObj3$.subscribe(res=>{
      if(res){
        this.isInEditMode3 = true
        this.EditId3 = res.todoId
        this.TodoForm3.form.patchValue(res)
      }
    })
  }

onSubmit(){
 if(this.TodoForm.valid){
   let todoObj:Itodo={
    ...this.TodoForm.value,
    todoId:this.uuid.uuid()
  }
  console.log(todoObj)
  this.TodoForm.reset()
  this.todoService.createTodo(todoObj).subscribe({
    next:data=>{
      console.log(data)
      this.emitNewTodo.emit(data)
      this.snackBar.ShowSuccess(`The todo item is created with id ${todoObj.todoId} is successfully!!`)
    },
    error:err=>{
      this.snackBar.ShowError()
    }
  })

 }
}

onUpdate(){
 if(this.TodoForm.valid){
   let updatedObj:Itodo={
    ...this.TodoForm.value,
    todoId:this.editId
  }
  this.todoService.UpdatedTodo(updatedObj).subscribe(res=>{
    this.isInEditMode=false;
    this.TodoForm.reset()
    this.snackBar.ShowSuccess(`The todo item with id ${updatedObj.todoId} is updated successfully!!!`)
    console.log(res)
  })
 }
}

onTodoAdd(){
 if(this.TodoForm1.valid){
   let todoObj:Itodo={
    ...this.TodoForm1.value,
    todoId:this.uuid.uuid()
  }

  this.todoService.getTodo1(todoObj).subscribe(res=>{
    this.emitNewTodo1.emit(res)
    this.TodoForm1.reset()
  })
  
 }
}

onUpdate1(){
  let updatedObj:Itodo = {
    ...this.TodoForm1.value,
    todoId:this.EditId1
  }

  this.todoService.updatedTodo1(updatedObj).subscribe({
    next:res=>{
      this.TodoForm1.reset()
      this.isInEditMode1 = false
      this.snackBar.ShowSuccess(`The todo Item with id ${updatedObj.todoId} is updated successfully!!`)
    },
    error:err=>{
      this.snackBar.ShowError()
    }
  })
  
}

onTodoAdd3(){
 if(this.TodoForm3.valid){
   let todoObj:Itodo={
    ...this.TodoForm3.value,
    todoId:this.uuid.uuid()
  }

  this.todoService.createTodo3(todoObj).subscribe(res=>{
    this.TodoForm3.reset()
    this.EmitNewTodo3.emit(todoObj)
  })
  
 }
}

onUpdated3(){
  let updatedObj:Itodo = {
    ...this.TodoForm3.value,
    todoId:this.EditId3
  }

  this.todoService.updateTodo3(updatedObj).subscribe(res=>{
    this.TodoForm3.reset()
    this.isInEditMode3=false;
    
  })

}


}
