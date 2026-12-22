import { useEffect } from 'react';

interface PageMetaOptions {
  title: string;
  description: string;
}

/**
 * Updates document title and meta description cleanly per route for SEO.
 */
export function usePageMeta({ title, description }: PageMetaOptions): void {
  useEffect(() => {
    document.title = title;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', description);
    }
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', title);
    }
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) {
      ogDesc.setAttribute('content', description);
    }
  }, [title, description]);
}
