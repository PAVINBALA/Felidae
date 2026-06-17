import type { Metadata } from "next";
import { createClient } from "@backend/supabase/server";
import { redirect } from "next/navigation";
import ProfileClient from "./ProfileClient";

export const metadata: Metadata = {
  title: "My Profile · FELIDAE",
  description: "Your personal sanctuary space.",
};

export const revalidate = 0;

export default async function ProfilePage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  // Fetch user's profile info
  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  // Fetch applications
  const { data: applications } = await supabase
    .from("adoption_applications")
    .select("*, cats (name, image)")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  // Fetch favorites
  const { data: favorites } = await supabase
    .from("favorites")
    .select("*, cats (*)")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  const favoriteCats = favorites?.map(f => f.cats) || [];

  return (
    <ProfileClient 
      user={{ id: user.id, email: user.email! }} 
      isAdmin={profile?.role === "admin"}
      applications={applications || []}
      favorites={favoriteCats}
    />
  );
}
