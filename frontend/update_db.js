const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = 'https://ilyhwiaawdpiqiiazpwf.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlseWh3aWFhd2RwaXFpaWF6cHdmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzkxMTE5MDgsImV4cCI6MjA5NDY4NzkwOH0.rhauyELhS99ZtGj5nZ9KuCbQlnerOgoDheshRfbW-lc';

const supabase = createClient(supabaseUrl, supabaseKey);

async function updateDb() {
  const updates = [
    { slug: 'maine-coon', image: '/breeds/maine-coon.png', hero_image: '/breeds/maine-coon.png' },
    { slug: 'bengal', image: '/breeds/bengal.png', hero_image: '/breeds/bengal.png' },
    { slug: 'ragdoll', image: '/breeds/ragdoll.png', hero_image: '/breeds/ragdoll.png' },
    { slug: 'sphynx', image: '/breeds/sphynx.png', hero_image: '/breeds/sphynx.png' }
  ];

  for (const update of updates) {
    const { data, error } = await supabase
      .from('breeds')
      .update({ image: update.image, hero_image: update.hero_image })
      .eq('slug', update.slug);
    
    if (error) {
      console.error(`Error updating ${update.slug}:`, error.message);
    } else {
      console.log(`Updated ${update.slug} successfully.`);
    }
  }
}

updateDb();
