import "./App.css";
import { MultiUserStore } from "./components/MultiUserStore/MultiUserStore";
import { RxChatSimulator } from "./components/RxChatSimulator/RxChatSimulator";
import { UserList } from "./components/UserList/UserList";

function App() {
  return (
    <div style={{ padding: "50px", margin: "0 auto", minWidth: "500px" }}>
      <RxChatSimulator />
      <MultiUserStore />
      <UserList />
    </div>
  );
}

export default App;
