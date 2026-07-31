import { useEffect, useState } from "react";
import axios from "axios";
import "./index.css";

export default function App() {
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/todos")
      .then((response) => {
        setTodos(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  return (
    <div className="container">
      <h1>Todo List</h1>

      {todos.map((todo) => (
        <div
          key={todo.id}
          className={todo.completed ? "completed" : "incomplete"}
        >
          {todo.title}
        </div>
      ))}
    </div>
  );
}