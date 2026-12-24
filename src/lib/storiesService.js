import { supabase, isSupabaseConfigured } from './supabase';

const STORAGE_KEY = 'shivangi_my_stories';

// Initial seed stories matching live database
export const DEFAULT_STORIES = [
  {
    id: 'story-seed-3',
    title: 'Ask Away : There are no silly questions here.',
    category: 'Sports Performance',
    tag: '',
    readTime: '3 min read',
    date: 'August 2026',
    excerpt: 'Some of the most honest conversations I’ve ever had about food started with a nervous, “This might sound silly, but...”',
    content: `It never sounds silly to me. Behind that question there is usually a lifetime of mixed messages about what to eat, what to avoid and what a “good” or “bad” plate looks like. Many people walk into a nutrition conversation already bracing for a verdict.
That’s why I care so much about creating a judgement-free space around food, nutrition and health: a space where you can speak openly, ask your questions, share your experiences and voice your own perspective without the fear of being judged.
I don’t want nutrition to feel like a lecture with information flowing in one direction while you nod along. I want it to feel like a conversation. Curiosity is encouraged, every question is welcome and you are heard before you are advised. Your culture, your routines, your preferences and your story all belong in the room.
Because I truly believe meaningful nutrition education begins not just with what we teach, but with how safe we make people feel while learning. When people feel safe, they ask more, understand more and make changes that actually last.
So come as you are, with your doubts, your cravings, your “silly” questions and your own food story. There’s always a seat for you at this table.`,
    imageUrl: 'https://pkcpxnlttlckqxecknqn.supabase.co/storage/v1/object/public/story-images/story-1793858803420-lrsa3g.png',
    images: [
      'https://pkcpxnlttlckqxecknqn.supabase.co/storage/v1/object/public/story-images/story-1793858803420-lrsa3g.png'
    ],
    published: true,
    createdAt: '2026-11-03T07:09:29.976Z',
  },
  {
    id: 'story-seed-1',
    title: 'Poshan Maah: A Month of Fuelling, Learning and Listening',
    category: 'Sports Performance',
    tag: '',
    readTime: '4 min read',
    date: 'October 2026',
    excerpt: 'Every September, India comes together for Rashtriya Poshan Maah, a month dedicated to nutrition awareness. For us, It was a chance to take nutrition out of the clinic and put it into people’s hands.',
    content: `We celebrated because good nutrition is the foundation of everything: growth, performance, recovery, immunity and long-term health. And too often, the people who need this information most are the ones who never get it in a way that feels simple, practical and kind.
So we built the month around real conversations. We focused on:
Athlete nutrition and RED-S: what happens when energy intake doesn’t match training demands and why it matters long before performance drops.
Hydration: because “drink more water” is not a plan and small gaps add up.
Supplements and anti-doping: helping athletes make safe, informed choices instead of guessing.
The female athlete: menstrual health, bone health and fuelling needs that deserve to be talked about openly.
Recovery nutrition: because training doesn’t end when the session does.
We also reached out to government departments to bring nutrition awareness beyond the sporting community because health education shouldn’t depend on who you are or where you work. 
What I hope people took away is this: nutrition is not about perfection, restriction or a “right” way to eat. It’s about understanding your body, asking questions freely and feeling supported along the way.`,
    imageUrl: 'https://pkcpxnlttlckqxecknqn.supabase.co/storage/v1/object/public/story-images/story-1793859439748-a842q1.jpg',
    images: [
      'https://pkcpxnlttlckqxecknqn.supabase.co/storage/v1/object/public/story-images/story-1793859439748-a842q1.jpg',
      'https://pkcpxnlttlckqxecknqn.supabase.co/storage/v1/object/public/story-images/story-1793859442609-1z1c7d.jpg',
      'https://pkcpxnlttlckqxecknqn.supabase.co/storage/v1/object/public/story-images/story-1793859444125-ywkgx7.jpg',
      'https://pkcpxnlttlckqxecknqn.supabase.co/storage/v1/object/public/story-images/story-1793859475138-rc7t2v.jpg',
      'https://pkcpxnlttlckqxecknqn.supabase.co/storage/v1/object/public/story-images/story-1793859478613-yt81bu.jpg',
      'https://pkcpxnlttlckqxecknqn.supabase.co/storage/v1/object/public/story-images/story-1793859480268-3kz3bk.jpg',
      'https://pkcpxnlttlckqxecknqn.supabase.co/storage/v1/object/public/story-images/story-1793859505240-sj88dp.jpg',
      'https://pkcpxnlttlckqxecknqn.supabase.co/storage/v1/object/public/story-images/story-1793859544639-o3he8x.jpg'
    ],
    published: true,
    createdAt: '2026-11-03T07:09:29.781Z',
  },
  {
    id: 'story-1793679217352',
    title: 'Fuelling Future Champions',
    category: 'Sports Performance',
    tag: '',
    readTime: '4 min read',
    date: 'November 2026',
    excerpt: 'Some sessions stay with you long after they end. This was one of them',
    content: `I had arranged a session for a group of very young athletes and I was genuinely excited. As I spoke, I noticed many of them taking notes in their little notebooks, writing down every word like it mattered. It reminded me why working with young athletes has always been so close to my heart.
These are the conversations I believe we need to begin early. Nutrition. Body image. Low energy availability (LEA) and RED-S. Growth and bone health. Menstrual health. Disordered eating and the many other health consequences young athletes can face when they are not adequately supported.
Too often, kids learn about these things only after something goes wrong: after an injury, a stress fracture, a dip in performance or a difficult relationship with food. I would much rather they hear it first from someone who makes it feel safe, in a room where curiosity is encouraged, questions are welcome and nobody feels judged for what they don’t know yet.
Because nurturing strong athletes and strong adults starts long before they ever become elite. It begins with giving young people knowledge, language and confidence about their bodies, so they understand that fueling well is not something to feel guilty about. It is what allows them to grow, train, recover and thrive.
If these young athletes remember one thing from our time together, I hope it’s this: your body deserves to be supported and you deserve to feel heard`,
    imageUrl: 'https://pkcpxnlttlckqxecknqn.supabase.co/storage/v1/object/public/story-images/story-1793860083522-jy3gi7.jpg',
    images: [
      'https://pkcpxnlttlckqxecknqn.supabase.co/storage/v1/object/public/story-images/story-1793860083522-jy3gi7.jpg',
      'https://pkcpxnlttlckqxecknqn.supabase.co/storage/v1/object/public/story-images/story-1793859870597-d6nirg.jpg',
      'https://pkcpxnlttlckqxecknqn.supabase.co/storage/v1/object/public/story-images/story-1793859872337-6kzh1o.jpg',
      'https://pkcpxnlttlckqxecknqn.supabase.co/storage/v1/object/public/story-images/story-1793859947010-kokwl8.jpg'
    ],
    published: true,
    createdAt: '2026-11-03T07:09:28.196Z',
  }
];

