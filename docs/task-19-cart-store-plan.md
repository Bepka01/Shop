# План: задача 19 — Создать состояние корзины в Zustand

Источник: `docs/fake-store-detailed-task-plan.pdf`, задача 19; общие правила — `docs/fake-store-setup-spec.pdf`.

## Цель

Подготовить единое состояние корзины в Zustand: хранить товары и их количество, поддерживать добавление, изменение количества, удаление и очистку, объединять повторное добавление одного товара и предоставлять общее количество единиц для счётчика в шапке. Состояние корзины не смешивать с данными авторизации.

## Границы задачи

Входит в задачу 19:

- отдельный стор корзины и его публичный API;
- типы для позиции корзины и состояния;
- валидация `productId` и количества;
- селектор общего количества единиц товара.

Не входит (следующие задачи):

- сохранение в `localStorage` через `persist` — задача 20;
- подключение кнопок каталога, страницы товара и счётчика в `Header` — задача 21;
- загрузка сведений о товарах и расчёт сумм на странице корзины — задача 22;
- состояние авторизации и синхронизация с API — задачи 25–27.

## Что такое стор и как он работает (по простому)

Стор — это единое хранилище данных приложения, независимое от какого-то одного компонента. В Zustand он создаётся через `create(...)` и возвращает хук `useCartStore`.

Как этим пользуются компоненты:

```ts
const items = useCartStore((state) => state.items)
const addItem = useCartStore((state) => state.addItem)
const total = useCartStore(selectTotalQuantity)
```

- Функция внутри скобок называется **селектором**: она достаёт из состояния только то, что нужно конкретному компоненту.
- Когда вызывается `set(...)` внутри любого метода стора, Zustand создаёт новое состояние и **сразу перерисовывает все компоненты, подписанные на изменившиеся данные**. Именно это означает criterion «удаление и очистка сразу отражаются во всех частях интерфейса»: не нужно вручную передавать корзину через пропсы или вызывать `forceUpdate`.
- `set((state) => ({ ... }))` получает текущее состояние и возвращает Partial — обновляется только поле `items`, остальные поля (методы) сохраняются.
- Важно не мутировать `state.items` напрямую (`state.items.push(...)` не сработает корректно): всегда возвращаем новый массив через `[...state.items]`, `.map(...)`, `.filter(...)`.

Почему в сторе хранится только `{ productId, quantity }`, а не весь `Product`:

1. В задаче 22 прямо сказано «Получить сведения о товарах по сохранённым ID» — страница корзины сама запросит `title`, `image`, `price` по ID.
2. В задаче 20 требуется «Сохранять только данные, необходимые для восстановления корзины» — хранить всего пару чисел на позицию минимально и безопасно.
3. Формат корзины Fake Store API (`CartType.products`) тоже использует `CartProduct[]` с полями `productId` и `quantity`, поэтому позже не потребуется преобразование при отправке.

Почему пока не трогаем кнопки и шапку:

- В задаче 18 кнопка «Add to bag» в `ProductDetails` и кнопка `+` в `ProductCard` намеренно не подключены — это заложено в задачу 21 («Подключить добавление и debounce синхронизации»).
- Если подключить их уже сейчас, в одном коммите смешаются состояние, UI и отложенная синхронизация, а план требует после каждой задачи оставлять работающий проект отдельным коммитом.
- Сейчас задача 19 готовит «фундамент»: импортировать `useCartStore` и `selectTotalQuantity` можно в любой момент, но делает это задача 21.

## Ветка

PR #16 (`feat/task-18`) ещё не влит в `main`, поэтому ветку брать от `feat/task-18`:

```powershell
git checkout feat/task-18
git pull
git checkout -b feat/task-19
```

После мержа PR #16 в `main` для чистой истории:

```powershell
git fetch origin
git rebase origin/main
```

Не создавать ветку от текущего `main`: в нём нет правок задачи 18 (`ProductDetails`, `BreadCrumbs`, категория в URL).

## Файлы

| Файл                      | Действие | Назначение                                           |
| ------------------------- | -------- | ---------------------------------------------------- |
| `src/stores/cartStore.ts` | создать  | стор `useCartStore` и селекторы                      |
| `src/stores/index.ts`     | создать  | Public API модуля `stores`                           |
| `src/types/cart/cart.ts`  | изменить | экспортировать `CartItem`/использовать `CartProduct` |
| `src/types/index.ts`      | изменить | реэкспорт типа позиции корзины                       |

Текущие типы API-корзины в `src/types/cart/cart.ts`:

```ts
export interface CartProduct {
  productId: number
  quantity: number
}

export interface CartType {
  id: number
  userId: number
  date: string
  products: CartProduct[]
}
```

`CartProduct` уже совпадает с тем, что нужно локальному стору: `productId` и `quantity`. Задача 22 получает сведения о товарах по сохранённым ID, поэтому в сторе не нужно дублировать `title`, `image`, `price` и другие поля `Product`. Рекомендуется использовать `CartProduct` как тип позиции и реэкспортировать его в `src/types/index.ts`:

