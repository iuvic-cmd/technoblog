# TechnoBlog

> Открытый блог о технологиях. Пишем вместе, каждая статья — pull request.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)
[![GitHub stars](https://img.shields.io/github/stars/iuvic-cmd/technoblog?style=social)](https://github.com/iuvic-cmd/technoblog/stargazers)

**TechnoBlog** — статический сайт-блог, где статьи хранятся в Markdown, а сайт собирается автоматически. Мы верим, что лучшие материалы рождаются в обсуждении, поэтому репозиторий открыт для предложений.

🌐 **Живой сайт:** https://iuvic-cmd.github.io/technoblog/

![Скриншот сайта](docs/screenshot.svg)

*(заглушка: замените `docs/screenshot.svg` на настоящий скриншот)*

## 🚀 Быстрый старт

```bash
git clone https://github.com/iuvic-cmd/technoblog.git
cd technoblog
npm install
npm run dev
```

Сайт откроется на `http://localhost:4321/technoblog/`. Для продакшен-сборки: `npm run build`.

## ✍️ Как добавить статью

1. Сделайте [форк репозитория](https://github.com/iuvic-cmd/technoblog/fork).
2. Создайте файл `.md` в папке `src/content/blog/` (имя латиницей, например `my-topic.md`).
3. Начните файл с frontmatter:

   ```yaml
   ---
   title: "Название статьи"
   description: "Краткое описание"
   pubDate: 2026-12-13
   author: "ваш-ник"
   tags: ["тег1", "тег2"]
   ---
   ```

   Дату пишите в формате `ГГГГ-ММ-ДД`. Поле `cover` (обложка) необязательное: без него в карточке покажется градиентная заглушка.
4. Напишите текст статьи в Markdown, используя заголовки `##` и `###`.
5. Проверьте `npm run build` и отправьте Pull Request в `main`.

Подробная инструкция для новичков: [«Как написать первую статью»](src/content/blog/how-to-write.md). Правила участия: [CONTRIBUTING.md](CONTRIBUTING.md).

## 🧱 Технологии

[Astro](https://astro.build), [Tailwind CSS](https://tailwindcss.com), Markdown (Content Collections), GitHub Actions и GitHub Pages.

## 📄 Лицензия

[MIT](LICENSE)
