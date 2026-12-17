import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IgxButtonDirective } from '@infragistics/igniteui-angular/directives';
import { IgxDialogComponent, IDialogEventArgs } from '@infragistics/igniteui-angular/dialog';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IgxButtonDirective, IgxDialogComponent],
})
export class Home {
  protected onDialogOKSelected(args: IDialogEventArgs) {
    args.dialog.close();
  }
}
