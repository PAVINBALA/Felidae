import type { Metadata } from "next";
import BreedDetailClient from "./BreedDetailClient";

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  // Format the slug to a readable name
  const name = params.slug.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  return {
    title: `${name} · FELIDAE`,
    description: `Read about the ${name} breed on the FELIDAE Codex.`,
  };
}

import { createClient } from "@backend/supabase/server";

export const revalidate = 0; // Ensures fresh data

export default async function BreedDetailPage({ params }: { params: { slug: string } }) {
  const supabase = await createClient();
  const { data: breedList } = await supabase.from("breeds").select("*").order("number_id", { ascending: true });
  
  if (!breedList || breedList.length === 0) {
    return <div className="min-h-screen bg-black text-white flex items-center justify-center">Breed not found</div>;
  }

  const currentBreedIndex = breedList.findIndex(b => b.slug === params.slug);
  const breedData = currentBreedIndex !== -1 ? breedList[currentBreedIndex] : breedList[0];
  
  const prevBreed = breedList[(currentBreedIndex - 1 + breedList.length) % breedList.length] || breedList[0];
  const nextBreed = breedList[(currentBreedIndex + 1) % breedList.length] || breedList[0];

  return <BreedDetailClient breedData={breedData} prevBreed={prevBreed} nextBreed={nextBreed} />;
}
