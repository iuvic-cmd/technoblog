<!--
  НАПОМИНАНИЕ ВЛАДЕЛЬЦУ РЕПОЗИТОРИЯ:
  заполните Topics на главной странице репозитория (шестерёнка ⚙ рядом с About):
  astro, blog, tailwindcss, open-source, markdown
-->

<p align="center">
  <img src="https://placehold.co/1200x300/0D1117/58A6FF?text=%3C%2Ftechnoblog%3E&font=montserrat" alt="Баннер technoblog" width="100%">
</p>

<h1 align="center">technoblog</h1>

<p align="center">Открытый блог о технологиях. Пишем вместе, каждая статья — pull request.</p>

<p align="center">
  <a href="https://astro.build"><img src="https://img.shields.io/badge/Astro-FF5D01?logo=astro&logoColor=white" alt="Astro"></a>
  <a href="https://tailwindcss.com"><img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white" alt="Tailwind CSS"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-blue.svg" alt="License: MIT"></a>
  <a href="CONTRIBUTING.md"><img src="https://img.shields.io/badge/PRs-welcome-brightgreen.svg" alt="PRs Welcome"></a>
  <a href="https://github.com/iuvic-cmd/technoblog/stargazers"><img src="https://img.shields.io/github/stars/iuvic-cmd/technoblog?style=social" alt="GitHub stars"></a>
</p>

**technoblog** — статический сайт-блог, где статьи хранятся в Markdown, а сайт собирается автоматически. Мы верим, что лучшие материалы рождаются в обсуждении, поэтому репозиторий открыт для предложений.

🌐 **Живой сайт:** https://iuvic-cmd.github.io/technoblog/

<p align="center">
  <img src="public/images/screenshot.jpg" alt="Скриншот сайта: главная страница и блок «Как это работает»" width="560">
</p>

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
2. Создайте файл `.md` в папке [`src/content/blog/`](src/content/blog) (имя латиницей, например `my-topic.md`).
3. Начните файл с frontmatter:

   ```yaml
   ---
   title: "Название статьи"
   description: "Краткое описание: оно показывается в карточке (2 строки)"
   pubDate: 2026-12-13
   author: "ваш-ник-на-github"
   tags: ["тег1", "тег2"]
   image: "images/cover.png"   # необязательно
   ---
   ```

   - Дату пишите в формате `ГГГГ-ММ-ДД`. Без неё в карточке будет «Без даты».
   - `image` — необязательная обложка (файл лежит в `public/`, путь без ведущего `/`). Если её нет, сайт сам нарисует градиент по названию статьи.
   - В `author` указывайте свой логин на GitHub: тогда под статьёй появятся ваш аватар и ссылка на профиль.
4. Напишите текст статьи в Markdown, используя заголовки `##` и `###`.
5. Проверьте `npm run build` и отправьте Pull Request в `main`.

Подробная инструкция для новичков: [«Как написать первую статью»](src/content/blog/how-to-write.md). Правила участия: [CONTRIBUTING.md](CONTRIBUTING.md).

## 🧱 Технологии

[Astro](https://astro.build), [Tailwind CSS](https://tailwindcss.com), Markdown (Content Collections), GitHub Actions и GitHub Pages.

## 📄 Лицензия

[MIT](LICENSE)