/**
 * Format a database row into a frontend Story object
 */
export function formatStoryRow(row) {
  const rawImages = row.images || (row.image_url ? [row.image_url] : []);
  const images = Array.isArray(rawImages) ? rawImages : [rawImages];
  return {
    id: row.id,
    title: row.title || '',
    category: row.category || 'Sports Performance',
    tag: row.tag || '',
    readTime: row.read_time || row.readTime || '3 min read',
    date: row.date || '',
    excerpt: row.excerpt || '',
    content: row.content || '',
    imageUrl: images[0] || row.image_url || '',
    images,
    published: row.published !== false,
    createdAt: row.created_at || row.createdAt || new Date().toISOString(),
    updatedAt: row.updated_at || row.updatedAt || new Date().toISOString(),
  };
}

// Live stories supplied by the prerender build, which has no localStorage
let prerenderStories = null;

export function setPrerenderStories(list) {
  prerenderStories = list;
}

/**
 * Get all stories from localStorage, ensuring backward compatibility with images array
 */
export function getStoredStories() {
  if (typeof window === 'undefined') return prerenderStories || DEFAULT_STORIES;

  try {
    const raw = typeof window !== 'undefined' ? localStorage.getItem(STORAGE_KEY) : null;
    if (!raw) {
      if (typeof window !== 'undefined') {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_STORIES));
      }
      return DEFAULT_STORIES;
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      if (typeof window !== 'undefined') {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_STORIES));
      }
      return DEFAULT_STORIES;
    }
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
    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized));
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
 * Upload an image directly to Supabase 'story-images' bucket
 */
export async function uploadStoryImage(imageInput, customName = null) {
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
 */
export async function saveStoryToSupabase(story) {
  if (!isSupabaseConfigured() || !supabase) return story;

  try {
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
      category: story.category || 'Sports Performance',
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
  if (!isSupabaseConfigured() || !supabase) return true;
  try {
    const { error } = await supabase.from('stories').delete().eq('id', storyId);
    if (error) throw error;
    return true;
  } catch (err) {
    console.error('Error deleting story from Supabase:', err);
    throw err;
  }
}

/**
 * Update published status of a story in Supabase
 */
export async function toggleStoryPublishInSupabase(storyId, published) {
  if (!isSupabaseConfigured() || !supabase) return true;
  try {
    const { error } = await supabase
      .from('stories')
      .update({ published, updated_at: new Date().toISOString() })
      .eq('id', storyId);
    if (error) throw error;
    return true;
  } catch (err) {
    console.error('Error updating story publish state in Supabase:', err);
    throw err;
  }
}

/**
 * Fetch latest stories centrally from Supabase table.
 * Caches in localStorage and dispatches 'stories_updated'.
 */
export async function fetchStoriesFromSupabase() {
  if (!isSupabaseConfigured() || !supabase) {
    return getStoredStories();
  }

  try {
    const { data, error } = await supabase
      .from('stories')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.warn('Error fetching stories from Supabase:', error.message);
      return getStoredStories();
    }

    if (data && Array.isArray(data) && data.length > 0) {
      const mapped = data.map(formatStoryRow);
      if (typeof window !== 'undefined') {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(mapped));
        window.dispatchEvent(new CustomEvent('stories_updated', { detail: mapped }));
      }
      return mapped;
    } else {
      // If table is empty, seed with defaults
      const local = getStoredStories();
      if (local && local.length > 0) {
        for (const s of local) {
          await saveStoryToSupabase(s);
        }
      }
      return local;
    }
  } catch (err) {
    console.warn('Supabase fetchStories error:', err.message);
    return getStoredStories();
  }
}

/**
 * Sync stories with Supabase database & storage (backward compatibility alias)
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
    return await fetchStoriesFromSupabase();
  } catch (err) {
    console.warn('Supabase stories sync skipped:', err.message);
    return null;
  }
}
