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
 * Try syncing stories with Supabase if table exists
 */
export async function syncStoriesWithSupabase() {
  if (!isSupabaseConfigured() || !supabase) return null;
  try {
    const { data, error } = await supabase.from('stories').select('*').order('created_at', { ascending: false });
    if (error) return null;
    if (data && data.length > 0) {
      const mapped = data.map((row) => {
        const rawImages = row.images || (row.image_url ? [row.image_url] : []);
        return {
          id: row.id,
          title: row.title,
          category: row.category,
          tag: row.tag,
          readTime: row.read_time,
          date: row.date,
          excerpt: row.excerpt,
          content: row.content,
          imageUrl: rawImages[0] || row.image_url || '',
          images: Array.isArray(rawImages) ? rawImages : [rawImages],
          published: row.published ?? true,
          createdAt: row.created_at,
        };
      });
      saveStoredStories(mapped);
      return mapped;
    }
  } catch (err) {
    console.warn('Supabase stories sync skipped:', err.message);
  }
  return null;
}
