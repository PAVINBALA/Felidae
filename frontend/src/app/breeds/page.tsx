import type { Metadata } from "next";
import BreedsClient from "./BreedsClient";
import { createClient } from "@backend/supabase/server";

export const metadata: Metadata = {
  title: "Breeds · FELIDAE",
  description: "Discover the eternal grace of the feline family.",
};

export const revalidate = 0; // Ensures fresh data

export default async function BreedsPage() {
  const supabase = await createClient();
  const { data: breeds } = await supabase.from("breeds").select("*").order("number_id", { ascending: true });

  return <BreedsClient breeds={breeds || []} />;
}
