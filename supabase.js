
import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";

const SUPABASE_URL = "https://wlygnnrftaknokczjtmw.supabase.co";

const SUPABASE_KEY = "sb_publishable_eyD8BrtDT7ZTVePeDKKpkg_TwofeHXa";

export const supabase = createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);
