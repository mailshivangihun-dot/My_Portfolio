import { supabase, isSupabaseConfigured } from './supabase';

const STORAGE_KEY = 'shivangi_my_stories';

// Initial seed stories with multiple high-resolution photos
export const DEFAULT_STORIES = [
  {
    id: 'story-seed-1',
    title: 'Sub-3 Marathon Breakthrough: Overcoming Gastrointestinal Distress & Glycogen Depletion',
    category: 'Endurance Fueling',
    tag: 'Marathon & Running',
    readTime: '4 min read',
    date: 'October 2026',
    excerpt: 'How individualized intra-race sodium dosing and dual-source carbohydrate gut training turned chronic mile-20 bonking into a 2:54 Boston Qualifier.',
    content: `When Rohan reached out three months before the Berlin Marathon, he was trapped in a common endurance dilemma: his cardiovascular engine was primed for a sub-3 hour marathon, but every time he crossed the 30km mark, debilitating gastric distress forced him into a painful walk.

### The Biochemical Diagnostic
A clinical analysis revealed two primary bottlenecks:
1. **Osmolality Overload**: His commercial gels relied solely on high-concentration maltodextrin, overwhelming his intestinal glucose transporters (SGLT1) without utilizing fructose transporters (GLUT5).
2. **Sodium Under-Fueling**: Sweat patch testing identified him as a heavy, salty sweater losing 1,350mg sodium/liter. Dehydration had throttled gut perfusion, causing blood to shunt away from his digestive tract.

### The Periodized Protocol
- **Dual-Source Carbohydrate Training**: We gradually scaled his gut tolerance from 45g/hr to 82g/hr using a 1:0.8 glucose-to-fructose ratio paired with electrolyte-rich isotonic hydration.
- **Whole-Food Base Fueling**: Shifted everyday recovery meals to anti-inflammatory plant polyphenols, slow-cooked bone broths, sweet potato glycogen replenishment, and omega-3 marine lipids.
- **Race Week Supercompensation**: Guided a non-bloating 36-hour low-residue carbohydrate loading strategy.

### The Outcome
Rohan crossed the finish line in **2:54:18** with zero cramps, zero stomach upset, and negative splits across the final 10 kilometers.`,
    imageUrl: 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1571008887538-b36bb32f4571?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?auto=format&fit=crop&w=1200&q=80'
    ],
    published: true,
    createdAt: '2026-10-15T09:00:00.000Z',
  },
  {
    id: 'story-seed-2',
    title: 'From Chronic Gut Dysbiosis to National Track & Field Gold',
    category: 'Gut & Clinical',
    tag: 'Track & Sprinting',
    readTime: '5 min read',
    date: 'September 2026',
    excerpt: 'Rehabilitating a 400m sprinter’s gut microbiome and iron absorption parameters, cutting systemic inflammation and driving peak power output.',
    content: `High-intensity sprinting demands immense neurological drive and mitochondrial turnover. When Ananya, a 400m national contender, visited the CSS Kanteerava clinic, her sprint times had stagnated despite intense track sessions.

### Clinical Investigation
Bloodwork and stool microbiome screening revealed:
- Ferritin levels below 18 ng/mL (insufficient cellular oxygenation).
- Elevated gut permeability markers induced by years of unmonitored NSAID usage and high-stress collegiate training.
- Poor micronutrient absorption due to inflamed intestinal villi.

### The Restoration Protocol
1. **Intestinal Barrier Repair**: Integrated glutamine-rich bone broths, zinc carnosine, polyphenol-dense wild blueberries, and fermented cultured kefir.
2. **Heme & Non-Heme Iron Synergy**: Paired non-heme iron whole foods (spinach, pumpkin seeds, soaked lentils) with concentrated vitamin C sources (amla, bell peppers) to boost absorption by over 300%.
3. **Neuromuscular Fuel Timing**: Timed creatine monohydrate and beta-alanine with high-glycemic intra-workout whole food smoothies.

### The Results
Within 8 weeks, her ferritin jumped to 48 ng/mL. She shaved **1.14 seconds** off her 400m personal best, securing the gold medal at the National Inter-State Athletics Meet.`,
    imageUrl: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1530549387789-4c1017266635?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=1200&q=80'
    ],
    published: true,
    createdAt: '2026-09-20T14:30:00.000Z',
  },
  {
    id: 'story-seed-3',
    title: 'The Tendon & Ligament Longevity Strategy for Competitive Athletes',
    category: 'Sports Performance',
    tag: 'Injury Rehabilitation',
    readTime: '3 min read',
    date: 'August 2026',
    excerpt: 'Combining pre-exercise gelatin and vitamin C loading to stimulate collagen synthesis and bulletproof patellar tendons under heavy load.',
    content: `Tendon injuries are among the most frustrating setbacks for jumping and sprinting athletes. Because tendons have relatively poor blood flow, standard post-workout protein shakes often fail to reach avascular connective tissue.

### The Targeted Protocol
Borrowing from ground-breaking sports biochemistry:
- **Pre-Loading Window**: Consuming 15g of vitamin C-enriched collagen peptide hydrolysate 45 to 60 minutes prior to targeted isometric tendon loading.
- **Circulatory Pumping**: The targeted isometric exercise pushes synovial fluid rich in hydroxyproline directly into the tendon matrix.
- **Systemic Anti-Inflammation**: Integrating curcuminoids, fresh ginger, and cold-pressed extra virgin olive oil to modulate chronic inflammatory cytokines without blunting positive muscular adaptations.

### Clinical Takeaway
Athletes adhering to this targeted nutritional window experienced a 40% reduction in patellar tendinopathy recovery times, allowing them to return to heavy plyometrics pain-free.`,
    imageUrl: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1200&q=80'
    ],
    published: true,
    createdAt: '2026-08-10T11:00:00.000Z',
  }
];

