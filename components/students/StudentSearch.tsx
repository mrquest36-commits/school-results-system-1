"use client";

type StudentSearchProps = {
  value: string;
  onChange: (value: string) => void;
};

export default function StudentSearch({
  value,
  onChange,
}: StudentSearchProps) {
  return (
    <div className="mb-6">
      <input
        type="text"
        value={value}
        placeholder="Search by Student ID, First Name or Last Name..."
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-lg border-2 border-slate-300 bg-white px-4 py-3 text-black focus:border-blue-600 focus:outline-none"
      />
    </div>
  );
}