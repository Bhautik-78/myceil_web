"use client";

import React, { useRef, useState, useEffect } from "react";
import FullCalendar from "@fullcalendar/react";
import timeGridPlugin from "@fullcalendar/timegrid";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";
import { Release } from "../types";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface ReleaseCalendarProps {
  releases: Release[];
}

export function ReleaseCalendar({ releases }: ReleaseCalendarProps) {
  const calendarRef = useRef<FullCalendar>(null);
  const [view, setView] = useState("timeGridWeek");
  const [title, setTitle] = useState("");

  const handlePrev = () => {
    calendarRef.current?.getApi().prev();
    updateTitle();
  };

  const handleNext = () => {
    calendarRef.current?.getApi().next();
    updateTitle();
  };

  const handleToday = () => {
    calendarRef.current?.getApi().today();
    updateTitle();
  };

  const updateTitle = () => {
    const api = calendarRef.current?.getApi();
    if (api) {
      setTitle(api.view.title);
    }
  };

  const handleViewChange = (value: string) => {
    setView(value);
    calendarRef.current?.getApi().changeView(value);
    updateTitle();
  };

  // Map releases to FullCalendar events
  const events = releases.flatMap((release) => {
    return (release.schedule || []).map((item) => ({
      id: release.releaseId,
      title: release.description || release.releaseId,
      start: item.scheduleDateTime || item.scheduleDateInput,
      extendedProps: {
        status: release.status,
        streamId: release.streamId,
      },
      backgroundColor: "transparent",
      borderColor: "transparent",
    }));
  });

  return (
    <div className="flex flex-col h-full bg-background rounded-[2rem] border border-border overflow-hidden">
      {/* Calendar Header */}
      <div className="flex items-center justify-between px-8 py-6 border-b border-border">
        <h2 className="text-2xl font-bold text-foreground min-w-[200px]">
          {title}
        </h2>

        <div className="flex-1 flex justify-center">
          <Tabs value={view} onValueChange={handleViewChange} className="bg-muted/50 p-1 rounded-xl">
            <TabsList className="bg-transparent h-9 p-0 gap-1 border-none">
              <TabsTrigger 
                value="timeGridDay" 
                className="relative h-7 px-6 !shadow-none rounded-lg border-b-0 bg-transparent font-medium text-muted-foreground transition-all data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm hover:text-foreground"
              >
                Day
              </TabsTrigger>
              <TabsTrigger 
                value="timeGridWeek" 
                className="relative h-7 px-6 !shadow-none rounded-lg border-b-0 bg-transparent font-medium text-muted-foreground transition-all data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm hover:text-foreground"
              >
                Week
              </TabsTrigger>
              <TabsTrigger 
                value="dayGridMonth" 
                className="relative h-7 px-6 !shadow-none rounded-lg border-b-0 bg-transparent font-medium text-muted-foreground transition-all data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm hover:text-foreground"
              >
                Month
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        <div className="flex items-center gap-2 min-w-[200px] justify-end">
          <Button variant="outline" size="icon" onClick={handlePrev} className="h-10 w-10 rounded-xl border-border/60">
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button variant="outline" onClick={handleToday} className="h-10 px-6 rounded-xl border-border/60 font-medium">
            Today
          </Button>
          <Button variant="outline" size="icon" onClick={handleNext} className="h-10 w-10 rounded-xl border-border/60">
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="flex-1 overflow-hidden p-0 relative">
        <FullCalendar
          ref={calendarRef}
          plugins={[timeGridPlugin, dayGridPlugin, interactionPlugin]}
          initialView={view}
          headerToolbar={false}
          events={events}
          height="100%"
          slotMinTime="08:00:00"
          slotMaxTime="20:00:00"
          allDaySlot={false}
          slotLabelFormat={{
            hour: '2-digit',
            minute: '2-digit',
            hour12: false
          }}
          dayHeaderFormat={view === 'dayGridMonth' ? { weekday: 'short' } : { weekday: 'short' }}
          nowIndicator={true}
          eventContent={(eventInfo) => {
            const isMonth = eventInfo.view.type === 'dayGridMonth';
            if (isMonth) {
                return (
                    <div className="flex items-center gap-1.5 px-2 py-0.5 w-full">
                        <div className="w-2 h-2 rounded-full bg-primary shrink-0" />
                        <span className="text-[11px] font-medium text-foreground truncate">
                            {eventInfo.event.title}
                        </span>
                        <span className="text-[10px] text-muted-foreground ml-auto">
                            {eventInfo.timeText}
                        </span>
                    </div>
                );
            }
            return (
                <div className="flex flex-col p-2 h-full w-full bg-primary/10 border-l-4 border-primary rounded-r-lg group hover:bg-primary/20 transition-colors">
                    <span className="text-[11px] font-semibold text-primary/90 leading-tight uppercase">
                        {eventInfo.event.title}
                    </span>
                    <span className="text-[10px] text-primary/70 mt-1">
                        {eventInfo.timeText}
                    </span>
                </div>
            );
          }}
          datesSet={updateTitle}
        />
      </div>

    </div>
  );
}
