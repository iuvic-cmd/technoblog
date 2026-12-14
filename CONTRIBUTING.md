# Как участвовать

## Предложить статью

1. Сделайте [форк репозитория](https://github.com/iuvic-cmd/technoblog/fork).
2. Создайте ветку: `git checkout -b article/my-topic`.
3. Добавьте `.md`-файл в `src/content/blog/` (имя латиницей: `my-topic.md`).
4. Заполните frontmatter: `title`, `description`, `pubDate`, `author`, `tags`, при желании `cover`.
5. Проверьте локально: `npm run dev` и `npm run build`. Подробности: [«Как написать первую статью»](https://iuvic-cmd.github.io/technoblog/blog/how-to-write).
6. Отправьте pull request в `main`.

Изображения кладите в `public/`. Обложку указывайте без ведущего `/`, а в тексте статьи — с префиксом: `![Описание](/technoblog/images/pic.png)`.

Есть только идея? Создайте [issue по шаблону](https://github.com/iuvic-cmd/technoblog/issues/new?template=article.md).

## Правила общения

- Будьте вежливы и критикуйте текст и код, а не людей.
- Указывайте источники и не публикуйте чужие материалы без разрешения.
- Без рекламы и спама.

## Как улучшить код

Опишите проблему в issue, сделайте ветку `fix/...` или `feat/...`, убедитесь, что `npm run build` проходит, и откройте PR с описанием изменений.
