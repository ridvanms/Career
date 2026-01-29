import type { Route } from "./+types/about";
import { About } from "../pages/About/about";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "About Page" },
    { name: "description", content: "Learn more about us here" },
  ];
}

export default function AboutRoute() {
  return <About />;
}
