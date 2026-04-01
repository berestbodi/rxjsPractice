import { BehaviorSubject } from "rxjs";

const userStore$$ = new BehaviorSubject<string>("Guest");

export const userStoreService = {
  user$: userStore$$.asObservable(),
  updateName: (newName: string) => {
    userStore$$.next(newName);
  },

  getCurrentName: () => userStore$$.getValue(),
};
