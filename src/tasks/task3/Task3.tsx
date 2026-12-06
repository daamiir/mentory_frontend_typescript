import React from "react";
import courses from "../../courses.json";
import { useSelection } from "./useSelection";

interface Course {
  id: string;
  title: string;
  category: string;
  seats: number;
  version: number;
}

const courseList: Course[] = courses;

const CourseListView: React.FC = () => {
  const { selectedId, select, reset } = useSelection();
  const selectedCourse =
    selectedId === null
      ? null
      : (courseList.find((item) => item.id === selectedId) ?? null);

  return (
    <div className="rounded border border-gray-300 bg-white p-4">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-base font-medium">
          Представление 1: Список курсов
        </h3>
        <button
          type="button"
          onClick={reset}
          disabled={selectedId === null}
          className="rounded border border-gray-300 px-3 py-1 text-xs hover:bg-gray-100 disabled:opacity-40"
        >
          Сбросить
        </button>
      </div>

      <div className="mb-3 text-sm text-gray-600">
        {selectedCourse === null
          ? "Статус: курс не выбран (null)"
          : `Выбран курс: ${selectedCourse.title} (${selectedCourse.id})`}
      </div>

      <div className="space-y-2">
        {courseList.map((course) => {
          const isSelected = selectedId === course.id;
          return (
            <div
              key={course.id}
              className={`flex items-center justify-between rounded border p-3 ${
                isSelected ? "border-blue-500 bg-blue-50" : "border-gray-200"
              }`}
            >
              <div>
                <div className="text-sm font-medium">{course.title}</div>
                <div className="text-xs text-gray-500">
                  {course.category} · мест: {course.seats}
                </div>
              </div>
              <button
                type="button"
                onClick={() => select(course.id)}
                className="rounded border border-gray-300 bg-white px-3 py-1 text-xs hover:bg-gray-100"
              >
                {isSelected ? "Выбрано" : "Выбрать"}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const CourseCompactBar: React.FC = () => {
  const { selectedId, select, reset } = useSelection("react");
  const activeCourse =
    selectedId === null
      ? null
      : (courseList.find((item) => item.id === selectedId) ?? null);

  const triggerInvalidSelection = () => {
    // @ts-expect-error
    select(123);
  };

  return (
    <div className="rounded border border-gray-300 bg-white p-4">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-base font-medium">
          Представление 2: Компактная панель
        </h3>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={reset}
            className="rounded border border-gray-300 px-3 py-1 text-xs hover:bg-gray-100"
          >
            Сбросить выбор
          </button>
        </div>
      </div>

      <div className="mb-3 flex flex-wrap gap-2">
        {courseList.map((course) => (
          <button
            key={course.id}
            type="button"
            onClick={() => select(course.id)}
            className={`rounded border px-3 py-1 text-xs ${
              selectedId === course.id
                ? "border-gray-900 bg-gray-900 text-white"
                : "border-gray-300 bg-white hover:bg-gray-100"
            }`}
          >
            {course.title}
          </button>
        ))}
      </div>

      {activeCourse === null ? (
        <div className="rounded bg-gray-50 p-3 text-sm text-gray-500">
          Ничего не выбрано. Нажмите на любой тег выше.
        </div>
      ) : (
        <div className="rounded bg-gray-50 p-3 text-sm">
          <div className="font-medium">{activeCourse.title}</div>
          <div className="text-xs text-gray-600">
            ID: {activeCourse.id} | Категория: {activeCourse.category} | Мест:{" "}
            {activeCourse.seats} | Версия: v{activeCourse.version}
          </div>
        </div>
      )}

      {false && (
        <button type="button" onClick={triggerInvalidSelection}>
          Invalid
        </button>
      )}
    </div>
  );
};

export const Task3: React.FC = () => {
  return (
    <div className="space-y-6 p-4">
      <h2 className="text-lg font-semibold">
        Задание 3: Тип результата custom hook
      </h2>
      <CourseListView />
      <CourseCompactBar />
    </div>
  );
};
