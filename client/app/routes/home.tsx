import type { Route } from "./+types/home";
import { Welcome } from "../pages/welcome/welcome";
import { TrainerDashboard } from "~/pages/Dashboard/trainerDashboard";
import { AdminDashboard } from "~/pages/Dashboard/adminDashboard";
import { ClientDashboard } from "~/pages/Dashboard/clientDashboard";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Welcome Page" },
    { name: "description", content: "This is the welcome page" },
  ];
}

export default function WelcomeRoute() {
  let isSignIn = false;


  let asWhatIsSigned = "trainer"
  return (isSignIn ? (
    asWhatIsSigned === "trainer" ? (
      <TrainerDashboard />
    ) : asWhatIsSigned === "admin" ? (
      <AdminDashboard />
    ) : (
      <ClientDashboard />
    )
  ) : (
    <Welcome />
  ))
}