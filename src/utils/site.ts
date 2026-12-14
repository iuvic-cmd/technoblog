// Замените iuvic-cmd на свой логин (также в astro.config.mjs и .md-файлах)
export const GITHUB_USER = 'iuvic-cmd';
export const REPO = 'technoblog';
export const REPO_URL = `https://github.com/${GITHUB_USER}/${REPO}`;
export const ISSUE_URL = `${REPO_URL}/issues/new?template=article.md`;
export const CONTRIBUTING_URL = `${REPO_URL}/blob/main/CONTRIBUTING.md`;

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Ссылка внутри сайта с учётом base */
export const url = (path = '/') => `${base}/${path.replace(/^\//, '')}`;

export const asset = (path: string) => (/^https?:\/\//.test(path) ? path : url(path));

export const readingTime = (body = '') =>
  Math.max(1, Math.ceil(body.split(/\s+/).filter(Boolean).length / 200));

export const SITE_NAME = 'TechnoBlog';
export const ABOUT_URL_PATH = 'about';
export const CONTRIBUTE_URL_PATH = 'contribute';

/** Дата для сортировки: статьи без даты уходят в конец */
export const dateValue = (date?: Date) => date?.valueOf() ?? 0;

/** Читаемая дата или «Без даты», если дата не указана или не распознана */
export const formatDate = (date?: Date) =>
  date && !Number.isNaN(date.valueOf())
    ? date.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
    : 'Без даты';
