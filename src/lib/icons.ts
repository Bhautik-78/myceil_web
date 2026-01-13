import {
  type LucideIcon,
  GitBranch,
  Database,
  BookOpen,
  SquareTerminal,
  Settings2,
  Camera,
  RotateCcw,
  Code,
  FileText,
  FileSpreadsheet,
  Copy,
  Archive,
  Share2,
  GitCompare,
  LayoutDashboard,
} from "lucide-react";

/**
 * Centralized icon mapping for the application.
 * Used across sidebar, headers, and other components to maintain consistency.
 */
export const ICON_MAP: Record<string, LucideIcon> = {
  GitBranch,
  Database,
  BookOpen,
  SquareTerminal,
  Settings2,
  Camera,
  RotateCcw,
  Code,
  FileText,
  FileSpreadsheet,
  Copy,
  Archive,
  Share2,
  GitCompare,
  LayoutDashboard,
};

/**
 * Get an icon component by name from the icon map.
 * Returns undefined if the icon is not found.
 */
export function getIcon(iconName: string): LucideIcon | undefined {
  return ICON_MAP[iconName];
}
