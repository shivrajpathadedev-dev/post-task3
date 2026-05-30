import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarRef } from '@angular/material/snack-bar';

@Component({
  selector: 'app-get-confirm',
  templateUrl: './get-confirm.component.html',
  styleUrls: ['./get-confirm.component.scss']
})
export class GetConfirmComponent implements OnInit {
getmsg!:string
  constructor(
    private _matsnackbar:MatDialogRef<GetConfirmComponent>,
    @Inject(MAT_DIALOG_DATA) msg:string
  ) { }

  ngOnInit(): void {
  }

  OnClick(flag:boolean){
    this._matsnackbar.close(flag)
  }

}
