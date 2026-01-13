"use client";

import type { Column } from "@tanstack/react-table";
import {
  ArrowDownWideNarrow,
  ArrowUpNarrowWide,
  CalendarDays,
  ChevronsUpDown,
  EyeOff,
  Search,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";

type PackageTableColumnHeaderProps<TData, TValue> = {
  column: Column<TData, TValue>;
  title: string;
  filterIcon?: "search" | "calendar";
};

export function PackageTableColumnHeader<TData, TValue>({
  column,
  title,
  filterIcon = "search",
}: PackageTableColumnHeaderProps<TData, TValue>) {
  const filterValue = (column.getFilterValue() as string | undefined) ?? "";

  const FilterIcon = filterIcon === "calendar" ? CalendarDays : Search;

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-2 justify-between w-full">
        <span className="text-sm font-medium text-muted-foreground">
          {title}
        </span>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="hover:bg-transparent hover:text-foreground"
              aria-label={`${title} column actions`}
              disabled={!column.getCanSort() && !column.getCanHide()}
            >
              <ChevronsUpDown className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="w-48">
            <DropdownMenuItem
              className="cursor-pointer"
              disabled={!column.getCanSort()}
              onSelect={(event) => {
                event.preventDefault();
                column.toggleSorting(false);
              }}
            >
              <ArrowUpNarrowWide />
              Sort Ascending
            </DropdownMenuItem>
            <DropdownMenuItem
              className="cursor-pointer"
              disabled={!column.getCanSort()}
              onSelect={(event) => {
                event.preventDefault();
                column.toggleSorting(true);
              }}
            >
              <ArrowDownWideNarrow />
              Sort Descending
            </DropdownMenuItem>
            <DropdownMenuItem
              className="cursor-pointer"
              disabled={!column.getCanHide()}
              onSelect={(event) => {
                event.preventDefault();
                column.toggleVisibility(false);
              }}
            >
              <EyeOff />
              Hide Column
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div className="relative">
        <FilterIcon className="absolute left-2 top-2 h-4 w-4 text-muted-foreground" />
        <Input
          value={filterValue}
          onChange={(event) => column.setFilterValue(event.target.value)}
          placeholder="Search..."
          className="h-8 pl-8"
        />
      </div>
    </div>
  );
}
