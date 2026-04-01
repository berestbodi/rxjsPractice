import { useEffect, useState } from "react";
import styles from "./MultiUserStore.module.css";
import { userStoreService } from "../../services/userStore.service";

const UserDisplay = () => {
  const [name, setName] = useState("");

  useEffect(() => {
    const sub = userStoreService.user$.subscribe(setName);
    return () => sub.unsubscribe();
  }, []);

  return (
    <div className={styles.displayCard}>
      <p>
        Поточний користувач: <strong>{name}</strong>
      </p>
    </div>
  );
};

const UserSettings = () => {
  const [inputValue, setInputValue] = useState("");

  const handleUpdate = () => {
    if (inputValue.trim()) {
      userStoreService.updateName(inputValue);
      setInputValue("");
    }
  };

  return (
    <div className={styles.settingsCard}>
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="Нове ім'я..."
        className={styles.input}
      />
      <button onClick={handleUpdate} className={styles.button}>
        Оновити
      </button>
    </div>
  );
};

export const MultiUserStore = () => {
  return (
    <div className={styles.container}>
      <h3>Multi-User Store (BehaviorSubject)</h3>
      <div className={styles.layout}>
        <UserDisplay />
        <UserSettings />
      </div>
    </div>
  );
};
