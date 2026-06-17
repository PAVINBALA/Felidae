import { createClient } from "@backend/supabase/server";
import AdminOverviewClient from "./AdminOverviewClient";

export const revalidate = 0;

export default async function AdminOverviewPage() {
  const supabase = await createClient();
  
  // Fetch all applications to calculate some stats
  const { data: applications } = await supabase
    .from("adoption_applications")
    .select("id, status, created_at");

  return <AdminOverviewClient applications={applications || []} />;
}
