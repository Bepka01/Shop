# Task 17 review — поиск, debounce, сортировка

Проверено по `docs/fake-store-detailed-task-plan.pdf` (задача 17).

## Соответствует ТЗ

- Поиск по названию без учёта регистра: `src/components/Products/index.tsx` (`trim().toLowerCase()`, `includes` по `title`).
- Debounce 300 мс после последнего ввода: `src/hooks/useDebounce.ts` + `src/pages/Catalog/index.tsx` (`useDebounce(searchQuery, 300)`).
- Ввод отображается сразу, фильтрация — после паузы: сырой `searchQuery` в `Header/Input`, в фильтр идёт `debouncedSearchQuery` (`src/components/Layout/index.tsx`, `src/components/Header/index.tsx`).
- Сортировка по цене asc/desc и возврат в исходный порядок: `src/components/CatalogSort/index.tsx` (`default -> price-asc -> price-desc -> default`), применение в `src/components/Products/index.tsx`.
- Поиск/категория/сортировка объединены: категория задаёт источник (`getProducts` / `getProductsByCategory`), поиск и сортировка применяются к результату.
- Исходные данные не мутируются: `[...filteredItems].sort(...)`.
- Сортировка цены на клиенте.
- Сброс фильтров возвращает поиск/категорию/порядок в исходное состояние: `handleResetFilters` в `src/pages/Catalog/index.tsx`; кнопка сброса также показывается в no-results состоянии (`src/components/Products/index.tsx`).
- i18n-ключи для сортировки/сброса/no-results добавлены в `src/i18n/locales/en.json` и `src/i18n/locales/ru.json` (mojibake fallback’и убраны).
- Пустой результат после фильтрации показывается через `EmptyState` + текст `catalog.noResults` и действие сброса.

## Осталось / на проверку вручную

- Подтвердить руками в UI: ввод не «прыгает»; результаты меняются через ~300 мс; поиск работает внутри выбранной категории; сортировка применяется к найденным товарам; сброс возвращает исходный список/порядок; длинные названия/цены не ломают layout.
- Уточнить ожидаемое поведение глобального поиска: строка поиска хранится в `Layout` (общая для шапки), а кнопка сброса есть на странице каталога. Это не конфликтует с ТЗ-17, но поведение при уходе/возврате со страницы стоит подтвердить.

## Проверки

- `npm run -s typecheck` — OK
- `npm run -s lint` — OK
