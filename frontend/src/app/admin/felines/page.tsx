import { createClient } from "@backend/supabase/server";
import FelinesClient from "./FelinesClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Felines · Admin · FELIDAE",
  description: "Manage rescue felines.",
};

export const revalidate = 0; // Always fetch fresh data for admin

export default async function FelinesPage() {
  const supabase = await createClient();

  // Fetch cats from the database
  const { data: cats, error } = await supabase
    .from("cats")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching cats:", error);
  }

  return <FelinesClient initialCats={cats || []} />;
}
