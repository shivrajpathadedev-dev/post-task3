import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild} from '@angular/core';
import { NgForm } from '@angular/forms';
import { Ipost } from 'src/app/model/post';

@Component({
  selector: 'app-post-form',
  templateUrl: './post-form.component.html',
  styleUrls: ['./post-form.component.scss']
})
export class PostFormComponent implements OnInit,OnChanges {
isInEditMode:boolean=false
@Input() getEdit!:Ipost


@Input() getpost!:Array<Ipost>
@ViewChild ('cardform') cardform!:NgForm
@Output() emitAddPost:EventEmitter<Ipost>=new EventEmitter<Ipost>()
@Output() emitUpdatePost:EventEmitter<Ipost>=new EventEmitter<Ipost>()
  constructor() { }

   ngOnChanges(changes: SimpleChanges): void {

    if (changes['getEdit'] && this.getEdit) {

      this.isInEditMode = true;

      this.cardform.form.patchValue({
        title: this.getEdit.title,
        content: this.getEdit.content
      });
    }
  }
  ngOnInit(): void {
  }

  OnSubmit(){
     if(this.cardform.valid){
      let add_obj={
        ...this.cardform.value,
        id:Date.now().toString()
      }
    this.emitAddPost.emit(add_obj);
    this.cardform.reset()
     }
  }

  OnUpdate(){
      if(this.cardform.valid){
        let upd_obj={
          ...this.cardform.value,
          id:this.getEdit.id
        }
        this.emitUpdatePost.emit(upd_obj)
        this.cardform.reset()
        this.isInEditMode=false
      }
  }
}
