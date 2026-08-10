"use client";

// ============================================================================
// Sidebar
//
// Main application navigation.
// Supports both single navigation links and expandable navigation groups.
// ============================================================================

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigation } from "@/lib/constants/navigation";
import SchoolIdentity from "@/components/layout/SchoolIdentity";
import SidebarGroup from "./SidebarGroup";




export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex h-screen w-72 flex-col border-r border-slate-200 bg-white">

      {/* ------------------------------------------------------------------ */}
      {/* School Branding */}
      {/* ------------------------------------------------------------------ */}

      <SchoolIdentity />

      {/* ------------------------------------------------------------------ */}
      {/* Navigation */}
      {/* ------------------------------------------------------------------ */}

      <nav className="flex-1 overflow-y-auto p-4">

        <ul className="space-y-1">

          {navigation.map((item) => {

            // --------------------------------------------------------------
            // Expandable Navigation Group
            // --------------------------------------------------------------

            if ("children" in item) {
              return (
                <li key={item.name}>
                  <SidebarGroup
                    name={item.name}
                    icon={item.icon}
                    children={item.children}
                  />
                </li>
              );
            }

            // --------------------------------------------------------------
            // Standard Navigation Link
            // --------------------------------------------------------------

            const Icon = item.icon;

            const active =
              pathname === item.href;

            return (
              <li key={item.name}>

                <Link
                  href={item.href}
                  className={`flex items-center gap-3 rounded-xl px-4 py-3 transition-all

                  ${
                    active
                      ? "bg-blue-50 font-semibold text-blue-700"
                      : "text-slate-700 hover:bg-slate-100 hover:text-blue-600"
                  }`}
                >

                  <Icon size={20} />

                  <span>{item.name}</span>

                </Link>

              </li>
            );

          })}

        </ul>

      </nav>

      {/* ------------------------------------------------------------------ */}
      {/* Footer */}
      {/* ------------------------------------------------------------------ */}

      <div className="border-t border-slate-200 p-4">

        <p className="text-xs text-slate-400">
          School Management System
        </p>

        <p className="text-xs text-slate-400">
          Version 1.0.0
        </p>

      </div>

    </aside>
  );
}