/**
 * Get all stories from localStorage, ensuring backward compatibility with images array
 */
export function getStoredStories() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_STORIES));
      return DEFAULT_STORIES;
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_STORIES));
      return DEFAULT_STORIES;
    }
    // Normalize stories so images is always a populated array
    return parsed.map((s) => {
      const images = Array.isArray(s.images) && s.images.length > 0
        ? s.images
        : (s.imageUrl ? [s.imageUrl] : []);
      return {
        ...s,
        images,
        imageUrl: images[0] || s.imageUrl || '',
      };
    });
  } catch (err) {
    console.error('Error reading stories from storage:', err);
    return DEFAULT_STORIES;
  }
}

/**
 * Save all stories to localStorage and trigger live update event
 */
export function saveStoredStories(stories) {
  try {
    const normalized = (stories || []).map((s) => {
      const images = Array.isArray(s.images) && s.images.length > 0
        ? s.images
        : (s.imageUrl ? [s.imageUrl] : []);
      return {
        ...s,
        images,
        imageUrl: images[0] || s.imageUrl || '',
      };
    });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized));
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('stories_updated', { detail: normalized }));
    }
    return true;
  } catch (err) {
    console.error('Error saving stories to storage:', err);
    return false;
  }
}

/**
 * Convert a base64 Data URL to a native Blob for storage upload
 */
export function dataUrlToBlob(dataUrl) {
  try {
    const parts = dataUrl.split(',');
    if (parts.length < 2) return null;
    const mimeMatch = parts[0].match(/:(.*?);/);
    const mime = mimeMatch ? mimeMatch[1] : 'image/jpeg';
    const binary = atob(parts[1]);
    const array = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      array[i] = binary.charCodeAt(i);
    }
    return new Blob([array], { type: mime });
  } catch (err) {
    console.error('Failed to convert dataUrl to Blob:', err);
    return null;
  }
}

/**
 * Compress an uploaded image file using Canvas to a clean, lightweight data URL
 */
