import { useEffect, useState } from "react";
import css from "./RxChatSimulator.module.css";
import { chatLog$, chatService } from "../../services/chat.service";

export const RxChatSimulator = () => {
  const [logs, setLogs] = useState<string[]>([]);
  const [inputValue, setInputValue] = useState("");

  useEffect(() => {
    const subscription = chatLog$.subscribe((newLog) => {
      setLogs((prev) => [...prev, newLog]);
    });

    chatService.sendSystemEvent("Ви підключилися до чату");

    return () => subscription.unsubscribe();
  }, []);

  const onSend = () => {
    if (!inputValue.trim()) return;
    chatService.sendMessage(inputValue);
    setInputValue("");
  };

  return (
    <div className={css.container}>
      <h3>Чат Лог (RxJS + CSS Modules)</h3>

      <div className={css.inputGroup}>
        <input
          className={css.input}
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && onSend()}
          placeholder="Текст..."
        />
        <button className={css.button} onClick={onSend}>
          Надіслати
        </button>
      </div>

      <div className={css.logContainer}>
        {logs.map((log, i) => {
          const isSystem = log.includes("SYSTEM");
          return (
            <p
              key={i}
              className={`${css.logItem} ${isSystem ? css.systemMessage : css.userMessage}`}
            >
              {log}
            </p>
          );
        })}
      </div>
    </div>
  );
};
