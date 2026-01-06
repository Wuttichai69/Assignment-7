import Header from "./components/Header";
import PersonList from "./components/PersonList";
import './App.css';
import { useState } from "react";
import Addform from "./components/Addform";
function App() {
      const [data, setData] = useState([
          { id: 1, name: "wuttichai", gender: "ชาย" },
          { id: 2, name: "somchai", gender: "ชาย" },
          { id: 3, name: "somsri", gender: "หญิง" },
          { id: 4, name: "supapa", gender: "หญิง" },
      ]);
      function deleteUser(id) {
        const result = data.filter((user)=>user.id!==id)
        setData(result);
      }
  return (
    <div className="App">
    <Header title="My Application"/>
    <main>
      <Addform />
    <PersonList data={data} deleteUser={deleteUser} />
    </main>
    </div>
  );
}

export default App;
