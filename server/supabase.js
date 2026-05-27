const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;
let client = null;

async function getClient() {
  if (!supabaseUrl || !supabaseKey) {
    return null;
  }

  if (client) {
    return client;
  }

  const { createClient } = await import('@supabase/supabase-js');
  client = createClient(supabaseUrl, supabaseKey);
  return client;
}

module.exports = {
  getClient
};
