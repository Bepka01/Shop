# Ревью задачи 20 — сохранение корзины в браузере

Проверено по `docs/fake-store-detailed-task-plan.pdf` (задача 20).

## Требования задачи 20

**Цель:** сохранять покупки между открытиями приложения.

**Необходимо:**

- Подключить сохранение корзины через Zustand persist.
- Восстанавливать её после перезагрузки.
- Проверять восстановленные данные.
- Корректно обрабатывать повреждённое содержимое хранилища.
- Сохранять только данные, необходимые для восстановления корзины.

**Критерии готовности:**

- После перезагрузки состав и количество сохраняются.
- Удалённые позиции не возвращаются.
- Повреждённые данные не вызывают падение.
- Вход и выход сами по себе не очищают корзину.
- Не сохраняются временные состояния загрузки и сообщений.

## Текущее состояние

Изменения внесены в `src/stores/cartStore.ts` (74 строки) и `src/components/ProductDetails/index.tsx`.

### Что сделано верно

- `persist` из `zustand/middleware` подключён (`src/stores/cartStore.ts:2,28-29`), ключ `cart-store`, используется `localStorage` по умолчанию: состав и количество сохраняются после перезагрузки, удалённые позиции не возвращаются.
- `partialize: (state) => ({ items: state.items })` (`src/stores/cartStore.ts:72`): в хранилище попадают только `items`, без экшенов и временных состояний загрузки/сообщений.
- Состояние корзины не смешано с авторизацией; вход и выход корзину не очищают.
- Невалидные `productId` и `quantity` (нулевые, отрицательные, дробные) отбрасываются в `addItem` и `setQuantity` (`src/stores/cartStore.ts:14-18,33-34,53-54`).
- Файл <= 150 строк, без `any`; `typecheck` и `lint` проходят.

### Что нужно исправить

**1. Нет проверки восстановленных данных — повреждённое хранилище может уронить приложение**

В опциях `persist` (`src/stores/cartStore.ts:72`) заданы только `name` и `partialize`, без `merge` или валидации. Zustand при загрузке делает поверхностное слияние сохранённого `state` с начальным состоянием:

- битый JSON `persist` перехватывает сам (приложение не упадёт, корзина будет пустой);
- но валидный JSON с некорректной структурой (`{"state":{"items":null}}`, `{"state":{"items":"bad"}}`, `{"state":{"items":[{"productId":"1","quantity":-3}]}}`) попадёт в стор без проверки.

Тогда `selectTotalQuantity` (`src/stores/cartStore.ts:20-21`) вызовет `.reduce` не на массиве, а `Header` (`src/components/Header/index.tsx:27`) подписан на этот селектор — страница упадёт при открытии. Это нарушает пункты «Проверять восстановленные данные» и «Повреждённые данные не вызывают падение».

**2. `format:check` не проходит**

В `src/components/ProductDetails/index.tsx:160` лишний пробел перед закрывающим `</div>`:

```
      </div>
```

должно быть:

```
    </div>
```

## Как исправить

### Шаг 1. Добавить валидацию и дедупликацию при восстановлении

В `src/stores/cartStore.ts` расширить опции `persist`:

```ts
const normalizeItems = (value: unknown): CartProduct[] => {
  if (!Array.isArray(value)) return []

  const seen = new Set<number>()
  const items: CartProduct[] = []

  for (const item of value) {
    if (typeof item !== 'object' || item === null) continue

    const { productId, quantity } = item as Record<string, unknown>
    if (
      typeof productId !== 'number' ||
      typeof quantity !== 'number' ||
      !isValidProductId(productId) ||
      !isValidQuantity(quantity) ||
      seen.has(productId)
    ) {
      continue
    }

    seen.add(productId)
    items.push({ productId, quantity })
  }

  return items
}
```

И в `persist(...)` вместо текущей строки опций (`src/stores/cartStore.ts:72`):

```ts
    {
      name: 'cart-store',
      partialize: (state) => ({ items: state.items }),
      merge: (persisted, current) => ({
        ...current,
        items: normalizeItems(
          (persisted as { state?: { items?: unknown } } | undefined)?.state
            ?.items,
        ),
      }),
    },
```

Что это даёт:

- `items` всегда корректный массив `CartProduct[]` — `selectTotalQuantity` не упадёт;
- отбрасываются элементы с невалидными `productId`/`quantity` и дубли по `productId`;
- при повреждённом или отсутствующем `state.items` корзина восстанавливается пустой;
- в `localStorage` по-прежнему сохраняются только `items`.

### Шаг 2. Исправить форматирование

Исправить отступ в `src/components/ProductDetails/index.tsx:160` (или выполнить `npx prettier --write src/components/ProductDetails/index.tsx`).

### Шаг 3. Проверить

Команды:

```bash
npm run typecheck
npm run lint
npm run format:check
npm run build
```

Ручная проверка в браузере (`localStorage`, ключ `cart-store`):

1. Добавить товары, перезагрузить страницу — состав и количество сохранились, счётчик в шапке показывает сумму количества.
2. Удалить позицию / очистить корзину, перезагрузить — удалённые позиции не вернулись.
3. Подставить в `localStorage['cart-store']` битый JSON, затем `{"state":{"items":null}}`, затем `{"state":{"items":[{"productId":"1","quantity":-3},{"productId":1,"quantity":2},{"productId":1,"quantity":3}]}}` и перезагрузить — приложение не падает, в корзине только валидные уникальные позиции с положительным целым количеством.
4. Проверить, что в хранилище нет функций, флагов загрузки и сообщений (только `state.items` и `version`).

## Итог

После шагов 1–2 задача 20 соответствует всем требованиям и критериям готовности. До исправления остаются два блокатора: отсутствие валидации восстановленных данных и ошибка `format:check`.
