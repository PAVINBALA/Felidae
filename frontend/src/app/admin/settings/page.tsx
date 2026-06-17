import type { Metadata } from "next";
import SettingsClient from "./SettingsClient";
import { createClient } from "@backend/supabase/server";

export const metadata: Metadata = {
  title: "Settings · Admin · FELIDAE",
  description: "Admin settings and configuration.",
};

export default async function SettingsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  return <SettingsClient email={user?.email || ''} />;
}
