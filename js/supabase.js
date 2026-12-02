// The Supabase library is loaded the first time it is needed, not when the site starts: the rest of the site (Create, Consume, the essays)
// opens even when esm.sh is slow or can't be reached. A failed load throws here, so each caller decides what to show instead.
let client = null;
export const getSupabase = () => client ||= import('https://esm.sh/@supabase/supabase-js@2')
  .then(({ createClient }) => createClient(
    'https://ksaslrxhcrvfoacwdpyd.supabase.co',
    'sb_publishable_S_wLTeWD2UUFNjjSOv7zCA_ptGOyYY8'
  ))
  .catch(error => { client = null; throw error; });   // so the next call tries again
