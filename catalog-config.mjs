import { readFile } from 'node:fs/promises';

const names = {
  tr: { movie: 'Filmler', tv: 'Diziler', votes: 'En Çok Oy Alan', featured: 'Öne Çıkan Öneriler' },
  en: { movie: 'Movies', tv: 'Series', votes: 'Most Voted', featured: 'Featured Picks' },
};

function discoverCategory(folder, source, code, pin) {
  const content = source.mediaType === 'TV' ? 'tv' : 'movie';
  const date = content === 'tv' ? 'first_air_date' : 'primary_release_date';
  const filters = source.filters;
  const extra = [];
  for (const [key, value] of Object.entries({
    [`${date}.gte`]: filters.releaseDateGte,
    [`${date}.lte`]: filters.releaseDateLte,
    'vote_average.gte': filters.voteAverageGte,
    with_watch_providers: filters.withWatchProviders,
    watch_region: filters.watchRegion,
    with_genres: filters.withGenres,
    with_keywords: filters.withKeywords,
    with_origin_country: filters.withOriginCountry,
    with_original_language: filters.withOriginalLanguage,
  })) {
    if (value != null) extra.push(`${key}=${value}`);
  }

  return {
    id: `${folder.id.replace(/^folder-/, '')}-${content}`,
    title: `${folder.title} (${names[code][content]})`,
    langs: [code],
    content,
    sort: source.sortBy,
    minv: filters.voteCountGte,
    extra: extra.join('&'),
    pin,
  };
}

export async function loadCollectionConfig() {
  const categories = [];
  let featuredListId;
  for (const code of Object.keys(names)) {
    const file = code === 'tr' ? 'collections.json' : 'collections-en.json';
    const collections = JSON.parse(await readFile(new URL(file, import.meta.url), 'utf8'));
    for (const collection of collections) {
      const pin = collection.id === 'collection-yeni-populer';
      for (const folder of collection.folders) {
        for (const mediaType of ['MOVIE', 'TV']) {
          const sources = folder.sources.filter((source) => source.tmdbSourceType === 'DISCOVER' && source.mediaType === mediaType);
          const source = sources.find((item) => item.sortBy === 'popularity.desc') ?? sources[0];
          if (!source) continue;

          const category = discoverCategory(folder, source, code, pin);
          categories.push(category);
          if (folder.id === 'folder-np-pop') {
            categories.push({
              ...category,
              id: `most-voted-${category.content}`,
              title: `${names[code].votes} (${names[code][category.content]})`,
              sort: 'vote_count.desc',
            });
          }
        }
        if (pin) featuredListId ??= folder.sources.find((source) => source.tmdbSourceType === 'LIST')?.tmdbId;
      }
    }
  }

  return {
    langs: Object.keys(names),
    default_lang: 'tr',
    pages: 3,
    mix: 'split',
    categories,
    curated: {
      on: Boolean(featuredListId),
      tmdb_list_id: featuredListId,
      sort: 'site',
      title: names.tr.featured,
      title_en: names.en.featured,
    },
  };
}
