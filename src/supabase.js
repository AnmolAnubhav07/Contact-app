import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://xnaoymjtyqjfkdruvqdk.supabase.co'

const supabaseKey = 'sb_publishable_BzjJaMJNalz_I901yXdV4w__AuzDa27'

export const supabase = createClient(
  supabaseUrl,
  supabaseKey
)