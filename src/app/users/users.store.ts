import {
  createAction,
  createFeatureSelector,
  createReducer,
  on,
  props,
} from '@ngrx/store';


const initialState:unknown[] = []

// Действие, которое передаёт новых пользователей.
export const setUsers = createAction(
  '[Users] Set Users',
  props<{ users: unknown[] }>()
);

// Обработчик действия: заменяет старый массив новым.
export const usersReducer = createReducer(
  initialState,
  on(setUsers, (_state, { users }) => users)
);

// Позволяет читать раздел users из хранилища.
export const selectUsers =
  createFeatureSelector<unknown[]>('users');
