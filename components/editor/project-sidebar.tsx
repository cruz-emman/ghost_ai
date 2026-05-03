"use client";

import { PanelLeftClose, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

interface ProjectSidebarProps {
  isOpen: boolean;
  onClose?: () => void;
}

function EmptyProjectsState({ label }: { label: string }) {
  return (
    <div className="grid min-h-48 place-items-center rounded-2xl border border-dashed border-surface-border bg-subtle/60 px-6 text-center">
      <div>
        <p className="text-sm font-medium text-copy-secondary">{label}</p>
        <p className="mt-2 text-sm leading-6 text-copy-muted">
          Projects will appear here when they are available.
        </p>
      </div>
    </div>
  );
}

export function ProjectSidebar({ isOpen, onClose }: ProjectSidebarProps) {
  return (
    <aside
      aria-hidden={!isOpen}
      className={cn(
        "fixed left-3 top-[4.25rem] z-40 flex h-[calc(100vh-5rem)] w-80 flex-col rounded-2xl border border-surface-border bg-surface/95 p-4 text-copy-primary shadow-2xl shadow-base transition-transform duration-200 ease-out",
        isOpen ? "translate-x-0" : "-translate-x-[calc(100%+1.5rem)]",
      )}
    >
      <div className="flex items-center justify-between border-b border-surface-border pb-4">
        <h2 className="text-sm font-semibold">Projects</h2>
        <Button
          aria-label="Close project sidebar"
          onClick={onClose}
          size="icon"
          type="button"
          variant="ghost"
        >
          <PanelLeftClose className="h-5 w-5" />
        </Button>
      </div>

      <Tabs className="min-h-0 flex-1 py-4" defaultValue="my-projects">
        <TabsList>
          <TabsTrigger value="my-projects">My Projects</TabsTrigger>
          <TabsTrigger value="shared">Shared</TabsTrigger>
        </TabsList>
        <TabsContent value="my-projects">
          <EmptyProjectsState label="No projects yet" />
        </TabsContent>
        <TabsContent value="shared">
          <EmptyProjectsState label="No shared projects" />
        </TabsContent>
      </Tabs>

      <Button className="w-full" type="button">
        <Plus className="h-5 w-5" />
        New Project
      </Button>
    </aside>
  );
}
