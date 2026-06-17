"use server";

import { createClient } from "@backend/supabase/server";

export async function submitAdoptionApplication(formData: FormData) {
  const cat_id = formData.get("cat_id") as string;
  const first_name = formData.get("first_name") as string;
  const last_name = formData.get("last_name") as string;
  const email = formData.get("email") as string;
  const experience = formData.get("experience") as string;
  const message = formData.get("message") as string;
  const user_id = formData.get("user_id") as string;

  if (!cat_id || !first_name || !last_name || !email || !experience || !message) {
    return { success: false, error: "All fields are required." };
  }

  const supabase = await createClient();

  const insertData: any = {
    cat_id,
    first_name,
    last_name,
    email,
    experience,
    message,
  };

  if (user_id) {
    insertData.user_id = user_id;
  }

  const { error } = await supabase.from("adoption_applications").insert([insertData]);

  if (error) {
    console.error("Error submitting application:", error);
    return { success: false, error: "An error occurred while submitting your application. Please try again." };
  }

  return { success: true };
}
