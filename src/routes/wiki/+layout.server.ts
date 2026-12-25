import { getAllWikiPages } from '#lib/wiki.ts';

export function load() {
  return {
    pages: getAllWikiPages()
  };
}