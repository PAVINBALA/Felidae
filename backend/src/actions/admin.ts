"use server";

import { createClient } from "@backend/supabase/server";
import { revalidatePath } from "next/cache";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY || "re_dummy_key_for_demo");

export async function updateApplicationStatus(id: string, status: 'approved' | 'denied') {
  const supabase = await createClient();

  // Make sure user is authenticated
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    return { success: false, error: "Unauthorized" };
  }

  // Fetch application details for email
  const { data: application } = await supabase
    .from("adoption_applications")
    .select("email, first_name")
    .eq("id", id)
    .single();

  const { error } = await supabase
    .from("adoption_applications")
    .update({ status })
    .eq("id", id);

  if (error) {
    console.error("Error updating status:", error);
    return { success: false, error: "Failed to update status." };
  }

  // Send email notification if we have the applicant's email
  if (application && application.email) {
    try {
      const subject = status === 'approved' 
        ? "Your Application has been Approved!" 
        : "Update on your Adoption Application";
        
      const htmlContent = status === 'approved'
        ? `<div style="font-family: sans-serif; color: #111;">
            <h1 style="color: #d4af37;">Great news, ${application.first_name}!</h1>
            <p>Your adoption application has been <strong>approved</strong>.</p>
            <p>We will be in touch shortly to schedule a meet and greet.</p>
            <p>Warmly,<br/>The FELIDAE Team</p>
           </div>`
        : `<div style="font-family: sans-serif; color: #111;">
            <h1>Hi ${application.first_name},</h1>
            <p>Thank you for your interest in adopting from FELIDAE.</p>
            <p>We have carefully reviewed your application. Unfortunately, we are not able to move forward with your application at this time.</p>
            <p>We wish you the best in finding your feline companion.</p>
            <p>Warmly,<br/>The FELIDAE Team</p>
           </div>`;

      await resend.emails.send({
        from: 'Adoptions <adoptions@felidae-sanctuary.com>',
        to: [application.email],
        subject: subject,
        html: htmlContent,
      });
      console.log(`Sent ${status} email to ${application.email}`);
    } catch (emailError) {
      console.error("Failed to send email notification:", emailError);
      // We don't return an error to the user because the status was updated successfully
    }
  }

  // Revalidate the applications page to show new status
  revalidatePath("/admin/applications");

  return { success: true };
}

export async function addCat(formData: FormData) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { success: false, error: "Unauthorized" };

  const name = formData.get("name") as string;
  const age = formData.get("age") as string;
  const breed = formData.get("breed") as string;
  const gender = formData.get("gender") as string;
  const quote = formData.get("quote") as string;
  const image = formData.get("image") as string;

  if (!name || !age || !breed || !gender || !quote || !image) {
    return { success: false, error: "All fields are required." };
  }

  const { error } = await supabase.from("cats").insert([{ name, age, breed, gender, quote, image }]);
  
  if (error) {
    console.error("Error adding cat:", error);
    return { success: false, error: "Failed to add cat. Please try again." };
  }

  revalidatePath("/admin/felines");
  return { success: true };
}

export async function deleteCat(id: string) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { success: false, error: "Unauthorized" };

  const { error } = await supabase.from("cats").delete().eq("id", id);
  
  if (error) {
    console.error("Error deleting cat:", error);
    return { success: false, error: "Failed to delete cat. Please try again." };
  }

  revalidatePath("/admin/felines");
  return { success: true };
}

export async function updateAdminPassword(formData: FormData) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { success: false, error: "Unauthorized" };

  const newPassword = formData.get("new_password") as string;
  const confirmPassword = formData.get("confirm_password") as string;

  if (!newPassword || newPassword.length < 6) {
    return { success: false, error: "Password must be at least 6 characters long." };
  }

  if (newPassword !== confirmPassword) {
    return { success: false, error: "Passwords do not match." };
  }

  const { error } = await supabase.auth.updateUser({ password: newPassword });

  if (error) {
    console.error("Error updating password:", error);
    return { success: false, error: "Failed to update password. Please try again." };
  }

  return { success: true };
}
