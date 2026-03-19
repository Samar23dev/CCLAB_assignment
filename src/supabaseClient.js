import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://sonjgwagwwiydcxugdpi.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNvbmpnd2Fnd3dpeWRjeHVnZHBpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzI2ODg0MjcsImV4cCI6MjA4ODI2NDQyN30.zIFIq3aIiYs0d05trdUtZdlv_zIQtpnpaP6zXqbsvJc';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
