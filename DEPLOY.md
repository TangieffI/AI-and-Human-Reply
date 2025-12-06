# Инструкция по деплою

## Вариант 1: Vercel (Рекомендуется - самый простой)

### Шаги:
1. Зайдите на [vercel.com](https://vercel.com) и зарегистрируйтесь (можно через GitHub)
2. Нажмите "Add New Project"
3. Подключите ваш GitHub репозиторий (или загрузите проект напрямую)
4. Vercel автоматически определит Vite проект
5. Нажмите "Deploy"
6. Через 1-2 минуты получите публичную ссылку вида: `https://your-project.vercel.app`

### Преимущества:
- ✅ Бесплатно
- ✅ Автоматический деплой при каждом push в GitHub
- ✅ HTTPS по умолчанию
- ✅ Быстрая работа
- ✅ Можно настроить свой домен

---

## Вариант 2: Netlify

### Шаги:
1. Зайдите на [netlify.com](https://netlify.com) и зарегистрируйтесь
2. Нажмите "Add new site" → "Import an existing project"
3. Подключите GitHub репозиторий
4. Настройки:
   - Build command: `npm run build`
   - Publish directory: `dist`
5. Нажмите "Deploy site"
6. Получите ссылку вида: `https://your-project.netlify.app`

---

## Вариант 3: GitHub Pages (через GitHub Actions)

Если проект уже на GitHub, можно использовать GitHub Pages.

### Шаги:
1. Создайте файл `.github/workflows/deploy.yml` (см. ниже)
2. Зайдите в Settings → Pages вашего репозитория
3. Выберите source: "GitHub Actions"
4. После каждого push будет автоматический деплой

---

## Вариант 4: Cloudflare Pages

1. Зайдите на [pages.cloudflare.com](https://pages.cloudflare.com)
2. Подключите GitHub репозиторий
3. Настройки:
   - Build command: `npm run build`
   - Build output directory: `dist`
4. Деплой автоматический

---

## Перед деплоем:

1. Убедитесь, что проект собирается:
   ```bash
   npm run build
   ```

2. Проверьте локально:
   ```bash
   npm run preview
   ```

3. (Опционально) Добавьте файл `.gitignore` если его нет

---

## После деплоя:

Получите публичную ссылку и можете делиться ею в Telegram канале!

Пример: `https://ai-or-human-guesser.vercel.app`

