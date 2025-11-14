import { Component } from '@angular/core';
import { MemberFormComponent } from './components/member-form/member-form.component';
import { MemberListComponent } from './components/member-list/member-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [MemberFormComponent, MemberListComponent],
  template: `
    <app-member-form></app-member-form>
    <app-member-list></app-member-list>
  `,
  styles: [],
})
export class AppComponent {
  title = 'KBG Gym';
}
