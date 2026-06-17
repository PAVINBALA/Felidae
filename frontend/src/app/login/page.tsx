import type { Metadata } from "next";
import LoginClient from "./LoginClient";

export const metadata: Metadata = {
  title: "Sanctuary Access · FELIDAE",
  description: "Join the sanctuary and find your eternal companion.",
};

export default function LoginPage() {
  return <LoginClient />;
}
