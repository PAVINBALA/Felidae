import { createClient } from "@backend/supabase/server";
import ApplicationsClient from "./ApplicationsClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Applications · Admin · FELIDAE",
  description: "Manage adoption applications.",
};

export const revalidate = 0; // Always fetch fresh data for admin

export default async function ApplicationsPage() {
  const supabase = await createClient();

  // Fetch applications and join with cats table to get the cat's name
  const { data: applications, error } = await supabase
    .from("adoption_applications")
    .select(`
      *,
      cats (
        name
      )
    `)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching applications:", error);
  }

  return <ApplicationsClient initialApplications={applications || []} />;
}
