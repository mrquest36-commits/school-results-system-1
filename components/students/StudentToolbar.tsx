"use client";

import Button from "@/components/ui/Button";
import FilterSelect from "@/components/ui/FilterSelect";
import SearchInput from "@/components/ui/SearchInput";
import Toolbar from "@/components/ui/Toolbar";

import { Plus } from "lucide-react";

type StudentToolbarProps = {
  search: string;
  onSearch: (value: string) => void;

  classFilter: string;
  onClassFilter: (value: string) => void;

  statusFilter: string;
  onStatusFilter: (value: string) => void;
};

export default function StudentToolbar({
  search,
  onSearch,

  classFilter,
  onClassFilter,

  statusFilter,
  onStatusFilter,
}: StudentToolbarProps) {
  return (
    <Toolbar>
      <div className="flex-1">
        <SearchInput
          value={search}
          placeholder="Search by Student ID, First Name or Last Name..."
          onChange={onSearch}
        />
      </div>

      <div className="flex flex-col gap-3 lg:flex-row">
        <FilterSelect
          value={classFilter}
          onChange={onClassFilter}
          options={[
            {
              label: "All Classes",
              value: "",
            },
            {
              label: "JHS 1",
              value: "JHS 1",
            },
            {
              label: "JHS 2",
              value: "JHS 2",
            },
            {
              label: "JHS 3",
              value: "JHS 3",
            },
          ]}
        />

        <FilterSelect
          value={statusFilter}
          onChange={onStatusFilter}
          options={[
            {
              label: "All Status",
              value: "",
            },
            {
              label: "Active",
              value: "Active",
            },
            {
              label: "Inactive",
              value: "Inactive",
            },
          ]}
        />

        <Button
          href="/students/add"
          leftIcon={<Plus size={18} />}
        >
          Add Student
        </Button>
      </div>
    </Toolbar>
  );
}