```ts
export type { CartProduct, CartType } from './cart/cart'
```

Если для читаемости нужен отдельный псевдоним, добавить `export type CartItem = CartProduct` в `src/types/cart/cart.ts` и реэкспортировать `CartItem` вместе с `CartProduct`. Не путать локальный стор с `CartType` — это форма ответа/сохранения Fake Store API.

## Структура стора

`src/stores/cartStore.ts`:

```ts
import { create } from 'zustand'

import type { CartProduct } from '@/types'

interface Props {
  items: CartProduct[]
  addItem: (productId: number, quantity?: number) => void
  setQuantity: (productId: number, quantity: number) => void
  removeItem: (productId: number) => void
  clearCart: () => void
}

const isValidProductId = (value: number): boolean =>
  Number.isInteger(value) && value > 0

const isValidQuantity = (value: number): boolean =>
  Number.isInteger(value) && value > 0

export const selectTotalQuantity = (state: Props): number =>
  state.items.reduce((sum, item) => sum + item.quantity, 0)

export const selectItemQuantity =
  (productId: number) =>
  (state: Props): number =>
    state.items.find((item) => item.productId === productId)?.quantity ?? 0

export const useCartStore = create<Props>((set) => ({
  items: [],

  addItem: (productId, quantity = 1) => {
    if (!isValidProductId(productId) || !isValidQuantity(quantity)) return

    set((state) => {
      const existing = state.items.find((item) => item.productId === productId)
      if (existing) {
        return {
          items: state.items.map((item) =>
            item.productId === productId
              ? { ...item, quantity: item.quantity + quantity }
              : item,
          ),
        }
      }
      return { items: [...state.items, { productId, quantity }] }
    })
  },

  setQuantity: (productId, quantity) => {
    if (!isValidProductId(productId) || !isValidQuantity(quantity)) return

    set((state) => ({
      items: state.items.map((item) =>
        item.productId === productId ? { ...item, quantity } : item,
      ),
    }))
  },

  removeItem: (productId) => {
    if (!isValidProductId(productId)) return

    set((state) => ({
      items: state.items.filter((item) => item.productId !== productId),
    }))
  },

  clearCart: () => set({ items: [] }),
}))
```

Пояснения к реализации:

- `interface Props` соответствует требованию ТЗ называть интерфейс пропсов `Props`; для состояния стора допустимо и `CartState`, но единообразие с остальным кодом важнее.
- `Number.isInteger` отсекает `NaN`, `Infinity`, дробные и строковые значения; проверка `> 0` отсекает ноль и отрицательные числа. Значение `quantity` по умолчанию `1` применяется только когда аргумент не передан; явно переданные `0`, `-1`, `1.5` отклоняются.
- `addItem` при существующем `productId` увеличивает `quantity` на переданное значение и не создаёт вторую позицию; новый товар добавляется в конец массива.
- `setQuantity` задаёт конкретное количество существующей позиции; удаление выполняется отдельно через `removeItem`, чтобы не смешивать «некорректное количество» с «удалить позицию».
- Все обновления возвращают новый массив `items` без мутации предыдущего состояния.
- Верхней границы количества в сторе нет: ограничение `count >= 10` в `src/components/ProductDetails/index.tsx` относится только к UI-степперу.
- Селекторы — чистые функции, их можно импортировать и использовать позже в `Header` и на странице корзины; `selectTotalQuantity` возвращает примитив, поэтому подписка перерисовывается только при изменении суммы.

## Public API

`src/stores/index.ts`:

```ts
export {
  selectItemQuantity,
  selectTotalQuantity,
  useCartStore,
} from './cartStore'
```

Импорт из других модулей только через публичную точку входа:

```ts
import { selectTotalQuantity, useCartStore } from '@/stores'
```

Не импортировать `@/stores/cartStore` напрямую из компонентов и страниц, не создавать общий файл с экспортами всех сторов.

## Пошаговая последовательность выполнения

1. **Создать ветку** от `feat/task-18` (команды см. выше) и убедиться, что `git status` чистый.
2. **Открыть `src/types/index.ts`** и добавить реэкспорт `CartProduct` в строку с типами корзины. Больше в типах ничего менять не нужно: `CartProduct` уже существует в `src/types/cart/cart.ts` с полями `productId: number` и `quantity: number`.
3. **Создать `src/stores/cartStore.ts`** с кодом из раздела «Структура стора». Разбор того, что внутри:
   - `interface Props` — контракт состояния: массив `items` и четыре метода. ТЗ из setup-spec требует интерфейс пропсов называть `Props`; здесь это форма состояния и действий стора (не React-пропсы компонента). Допустимо также назвать `CartState`, главное — не `any`.
   - `isValidProductId` и `isValidQuantity` — две маленькие функции-валидаторы: число должно быть целым (`Number.isInteger`) и строго больше нуля. Это автоматически отсекает `0`, `-3`, `1.5`, `NaN`, `Infinity`.
   - `selectTotalQuantity` — суммирует `quantity` всех позиций, а не считает длину массива. Именно это нужно для счётчика «Bag · N» в шапке.
   - `selectItemQuantity(productId)` — возвращает количество конкретного товара или `0`, если его нет. Пригодится для кнопок каталога/товара в задаче 21.
   - `useCartStore = create<Props>((set) => ({ ... }))` — сам стор. Начальное состояние `items: []`.
   - `addItem(productId, quantity = 1)`: если аргументы невалидны — сразу `return`, состояние не меняется. Иначе ищем позицию с таким `productId`: если найдена, увеличиваем её `quantity` на переданное значение через `.map(...)`; если нет, добавляем новый объект через `[...state.items, { productId, quantity }]`.
   - `setQuantity(productId, quantity)`: валидируем, затем через `.map(...)` заменяем `quantity` у нужной позиции. Некорректное количество игнорируется, а не превращается в удаление.
   - `removeItem(productId)`: через `.filter(...)` убираем позицию с этим ID.
   - `clearCart()`: `set({ items: [] })`.
