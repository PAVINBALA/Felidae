import { createClient } from "@backend/supabase/server";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import ApplyFormClient from "./ApplyFormClient";

export const revalidate = 0;

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  const supabase = await createClient();
  const { data: cat } = await supabase.from("cats").select("name").eq("id", params.id).single();
  const title = cat?.name || "Cat";
  return {
    title: `Adopt ${title} · FELIDAE`,
    description: `Apply to adopt ${title} from the FELIDAE sanctuary.`,
  };
}

export default async function AdoptApplyPage({ params }: { params: { id: string } }) {
  const supabase = await createClient();
  const { data: cat } = await supabase.from("cats").select("*").eq("id", params.id).single();
  
  const { data: { user } } = await supabase.auth.getUser();

  if (!cat) {
    notFound();
  }

  return <ApplyFormClient cat={cat} userId={user?.id} />;
}
