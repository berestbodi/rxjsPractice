import { fromFetch } from "rxjs/fetch";
import { switchMap, map, catchError } from "rxjs/operators";
import { of, Observable } from "rxjs";

export interface User {
  id: number;
  firstName: string;
  lastName: string;
  image: string;
  company: { title: string };
}

export const userService = {
  getUsers(): Observable<User[]> {
    return fromFetch("https://dummyjson.com/users").pipe(
      switchMap((response) => {
        if (response.ok) return response.json();
        return of({ error: true, message: `Error ${response.status}` });
      }),
      map((data) => data.users),
      catchError((err) => {
        console.error(err);
        return of([]);
      }),
    );
  },
};
