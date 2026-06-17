const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = 'https://ilyhwiaawdpiqiiazpwf.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlseWh3aWFhd2RwaXFpaWF6cHdmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzkxMTE5MDgsImV4cCI6MjA5NDY4NzkwOH0.rhauyELhS99ZtGj5nZ9KuCbQlnerOgoDheshRfbW-lc';

const supabase = createClient(supabaseUrl, supabaseKey);

const replacementMap = {
  '1583143894451-b844961d6706': '/breeds/maine-coon.png',
  '1606214582963-441113570df3': '/breeds/bengal.png',
  '1518288771146-24ba04764b8f': '/breeds/ragdoll.png',
  '1615142100806-056891eb705e': '/breeds/sphynx.png'
};

async function updateGalleries() {
  const { data: breeds, error: fetchError } = await supabase.from('breeds').select('*');
  if (fetchError) return console.error('Fetch error:', fetchError);

  for (const breed of breeds) {
    let modified = false;
    const newGallery = breed.gallery_images.map(img => {
      if (replacementMap[img]) {
        modified = true;
        return replacementMap[img];
      }
      return img;
    });

    if (modified) {
      const { error } = await supabase
        .from('breeds')
        .update({ gallery_images: newGallery })
        .eq('id', breed.id);
      
      if (error) {
        console.error(`Error updating gallery for ${breed.name}:`, error.message);
      } else {
        console.log(`Updated gallery for ${breed.name}`);
      }
    }
  }
}

updateGalleries();
