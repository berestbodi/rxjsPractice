import { useEffect, useRef } from "react";
import { fromEvent } from "rxjs";

const ClickCounter = () => {
  const btnRef = useRef(null);

  useEffect(() => {
    if (!btnRef.current) return;

    const click$ = fromEvent(btnRef.current, "click");

    const subscription = click$
      .pipe()
      .subscribe(() => console.log("Подія зафіксована"));

    return () => subscription.unsubscribe();
  }, []);

  return <button ref={btnRef}>Натисни</button>;
};

export default ClickCounter;
