import { useEffect, useState } from "react";
import { userService, type User } from "../../services/user.service";
import css from "./UserList.module.css";

export const UserList = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const subscription = userService.getUsers().subscribe({
      next: (data) => {
        setUsers(data);
        setLoading(false);
      },
      error: () => setLoading(false),
    });

    return () => subscription.unsubscribe();
  }, []);

  if (loading) return <div>Завантаження користувачів...</div>;

  return (
    <div className={css.container}>
      <h3>Список розробників (DummyJSON)</h3>
      <div className={css.grid}>
        {users.map((user) => (
          <div key={user.id} className={css.card}>
            <img src={user.image} alt={user.firstName} width="50" />
            <div>
              <strong>
                {user.firstName} {user.lastName}
              </strong>
              <p>{user.company.title}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
