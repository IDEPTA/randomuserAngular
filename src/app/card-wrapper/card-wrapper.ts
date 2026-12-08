import { Component, inject } from '@angular/core';
import { UserList } from '../users/user-list/user-list';
import { UserService } from '../users/user.service';
import { Store } from '@ngrx/store';
import { selectUsers, setUsers } from '../users/users.store';

@Component({
  imports: [UserList],
  selector: 'app-card-wrapper',
  styleUrl: './card-wrapper.css',
  templateUrl: './card-wrapper.html',
})
export class CardWrapper {
  private userService = inject(UserService);
  private store = inject(Store);

  public users = this.store.selectSignal(selectUsers);

  public getUser():void {
    this.userService.getUsers().subscribe({
      next: users => {
        this.store.dispatch(setUsers({ users }));
      },
      error: error => {
        console.error('Не удалось загрузить пользователей', error);
      },
    });
  }
}
