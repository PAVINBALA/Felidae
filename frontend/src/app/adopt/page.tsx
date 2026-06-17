import type { Metadata } from "next";
import AdoptClient from "./AdoptClient";
import { createClient } from "@backend/supabase/server";

export const metadata: Metadata = {
  title: "Find Your Cat · FELIDAE",
  description: "Adopt a feline soul and discover pure eternal grace.",
};

export const revalidate = 0; // Ensures fresh data

export default async function AdoptPage() {
  const supabase = await createClient();
  const { data: cats } = await supabase.from("cats").select("*").order("created_at", { ascending: true });

  return <AdoptClient cats={cats || []} />;
}
