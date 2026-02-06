# Создание публичного репозитория Tilts Integration на GitHub

Проект готов к push. Следуйте одному из вариантов ниже.

---

## Вариант A: Создать репозиторий на GitHub, затем push

1. **Создайте репозиторий на GitHub**
   - Перейдите на [https://github.com/new](https://github.com/new)
   - **Repository name:** `tilts-integration` (или `tilts_integration`)
   - **Description:** `Tilts Integration — сайт компании (Next.js)`
   - Выберите **Public**
   - **Не** отмечайте "Add a README" и "Add .gitignore" (они уже есть)
   - Нажмите **Create repository**

2. **Добавьте remote и выполните push** (замените `YOUR_USERNAME` на ваш GitHub username):

   ```powershell
   cd c:\Users\Arteo\tilts-integration
   git remote add origin https://github.com/YOUR_USERNAME/tilts-integration.git
   git push -u origin main
   ```

   Если используете SSH:

   ```powershell
   git remote add origin git@github.com:YOUR_USERNAME/tilts-integration.git
   git push -u origin main
   ```

---

## Вариант B: GitHub CLI

1. Установите GitHub CLI: [https://cli.github.com/](https://cli.github.com/)
2. Войдите: `gh auth login`
3. Создайте репозиторий и выполните push:

   ```powershell
   cd c:\Users\Arteo\tilts-integration
   gh repo create tilts-integration --public --source=. --remote=origin --push
   ```

---

## Опционально: настройка Git identity

```powershell
git config user.name "Your Name"
git config user.email "your.email@example.com"
```

Без `--global` — только для этого репозитория. С `--global` — для всех репозиториев.