export function compressImage(file, maxWidth = 1200, maxHeight = 900, quality = 0.82) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type.startsWith('image/')) {
      reject(new Error('Please upload a valid image file.'));
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        let { width, height } = img;

        if (width > maxWidth) {
          height = Math.round((height * maxWidth) / width);
          width = maxWidth;
        }
        if (height > maxHeight) {
          width = Math.round((width * maxHeight) / height);
          height = maxHeight;
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext('2d');
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(img, 0, 0, width, height);

        let dataUrl;
        try {
          dataUrl = canvas.toDataURL('image/webp', quality);
          if (!dataUrl.startsWith('data:image/webp')) {
            dataUrl = canvas.toDataURL('image/jpeg', quality);
          }
        } catch {
          dataUrl = canvas.toDataURL('image/jpeg', quality);
        }

        resolve(dataUrl);
      };
      img.onerror = () => reject(new Error('Failed to load image file for compression.'));
      img.src = event.target.result;
    };
    reader.onerror = () => reject(new Error('Failed to read image file.'));
    reader.readAsDataURL(file);
  });
}

/**
 * Compress an image file to an optimized Blob ready for Supabase storage upload
 */
export function compressImageToBlob(file, maxWidth = 1600, maxHeight = 1200, quality = 0.85) {
  return new Promise((resolve) => {
    if (!file || !file.type?.startsWith('image/')) {
      resolve(file);
      return;
    }

    // Preserve GIFs or animated formats
    if (file.type === 'image/gif' || file.type === 'image/svg+xml') {
      resolve(file);
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        let { width, height } = img;
        if (width > maxWidth) {
          height = Math.round((height * maxWidth) / width);
          width = maxWidth;
        }
        if (height > maxHeight) {
          width = Math.round((width * maxHeight) / height);
          height = maxHeight;
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(img, 0, 0, width, height);

        const outputMime = file.type === 'image/png' ? 'image/png' : 'image/jpeg';
        canvas.toBlob(
          (blob) => {
            if (blob && blob.size < file.size) {
              resolve(blob);
            } else {
              resolve(file);
            }
          },
          outputMime,
          quality
        );
      };
      img.onerror = () => resolve(file);
      img.src = event.target.result;
    };
    reader.onerror = () => resolve(file);
    reader.readAsDataURL(file);
  });
}

/**
 * Upload an image (File, Blob, or base64 DataURL) directly to Supabase 'story-images' bucket
 * Returns the public URL of the uploaded image.
 */
export async function uploadStoryImage(imageInput, customName = null) {
  // If it's already a web URL, return as-is
  if (typeof imageInput === 'string' && (imageInput.startsWith('http://') || imageInput.startsWith('https://'))) {
    return imageInput;
  }

  if (!isSupabaseConfigured() || !supabase) {
    console.warn('Supabase not configured, cannot upload to story-images bucket.');
    return null;
  }

  let fileOrBlob;
  let ext = 'jpg';
  let mimeType = 'image/jpeg';

  if (typeof imageInput === 'string' && imageInput.startsWith('data:image/')) {
    fileOrBlob = dataUrlToBlob(imageInput);
    if (!fileOrBlob) return null;
    mimeType = fileOrBlob.type || 'image/jpeg';
    ext = mimeType.split('/')[1] || 'jpg';
    if (ext === 'jpeg') ext = 'jpg';
  } else if (imageInput instanceof File || imageInput instanceof Blob) {
    fileOrBlob = await compressImageToBlob(imageInput);
    mimeType = fileOrBlob.type || 'image/jpeg';
    ext = mimeType.split('/')[1] || 'jpg';
    if (ext === 'jpeg') ext = 'jpg';
  } else {
    return null;
  }

  // Generate unique collision-free filename in story-images bucket
  const filename = customName || `story-${Date.now()}-${Math.random().toString(36).substring(2, 8)}.${ext}`;

  const { error: uploadError } = await supabase.storage
    .from('story-images')
    .upload(filename, fileOrBlob, {
      contentType: mimeType,
      upsert: true,
    });

  if (uploadError) {
    console.error('Supabase story-images storage upload error:', uploadError);
    throw uploadError;
  }

  const { data: urlData } = supabase.storage
    .from('story-images')
    .getPublicUrl(filename);

  return urlData?.publicUrl || null;
}

/**
 * Save a single story to Supabase 'stories' table.
 * Automatically checks and uploads any base64 data URLs to 'story-images' bucket first!
 */