4. **Создать `src/stores/index.ts`** с реэкспортом из `./cartStore` (Public API по разделу 4 setup-spec).
5. **Ничего не подключать в `Header`, `ProductDetails`, `ProductCard`, `Cart`** — это следующих задач.
6. **Проверить логику вручную** (тестов в проекте нет) и прогнать 4 команды проверок из раздела «Проверки перед завершением».

### Примеры переходов состояния

| Действие                                                                    | `items` до                                                        | `items` после                                                     | `selectTotalQuantity` |
| --------------------------------------------------------------------------- | ----------------------------------------------------------------- | ----------------------------------------------------------------- | --------------------- |
| `addItem(5)`                                                                | `[]`                                                              | `[{ productId: 5, quantity: 1 }]`                                 | `1`                   |
| `addItem(5, 2)`                                                             | `[{ productId: 5, quantity: 1 }]`                                 | `[{ productId: 5, quantity: 3 }]`                                 | `3`                   |
| `addItem(7)`                                                                | `[{ productId: 5, quantity: 3 }]`                                 | `[{ productId: 5, quantity: 3 }, { productId: 7, quantity: 1 }]`  | `4`                   |
| `setQuantity(5, 10)`                                                        | `[{ productId: 5, quantity: 3 }, { productId: 7, quantity: 1 }]`  | `[{ productId: 5, quantity: 10 }, { productId: 7, quantity: 1 }]` | `11`                  |
| `addItem(5, 0)`, `addItem(5, -1)`, `addItem(5, 1.5)`, `setQuantity(5, 2.5)` | без изменений                                                     | без изменений                                                     | без изменений         |
| `removeItem(5)`                                                             | `[{ productId: 5, quantity: 10 }, { productId: 7, quantity: 1 }]` | `[{ productId: 7, quantity: 1 }]`                                 | `1`                   |
| `clearCart()`                                                               | `[{ productId: 7, quantity: 1 }]`                                 | `[]`                                                              | `0`                   |

Как вручную проверить без тестов: временно в любом компоненте (или в `App.tsx`) подписаться на стор и вызвать методы из таблицы, наблюдая `items` и счётчик в интерфейсе/консоли, затем убрать временный код перед коммитом. Альтернатива — проверять по коду по таблице критериев выше и дождаться подключения UI в задаче 21, где поведение станет видимым сразу.

## Проверка критериев готовности

| Критерий из ТЗ                                                 | Как проверить                                                                                                                                                                                       |
| -------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Повторное добавление увеличивает количество                    | `addItem(1)` дважды → одна позиция `{ productId: 1, quantity: 2 }`                                                                                                                                  |
| Одна позиция не появляется несколько раз                       | `items.filter(i => i.productId === 1).length === 1` после серии `addItem(1)`                                                                                                                        |
| Нулевое, отрицательное или дробное количество не сохраняется   | `addItem(1, 0)`, `addItem(1, -2)`, `addItem(1, 1.5)`, `setQuantity(1, 0)`, `setQuantity(1, -1)`, `setQuantity(1, 2.5)` не меняют `items`; также `productId <= 0` и дробный `productId` игнорируются |
| Удаление и очистка сразу отражаются во всех частях интерфейса  | `removeItem` убирает только нужную позицию, `clearCart` делает `items: []`, `selectTotalQuantity` возвращает `0`; подписчики `useCartStore` получают новое состояние синхронно                      |
| Счётчик показывает сумму количества, а не число разных позиций | при `{ productId: 1, quantity: 3 }` и `{ productId: 2, quantity: 2 }` `selectTotalQuantity` возвращает `5`, а не `2`                                                                                |

## Проверки перед завершением

Выполнить из корня проекта:

```powershell
npm run typecheck
npm run lint
npm run format:check
npm run build
```

Дополнительно соблюдать общие требования ТЗ:

- `strict: true`, без `any`;
- файлы не больше 150 строк TS/TSX без пустых строк и комментариев (`max-lines` в ESLint);
- импорты отсортированы (`simple-import-sort`), форматирование Prettier;
- автоматические тесты в объём работ не входят, поэтому проверка выполняется вручную по таблице критериев.
