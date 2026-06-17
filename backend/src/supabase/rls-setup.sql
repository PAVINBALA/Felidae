-- Enable Row Level Security (RLS) on the table
ALTER TABLE public.adoption_applications ENABLE ROW LEVEL SECURITY;

-- Policy 1: Allow ANYONE to submit a new application
-- (Public users need to be able to apply without logging in)
CREATE POLICY "Public can submit applications" 
ON public.adoption_applications 
FOR INSERT 
TO public 
WITH CHECK (true);

-- Policy 2: Allow only AUTHENTICATED users (Admins) to view applications
CREATE POLICY "Admins can view applications" 
ON public.adoption_applications 
FOR SELECT 
TO authenticated 
USING (true);

-- Policy 3: Allow only AUTHENTICATED users (Admins) to update applications (Approve/Deny)
CREATE POLICY "Admins can update applications" 
ON public.adoption_applications 
FOR UPDATE 
TO authenticated 
USING (true);

-- Policy 4: Allow only AUTHENTICATED users (Admins) to delete applications
CREATE POLICY "Admins can delete applications" 
ON public.adoption_applications 
FOR DELETE 
TO authenticated 
USING (true);

-- NOTE: To ensure no one else can become an authenticated user, 
-- make sure to disable "Enable Email Signup" in your Supabase Dashboard:
-- Authentication -> Providers -> Email -> uncheck "Enable Email Signup"
