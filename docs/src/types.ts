import type { ComponentType } from "react";

export type Subsection = { title: string; html: string };
export type Section = { id: string; title: string; intro: string; subsections: Subsection[] };

export type Prop = {
  name: string;
  type: string;
  literals: string[];
  defaultValue: string | null;
  required: boolean;
  description: string;
};

export type Example = Record<string, string | boolean | number>;

export type Meta = {
  component?: string;
  title?: string;
  status?: string;
  group?: string;
  description?: string;
  stories?: string;
  variants?: string;
  examples?: Record<string, Example>;
  states?: string[];
  anatomy?: Example;
  anatomyParts?: string[];
  playground?: {
    children?: string;
    color?: string;
    colors?: string[];
    icons?: string[];
    hide?: string[];
  };
};

export type Doc = {
  name: string;
  slug: string;
  meta: Meta;
  sections: Section[];
  props: Prop[];
  tokens: { ref: string; count: number }[];
  hardCoded: { style: string; property: string; value: string }[];
  source: string;
  module: Record<string, unknown>;
  stories: Record<string, unknown> | null;
};

// biome-ignore lint/suspicious/noExplicitAny: any Lake component can be documented
export type AnyComponent = ComponentType<any>;

export const getComponent = (doc: Doc) =>
  doc.module[doc.meta.component ?? doc.name] as AnyComponent;

export const getSection = (doc: Doc, id: string) => doc.sections.find(section => section.id === id);
