import { Subject } from "rxjs";
import {
  scan,
  map,
  startWith,
  distinctUntilChanged,
  shareReplay,
} from "rxjs/operators";

interface LoadingState {
  count: number;
  isLoading: boolean;
}

const loading$$ = new Subject<number>();

export const loadingService = {
  show: () => loading$$.next(1),
  hide: () => loading$$.next(-1),

  reset: () => loading$$.next(-999),

  state$: loading$$.pipe(
    startWith(0),
    scan((acc, curr) => (curr === -999 ? 0 : Math.max(0, acc + curr)), 0),
    map(
      (count): LoadingState => ({
        count,
        isLoading: count > 0,
      }),
    ),
    distinctUntilChanged((prev, curr) => prev.count === curr.count),
    shareReplay(1),
  ),
};
