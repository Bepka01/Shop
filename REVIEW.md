# Ревью ветки `feat/task-15`

## Оставлено без изменений по решению автора

### Hardcoded текст `EVERYDAY`

`src/components/CatalogBanner/index.tsx` содержит видимый текст `EVERYDAY` без i18n.
Пункт намеренно не исправлен: если это брендовый static-текст, его можно оставить.

### Кнопка сортировки ничего не делает

`src/components/CatalogSort/index.tsx` рендерит `<button>` без `onClick`, состояния,
меню или `disabled`. Пункт намеренно не исправлен.

## Исправлено

### Конфликт merge в `Categories`

Разрешены конфликты в:

- `src/components/Сategories/index.tsx`
- `src/components/Сategories/style.module.scss`

Сохранена интерактивная версия `Categories` из `feat/task-15`, перенесены `flex-wrap`,
нижний отступ и безопасный fallback перевода категории из `main`.

### Активное состояние категории

Добавлен стиль `.active` для выбранной категории и кнопки «All products» через токены
`--accent`/`--on-accent`. Добав hover по `--accent`.

### Выбор категории подключён

`src/pages/Catalog/index.tsx` хранит `selectedCategory` через `useState` и передаёт его
в `Categories` и `Products`. `src/components/Products/index.tsx` запрашивает товары
через `getProductsByCategory(selectedCategory)` или `getProducts()` для всех товаров.

### CTA баннера

Кнопка «Explore the collection» теперь прокручивает страницу к списку товаров
(`#catalog-products`).

### Overflow списка категорий

Восстановлены `flex-wrap`, нижний отступ и `min-width: 0`, чтобы категории не вылезали
за контейнер на узких экранах.

## Проверки

Выполнено после исправлений:

- `npm run typecheck` — успешно;
- `npm run lint` — успешно;
- `npm run format:check` — успешно;
- `npm run build` — успешно.

Тестов в проекте нет, поэтому запуск тестов не заявлен.
