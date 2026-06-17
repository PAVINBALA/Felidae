import type { Metadata } from "next";
import LoginClient from "./LoginClient";

export const metadata: Metadata = {
  title: "Admin Login · FELIDAE",
  description: "Secure access to the FELIDAE management codex.",
};

export default function LoginPage() {
  return <LoginClient />;
}
