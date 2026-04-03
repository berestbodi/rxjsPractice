import { useEffect, useState } from "react";
import styles from "./GlobalLoader.module.css";
import { loadingService } from "../../services/loading.service";

export const GlobalLoader = () => {
  const [state, setState] = useState({ count: 0, isLoading: false });

  useEffect(() => {
    const sub = loadingService.state$.subscribe(setState);
    return () => sub.unsubscribe();
  }, []);

  if (!state.isLoading) return null;

  return (
    <div className={styles.overlay}>
      <div className={styles.spinner}></div>
      <div className={styles.info}>
        <p className={styles.text}>Обробка запитів...</p>
        {state.count > 1 && (
          <span className={styles.badge}>Активних: {state.count}</span>
        )}
      </div>
      <button
        className={styles.resetBtn}
        onClick={() => loadingService.reset()}
        title="Скинути лоадер"
      >
        ✕
      </button>
    </div>
  );
};
