import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { 
  BookOpen, 
  Clock, 
  Calendar, 
  ArrowRight, 
  X, 
  Sparkles, 
  User, 
  ChevronRight, 
  ChevronLeft, 
  Images,
  Rotate3d,
  LayoutGrid
} from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollAnimations';
import { getStoredStories, syncStoriesWithSupabase, fetchStoriesFromSupabase } from '../lib/storiesService';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import CircularCarousel from './CircularCarousel';
import './MyStories.css';

/**
 * Pure markdown-style content renderer for custom typed story text.
 * Declared at module scope so it is not re-created on each component render.
 */
function renderStoryContent(rawText) {
  if (!rawText) return null;
  const lines = rawText.split('\n');

  return lines.map((line, idx) => {
    const trimmed = line.trim();
    if (!trimmed) {
      return <div key={`empty-${idx}`} style={{ height: '14px' }} />;
    }

    if (trimmed.startsWith('### ')) {
      return (
        <h4 key={`h3-${idx}`} className="story-modal-h3">
          {trimmed.replace(/^###\s+/, '')}
        </h4>
      );
    }

    if (trimmed.startsWith('## ')) {
      return (
        <h3 key={`h2-${idx}`} className="story-modal-h2">
          {trimmed.replace(/^##\s+/, '')}
        </h3>
      );
    }

    if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
      const itemText = trimmed.replace(/^[-*]\s+/, '');
      const parts = itemText.split(/(\*\*.*?\*\*)/g);
      return (
        <li key={`bullet-${idx}`} className="story-modal-bullet">
          <span className="story-modal-bullet-dot" />
          <span>
            {parts.map((p, pIdx) => {
              if (p.startsWith('**') && p.endsWith('**')) {
                return <strong key={pIdx}>{p.slice(2, -2)}</strong>;
              }
              return <React.Fragment key={pIdx}>{p}</React.Fragment>;
            })}
          </span>
        </li>
      );
    }

    if (/^\d+\.\s+/.test(trimmed)) {
      const numMatch = trimmed.match(/^(\d+)\.\s+/);
      const num = numMatch ? numMatch[1] : '';
      const itemText = trimmed.replace(/^\d+\.\s+/, '');
      const parts = itemText.split(/(\*\*.*?\*\*)/g);
      return (
        <div key={`num-${idx}`} className="story-modal-num-item">
          <span className="story-modal-num-badge">{num}</span>
          <span>
            {parts.map((p, pIdx) => {
              if (p.startsWith('**') && p.endsWith('**')) {
                return <strong key={pIdx}>{p.slice(2, -2)}</strong>;
              }
              return <React.Fragment key={pIdx}>{p}</React.Fragment>;
            })}
          </span>
        </div>
      );
    }

    const parts = trimmed.split(/(\*\*.*?\*\*)/g);
    return (
      <p key={`p-${idx}`} className="story-modal-p">
        {parts.map((p, pIdx) => {
          if (p.startsWith('**') && p.endsWith('**')) {
            return <strong key={pIdx}>{p.slice(2, -2)}</strong>;
          }
          return <React.Fragment key={pIdx}>{p}</React.Fragment>;
        })}
      </p>
    );
  });
}

/**
 * Multi-photo interactive media cover for Grid view cards.
 * Automatically cycles photos every 2 seconds when hovered, with smooth transition.
 */
function StoryCardMediaCover({ story }) {
  const images = useMemo(() => {
    return story.images?.length > 0 ? story.images : (story.imageUrl ? [story.imageUrl] : []);
  }, [story]);
  
  const [idx, setIdx] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (images.length <= 1 || !isHovered) return;
    const timer = setInterval(() => {
      setIdx((prev) => (prev + 1) % images.length);
    }, 2000);
    return () => clearInterval(timer);
  }, [images.length, isHovered]);

  if (!images.length) {
    return (
      <div className="story-card-placeholder">
        <BookOpen size={32} color="#DEC89A" />
      </div>
    );
  }

  return (
    <div 
      className="story-card-media-slider"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setIdx(0);
      }}
    >
      <div 
        className="story-card-slider-track"
        style={{
          transform: `translateX(-${idx * 100}%)`,
          transition: 'transform 0.55s cubic-bezier(0.25, 1, 0.35, 1)',
        }}
      >
        {images.map((img, i) => (
          <div key={i} className="story-card-slider-slide">
            <img 
              src={img} 
              alt={`${story.title} - ${i + 1}`} 
              className="story-card-img"
              loading="lazy"
            />
          </div>
        ))}
      </div>
      {images.length > 1 && (
        <div className="story-card-dots">
          {images.map((_, i) => (
            <span key={i} className={`story-card-dot ${idx === i ? 'active' : ''}`} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function MyStories({ onOpenBooking }) {
  // Lazy initialize to avoid cascading renders in useEffect
  const [stories, setStories] = useState(() => {
    try {
      const all = getStoredStories();
      return (all || []).filter((s) => s.published !== false);
    } catch {
      return [];
    }
  });

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [viewMode, setViewMode] = useState('carousel'); // 'carousel' | 'grid'
  /** @type {[any, Function]} */
  const [activeStory, setActiveStory] = useState(/** @type {any} */ (null));
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [isSliderPaused, setIsSliderPaused] = useState(false);
  const [sectionRef, isRevealed] = useScrollReveal({ threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  // Handle opening a story (resets photo slider position directly)
  const handleOpenStory = useCallback((story) => {
    setActiveStory(story);
    setActiveImageIdx(0);
    setIsSliderPaused(false);
  }, []);

  // Handle closing a story
  const handleCloseStory = useCallback(() => {
    setActiveStory(null);
    setActiveImageIdx(0);
    setIsSliderPaused(false);
  }, []);

  // Fetch latest stories from Supabase database & storage on mount
  useEffect(() => {
    fetchStoriesFromSupabase().then((res) => {
      if (res && res.length > 0) {
        setStories(res.filter((s) => s.published !== false));
      }
    });
  }, []);

  // Supabase Realtime channel for instant cross-device story updates
  useEffect(() => {
    if (!isSupabaseConfigured() || !supabase) return;

    const channel = supabase
      .channel('public:stories:changes')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'stories' },
        () => {
          fetchStoriesFromSupabase().then((res) => {
            if (res && res.length > 0) {
              setStories(res.filter((s) => s.published !== false));
            }
          });
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  // Subscribe to in-window updates from practitioner dashboard or local storage changes
  useEffect(() => {
    const handleUpdate = () => {
      const all = getStoredStories();
      setStories((all || []).filter((s) => s.published !== false));
    };

    window.addEventListener('stories_updated', handleUpdate);
    window.addEventListener('storage', handleUpdate);

    return () => {
      window.removeEventListener('stories_updated', handleUpdate);
      window.removeEventListener('storage', handleUpdate);
    };
  }, []);

  // Compute distinct categories
  const categories = ['All', ...Array.from(new Set(stories.map((s) => s.category).filter(Boolean)))];

  const filteredStories = selectedCategory === 'All' 
    ? stories 
    : stories.filter((s) => s.category === selectedCategory);

  // Prepare items for React Bits <CircularCarousel />
  const carouselItems = useMemo(() => {
    if (!filteredStories || filteredStories.length === 0) return [];

    const mapped = filteredStories.map((story) => {
      const coverImg = story.images?.[0] || story.imageUrl || 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=1200&q=80';
      return {
        src: coverImg,
        alt: story.title || 'Athlete case study',
        title: story.title || 'Case Study',
        subtitle: `${story.category || 'Clinical'} • ${story.readTime || '4 min read'}`,
        story
      };
    });

    // For a grand 3D circular cylinder ring that wraps beautifully across the full screen,
    // repeat the stories around the ring so there are at least 8 to 10 cards.
    let ringItems = [...mapped];
    while (ringItems.length < 8) {
      ringItems = [...ringItems, ...mapped];
    }
    return ringItems;
  }, [filteredStories]);

  // Close modal on Escape key & arrow key navigation for photos
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        handleCloseStory();
      } else if (activeStory) {
        const storyImages = activeStory.images?.length > 0 
          ? activeStory.images 
          : (activeStory.imageUrl ? [activeStory.imageUrl] : []);

        if (storyImages.length > 1) {
          if (e.key === 'ArrowLeft') {
            setActiveImageIdx((prev) => (prev > 0 ? prev - 1 : storyImages.length - 1));
          } else if (e.key === 'ArrowRight') {
            setActiveImageIdx((prev) => (prev < storyImages.length - 1 ? prev + 1 : 0));
          }
        }
      }
    };

    if (activeStory) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeStory, handleCloseStory]);

  const activeStoryImages = useMemo(() => {
    if (!activeStory) return [];
    return activeStory.images?.length > 0 
      ? activeStory.images 
      : (activeStory.imageUrl ? [activeStory.imageUrl] : []);
  }, [activeStory]);

  // Auto-advance photos every 2 seconds when there are multiple photos
  useEffect(() => {
    if (!activeStory || activeStoryImages.length <= 1 || isSliderPaused) return;

    const timer = setInterval(() => {
      setActiveImageIdx((prev) => (prev + 1) % activeStoryImages.length);
    }, 2000);

    return () => clearInterval(timer);
  }, [activeStory, activeStoryImages.length, isSliderPaused]);

  return (
    <section id="my-stories" ref={sectionRef} className="section my-stories-section">
      <div className="container">
        {/* Section Header */}
        <div className={`section-header reveal-init ${isRevealed ? 'revealed' : ''}`}>
          <div className="pill-badge pill-badge-forest">
            <BookOpen size={14} />
            <span>PRACTICE JOURNAL & CASE STUDIES</span>
          </div>

          <h2 className="section-title">
            My <span style={{ fontStyle: 'italic', color: 'var(--color-forest)' }}>Stories</span>
          </h2>

          <p className="section-subtitle">
            Real athlete transformations, clinical breakthroughs, and precision fueling protocols 
            documented from Shivangi&apos;s practice.
          </p>
        </div>

        {/* Controls Row: Category Filter Bar + 3D Ring / Grid View Mode Toggle */}
        <div className={`stories-controls-row reveal-init ${isRevealed ? 'revealed' : ''}`}>
          {categories.length > 1 && (
            <div className="stories-categories-bar" style={{ marginBottom: 0 }}>
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`stories-cat-pill ${selectedCategory === cat ? 'active' : ''}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}

          <div className="stories-view-toggle">
            <button
              type="button"
              className={`stories-view-btn ${viewMode === 'carousel' ? 'active' : ''}`}
              onClick={() => setViewMode('carousel')}
              title="3D Ring Showcase"
            >
              <Rotate3d size={15} />
              <span>3D Ring</span>
            </button>
            <button
              type="button"
              className={`stories-view-btn ${viewMode === 'grid' ? 'active' : ''}`}
              onClick={() => setViewMode('grid')}
              title="Grid Cards"
            >
              <LayoutGrid size={15} />
              <span>Grid View</span>
            </button>
          </div>
        </div>
      </div>

      {/* Stories Display: Interactive 3D Circular Carousel or Classic Grid */}
      {filteredStories.length === 0 ? (
        <div className="container">
          <div className="stories-empty-box">
            <BookOpen size={36} color="var(--color-forest)" />
            <h3>No stories available yet</h3>
            <p>New case studies and athlete journeys are published regularly from the clinic.</p>
          </div>
        </div>
      ) : viewMode === 'carousel' ? (
        <div className={`stories-carousel-section reveal-init ${isRevealed ? 'revealed' : ''}`}>
          <div className="stories-carousel-stage-wrapper">
            <CircularCarousel
              items={carouselItems}
              preset="cylinder"
              intro="rise"
              cardWidth={390}
              aspectRatio={1.2}
              gap={36}
              speed={16}
              autoplay="drift"
              pauseOnHover={false}
              tilt={-3.5}
              captions={true}
              fadeColor="#F8FAF7"
              fitMode="height"
              scaleFactor={0.82}
              cornerRadius={16}
              onItemClick={(item) => {
                const targetStory = item?.story;
                if (targetStory) {
                  handleOpenStory(targetStory);
                }
              }}
            />
          </div>

          <div className="container">
            <div className="stories-carousel-hint">
              <Sparkles size={14} color="var(--color-forest)" />
              <span>Drag or swipe to rotate the 3D ring • Click any card to read full clinical case study</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="container">
          <div className="stories-grid">
            {filteredStories.map((story, idx) => {
              const coverImg = story.images?.[0] || story.imageUrl;
              const photoCount = story.images?.length || (story.imageUrl ? 1 : 0);

              return (
                <article
                  key={story.id || idx}
                  role="button"
                  tabIndex={0}
                  className={`story-card reveal-init stagger-${(idx % 4) + 1} ${isRevealed ? 'revealed' : ''}`}
                  onClick={() => handleOpenStory(story)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleOpenStory(story);
                    }
                  }}
                >
                  {/* Story Image Banner with Multi-Photo Auto-Advance */}
                  <div className="story-card-media">
                    <StoryCardMediaCover story={story} />

                    <span className="story-card-category-tag">
                      {story.category || 'Case Study'}
                    </span>

                    {/* Multi-Photo Badge */}
                    {photoCount > 1 && (
                      <span className="story-card-photo-count-badge">
                        <Images size={12} />
                        <span>{photoCount} Photos</span>
                      </span>
                    )}
                  </div>

                  {/* Story Card Content */}
                  <div className="story-card-body">
                    <div className="story-card-meta">
                      <span className="story-meta-item">
                        <Clock size={13} />
                        <span>{story.readTime || '4 min read'}</span>
                      </span>
                      <span className="story-meta-divider">•</span>
                      <span className="story-meta-item">
                        <Calendar size={13} />
                        <span>{story.date || 'Recent'}</span>
                      </span>
                    </div>

                    <h3 className="story-card-title">{story.title}</h3>

                    <p className="story-card-excerpt">
                      {story.excerpt || (story.content ? story.content.slice(0, 140) + '...' : '')}
                    </p>

                    <div className="story-card-footer">
                      <span className="story-read-link">
                        <span>Read Full Story</span>
                        <ArrowRight size={15} className="story-arrow-icon" />
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* Interactive Story Reading Modal */}
      {activeStory && (
        <div 
          className="story-modal-overlay"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              handleCloseStory();
            }
          }}
        >
          {/* Accessible Backdrop Button to close dialog */}
          <button
            type="button"
            className="story-modal-backdrop-btn"
            onClick={handleCloseStory}
            aria-label="Close dialog background overlay"
          />

          <div 
            className="story-modal-content" 
            aria-modal="true"
            aria-labelledby="active-story-title"
          >
            {/* Modal Sticky Top Bar with Close Button */}
            <div className="story-modal-top-bar">
              <button 
                type="button"
                className="story-modal-close-btn" 
                onClick={handleCloseStory}
                aria-label="Close story"
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal Header Image Slider with 2s Auto-Advance & Smooth Transition */}
            {activeStoryImages.length > 0 && (
              <div 
                className="story-modal-hero-wrapper"
                onMouseEnter={() => setIsSliderPaused(true)}
                onMouseLeave={() => setIsSliderPaused(false)}
              >
                {/* 2-Second Segmented Story Progress Bar */}
                {activeStoryImages.length > 1 && (
                  <div className="story-modal-progress-track" aria-label="Photo carousel progress">
                    {activeStoryImages.map((_, i) => (
                      <div 
                        key={i} 
                        className="story-progress-segment"
                        onClick={() => setActiveImageIdx(i)}
                        title={`Jump to photo ${i + 1}`}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => { if (e.key === 'Enter') setActiveImageIdx(i); }}
                      >
                        <div 
                          key={`progress-${i}-${activeImageIdx}-${isSliderPaused}`}
                          className={`story-progress-fill ${
                            i === activeImageIdx 
                              ? (isSliderPaused ? 'active paused' : 'active running') 
                              : (i < activeImageIdx ? 'filled' : '')
                          }`} 
                        />
                      </div>
                    ))}
                  </div>
                )}

                <div className="story-modal-hero">
                  {/* Smooth Sliding Image Track */}
                  <div 
                    className="story-modal-hero-track"
                    style={{
                      transform: `translateX(-${activeImageIdx * 100}%)`,
                      transition: 'transform 0.65s cubic-bezier(0.25, 1, 0.35, 1)',
                    }}
                  >
                    {activeStoryImages.map((imgUrl, i) => (
                      <div 
                        key={i} 
                        className={`story-modal-hero-slide ${activeImageIdx === i ? 'is-active' : ''}`}
                      >
                        <img 
                          src={imgUrl} 
                          alt={`${activeStory.title} - Photo ${i + 1}`} 
                          className="story-modal-hero-img" 
                        />
                        <div className="story-modal-hero-overlay" />
                      </div>
                    ))}
                  </div>

                  {/* Slider Prev/Next Controls */}
                  {activeStoryImages.length > 1 && (
                    <>
                      <button
                        type="button"
                        className="story-hero-nav-btn prev"
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveImageIdx((prev) => (prev > 0 ? prev - 1 : activeStoryImages.length - 1));
                        }}
                        aria-label="Previous photo"
                      >
                        <ChevronLeft size={22} />
                      </button>
                      <button
                        type="button"
                        className="story-hero-nav-btn next"
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveImageIdx((prev) => (prev < activeStoryImages.length - 1 ? prev + 1 : 0));
                        }}
                        aria-label="Next photo"
                      >
                        <ChevronRight size={22} />
                      </button>
                    </>
                  )}

                  {/* Category Badge & Slide Indicator */}
                  <div className="story-modal-hero-badges">
                    <span className="story-modal-category-badge">
                      {activeStory.category || 'Case Study'}
                    </span>

                    {activeStoryImages.length > 1 && (
                      <span className="story-modal-photo-counter">
                        <Images size={13} />
                        <span>{activeImageIdx + 1} / {activeStoryImages.length}</span>
                        {isSliderPaused && <span className="story-paused-tag">(Paused)</span>}
                      </span>
                    )}
                  </div>
                </div>

                {/* Thumbnail Selector Strip */}
                {activeStoryImages.length > 1 && (
                  <div className="story-modal-thumb-strip">
                    {activeStoryImages.map((img, i) => (
                      <button
                        key={i}
                        type="button"
                        className={`story-modal-thumb-pill ${activeImageIdx === i ? 'active' : ''}`}
                        onClick={() => setActiveImageIdx(i)}
                        title={`View photo ${i + 1}`}
                      >
                        <img src={img} alt={`${activeStory.title} thumbnail ${i + 1}`} />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Modal Article Body */}
            <div className="story-modal-article">
              <div className="story-modal-meta-row">
                <span className="story-meta-item">
                  <Calendar size={14} />
                  <span>{activeStory.date || 'Recent'}</span>
                </span>
                <span className="story-meta-divider">•</span>
                <span className="story-meta-item">
                  <Clock size={14} />
                  <span>{activeStory.readTime || '4 min read'}</span>
                </span>
                {activeStory.tag && (
                  <>
                    <span className="story-meta-divider">•</span>
                    <span className="story-modal-tag-pill">{activeStory.tag}</span>
                  </>
                )}
              </div>

              <h2 id="active-story-title" className="story-modal-title">
                {activeStory.title}
              </h2>

              {/* Author Attribution */}
              <div className="story-modal-author">
                <div className="story-modal-avatar">
                  <User size={18} color="#DEC89A" />
                </div>
                <div>
                  <div className="story-modal-author-name">Shivangi Hun</div>
                  <div className="story-modal-author-role">
                    Lead Sports Nutritionist & Dietitian • MSc Loughborough University (UK)
                  </div>
                </div>
              </div>

              {/* Excerpt Callout */}
              {activeStory.excerpt && (
                <div className="story-modal-excerpt-box">
                  <Sparkles size={18} color="var(--color-forest)" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <p>{activeStory.excerpt}</p>
                </div>
              )}

              {/* Formatted Story Content */}
              <div className="story-modal-text-content">
                {renderStoryContent(activeStory.content)}
              </div>

              {/* Story Photo Gallery Grid if Multiple Photos */}
              {activeStoryImages.length > 1 && (
                <div className="story-modal-gallery-section">
                  <h4 className="story-modal-gallery-title">
                    <Images size={16} />
                    <span>Story Photo Gallery ({activeStoryImages.length} Photos)</span>
                  </h4>
                  <div className="story-modal-gallery-grid">
                    {activeStoryImages.map((img, i) => (
                      <button 
                        key={i} 
                        type="button"
                        className={`story-gallery-item ${activeImageIdx === i ? 'active' : ''}`}
                        onClick={() => {
                          setActiveImageIdx(i);
                          const modalContent = document.querySelector('.story-modal-content');
                          if (modalContent) modalContent.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        title={`View ${i + 1}`}
                      >
                        <img src={img} alt={`${activeStory.title} gallery ${i + 1}`} />
                        {activeImageIdx === i && <span className="gallery-viewing-badge">Viewing</span>}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Consultation CTA Card */}
              <div className="story-modal-cta-card">
                <div>
                  <h4>Ready for your own nutrition breakthrough?</h4>
                  <p>Book an intake consultation to develop your personalized bio-individual fueling protocol.</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const bookingTitle = activeStory?.title ? `Story: ${activeStory.title}` : 'Story Consultation';
                    handleCloseStory();
                    if (onOpenBooking) {
                      onOpenBooking(bookingTitle);
                    }
                  }}
                  className="btn btn-primary story-cta-btn"
                >
                  <span>Book Consultation</span>
                  <ChevronRight size={16} />
                </button>
              </div>

              {/* Bottom Action / Return to Stories */}
              <div className="story-modal-footer-nav">
                <button
                  type="button"
                  className="story-modal-back-btn"
                  onClick={handleCloseStory}
                >
                  <X size={15} />
                  <span>Close Story</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

