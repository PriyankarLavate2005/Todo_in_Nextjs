"use client";

import { useEffect, useState } from "react";

interface Todo {
  _id: string;
  title: string;
  completed: boolean;
}

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [newTodo, setNewTodo] = useState("");

  const fetchTodos = async () => {
    const res = await fetch("/api/todos");
    const data = await res.json();
    setTodos(data);
  };

  const addTodo = async () => {
    if (!newTodo.trim()) return;
    await fetch("/api/todos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: newTodo }),
    });
    setNewTodo("");
    fetchTodos();
    console.log("✅ Added new todo:", newTodo);
  };

  const toggleTodo = async (id: string, completed: boolean) => {
    await fetch(`/api/todos/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: !completed }),
    });
    fetchTodos();
  };

  const deleteTodo = async (id: string) => {
    await fetch(`/api/todos/${id}`, { method: "DELETE" });
    fetchTodos();
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  return (
    <main className="max-w-xl mx-auto mt-10 p-6 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-2xl shadow-2xl text-white">
      <h1 className="text-4xl font-extrabold mb-6 text-center">📝 My To-Do List</h1>

      <div className="flex mb-6">
        <input
          type="text"
          placeholder="Add new task..."
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          className="flex-grow p-3 rounded-l-lg text-gray-800 outline-none"
        />
        <button
          onClick={addTodo}
          className="bg-yellow-400 text-black px-5 rounded-r-lg font-semibold hover:bg-yellow-300"
        >
          Add
        </button>
      </div>

      <ul>
        {todos.map((todo) => (
          <li
            key={todo._id}
            className="flex justify-between items-center bg-white text-black rounded-lg p-3 mb-3 shadow-md"
          >
            <span
              onClick={() => toggleTodo(todo._id, todo.completed)}
              className={`cursor-pointer text-lg ${
                todo.completed ? "line-through text-gray-500" : ""
              }`}
            >
              {todo.title}
            </span>
            <button
              onClick={() => deleteTodo(todo._id)}
              className="bg-red-500 text-white rounded-md px-3 py-1 hover:bg-red-600"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </main>
  );
}
