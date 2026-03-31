import { useEffect, useState, useMemo } from "react";
import { interval, Subject } from "rxjs";
import { filter, map, takeUntil } from "rxjs/operators";

export const RxSmartCounter = () => {
  const [count, setCount] = useState<string | number>(0);

  const destroy$ = useMemo(() => new Subject<void>(), []);

  useEffect(() => {
    console.log("Потік запущено з takeUntil");

    interval(1000)
      .pipe(
        filter((val) => val % 2 === 0),
        map((val) => `Парне число: ${val}`),
        takeUntil(destroy$),
      )
      .subscribe({
        next: (text) => {
          console.log(`⏱ RxJS працює: ${text}`);
          setCount(text);
        },
        complete: () =>
          console.log("Стрім автоматично завершено через takeUntil"),
      });

    return () => {
      console.log("Компонент помирає... Надсилаємо сигнал в destroy$");
      destroy$.next();
      destroy$.complete();
    };
  }, [destroy$]);

  return <div>Розумний лічильник: {count}</div>;
};
