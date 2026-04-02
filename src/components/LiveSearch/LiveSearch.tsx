import { useEffect, useState, useMemo } from "react";
import { Subject } from "rxjs";
import {
  debounceTime,
  distinctUntilChanged,
  switchMap,
  tap,
} from "rxjs/operators";
import { userService, type User } from "../../services/user.service";
import styles from "./LiveSearch.module.css";

export const LiveSearch = () => {
  const [results, setResults] = useState<User[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  const searchTerm$$ = useMemo(() => new Subject<string>(), []);

  useEffect(() => {
    const subscription = searchTerm$$
      .pipe(
        debounceTime(400),
        distinctUntilChanged(),
        tap(() => setIsSearching(true)),
        switchMap((query) => userService.searchUsers(query)),
        tap(() => setIsSearching(false)),
      )
      .subscribe(setResults);

    return () => subscription.unsubscribe();
  }, [searchTerm$$]);

  return (
    <div className={styles.searchContainer}>
      <input
        type="text"
        placeholder="Пошук розробників..."
        onChange={(e) => searchTerm$$.next(e.target.value)}
        className={styles.searchInput}
      />

      {isSearching && <p className={styles.loader}>Шукаємо...</p>}

      <ul className={styles.resultsList}>
        {results.map((user) => (
          <li key={user.id}>
            {user.firstName} {user.lastName} — {user.company.title}
          </li>
        ))}
      </ul>
    </div>
  );
};
