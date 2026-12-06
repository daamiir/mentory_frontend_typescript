import React, { useState } from "react";
import courses from "../../courses.json";

export interface Course {
  id: string;
  title: string;
  category: string;
  seats: number;
  version: number;
}

interface FormErrors {
  title?: string;
  seats?: string;
}

export const Task2: React.FC = () => {
  const [course, setCourse] = useState<Course>(courses[0]);
  const [titleInput, setTitleInput] = useState<string>(courses[0].title);
  const [seatsInput, setSeatsInput] = useState<string>(
    String(courses[0].seats),
  );
  const [errors, setErrors] = useState<FormErrors>({});
  const [saved, setSaved] = useState(false);

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTitleInput(e.target.value);
    setErrors((prev) => ({ ...prev, title: undefined }));
    setSaved(false);
  };

  const handleSeatsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSeatsInput(e.target.value);
    setErrors((prev) => ({ ...prev, seats: undefined }));
    setSaved(false);
  };

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    const nextErrors: FormErrors = {};
    const title = titleInput.trim();
    const rawSeats = seatsInput.trim();
    const parsedSeats = Number(rawSeats);

    if (!title) {
      nextErrors.title = "Введите название курса";
    }

    if (rawSeats === "") {
      nextErrors.seats = "Поле не должно быть пустым";
    } else if (Number.isNaN(parsedSeats) || !Number.isInteger(parsedSeats)) {
      nextErrors.seats = "Введите целое число";
    } else if (parsedSeats < 0) {
      nextErrors.seats = "Количество мест не может быть меньше 0";
    }

    if (nextErrors.title || nextErrors.seats) {
      setErrors(nextErrors);
      setSaved(false);
      return;
    }

    setErrors({});
    setCourse((prev) => ({
      ...prev,
      title,
      seats: parsedSeats,
    }));
    setSeatsInput(String(parsedSeats));
    setSaved(true);
  };

  return (
    <div className="p-4">
      <h2 className="mb-4 text-lg font-semibold">
        Задание 2: События и значения формы
      </h2>

      <div className="mb-6 rounded border border-gray-300 bg-white p-4">
        <div className="mb-1 text-xs text-gray-500">
          Текущая запись ({course.category}, v{course.version})
        </div>
        <div className="text-base font-medium">{course.title}</div>
        <div className="mt-1 text-sm text-gray-600">
          Свободных мест: {course.seats}
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="space-y-4 rounded border border-gray-300 bg-white p-4"
      >
        <div>
          <label
            htmlFor="course-title"
            className="mb-1 block text-sm font-medium"
          >
            Название курса (title)
          </label>
          <input
            id="course-title"
            type="text"
            value={titleInput}
            onChange={handleTitleChange}
            className="w-full rounded border border-gray-300 px-3 py-1.5 text-sm"
          />
          {errors.title && (
            <div className="mt-1 text-xs text-red-600">{errors.title}</div>
          )}
        </div>

        <div>
          <label
            htmlFor="course-seats"
            className="mb-1 block text-sm font-medium"
          >
            Количество мест (seats)
          </label>
          <input
            id="course-seats"
            type="text"
            inputMode="numeric"
            value={seatsInput}
            onChange={handleSeatsChange}
            className="w-full rounded border border-gray-300 px-3 py-1.5 text-sm"
          />
          {errors.seats && (
            <div className="mt-1 text-xs text-red-600">{errors.seats}</div>
          )}
        </div>

        <button
          type="submit"
          className="rounded border border-gray-300 bg-gray-900 px-4 py-1.5 text-sm text-white hover:bg-gray-800"
        >
          Сохранить
        </button>

        {saved && (
          <div className="text-sm text-green-700">Изменения сохранены</div>
        )}
      </form>
    </div>
  );
};
