import type { Metadata } from "next";
import { createClient } from "@backend/supabase/server";
import SuccessClient from "./SuccessClient";

export const metadata: Metadata = {
  title: "Happy Tails · FELIDAE",
  description: "Read the beautiful success stories of feline souls finding their forever homes.",
};

export const revalidate = 0;

export default async function SuccessPage() {
  const supabase = await createClient();
  const { data: stories } = await supabase.from("success_stories").select("*").order("created_at", { ascending: false });

  return <SuccessClient stories={stories || []} />;
}
