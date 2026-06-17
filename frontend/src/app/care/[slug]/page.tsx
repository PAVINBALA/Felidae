import type { Metadata } from "next";
import CareDetailClient from "./CareDetailClient";
import { createClient } from "@backend/supabase/server";

export const revalidate = 0;

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const supabase = await createClient();
  const { data: article } = await supabase.from("care_articles").select("title").eq("slug", params.slug).single();
  const title = article?.title || "Article";
  return {
    title: `${title} · Codex · FELIDAE`,
    description: `Read ${title} in the FELIDAE Codex.`,
  };
}

export default async function CareDetailPage({ params }: { params: { slug: string } }) {
  const supabase = await createClient();
  const { data: article } = await supabase.from("care_articles").select("*").eq("slug", params.slug).single();
  
  if (!article) {
    return <div className="min-h-screen bg-black text-white flex items-center justify-center">Article not found</div>;
  }

  // Fetch 2 other random articles (or just the first 2 that are not this one)
  const { data: moreArticles } = await supabase.from("care_articles").select("*").neq("slug", params.slug).limit(2);

  return <CareDetailClient article={article} moreArticles={moreArticles || []} />;
}
