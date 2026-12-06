import React from "react";
import { HashRouter, Routes, Route, NavLink, Navigate } from "react-router-dom";
import { Task1 } from "./tasks/task1/Task1";
import { Task2 } from "./tasks/task2/Task2";
import { Task3 } from "./tasks/task3/Task3";
import { Task4 } from "./tasks/task4/task4";
import { Task5 } from "./tasks/task5/Task5";

interface TaskRoute {
  path: string;
  label: string;
  element: React.ReactNode;
}

const TASKS: TaskRoute[] = [
  { path: "/task1", label: "Task 1", element: <Task1 /> },
  { path: "/task2", label: "Task 2", element: <Task2 /> },
  { path: "/task3", label: "Task 3", element: <Task3 /> },
  { path: "/task4", label: "Task 4", element: <Task4 /> },
  { path: "/task5", label: "Task 5", element: <Task5 /> },
];

const App: React.FC = () => {
  return (
    <HashRouter>
      <div className="min-h-screen bg-gray-50">
        <nav className="border-b border-gray-200 bg-white px-4 py-3">
          <div className="mx-auto flex max-w-4xl flex-wrap gap-2">
            {TASKS.map((task) => (
              <NavLink
                key={task.path}
                to={task.path}
                className={({ isActive }) =>
                  `rounded px-3 py-1.5 text-sm font-medium ${
                    isActive
                      ? "bg-gray-900 text-white"
                      : "text-gray-600 hover:bg-gray-100"
                  }`
                }
              >
                {task.label}
              </NavLink>
            ))}
          </div>
        </nav>

        <main className="mx-auto max-w-4xl p-4">
          <Routes>
            <Route path="/" element={<Navigate to={TASKS[0].path} replace />} />
            {TASKS.map((task) => (
              <Route key={task.path} path={task.path} element={task.element} />
            ))}
          </Routes>
        </main>
      </div>
    </HashRouter>
  );
};

export default App;
