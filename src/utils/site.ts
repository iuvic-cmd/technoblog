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

/** Ссылка на папку со статьями в репозитории */
export const BLOG_DIR_URL = `${REPO_URL}/tree/main/src/content/blog`;

/** Ссылка на страницу тега */
export const tagUrl = (tag: string) => url(`tags/${encodeURIComponent(tag)}`);

/** Уникальный градиент на основе хэша заголовка: один заголовок — всегда одни и те же цвета */
export const gradientFor = (text: string) => {
  let h = 0;
  for (const ch of text) h = (Math.imul(h, 31) + (ch.codePointAt(0) ?? 0)) >>> 0;
  const hue1 = h % 360;
  const hue2 = (hue1 + 40 + ((h >>> 9) % 80)) % 360;
  return `linear-gradient(to bottom right, hsl(${hue1} 55% 30%), hsl(${hue2} 60% 14%))`;
};

/** GitHub-ник, если автор записан как корректный логин */
export const githubHandle = (author: string) =>
  /^[a-z\d](?:[a-z\d-]*[a-z\d])?$/i.test(author) ? author : null;
