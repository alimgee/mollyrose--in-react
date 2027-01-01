import { createContext, useContext, useEffect } from 'react';

/** During prerendering, PageMeta records its values here so the
 *  static HTML for each route carries that page's own title,
 *  description and share tags. Null in the browser. */
export const PageMetaCollector = createContext(null);

/** Sets the document title and meta description for a page. */
export default function PageMeta({ title, description }) {
  const collector = useContext(PageMetaCollector);
  if (collector) {
    collector.title = title;
    collector.description = description;
  }
  useEffect(() => {
    document.title = title;
    if (description) {
      let tag = document.querySelector('meta[name="description"]');
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute('name', 'description');
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', description);
    }
  }, [title, description]);

  return null;
}
