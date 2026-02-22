//สำหรับตั้งค่าการติดต่อกับ Supabase
import { createClient } from "@supabase/supabase-js";
const supabaseUrl = "https://hifpoldpuzuyhpmslfsr.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhpZnBvbGRwdXp1eWhwbXNsZnNyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzE3MzQ1MDksImV4cCI6MjA4NzMxMDUwOX0.7b-qQEX6JYCo2TtCRXEL-zvB1sy3qfSz94oBQKm3Kww";

export const supabase = createClient(supabaseUrl, supabaseKey);
