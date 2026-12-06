import React from "react";
import courses from "../../courses.json";
import { groupBy } from "./groupBy";

interface Course {
  id: string;
  title: string;
  category: string;
  seats: number;
  version: number;
}

interface Application {
  id: string;
  status: "pending" | "approved" | "rejected";
}

const applications: Application[] = [
  { id: "APP-101", status: "pending" },
  { id: "APP-102", status: "approved" },
  { id: "APP-103", status: "pending" },
  { id: "APP-104", status: "rejected" },
];

export const Task4: React.FC = () => {
  const courseList: Course[] = courses;
  const coursesByCategory = groupBy(courseList, (course) => course.category);
  const appsByStatus = groupBy(applications, (app) => app.status);
  const emptyGrouped = groupBy<Course>([], (course) => course.category);

  return (
    <div className="space-y-6 p-4">
      <h2 className="text-lg font-semibold">
        Задание 4: Generic-функция группировки
      </h2>

      <div className="rounded border border-gray-300 bg-white p-4">
        <h3 className="mb-3 text-base font-medium">1. Курсы по category</h3>
        <div className="space-y-3">
          {Object.entries(coursesByCategory).map(([category, items]) => (
            <div key={category} className="rounded border border-gray-200 p-3">
              <div className="mb-1 text-xs font-semibold uppercase text-gray-500">
                {category} ({items.length})
              </div>
              <div className="space-y-1 text-sm">
                {items.map((course) => (
                  <div key={course.id}>
                    {course.title} — мест: {course.seats}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded border border-gray-300 bg-white p-4">
        <h3 className="mb-3 text-base font-medium">2. Заявки по status</h3>
        <div className="space-y-3">
          {Object.entries(appsByStatus).map(([status, items]) => (
            <div key={status} className="rounded border border-gray-200 p-3">
              <div className="mb-1 text-xs font-semibold uppercase text-gray-500">
                {status} ({items.length})
              </div>
              <div className="space-y-1 text-sm">
                {items.map((app) => (
                  <div key={app.id}>
                    Заявка #{app.id} — статус: {app.status}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded border border-gray-300 bg-white p-4">
        <h3 className="mb-2 text-base font-medium">3. Пустой массив</h3>
        <div className="text-sm text-gray-600">
          Результат: {JSON.stringify(emptyGrouped)}
        </div>
      </div>
    </div>
  );
};
