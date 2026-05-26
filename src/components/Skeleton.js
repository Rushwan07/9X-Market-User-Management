import React from 'react';

export const SkeletonRow = () => (
  <tr>
    <td className="px-6 py-4">
      <div className="loading-skeleton h-4 w-32"></div>
    </td>
    <td className="px-6 py-4">
      <div className="loading-skeleton h-4 w-40"></div>
    </td>
    <td className="px-6 py-4">
      <div className="loading-skeleton h-4 w-48"></div>
    </td>
    <td className="px-6 py-4">
      <div className="loading-skeleton h-4 w-24"></div>
    </td>
    <td className="px-6 py-4">
      <div className="flex gap-2">
        <div className="loading-skeleton h-8 w-16"></div>
        <div className="loading-skeleton h-8 w-16"></div>
      </div>
    </td>
  </tr>
);

export const TableSkeleton = ({ rows = 5 }) => (
  <tbody>
    {Array.from({ length: rows }).map((_, idx) => (
      <SkeletonRow key={idx} />
    ))}
  </tbody>
);

export const CardSkeleton = () => (
  <div className="card p-6 space-y-4">
    <div className="loading-skeleton h-6 w-48"></div>
    <div className="space-y-2">
      <div className="loading-skeleton h-4 w-full"></div>
      <div className="loading-skeleton h-4 w-5/6"></div>
      <div className="loading-skeleton h-4 w-4/6"></div>
    </div>
    <div className="flex gap-2 pt-4">
      <div className="loading-skeleton h-8 w-16"></div>
      <div className="loading-skeleton h-8 w-16"></div>
    </div>
  </div>
);

export default TableSkeleton;
