
import { createClient } from
"https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";

// Deine Supabase-Projektdaten
const SUPABASE_URL = "DEINE_PROJECT_URL";
const SUPABASE_KEY = "DEIN_PUBLISHABLE_KEY";

// Verbindung erstellen
export const supabase = createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);
