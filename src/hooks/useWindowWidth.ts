import { useState, useEffect } from "react";
import { fromEvent } from "rxjs";
import { map, throttleTime, distinctUntilChanged } from "rxjs/operators";

export const useWindowWidth = () => {
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    const resize$ = fromEvent(window, "resize").pipe(
      throttleTime(200),
      map(() => window.innerWidth),
      distinctUntilChanged((prev, curr) => Math.abs(prev - curr) < 50),
    );

    const sub = resize$.subscribe(setWidth);
    return () => sub.unsubscribe();
  }, []);

  return width;
};
