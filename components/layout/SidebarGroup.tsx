"use client";

// ============================================================================
// Sidebar Group
//
// Expandable navigation group.
// ============================================================================

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, ChevronRight } from "lucide-react";
import { NavigationItem } from "@/types/Navigation";





type Child = {
  name: string;
  href: string;
  icon: React.ElementType;
};

type Props = {
  name: string;
  icon: React.ElementType;
  children: NavigationItem[];
};

export default function SidebarGroup({
  name,
  icon: Icon,
  children,
}: Props) {
  const [open, setOpen] = useState(true);

  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between rounded-lg px-4 py-3 text-gray-700 transition hover:bg-blue-50 hover:text-blue-600"
      >
        <div className="flex items-center gap-3">
          <Icon size={20} />
          <span>{name}</span>
        </div>

        {open ? (
          <ChevronDown size={18} />
        ) : (
          <ChevronRight size={18} />
        )}
      </button>

      {open && (
        <div className="ml-8 mt-1 space-y-1">
          {children.map((child) => {
            const ChildIcon = child.icon;

            return (
              <Link
                key={child.name}
                href={child.href}
                className="flex items-center gap-3 rounded-lg px-4 py-2 text-sm text-gray-600 transition hover:bg-blue-50 hover:text-blue-600"
              >
                <ChildIcon size={16} />
                {child.name}
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}