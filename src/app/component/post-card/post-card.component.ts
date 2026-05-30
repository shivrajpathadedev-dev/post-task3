import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { Ipost } from 'src/app/model/post';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';

@Component({
  selector: 'app-post-card',
  templateUrl: './post-card.component.html',
  styleUrls: ['./post-card.component.scss']
})
export class PostCardComponent implements OnInit {
@Input() getPost!:Array<Ipost>
@Output() emitRemovepost:EventEmitter<string>=new EventEmitter<string>()
@Output() emitEditPost:EventEmitter<Ipost>=new EventEmitter<Ipost>()
  constructor(
    private _matdilaog:MatDialog
  ) { }

  ngOnInit(): void {
  }

   OnRemove(removepost:string){
    let matConfig=new MatDialogConfig()
    matConfig.width='400px';
    matConfig.disableClose=true,
    matConfig.data=`Are you sure do you want to remove this post!!!`
    let newconfig=this._matdilaog.open(GetConfirmComponent,matConfig)
    newconfig.afterClosed()
    .subscribe(isConfirmed=>{
      if(isConfirmed){
        this.emitRemovepost.emit(removepost)
      }
    })
  }

  OnEditPost(editpost:Ipost){
    this.emitEditPost.emit(editpost)
  }
}
