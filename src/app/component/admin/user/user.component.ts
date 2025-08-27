import { ChangeDetectionStrategy, Component, Inject, Input } from '@angular/core';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { SuscribeComponent } from '../suscribe/suscribe.component';
import { DialogConfig } from '@angular/cdk/dialog';

@Component({
  selector: 'app-user',
  templateUrl: './user.component.html',
  styleUrls: ['./user.component.scss'],
  changeDetection:ChangeDetectionStrategy.OnPush
})


export class UserComponent {

  @Input()
  user:any

  constructor(public dialog:MatDialog){

  }

  suscribeDialog(){
    const config=new DialogConfig()
    config.autoFocus=true;
    // console.log("Ok")
    const btnElement=document.activeElement as HTMLElement;
    btnElement.blur()
    this.dialog.open(SuscribeComponent);

    // dialogref.afterClosed().subscribe(result=>{
    //   console.log(result)
    // })
  }

}
