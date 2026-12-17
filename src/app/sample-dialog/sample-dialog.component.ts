import { Component } from '@angular/core';
import { IgxDialogComponent } from 'igniteui-angular';

@Component({
  selector: 'app-sample-dialog',
  templateUrl: './sample-dialog.component.html',
  styleUrls: ['./sample-dialog.component.scss']
})

export class SampleDialogComponent {
  onDialogOKSelected(args) {
    const dialog = args.dialog as IgxDialogComponent;
    dialog.close();
  }
}
