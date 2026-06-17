import type { Metadata } from "next";
import { createClient } from "@backend/supabase/server";
import QuizClient from "./QuizClient";

export const metadata: Metadata = {
  title: "Find Your Match · FELIDAE",
  description: "Discover the feline soul destined to share your life.",
};

export const revalidate = 0;

export default async function QuizPage() {
  const supabase = await createClient();
  const { data: cats } = await supabase.from("cats").select("*");

  return <QuizClient cats={cats || []} />;
}
