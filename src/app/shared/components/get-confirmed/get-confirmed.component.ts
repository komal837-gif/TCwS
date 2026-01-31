import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-get-confirmed',
  templateUrl: './get-confirmed.component.html',
  styleUrls: ['./get-confirmed.component.scss']
})
export class GetConfirmedComponent implements OnInit {
msg!:string;
  constructor(private matdialogRef:MatDialogRef<GetConfirmedComponent>,
    @Inject(MAT_DIALOG_DATA) data:string
  ) { this.msg = data}

  ngOnInit(): void {
  }

  onClose(flag:boolean){
    this.matdialogRef.close(flag)
  }

}
