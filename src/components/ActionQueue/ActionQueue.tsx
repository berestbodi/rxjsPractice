import { useEffect, useState, useMemo } from "react";
import { Subject, of } from "rxjs";
import { concatMap, delay } from "rxjs/operators";
import styles from "./ActionQueue.module.css";

export const ActionQueue = () => {
  const [logs, setLogs] = useState<string[]>([]);
  const action$$ = useMemo(() => new Subject<string>(), []);

  useEffect(() => {
    const subscription = action$$
      .pipe(
        concatMap((actionName) => {
          const startTime = new Date().toLocaleTimeString();
          setLogs((prev) => [
            ...prev,
            `⏳ [${startTime}] Початок: ${actionName}`,
          ]);

          return of(`✅ Завершено: ${actionName}`).pipe(delay(2000));
        }),
      )
      .subscribe((result) => {
        const endTime = new Date().toLocaleTimeString();
        setLogs((prev) => [...prev, `✨ [${endTime}] ${result}`]);
      });

    return () => subscription.unsubscribe();
  }, [action$$]);

  return (
    <div className={styles.queueContainer}>
      <h3>Черга послідовних дій</h3>
      <div className={styles.buttonGroup}>
        <button onClick={() => action$$.next("Профіль")}>
          Завантажити профіль
        </button>
        <button onClick={() => action$$.next("Пости")}>
          Завантажити пости
        </button>
        <button onClick={() => action$$.next("Фото")}>Завантажити фото</button>
      </div>

      <div className={styles.logBoard}>
        {logs.map((log, i) => (
          <div key={i} className={styles.logLine}>
            {log}
          </div>
        ))}
      </div>
    </div>
  );
};
