"use client";

/**
 * Interactive demos are below the fold, so each one ships in its own chunk.
 * They still render on the server, so there is no layout shift or empty box while loading.
 */
import dynamic from "next/dynamic";

export const PlannerDemo = dynamic(() => import("./PlannerDemo").then((m) => m.PlannerDemo));
export const AssistantDemo = dynamic(() => import("./AssistantDemo").then((m) => m.AssistantDemo));
export const WidgetsDemo = dynamic(() => import("./WidgetsDemo").then((m) => m.WidgetsDemo));
export const StudyToolsDemo = dynamic(() => import("./StudyToolsDemo").then((m) => m.StudyToolsDemo));
export const DevicesDemo = dynamic(() => import("./DevicesDemo").then((m) => m.DevicesDemo));
