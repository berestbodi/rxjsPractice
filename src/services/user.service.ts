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
        return of({
          error: true,
          message: `Error ${response.status}`,
          users: [],
        });
      }),
      map((data) => data.users || []),
      catchError((err) => {
        console.error("getUsers error:", err);
        return of([]);
      }),
    );
  },

  searchUsers(query: string): Observable<User[]> {
    if (!query.trim()) return of([]);

    return fromFetch(`https://dummyjson.com/users/search?q=${query}`).pipe(
      switchMap((response) => {
        if (response.ok) return response.json();
        return of({ users: [] });
      }),
      map((data) => data.users || []),
      catchError((err) => {
        console.error("searchUsers error:", err);
        return of([]);
      }),
    );
  },

  getUserById(id: number | string): Observable<User | null> {
    return fromFetch(`https://dummyjson.com/users/${id}`).pipe(
      switchMap((response) => {
        if (response.ok) return response.json();
        return of(null);
      }),
      catchError((err) => {
        console.error("getUserById error:", err);
        return of(null);
      }),
    );
  },
};
