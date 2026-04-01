import { Subject, merge, Observable } from "rxjs";
import {
  debounceTime,
  distinctUntilChanged,
  filter,
  map,
  withLatestFrom,
} from "rxjs/operators";
import { userStoreService } from "./userStore.service";

const message$$ = new Subject<string>();
const system$$ = new Subject<string>();

const userMessage$ = message$$.pipe(
  filter((msg) => msg.length > 3),
  withLatestFrom(userStoreService.user$),
  map(([msg, userName]) => `${userName.toUpperCase()}: ${msg.toUpperCase()}`),
  debounceTime(300),
  distinctUntilChanged(),
);

export const chatLog$: Observable<string> = merge(userMessage$, system$$);

export const chatService = {
  sendMessage: (text: string) => message$$.next(text),
  sendSystemEvent: (event: string) => system$$.next(`SYSTEM: ${event}`),
};
