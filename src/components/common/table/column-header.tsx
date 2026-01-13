"use client";

import type { Column } from "@tanstack/react-table";

import {
  CalendarDays,
  ChevronsUpDown,
  Search,
} from "lucide-react";

import { Input } from "@/components/ui/input";

type TableColumnHeaderProps<TData, TValue> = {
  column: Column<TData, TValue>;
  title: string;
  filterIcon?: "search" | "calendar";
  size?: number;
  showSearch?: boolean;
};

export function TableColumnHeader<TData, TValue>({
  column,
  title,
  filterIcon = "search",
  size,
  showSearch = true,
}: TableColumnHeaderProps<TData, TValue>) {
  const filterValue = (column.getFilterValue() as string | undefined) ?? "";
  const FilterIcon = filterIcon === "calendar" ? CalendarDays : Search;

  return (
    <div className={`flex flex-col gap-2 ${size ? `min-w-[${size}px]` : "min-w-[120px]"}`}>
      <div 
        className="flex items-center justify-between gap-2 cursor-pointer hover:text-foreground group transition-colors px-1"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        <span className="text-xs font-semibold text-foreground/70 tracking-widest whitespace-nowrap">
          {title}
        </span>
        <ChevronsUpDown className="h-3 w-3 text-muted-foreground group-hover:text-foreground" />
      </div>

      {showSearch ? (
        <div className="relative">
          <FilterIcon className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground/60" />
          <Input
            value={filterValue}
            onChange={(event) => column.setFilterValue(event.target.value)}
            placeholder="Search..."
            className="h-9 pl-8 bg-white border-border shadow-none text-sm"
          />
        </div>
      ) : <div className="h-9 w-full"></div>}
    </div>
  );
}
