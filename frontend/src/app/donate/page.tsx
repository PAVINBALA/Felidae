import type { Metadata } from "next";
import DonateClient from "./DonateClient";

export const metadata: Metadata = {
  title: "Contribute to the Sanctuary · FELIDAE",
  description: "Your donation helps us provide food, medical care, and a safe haven for cats in need.",
};

export default function DonatePage() {
  return <DonateClient />;
}
