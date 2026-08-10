// ============================================================================
// Navigation Types
//
// Shared types for the application sidebar.
// ============================================================================

import { LucideIcon } from "lucide-react";

// -----------------------------------------------------------------------------
// Navigation Link
// -----------------------------------------------------------------------------

export interface NavigationItem {
  name: string;
  href: string;
  icon: LucideIcon;
}

// -----------------------------------------------------------------------------
// Navigation Group
// -----------------------------------------------------------------------------

export interface NavigationGroup {
  name: string;
  icon: LucideIcon;
  children: NavigationItem[];
}

// -----------------------------------------------------------------------------
// Navigation Entry
// -----------------------------------------------------------------------------

export type NavigationEntry =
  | NavigationItem
  | NavigationGroup;