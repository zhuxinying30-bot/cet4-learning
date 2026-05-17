import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || "https://mblxyecsthpypzibxyvr.supabase.co";
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1ibHh5ZWNzdGhweXB6aWJ4eXZyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg4NDA1MzEsImV4cCI6MjA5NDQxNjUzMX0.DDk7RMBllbMlcQZB75iYNdshzsOPONuCSS1DI-QTLkc";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export async function getSession() {
  const { data } = await supabase.auth.getSession();
  return data.session;
}

export async function getCurrentUser() {
  const { data: { user } } = await supabase.auth.getUser();
  return user;
}
