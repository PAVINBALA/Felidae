import type { Metadata } from "next";
import CareClient from "./CareClient";
import { createClient } from "@backend/supabase/server";

export const metadata: Metadata = {
  title: "Care Codex · FELIDAE",
  description: "The art of caring for the indoor kingdom.",
};

export const revalidate = 0;

export default async function CarePage() {
  const supabase = await createClient();
  const { data: articles } = await supabase.from("care_articles").select("*").order("number_id", { ascending: true });

  return <CareClient articles={articles || []} />;
}
