"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  School,
  Palette,
  CalendarDays,
  CalendarRange,
  GraduationCap,
  Building2,
  GitBranch,
  Users,
  Shield,
  Settings,
} from "lucide-react";

const sections = [
  {
    title: "General",
    items: [
      {
        label: "School Profile",
        href: "/settings/school",
        icon: School,
      },
      {
        label: "Branding",
        href: "/settings/branding",
        icon: Palette,
      },
    ],
  },

  {
    title: "Academic",
    items: [
      {
        label: "Academic Years",
        href: "/settings/academic-years",
        icon: CalendarDays,
      },
      {
        label: "Academic Terms",
        href: "/settings/academic-terms",
        icon: CalendarRange,
      },
      {
        label: "Academic Levels",
        href: "/settings/academic-levels",
        icon: GraduationCap,
      },
      {
        label: "Classes",
        href: "/settings/classes",
        icon: Building2,
      },
      {
        label: "Streams",
        href: "/settings/streams",
        icon: GitBranch,
      },
    ],
  },

  {
    title: "Security",
    items: [
      {
        label: "Users",
        href: "/settings/users",
        icon: Users,
      },
      {
        label: "Roles",
        href: "/settings/roles",
        icon: Shield,
      },
    ],
  },

  {
    title: "System",
    items: [
      {
        label: "Preferences",
        href: "/settings/preferences",
        icon: Settings,
      },
    ],
  },
];

export default function SettingsSidebar() {
  const pathname = usePathname();

  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">

      <div className="border-b border-slate-200 p-6">

        <h2 className="text-lg font-semibold">
          Settings
        </h2>

      </div>

      <div className="p-4 space-y-6">

        {sections.map((section) => (
          <div key={section.title}>

            <p className="mb-2 px-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
              {section.title}
            </p>

            <div className="space-y-1">

              {section.items.map((item) => {

                const Icon = item.icon;

                const active =
                  pathname === item.href;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center gap-3 rounded-xl px-3 py-2.5 transition-all

                    ${
                      active
                        ? "bg-blue-50 text-blue-700 font-medium"
                        : "text-slate-600 hover:bg-slate-100"
                    }`}
                  >
                    <Icon size={18} />

                    <span>{item.label}</span>

                  </Link>
                );
              })}

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}