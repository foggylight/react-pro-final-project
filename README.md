# React Pro: Итоговый проект

### Запуск проекта локально:

- `npm i` - установка зависимостей
- `npm run start` - запуск проекта

## 1. Архитектура и структура
### Структура проекта

```
src/
├─ app/
│  ├─ App.tsx                 # корневой компонент
│  ├─ index.ts
│  ├─ app.module.css
│  ├─ routing/                # роутинг приложения
│  │  ├─ router.tsx
│  │  └─ index.ts
│  └─ styles/                 # глобальные стили
│     ├─ normalize.css
│     └─ styles.css
│
├─ pages/                     # страницы
│  ├─ HomePage/
│  ├─ ProductPage/            # страница товара
│  ├─ CartPage/               # корзина
│  ├─ FavoritesPage/          # избранное
│  ├─ ProfilePage/            # профиль
│  ├─ SignInPage/             # страница авторизации
│  ├─ SignUpPage/             # страница регистрации
│  └─ NotFoundPage/
│
├─ widgets/                   # крупные составные блоки UI
│  ├─ Header/
│  ├─ Footer/
│  ├─ CardList/               # список товаров
│  ├─ ReviewList/             # отзывы о товаре
│  ├─ SignInForm/             # форма авторизации
│  └─ SignUpForm/             # форма регистрации
│
├─ features/                  # блоки с бизнес-логикой
│  ├─ Card/                   # карточка товара
│  ├─ ProductLikeButton/      # кнопка добавления в избранное
│  ├─ Search/                 # поиск
│  ├─ Sort/                   # сортировка
│  ├─ ProfileEditForm/        # форма редактирования данных профиля
│  └─ ProfilePasswordForm/    # форма редактирования пароля
│
├─ shared/                    # переиспользуемые части приложения
│  ├─ api/                    # api для получения товаров и авторизации/регистрации
│  ├─ assets/                 # icons/, images/
│  ├─ hooks/                  # общие хуки
│  ├─ store/                  # Redux Toolkit
│  │  ├─ api/                 # RTK Query эндпоинты
│  │  ├─ slices/              # cart, products, user
│  │  ├─ reducers/            # redux reducers
│  │  ├─ hooks/               # получение и обработка данных о товаре
│  │  └─ HOCs/                # обертки для получения данных и навигации
│  ├─ types/                  # общие типы
│  ├─ ui/                     # базовые UI-компоненты
│  └─ utils/                  # общие утилиты
│
├─ custom.d.ts
└─ index.tsx
```
### Что сделано
1. Настроены FSD-алиасы:
    * исправлен tsconfig.json
    * добавлен eslint-import-resolver-typescript
    * заменены длинные относительные пути на алиасы,
2. Унифицированы UI-слой:
    * вынесены Input, Loader, SubmitButton
    * убран Spinner (нигде не использовался).
3. Объеденены CartCounter и ProductCartCounter:
    * новый API через props: count, isAddingAvailable?, onChange(validCount),
    * бизнес-логика теперь в Card, CartItem, ProductPage.
4. Card, Search, Sort перенесены в features.
5. LikeButton разведен по слоям:
    * в shared чисто презентационный,
    * бизнес-логика в features/ProductLikeButton,
    * в пропсах передается вместо product теперь productId и likes.
6. Уменьшен лишний проп-проброс:
    * ReviewList теперь принимает productName и reviews, а не весь product.
    * в CartPage убрала проброс пропсов в CartList и CartAmount, теперь CartList и CartAmount сами достают products из селектора cartSelectors.
7. Формы ProfileEditForm и  ProfilePasswordForm вынесены из ProfilePage в features.

## 2. Оптимизация рендеров
### Что сделано
1. Компоненты, которые используются в списках обернуты в React.memo:
Card, CardList, CartList, CartItem, CartCounter, CartAmount.
2. Добавлены useCallback для колбэков, передаваемых в дочерние компоненты:
    * в Card: изменение количества и добавление в корзину,
    * в CartItem: удаление и изменение количества,
    * в Sort: обработчик изменения сортировки,
    * в CartAmount: оформление заказа.
3. Добавлены useMemo для вычислений:
    * в CartAmount: цены (allPrice, allDiscount, totalPrice) и сборка заказа (order),
    * в useProducts: мемоизация фильтра избранного на странице /favorites.

## 3. React.Portal для модалок
### Что сделано
1. Добавлена кнопка открытия модального окна (смотреть страницу /demo - DemoPage):
    * Modal добавляется в #modal-root через createPortal,
    * Модальное окно закрывается по клику на крестик и по клику на оверлей,
		* При открытии фокус стоит на крестике, после закрытия фокус возвращается на триггер.

## 4. useRef — реальное применение
### Что сделано
1. Есть автофокус с useRef для кнопок открытия и закрытия модального окна.
2. На страницу DemoPage добавлен счетчик кликов по кнопке открытия модалки.

## 5. Собственные сборки
### Что сделано
1. Добавлена сборка с помощью vite и swc

#### Сравнение скорости сборок:

webpack - `11.115s`

vite - `3.578s`

Замеры проводились через команду `time npm run build` и `time npm run build:vite`

#### Сравнение output-size:

webpack
```
992K    dist/static
```
vite
```
dist/vite/index.html                   0.41 kB
dist/vite/assets/index-DygCwFlb.css   40.23 kB
dist/vite/assets/index-BL5-2op3.js   662.53 kB
```
Команды для сравнения
`npx webpack --config webpack/webpack.config.js --env env=prod --mode production && du -sh dist/static`
и
`npx vite build --config vite.build.config.ts && du -sh dist/vite/assets`


## 6. Применение React 19 Hooks
### Что сделано
1. Добавлена обработка сабмита формы добавления отзыва с применением useActionState.

## Ключевые фичи
### Модалка через Portal
Фокус на кнопке закрытия модалки:

![Modal Portal](./src/shared/assets/images/Modal.png "Modal")

Счетчик кликов по триггеру модалки на useRef и фокус на кнопке открытия модалки:

![Modal + useRef demo](./src/shared/assets/images/Modal+useRef.png "Modal + useRef")

### Форма с useActionState

![useActionState demo](./src/shared/assets/images/useActionState.gif "useActionState")

Происходит имитация отправки на сервер, в это время по isPending меняется текст в кнопке.
