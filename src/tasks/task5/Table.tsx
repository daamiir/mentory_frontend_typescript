import React from "react";

export interface TableColumn<T> {
  id: string;
  title: string;
  render: (row: T) => React.ReactNode;
}

export interface TableProps<T> {
  rows: readonly T[];
  getRowKey: (row: T) => string;
  columns: readonly TableColumn<T>[];
  emptyMessage?: string;
}

export function Table<T>({
  rows,
  getRowKey,
  columns,
  emptyMessage = "Нет данных для отображения",
}: TableProps<T>): React.ReactElement {
  if (rows.length === 0) {
    return (
      <div className="rounded border border-gray-300 bg-gray-50 p-4 text-center text-sm text-gray-500">
        {emptyMessage}
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded border border-gray-300 bg-white">
      <table className="w-full border-collapse text-left text-sm">
        <thead className="border-b border-gray-300 bg-gray-50 text-xs uppercase text-gray-600">
          <tr>
            {columns.map((column) => (
              <th key={column.id} className="px-4 py-2.5 font-medium">
                {column.title}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {rows.map((row) => {
            const rowKey = getRowKey(row);
            return (
              <tr key={rowKey} className="hover:bg-gray-50">
                {columns.map((column) => (
                  <td key={column.id} className="px-4 py-2.5">
                    {column.render(row)}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
