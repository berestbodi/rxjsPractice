import "./App.css";
import { ActionQueue } from "./components/ActionQueue/ActionQueue";
import { LiveSearch } from "./components/LiveSearch/LiveSearch";
import { MultiUserStore } from "./components/MultiUserStore/MultiUserStore";
import { RxChatSimulator } from "./components/RxChatSimulator/RxChatSimulator";
import { UserList } from "./components/UserList/UserList";

function App() {
  return (
    <div style={{ padding: "50px", margin: "0 auto", minWidth: "500px" }}>
      <LiveSearch />
      <ActionQueue />
      <RxChatSimulator />
      <MultiUserStore />
      <UserList />
    </div>
  );
}

export default App;
