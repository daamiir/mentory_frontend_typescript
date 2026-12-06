import React, { useState } from "react";

export interface Course {
  id: string;
  title: string;
  category: "frontend" | "fullstack" | "quality";
  seats: number;
  version: number;
}

export interface CourseCardProps {
  course: Course;
  selectedId: string | null;
  onSelect: (id: string) => void;
}

const courses: Course[] = [
  {
    id: "react",
    title: "React-интерфейсы",
    category: "frontend",
    seats: 12,
    version: 1,
  },
  {
    id: "typescript",
    title: "Типизация данных",
    category: "frontend",
    seats: 0,
    version: 1,
  },
  {
    id: "next",
    title: "Серверный rendering",
    category: "fullstack",
    seats: 8,
    version: 1,
  },
  {
    id: "testing",
    title: "Проверка поведения UI",
    category: "quality",
    seats: 5,
    version: 1,
  },
];

export const CourseCard: React.FC<CourseCardProps> = ({
  course,
  selectedId,
  onSelect,
}) => {
  const isSelected = selectedId === course.id;

  return (
    <div
      aria-selected={isSelected}
      className={`rounded border p-4 ${
        isSelected ? "border-blue-500 bg-blue-50" : "border-gray-300"
      }`}
    >
      <div className="mb-2">
        <span className="text-xs text-gray-500">{course.category}</span>
        <h3 className="text-base font-medium">{course.title}</h3>
      </div>

      <div className="mb-3 text-sm text-gray-600">
        <div>Свободных мест: {course.seats}</div>
        <div>Версия программы: v{course.version}</div>
      </div>

      <button
        type="button"
        onClick={() => onSelect(course.id)}
        className="rounded border border-gray-300 bg-white px-3 py-1 text-sm hover:bg-gray-100"
      >
        {isSelected ? "Выбрано" : "Выбрать курс"}
      </button>
    </div>
  );
};

const CourseCardDemo: React.FC = () => {
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null);

  return (
    <div className="space-y-4">
      <CourseCard
        course={courses[0]}
        selectedId={selectedCourseId}
        onSelect={(id) => setSelectedCourseId(id)}
      />

      <CourseCard
        // @ts-expect-error
        course={{ ...courses[0], seats: "15" }}
        // @ts-expect-error
        selectedId={undefined}
        onSelect={(id) => setSelectedCourseId(id)}
      />
    </div>
  );
};

export const Task1: React.FC = () => {
  return (
    <div className="p-4">
      <h2 className="mb-4 text-lg font-semibold">
        Задание 1: Создание компонента CourseCard
      </h2>
      <CourseCardDemo />
    </div>
  );
};
