// ============================================================================
// Sidebar Navigation
//
// Main navigation for the School Management System.
// ============================================================================

import { LayoutDashboard, Users, School, BookOpen, ClipboardList, FileText, CalendarDays, Layers, Building2, } from "lucide-react";
import { NavigationEntry } from "@/types/Navigation";





export const navigation: NavigationEntry[] = [
  {
    name: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },

  {
    name: "Students",
    href: "/students",
    icon: Users,
  },

  {
    name: "Academic Structure",
    icon: School,

    children: [
      {
        name: "Academic Years",
        href: "/academic-structure/academic-years",
        icon: CalendarDays,
      },
      {
        name: "Terms",
        href: "/academic-structure/terms",
        icon: CalendarDays,
      },
      {
        name: "Class Levels",
        href: "/academic-structure/class-levels",
        icon: Layers,
      },
      {
        name: "Classes",
        href: "/academic-structure/classes",
        icon: Building2,
      },
    ],
  },

  {
    name: "Subjects",
    href: "/subjects",
    icon: BookOpen,
  },

  {
    name: "Results",
    href: "/results",
    icon: ClipboardList,
  },

  {
    name: "Report Cards",
    href: "/report-cards",
    icon: FileText,
  },
];