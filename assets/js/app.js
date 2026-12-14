
const SUPABASE_URL = "https://apdaqmwepmvvtzpfknpo.supabase.co";

// Apni Supabase Publishable Key yahan paste karein
const SUPABASE_PUBLISHABLE_KEY = "PASTE_YOUR_PUBLISHABLE_KEY_HERE";

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);
