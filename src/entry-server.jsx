import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App.jsx';
import { PUBLIC_PAGES } from './lib/pageRoutes';
import { formatProgramRow, setPrerenderPrograms } from './lib/programsService';
import { formatStoryRow, setPrerenderStories } from './lib/storiesService';
import { supabase } from './lib/supabase';

export { PUBLIC_PAGES };

/**
 * Load published programs and stories so the static HTML matches the live site.
 * Read-only: unlike the app's own fetch functions, it never seeds empty tables.
 */
export async function loadContent() {
  if (!supabase) throw new Error('Supabase is not configured');

  const [programs, stories] = await Promise.all([
    supabase.from('programs').select('*').order('created_at', { ascending: true }),
    supabase.from('stories').select('*').order('created_at', { ascending: false }),
  ]);
  if (programs.error) throw programs.error;
  if (stories.error) throw stories.error;

  if (programs.data.length > 0) setPrerenderPrograms(programs.data.map(formatProgramRow));
  if (stories.data.length > 0) setPrerenderStories(stories.data.map(formatStoryRow));
}

export function render(view) {
  return renderToString(
    <StrictMode>
      <App initialView={view} />
    </StrictMode>
  );
}