export async function saveStoryToSupabase(story) {
  if (!isSupabaseConfigured() || !supabase) return null;

  try {
    // 1. If any image in images is a base64 DataURL, upload it to story-images bucket first
    const resolvedImages = [];
    for (const img of (story.images || [])) {
      if (typeof img === 'string' && img.startsWith('data:image/')) {
        try {
          const publicUrl = await uploadStoryImage(img);
          resolvedImages.push(publicUrl || img);
        } catch (uploadErr) {
          console.warn('Failed to upload dataUrl image to story-images, keeping local:', uploadErr);
          resolvedImages.push(img);
        }
      } else {
        resolvedImages.push(img);
      }
    }

    let resolvedImageUrl = story.imageUrl;
    if (typeof resolvedImageUrl === 'string' && resolvedImageUrl.startsWith('data:image/')) {
      resolvedImageUrl = resolvedImages[0] || resolvedImageUrl;
    }

    const row = {
      id: story.id,
      title: story.title || '',
      category: story.category || 'General',
      tag: story.tag || '',
      read_time: story.readTime || '3 min read',
      date: story.date || '',
      excerpt: story.excerpt || '',
      content: story.content || '',
      image_url: resolvedImageUrl || (resolvedImages[0] || ''),
      images: resolvedImages,
      published: story.published !== false,
      updated_at: new Date().toISOString(),
    };

    const { error } = await supabase
      .from('stories')
      .upsert(row, { onConflict: 'id' });

    if (error) {
      console.error('Error saving story to Supabase table:', error);
      throw error;
    }

    return {
      ...story,
      images: resolvedImages,
      imageUrl: resolvedImageUrl || (resolvedImages[0] || ''),
    };
  } catch (err) {
    console.error('Supabase saveStory error:', err);
    throw err;
  }
}

/**
 * Delete a story from Supabase 'stories' table
 */
export async function deleteStoryFromSupabase(storyId) {
  if (!isSupabaseConfigured() || !supabase) return null;
  try {
    const { error } = await supabase.from('stories').delete().eq('id', storyId);
    if (error) throw error;
    return true;
  } catch (err) {
    console.error('Error deleting story from Supabase:', err);
    return false;
  }
}

/**
 * Update published status of a story in Supabase
 */
export async function toggleStoryPublishInSupabase(storyId, published) {
  if (!isSupabaseConfigured() || !supabase) return null;
  try {
    const { error } = await supabase
      .from('stories')
      .update({ published, updated_at: new Date().toISOString() })
      .eq('id', storyId);
    if (error) throw error;
    return true;
  } catch (err) {
    console.error('Error updating story publish state in Supabase:', err);
    return false;
  }
}

/**
 * Try syncing stories with Supabase database & storage
 */
export async function syncStoriesWithSupabase(storiesToSave = null) {
  if (!isSupabaseConfigured() || !supabase) return null;
  try {
    if (storiesToSave && Array.isArray(storiesToSave) && storiesToSave.length > 0) {
      for (const s of storiesToSave) {
        await saveStoryToSupabase(s);
      }
      return storiesToSave;
    }

    const { data, error } = await supabase.from('stories').select('*').order('created_at', { ascending: false });
    if (error) {
      console.warn('Error fetching stories from Supabase:', error.message);
      return null;
    }
    if (data && data.length > 0) {
      const mapped = data.map((row) => {
        const rawImages = row.images || (row.image_url ? [row.image_url] : []);
        const images = Array.isArray(rawImages) ? rawImages : [rawImages];
        return {
          id: row.id,
          title: row.title,
          category: row.category,
          tag: row.tag || '',
          readTime: row.read_time || '3 min read',
          date: row.date || '',
          excerpt: row.excerpt || '',
          content: row.content || '',
          imageUrl: images[0] || row.image_url || '',
          images,
          published: row.published !== false,
          createdAt: row.created_at,
          updatedAt: row.updated_at,
        };
      });
      saveStoredStories(mapped);
      return mapped;
    } else {
      // If Supabase table is empty, push local stories to populate the database
      const local = getStoredStories();
      if (local && local.length > 0) {
        for (const s of local) {
          await saveStoryToSupabase(s);
        }
      }
      return local;
    }
  } catch (err) {
    console.warn('Supabase stories sync skipped:', err.message);
  }
  return null;
}
