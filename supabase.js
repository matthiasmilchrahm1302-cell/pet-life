
import { createClient } from
"https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";

// Deine Supabase-Projektdaten
const SUPABASE_URL = "https://wlygnnrftaknokczjtmw.supabase.co/rest/v1/";
const SUPABASE_KEY = "sb_publishable_eyD8BrtDT7ZTVePeDKKpkg_TwofeHXa";

// Verbindung erstellen
export const supabase = createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);
