import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  task=""
  taskList:{id:number , task:string}[] = []

  add_task(){
    this.taskList.push({id:this.taskList.length+1,task:this.task})
    console.log(this.taskList)
  }

  deletelist(taskId:number){
    this.taskList=this.taskList.filter((item)=>item.id!=taskId)
  }
}
