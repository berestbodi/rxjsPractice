import { Subject, merge, Observable } from "rxjs";
import {
  debounceTime,
  distinctUntilChanged,
  filter,
  map,
} from "rxjs/operators";

const message$$ = new Subject<string>();
const system$$ = new Subject<string>();

const userMessage$ = message$$.pipe(
  filter((msg) => msg.length > 3),
  map((msg) => `USER: ${msg.toUpperCase()}`),
  debounceTime(300),
  distinctUntilChanged(),
);

export const chatLog$: Observable<string> = merge(userMessage$, system$$);

export const chatService = {
  sendMessage: (text: string) => message$$.next(text),
  sendSystemEvent: (event: string) => system$$.next(`SYSTEM: ${event}`),
};
