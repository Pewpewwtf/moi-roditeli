# 📂 Структура проекта "Мои Родители"

## Все файлы для загрузки на GitHub:

```
moi-roditeli/
├── public/
│   ├── manifest.json
│   ├── service-worker.js
│   └── icons/
│       ├── icon-72x72.png
│       ├── icon-96x96.png
│       ├── icon-128x128.png
│       ├── icon-144x144.png
│       ├── icon-152x152.png
│       ├── icon-192x192.png
│       ├── icon-384x384.png
│       └── icon-512x512.png
│
├── src/
│   ├── App.tsx
│   ├── main.tsx (если есть)
│   ├── components/
│   │   ├── ChildDashboard.tsx
│   │   ├── HealthCalendar.tsx
│   │   ├── MedicationCard.tsx
│   │   ├── MedicationForm.tsx
│   │   ├── MoodSelectionModal.tsx
│   │   ├── ParentDashboard.tsx
│   │   ├── RoleSelection.tsx
│   │   ├── SOSButton.tsx
│   │   ├── figma/
│   │   │   └── ImageWithFallback.tsx
│   │   └── ui/
│   │       └── (все файлы из папки ui/)
│   └── styles/
│       └── globals.css
│
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── DEPLOY.md
└── PROJECT_STRUCTURE.md (этот файл)
```

## ⚠️ ВАЖНО: Обязательные файлы для деплоя

### 1. Проверьте наличие package.json

Если файла нет, создайте его с таким содержимым:

```json
{
  "name": "moi-roditeli",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "lucide-react": "latest",
    "date-fns": "latest",
    "sonner": "^2.0.3"
  },
  "devDependencies": {
    "@types/react": "^18.3.1",
    "@types/react-dom": "^18.3.0",
    "@vitejs/plugin-react": "^4.2.1",
    "typescript": "^5.3.3",
    "vite": "^5.1.0",
    "tailwindcss": "^4.0.0"
  }
}
```

### 2. Проверьте наличие vite.config.ts

```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
})
```

### 3. Проверьте наличие tsconfig.json

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true
  },
  "include": ["src"],
  "references": [{ "path": "./tsconfig.node.json" }]
}
```

## 📤 Загрузка на GitHub

### Вариант А: Через веб-интерфейс (проще)

1. Создайте папку на компьютере: `moi-roditeli`
2. Скопируйте туда ВСЕ файлы (сохраняя структуру папок)
3. Зайдите на https://github.com
4. Создайте новый репозиторий
5. Перетащите всю папку `moi-roditeli` в браузер

### Вариант Б: Через Git (если знакомы с консолью)

```bash
cd путь/к/папке/moi-roditeli
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/ваш-username/moi-roditeli.git
git push -u origin main
```

## ✅ Чеклист перед загрузкой

- [ ] Есть папка `public/` с manifest.json и иконками
- [ ] Есть папка `src/` с App.tsx и компонентами
- [ ] Есть index.html в корне
- [ ] Есть package.json
- [ ] Есть vite.config.ts
- [ ] Есть tsconfig.json
- [ ] Структура папок совпадает с указанной выше

## 🎯 После загрузки на GitHub

Переходите к Vercel:
1. https://vercel.com → Sign up with GitHub
2. Import Repository → выберите `moi-roditeli`
3. Framework: Vite
4. Deploy!

Готово! 🚀
