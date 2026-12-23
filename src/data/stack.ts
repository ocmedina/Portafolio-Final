import type { SvgComponent } from "astro/types";
import Astro from "../assets/tech/astro.svg";
import Css from "../assets/tech/css.svg";
import Django from "../assets/tech/django.svg";
import Express from "../assets/tech/express.svg";
import FastAPI from "../assets/tech/fastapi.svg";
import Figma from "../assets/tech/figma.svg";
import Firebase from "../assets/tech/firebase.svg";
import Git from "../assets/tech/git.svg";
import Html from "../assets/tech/html.svg";
import Java from "../assets/tech/java.svg";
import JavaScript from "../assets/tech/javascript.svg";
import NextJS from "../assets/tech/nextjs.svg";
import Node from "../assets/tech/node.svg";
import PostgreSQL from "../assets/tech/postgresql.svg";
import Python from "../assets/tech/python.svg";
import React from "../assets/tech/react.svg";
import Supabase from "../assets/tech/supabase.svg";
import Tailwind from "../assets/tech/tailwind.svg";
import TypeScript from "../assets/tech/typescript.svg";
import Vite from "../assets/tech/vite.svg";
import VSCode from "../assets/tech/vscode.svg";
import Vue from "../assets/tech/vue.svg";

interface Tech {
  name: string;
  icon: SvgComponent;
}

export const stack: { label: string; items: Tech[] }[] = [
  {
    label: "Frontend",
    items: [
      { name: "React", icon: React },
      { name: "Next.js", icon: NextJS },
      { name: "Astro", icon: Astro },
      { name: "Vue", icon: Vue },
      { name: "TypeScript", icon: TypeScript },
      { name: "JavaScript", icon: JavaScript },
      { name: "Tailwind CSS", icon: Tailwind },
      { name: "HTML", icon: Html },
      { name: "CSS", icon: Css },
    ],
  },
  {
    label: "Backend",
    items: [
      { name: "Node.js", icon: Node },
      { name: "Express", icon: Express },
      { name: "Python", icon: Python },
      { name: "Django", icon: Django },
      { name: "FastAPI", icon: FastAPI },
      { name: "Java", icon: Java },
    ],
  },
  {
    label: "Datos",
    items: [
      { name: "PostgreSQL", icon: PostgreSQL },
      { name: "Supabase", icon: Supabase },
      { name: "Firebase", icon: Firebase },
    ],
  },
  {
    label: "Herramientas",
    items: [
      { name: "Git", icon: Git },
      { name: "Vite", icon: Vite },
      { name: "Figma", icon: Figma },
      { name: "VS Code", icon: VSCode },
    ],
  },
];
