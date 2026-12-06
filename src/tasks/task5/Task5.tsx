import React, { useState } from "react";
import courses from "../../courses.json";
import { Table, type TableColumn } from "./Table";

interface Course {
  id: string;
  title: string;
  category: string;
  seats: number;
  version: number;
}

interface RequestItem {
  id: string;
  status: "pending" | "approved" | "rejected";
}

const initialRequests: RequestItem[] = [
  { id: "REQ-01", status: "pending" },
  { id: "REQ-02", status: "approved" },
  { id: "REQ-03", status: "rejected" },
];

export const Task5: React.FC = () => {
  const [courseRows, setCourseRows] = useState<Course[]>(courses);

  const courseColumns: TableColumn<Course>[] = [
    {
      id: "id",
      title: "ID",
      render: (course) => (
        <span className="font-mono text-xs">{course.id}</span>
      ),
    },
    {
      id: "title",
      title: "Название",
      render: (course) => <span className="font-medium">{course.title}</span>,
    },
    {
      id: "category",
      title: "Категория",
      render: (course) => course.category,
    },
    {
      id: "seats",
      title: "Места",
      render: (course) => course.seats,
    },
    {
      id: "note",
      title: "Заметка (проверка key)",
      render: (course) => (
        <input
          type="text"
          placeholder={`Заметка для ${course.id}`}
          className="rounded border border-gray-300 px-2 py-1 text-xs"
        />
      ),
    },
  ];

  const requestColumns: TableColumn<RequestItem>[] = [
    {
      id: "id",
      title: "Номер заявки",
      render: (item) => item.id,
    },
    {
      id: "status",
      title: "Статус",
      render: (item) => item.status,
    },
  ];

  const reverseCourses = () => {
    setCourseRows((prev) => [...prev].reverse());
  };

  return (
    <div className="space-y-6 p-4">
      <h2 className="text-lg font-semibold">
        Задание 5: Generic-таблица с ключом строки
      </h2>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-medium">1. Таблица курсов (Course)</h3>
          <button
            type="button"
            onClick={reverseCourses}
            className="rounded border border-gray-300 bg-white px-3 py-1 text-xs hover:bg-gray-100"
          >
            Развернуть порядок строк
          </button>
        </div>

        <Table
          rows={courseRows}
          getRowKey={(course) => course.id}
          columns={courseColumns}
        />
      </div>

      <div className="space-y-3">
        <h3 className="text-base font-medium">
          2. Таблица заявок (id, status)
        </h3>
        <Table
          rows={initialRequests}
          getRowKey={(item) => item.id}
          columns={requestColumns}
        />
      </div>

      <div className="space-y-3">
        <h3 className="text-base font-medium">
          3. Пустая таблица (Empty state)
        </h3>
        <Table<Course>
          rows={[]}
          getRowKey={(course) => course.id}
          columns={courseColumns}
          emptyMessage="Список курсов пуст"
        />
      </div>
    </div>
  );
};
