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

## 6. Применение React 19 Hooks
### Что сделано
1. Добавлена обработка сабмита формы добавления отзыва с применением useActionState.
