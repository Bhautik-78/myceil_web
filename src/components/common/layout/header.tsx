"use client";

import React from "react";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { ICON_MAP } from "@/lib/icons";

interface DashboardHeaderProps {
  title: string;
  children?: React.ReactNode;
  className?: string;
  icon?: string;
}

export function DashboardHeader({
  title,
  children,
  className,
  icon,
}: DashboardHeaderProps) {
  const IconComponent = icon ? ICON_MAP[icon] : null;

  return (
    <header
      className={cn(
        "flex h-16 shrink-0 items-center gap-4 border-b px-6 sticky top-0 z-10 transition-all duration-300 bg-background",
        className
      )}
    >
      <div className="flex items-center gap-2">
        {IconComponent && (
          <IconComponent className="h-5 w-5 text-muted-foreground" />
        )}
       <Separator orientation="vertical" className="h-4" /> 
      </div>
      <div className="flex-1 flex items-center">{children}</div>
    </header>
  );
}
