import { HttpClient } from "@angular/common/http";
import { Injectable, inject } from "@angular/core";
import { Observable, map } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class UserService{
  private http = inject(HttpClient);

  public getUsers(): Observable<unknown[]>{
   return this.http
      .get<{ results: unknown[] }>(
        'https://randomuser.me/api/?results=10'
      )
      .pipe(map(response => response.results));
  }
}
