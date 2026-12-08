import { Component, inject } from '@angular/core';
import { UserCard } from '../user-card/user-card';
import { Store } from '@ngrx/store';
import { selectUsers } from '../users.store';

@Component({
  imports: [UserCard],
  selector: 'app-user-list',
  styleUrl: './user-list.css',
  templateUrl: './user-list.html',
})
export class UserList {
  private store = inject(Store);

  public users = this.store.selectSignal(selectUsers);
}
