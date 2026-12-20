# Реестр требований (MVP)

Документ фиксирует актуальные требования в структурированном виде (ID + формулировка + статус).
Изменения требований в проекте должны сопровождаться обновлением этого реестра и синхронизацией `concept.md`, `architecture.md`, `technical-design.md`.

Все требования реестра имеют статус `ACTIVE`, если явно не указано иное.

## Учет реализации
Реестр разделяет два вида статуса:
- `Статус требования` показывает актуальность требования для продукта: по умолчанию `ACTIVE`.
- `Статус реализации` показывает, что найдено в текущем коде и тестах.

Статусы реализации:
- `IMPLEMENTED` — требование реализовано в коде; для критичного поведения есть тест или явная ссылка на источник реализации.
- `PARTIAL` — реализована только часть требования или нет достаточного покрытия для полного утверждения.
- `NOT_IMPLEMENTED` — в коде и тестах не найдено реализации, либо текущая реализация противоречит требованию.
- `UNKNOWN` — требование продуктового/качественного характера не удалось надежно подтвердить по коду и тестам.

Требования, не перечисленные в матрице ниже, считаются `UNKNOWN` до отдельной проверки.

### Матрица реализации
| Статус | Требования | Доказательства |
| --- | --- | --- |
| IMPLEMENTED | `REQ-PLAT-001`, `REQ-TECH-001` | React + TypeScript + Vite приложение: `package.json`, `src/main.tsx`, `src/app/App.tsx`. |
| IMPLEMENTED | `REQ-TECH-002` | `package.json` содержит `engines` для Node `>=24.14.0` и npm `>=11.11.0`. |
| IMPLEMENTED | `REQ-TECH-003` | `package.json` содержит `lint` и `build`; актуальная проверка выполняется командами `npm run lint` и `npm run build`. |
| IMPLEMENTED | `REQ-TECH-004` | Политика синхронизации требований описана в `docs/requirements-change-policy.md`; текущий реестр содержит матрицу реализации. |
| IMPLEMENTED | `REQ-TECH-005`, `REQ-TECH-006`, `REQ-TECH-007` | `package.json` scripts `orth:build`, `orth:validate`, `orth:program`, `orth:samples`; `scripts/orthography/*`; `src/domains/learning/generators/orthography.ts`; `src/tests/unit/learning.test.ts`. |
| IMPLEMENTED | `REQ-INPUT-001` | `src/features/build/BuildScreen.tsx`: `KeyboardControls` для `WASD`, удержание ПКМ для обзора, ЛКМ по выбранному слоту. |
| IMPLEMENTED | `REQ-INPUT-002`, `REQ-INPUT-003` | `src/features/build/VirtualJoystick.tsx` показывает touch-control только при `(pointer: coarse)`; `src/features/build/touchInput.ts` — общий mutable-флаг движения для touch-контролов. |
| IMPLEMENTED | `REQ-INPUT-007`, `REQ-INPUT-008` | `src/features/build/VirtualJoystick.tsx` (джойстик задает `touchInput.movement`), `src/features/build/BuildScreen.tsx` (touch-свайп вращает камеру), `src/tests/unit/touchInput.test.ts`, `src/tests/e2e/tablet-touch.spec.ts`. |
| IMPLEMENTED | `REQ-INPUT-009`, `REQ-INPUT-010`, `REQ-INPUT-011` | `src/features/build/BuildScreen.tsx` (`performSlotAction` по короткому тапу, `toggleFly`, `toggleInventory`), `src/features/build/VirtualJoystick.tsx` (кнопки прыжок/полет/вверх-вниз/инвентарь), `src/tests/e2e/tablet-touch.spec.ts`. |
| IMPLEMENTED | `REQ-INPUT-004`, `REQ-INPUT-005` | `src/features/build/BuildScreen.tsx`: pause/release на blur/visibility/pointer outside; `E`/`Esc` открывают и закрывают полный инвентарь с паузой управления. |
| IMPLEMENTED | `REQ-LEARN-001`, `REQ-LEARN-002`, `REQ-LEARN-003`, `REQ-LEARN-004` | `src/domains/learning/service.ts`, `src/features/lesson/LessonScreen.tsx`, `src/tests/unit/learning.test.ts`, `src/tests/component/lesson.test.tsx`. |
| IMPLEMENTED | `REQ-LEARN-005`, `REQ-LEARN-006`, `REQ-LEARN-007`, `REQ-LEARN-008` | `src/content/learning/orthography-1.v1.json`, `src/domains/learning/generators/orthography.ts`, `src/tests/unit/learning.test.ts`. |
| IMPLEMENTED | `REQ-LEARN-009`, `REQ-LEARN-010`, `REQ-LEARN-011`, `REQ-LEARN-012`, `REQ-LEARN-013` | `src/features/lesson/LessonScreen.tsx`, `src/tests/component/lesson.test.tsx`, `src/tests/e2e/app-smoke.spec.ts`. |
| IMPLEMENTED | `REQ-ECO-001`, `REQ-ECO-002` | `src/shared/ui/CurrencyBadge.tsx`, `src/theme/resourcePacks.ts`, `src/app/store.ts`, `src/features/shop/ShopScreen.tsx`, `src/features/eggs/EggsScreen.tsx`, `src/tests/component/shop.test.tsx`, `src/tests/component/eggs.test.tsx`. |
| IMPLEMENTED | `REQ-ECO-003` | `src/app/store.ts:addBlockRewardItem`; `src/tests/unit/appStore.test.ts`; `src/tests/component/eggs.test.tsx`. |
| IMPLEMENTED | `REQ-ECO-004`, `REQ-ECO-005` | `src/features/lesson/LessonScreen.tsx`, `src/domains/learning/service.ts`, `src/tests/unit/learning.test.ts`, `src/tests/component/lesson.test.tsx`. |
| IMPLEMENTED | `REQ-ECO-006` | `src/features/shop/ShopScreen.tsx`, `src/content/catalogs/shop.v1.json`, `src/tests/unit/catalogs.test.ts`, `src/tests/component/shop.test.tsx`, `src/tests/e2e/app-smoke.spec.ts`. |
| IMPLEMENTED | `REQ-EGG-001`, `REQ-EGG-002`, `REQ-EGG-003`, `REQ-EGG-011` | `src/features/eggs/EggsScreen.tsx`, `src/features/eggs/EggOpenModal.tsx`, `src/features/eggs/reel.ts`, `src/content/catalogs/lootTables.v1.json`, `src/tests/unit/reel.test.ts`, `src/tests/component/eggs.test.tsx`, `src/tests/e2e/egg-flow.spec.ts`. |
| IMPLEMENTED | `REQ-EGG-007`, `REQ-EGG-008` | `src/content/catalogs/eggs.v1.json`, `src/content/catalogs/items.posters.v1.json`, `src/content/catalogs/lootTables.v1.json`, `src/features/eggs/EggsScreen.tsx`, `src/tests/unit/catalogs.test.ts`, `src/tests/component/eggs.test.tsx`. |
| IMPLEMENTED | `REQ-EGG-009` | `src/content/catalogs/eggs.v1.json`, `src/content/catalogs/lootTables.v1.json`, `src/features/eggs/EggsScreen.tsx`, `src/tests/component/eggs.test.tsx`. |
| IMPLEMENTED | `REQ-EGG-012`, `REQ-EGG-013` | `src/content/catalogs/eggs.v1.json`, `src/content/catalogs/items.posters.v1.json`, `src/content/catalogs/lootTables.v1.json`, `src/features/eggs/EggsScreen.tsx`, `src/tests/unit/catalogs.test.ts`, `src/tests/component/eggs.test.tsx`. |
| IMPLEMENTED | `REQ-EGG-010` | `src/app/store.ts:addPosterItem/addBlockRewardItem` (возвращают признак выдачи), `src/features/eggs/EggsScreen.tsx:openEgg` (рефанд + сообщение), `src/tests/component/eggs.test.tsx`, `src/tests/e2e/egg-flow.spec.ts`. |
| IMPLEMENTED | `REQ-WORLD-001`, `REQ-WORLD-002` | `src/domains/world/service.ts:createInitialWorld`, `src/features/build/BuildScreen.tsx`, `src/tests/unit/world.test.ts`. |
| IMPLEMENTED | `REQ-WORLD-003`, `REQ-WORLD-004` | `src/domains/world/service.ts`: `playerIntersectsSolidVoxel` учитывает зазор над камерой. `src/features/build/BuildScreen.tsx`: осевое скольжение при коллизии. `src/tests/unit/world.test.ts`: проверки бокового столкновения и приближения к блоку снизу. |
| IMPLEMENTED | `REQ-WORLD-005`, `REQ-WORLD-006`, `REQ-WORLD-007` | `src/features/build/BuildScreen.tsx`: `makeHotbarSlots`, `getSlotIconUrl`, hotbar render. |
| IMPLEMENTED | `REQ-WORLD-008`, `REQ-WORLD-009` | `src/app/store.ts:placeVoxel/removeVoxel`, `src/tests/unit/appStore.test.ts`. |
| IMPLEMENTED | `REQ-WORLD-010`, `REQ-WORLD-011` | `src/app/store.ts`: стартовый inventory `24` `block_brick_red`, `WORLD_SIZE_Y = 24`; `src/tests/unit/appStore.test.ts`, `src/tests/testUtils.ts`. |
| IMPLEMENTED | `REQ-WORLD-012`, `REQ-WORLD-013` | `src/features/build/BuildScreen.tsx:setPlayerTransform`, `src/app/providers/StoreProvider.tsx`, `src/persistence/localSnapshot.ts`, `src/tests/unit/persistence.test.ts`. |
| IMPLEMENTED | `REQ-WORLD-014`, `REQ-WORLD-021`, `REQ-WORLD-022` | `src/app/providers/StoreProvider.tsx:shouldRestoreLocalWorld`, `src/persistence/localSnapshot.ts`, `src/tests/unit/persistence.test.ts`. |
| IMPLEMENTED | `REQ-WORLD-015`, `REQ-VIS-010`, `REQ-VIS-011`, `REQ-VIS-012` | `src/content/catalogs/items.resources.v1.json`, `src/theme/resourcePacks.ts`, `public/resource-packs/cartoon-blocky-v1/world/block_coin.png`, `public/resource-packs/cartoon-blocky-v1/world/block_glass.svg`, `src/tests/unit/catalogs.test.ts`. |
| IMPLEMENTED | `REQ-WORLD-016`, `REQ-WORLD-017`, `REQ-WORLD-020` | `src/app/store.ts`, `src/features/build/BuildScreen.tsx`, `src/tests/unit/appStore.test.ts`. |
| IMPLEMENTED | `REQ-WORLD-018`, `REQ-WORLD-019`, `REQ-WORLD-025` | `src/domains/inventory/slotActions.ts`, `src/features/build/BuildScreen.tsx`, `src/tests/unit/inventorySlotActions.test.ts`. |
| IMPLEMENTED | `REQ-WORLD-026`, `REQ-WORLD-027`, `REQ-WORLD-028`, `REQ-WORLD-029`, `REQ-VIS-014` | `src/content/catalogs/items.posters.v1.json`, `src/domains/world/service.ts`, `src/features/build/BuildScreen.tsx`, `src/tests/unit/world.test.ts`, `src/tests/unit/appStore.test.ts`. |
| IMPLEMENTED | `REQ-UI-001`, `REQ-UI-002`, `REQ-UI-003` | `src/features/lesson/LessonScreen.tsx`, `src/shared/ui/CurrencyBadge.tsx`, `src/styles.css`, `src/tests/component/lesson.test.tsx`. |
| IMPLEMENTED | `REQ-UI-004`, `REQ-UI-005` | `src/features/build/BuildScreen.tsx`, `src/styles.css`, `src/tests/unit/inventorySlotActions.test.ts`. |
| IMPLEMENTED | `REQ-VIS-001`, `REQ-VIS-002`, `REQ-VIS-004`, `REQ-VIS-005`, `REQ-VIS-006`, `REQ-VIS-007`, `REQ-VIS-008`, `REQ-VIS-009` | `src/theme/resourcePacks.ts`, `src/theme/applyResourcePack.ts`, `src/features/build/BuildScreen.tsx`, `src/styles.css`. |
| IMPLEMENTED | `REQ-PLAT-002` | `playwright.config.ts` (проект `tablet-chromium` = Galaxy Tab S9 landscape, hasTouch), `src/tests/e2e/tablet-touch.spec.ts` — приемочное покрытие Android-планшета. |
| IMPLEMENTED | `REQ-PLAT-003`, `REQ-TECH-008` | `vite.config.ts` (VitePWA: generateSW, registerType autoUpdate, manifest, navigateFallback, cleanupOutdatedCaches), `public/icons/*` (сгенерены из `coin_icon_popucoin.png` скриптом `scripts/generate-icons.mjs`, npm-run `icons`), `index.html` (meta viewport-render, mobile-web-app-capable, apple-*); сборка генерирует `dist/sw.js` + `manifest.webmanifest` (precache), офлайн-загрузка проверена на `vite preview`. |
| IMPLEMENTED | `REQ-UI-006`, `REQ-UI-007` | `src/styles.css` (`.app-shell` height `100dvh`/grid `auto 1fr`, `.main-nav-row`, `.build-stage` flex:1 + min-height:0, `@media (pointer: coarse)` скрывает подсказки клавиатуры и HUD-карточку; touch-чип удален), `src/features/build/BuildScreen.tsx`, `src/tests/e2e/tablet-touch.spec.ts`. |
| PARTIAL | `REQ-PROD-002`, `REQ-VIS-003` | Основной цикл и desktop/tablet-ориентированные экраны есть, но нет полного приемочного покрытия для всей продуктовой петли и юридической проверки всех ассетов. |
| IMPLEMENTED | `REQ-INPUT-006`, `REQ-WORLD-023`, `REQ-WORLD-024`, `REQ-VIS-013` | `src/domains/world/service.ts:stepPlayerVerticalPhysics` реализует grounded-only jump, покадровое gravity-driven падение, посадку на верхние грани и остановку подъема о нижние грани твердых блоков; `src/features/build/BuildScreen.tsx` вызывает физику в кадре, обрабатывает `Space` и touch-кнопку прыжка; `src/tests/unit/world.test.ts` покрывает стартовую физику, запрет air-jump, непрерывное падение до приземления, посадку на подвешенный блок и запрет входа в подвешенный блок снизу. |
| IMPLEMENTED | `REQ-UI-008`, `REQ-UI-009`, `REQ-INPUT-012` | `src/app/App.tsx` (topbar/brand удалены, `main-nav-row` + `CurrencyBadge`), `src/features/profile/ProfileScreen.tsx` (версия в профиле), `src/features/build/BuildScreen.tsx` (закрытие инвентаря тапом по фону), `src/styles.css` (`.main-nav-row`, `.currency-badge`), `src/tests/component/profile.test.tsx`, `src/tests/e2e/app-smoke.spec.ts`, `src/tests/e2e/tablet-touch.spec.ts`. |
| IMPLEMENTED | `REQ-LEARN-014`, `REQ-LEARN-015`, `REQ-LEARN-016`, `REQ-ECO-007` | `src/features/lesson/LessonScreen.tsx`, `src/domains/learning/service.ts`, `src/domains/learning/generators/mathAdd.ts`, `src/content/learning/math-1.v1.json`, `src/tests/unit/learning.test.ts`, `src/tests/component/lesson.test.tsx`. |
| IMPLEMENTED | `REQ-LEARN-017`, `REQ-LEARN-018`, `REQ-ECO-008` | `src/features/lesson/LessonScreen.tsx`, `src/domains/learning/service.ts`, `src/domains/learning/generators/mathSilver.ts`, `src/content/learning/math-1.v1.json`, `src/tests/unit/learning.test.ts`, `src/tests/component/lesson.test.tsx`. |
| IMPLEMENTED | `REQ-LEARN-019`, `REQ-LEARN-020`, `REQ-ECO-009` | `src/features/lesson/LessonScreen.tsx`, `src/domains/learning/service.ts`, `src/domains/learning/generators/orthography.ts`, `src/tests/unit/learning.test.ts`, `src/tests/component/lesson.test.tsx`. |
| IMPLEMENTED | `REQ-LEARN-021` | Математические примеры выбираются без возврата в `src/domains/learning/generators/mathPool.ts`, а использованные слова исключаются в `src/domains/learning/generators/orthography.ts`. Проверки для всех учебных карточек находятся в `src/tests/unit/learning.test.ts`. |
| IMPLEMENTED | `REQ-SAVE-001`, `REQ-SAVE-002`, `REQ-SAVE-003`, `REQ-SAVE-004` | `src/persistence/saveFile.ts` (serialize/parse/download/read), `src/app/store.ts:restoreSave`, `src/features/profile/ProfileScreen.tsx`, `src/tests/unit/saveFile.test.ts`, `src/tests/component/profile.test.tsx`. |
| UNKNOWN | `REQ-PROD-001`, `REQ-PROD-003` | Возраст аудитории и тон UX являются продуктовыми критериями; текущий код и тесты не дают надежной автоматической проверки. |

## 1. Продукт и аудитория
1. `REQ-PROD-001` Игра предназначена для детей 6-9 лет (основная аудитория).
2. `REQ-PROD-002` Основной цикл: обучение -> награда -> трата -> строительство.
3. `REQ-PROD-003` Тон UX: позитивный, без наказаний за ошибки.

## 2. Платформа и ввод
1. `REQ-PLAT-001` Платформа MVP: браузерная игра.
2. `REQ-PLAT-002` Поддерживаемые устройства: desktop + Android планшет.
3. `REQ-INPUT-001` Desktop управление: `WASD` + обзор мышью (удержание ПКМ), ЛКМ по активному слоту hotbar.
4. `REQ-INPUT-002` Touch-элементы управления показываются только на устройствах с coarse pointer.
5. `REQ-INPUT-003` На desktop тач-джойстик не отображается.
6. `REQ-INPUT-004` При потере фокуса окна/вкладки в Build-режиме мир должен переходить на паузу и сбрасывать состояние зажатых клавиш, чтобы исключить бесконечное движение.
7. `REQ-INPUT-005` На desktop клавиша `E` переключает полный экран инвентаря. Открытие инвентаря отпускает/ставит на паузу Build camera controls; повторное нажатие `E` или `Esc` закрывает инвентарь и возвращает предыдущий Build interaction mode.
8. `REQ-INPUT-006` Build mode должен поддерживать одинарный прыжок: `Space` на desktop и эквивалентный touch-control на устройствах с coarse pointer.
9. `REQ-PLAT-003` Игра должна быть доступна как устанавливаемое PWA: manifest + service worker (generateSW), кэширование статики с офлайн-доступом к приложению и маршрутам, автообновление (`autoUpdate`), иконки приложения на основе игровой иконки попукойна.
10. `REQ-INPUT-007` На устройствах с coarse pointer левый виртуальный джойстик управляет движением (вперед/назад/вправо/влево) с мертвой зоной по центру.
11. `REQ-INPUT-008` Свайп по окну мира на touch-устройстве вращает камеру (обзор); тач-обзор не конфликтует с джойстиком.
12. `REQ-INPUT-009` Короткий тап по окну мира на touch-устройстве выполняет действие выбранного слота hotbar (постановка/удаление блока) — аналог ЛКМ на desktop.
13. `REQ-INPUT-010` Touch-кнопки: прыжок, переключение режима полета; в полете дополнительно кнопки «вверх»/«вниз».
14. `REQ-INPUT-011` Touch-кнопка открывает полный инвентарь (аналог `E` на desktop).
15. `REQ-INPUT-012` Полный инвентарь (на desktop и touch) закрывается при нажатии/тапе по фону за пределами модального окна инвентаря.

## 3. Обучение
1. `REQ-LEARN-001` Обучение MVP: сложение/вычитание до 20.
2. `REQ-LEARN-002` Мини-урок содержит 5-10 задач.
3. `REQ-LEARN-003` После завершения мини-урока экран результата должен показывать количество полученных попукойнов и иконку валюты.
4. `REQ-LEARN-004` Каждое нажатие «Начать мини-урок» должно запускать новую генерацию набора задач для проверки (без повторного использования предыдущего набора).
5. `REQ-LEARN-005` Program `orthography-1` uses task format `choice_3`: exactly `3` options per task (`1` correct + `2` orthography distractors).
6. `REQ-LEARN-006` Distractor generation in `orthography-1` must support 8 rule groups: `zhi_shi`, `cha_sha`, `chu_shu`, `unstressed_vowel_root`, `paired_consonants`, `unpronounceable_consonants`, `hard_soft_sign`, `double_consonants`.
7. `REQ-LEARN-007` For `orthography-1`, distractors must be generated from rule-bound transformations and pass a `rule plausibility` check.
8. `REQ-LEARN-008` Distractor candidates that match any dictionary `correct` word from the active lexicon must be rejected.
9. `REQ-LEARN-009` Learning screen must include 3 orthography cards: `Учим слова - Легко`, `Учим слова - Средне`, `Учим слова - Сложно`.
10. `REQ-LEARN-010` Each orthography card starts a mini-lesson with exactly `3` tasks in `choice_3` format.
11. `REQ-LEARN-011` After checking a lesson, the Learning screen must show a result card with per-task correctness markers (`✓` for correct, `✕` for wrong).
12. `REQ-LEARN-012` Lesson result card stays visible until the user presses `Закрыть`.
13. `REQ-LEARN-013` Earned reward is shown inside the lesson result card, not as a separate persistent reward badge on the Learning screen.
14. `REQ-LEARN-014` Learning screen must include a math level/card `Математика - бронзовый`, available immediately without unlock prerequisites.
15. `REQ-LEARN-015` `Математика - бронзовый` contains only addition tasks with operands/results in the range up to `40`.
16. `REQ-LEARN-016` `Математика - бронзовый` uses the same mini-lesson size pattern as basic math (`5-10` tasks; current UI may start with `5` tasks).
17. `REQ-LEARN-017` Learning screen must include a math level/card `Математика - серебряный`, available immediately without unlock prerequisites.
18. `REQ-LEARN-018` `Математика - серебряный` contains only multiplication (`mul`) and division (`div`) tasks with numbers in the range up to `20`: operands `2..9`, product/dividend `<= 20`, division is always exact.
19. `REQ-LEARN-019` Learning screen must include an orthography card `Учим слова - Легендарно`, available immediately without unlock prerequisites.
20. `REQ-LEARN-020` `Учим слова - Легендарно` uses task format `letter_gap`: a word with exactly one hidden letter shown as a `stem` with `_` gap, exactly `6` letter options per task (`1` correct + `5` distractors), and a mini-lesson of exactly `5` tasks.
21. `REQ-LEARN-021` В каждом запуске любого мини-урока все задачи должны быть уникальны по содержанию. Один и тот же математический пример или одно и то же проверяемое слово может встретиться в наборе только один раз. В другом запуске примеры и слова могут встретиться снова.

## 4. Экономика и яйца
1. `REQ-ECO-001` Игровая валюта называется «Попукойны». Её символ — золотая монета с синим попугаем.
2. `REQ-ECO-002` Попукойны тратятся на ресурсы и яйца.
3. `REQ-ECO-003` Награды из яиц пополняют только строительные блоки (`inventory.blocks`) и не увеличивают `inventory.resources`, если конкретный тип награды не описан как отдельный inventory item kind.
4. `REQ-ECO-004` Orthography card base rewards are fixed to `20`/`40`/`80` popucoins for easy/medium/hard.
5. `REQ-ECO-005` Orthography card reward penalties depend on mistakes count: `0` mistakes -> `100%` reward; `1` mistake -> `-10%`; `2` mistakes -> `-30%`; `3` mistakes -> `0` reward.
6. `REQ-ECO-006` Shop must sell `10` `block_glass` blocks for `50` popucoins.
7. `REQ-ECO-007` `Математика - бронзовый` rewards are increased above the hardest existing math lesson: current implementation target is up to `50` popucoins per 5-task mini-lesson via `4` popucoins per correct answer plus `30` popucoins bonus at `80%+` accuracy.
8. `REQ-ECO-008` `Математика - серебряный` rewards are increased above the bronze level: `20` popucoins per correct answer plus `50` popucoins bonus at `80%+` accuracy, максимум `150` попукойнов за 5-задачный мини-урок.
9. `REQ-ECO-009` `Учим слова - Легендарно` reward scales proportionally with the number of correct answers in a 5-task mini-lesson: `150` popucoins for `5/5`, `120` for `4/5`, `90` for `3/5`, `60` for `2/5`, `30` for `1/5`, `0` for `0/5`.
8. `REQ-EGG-001` После открытия яйца запускается модальная анимация ленты призов; после остановки ленты награда отображается внутри модального окна карточкой в стиле витрины магазина (изометрический preview + количество).
9. `REQ-EGG-002` Карточка награды внутри модального окна запускает плавное исчезновение через `2` секунды, после чего модальное окно закрывается.
10. `REQ-EGG-003` Common egg loot table must include `block_coin` (`Монетный блок`) so the block can be obtained from eggs and used in build mode.
11. `REQ-EGG-007` A new expensive egg type `egg_meme` (`Котовое яйцо`) must be available for `200` popucoins.
12. `REQ-EGG-008` `egg_meme` rewards must be poster items with meme cat images of category `cats` from a curated local asset set provided to the project; the game must not load external meme images at runtime.
13. `REQ-EGG-009` A new expensive egg type `egg_sbear` (`Super bear`) must be available for `400` popucoins and reward poster items of category `sbearadventure`.
14. `REQ-EGG-012` A new expensive egg type `egg_parrot` (`Яйцо попугая`) must be available for `500` popucoins and reward poster items of category `parrot` from a curated local asset set; the game must not load external meme images at runtime.
15. `REQ-EGG-013` Биомное яйцо (`egg_biome`) стоит 700 попукойнов и выдаёт один из девяти локальных плакатов категории `biome` с равной вероятностью.
16. `REQ-EGG-010` Если награда из яйца не помещается в инвентарь (нет свободных слотов или стек достиг лимита), попукойны должны возвращаться игроку и отображаться сообщение; награда не должна теряться молча.
17. `REQ-EGG-011` Анимация открытия яйца имитирует спин рандомайзера: лента призов данного типа яйца прокручивается горизонтально через экран под неподвижным указателем в центре; призы расставлены в случайном порядке и могут повторяться (каждый приз пула присутствует минимум один раз); скорость прокрутки постепенно снижается и останавливается; приз, оказавшийся под указателем в момент остановки, считается выпавшим из яйца.

## 5. Мир, строительство и инвентарь
1. `REQ-WORLD-001` Мир в MVP — воксельный.
2. `REQ-WORLD-002` Стартовая сцена строится из блока `block_grass_dirt`.
3. `REQ-WORLD-003` Блоки в мире твердые для игрока (нельзя проходить сквозь блоки).
4. `REQ-WORLD-004` При коллизии разрешено скольжение вдоль свободной оси.
5. `REQ-WORLD-005` Hotbar: 9 слотов, слот 1 — ластик, слоты 2-9 — ресурсы/пусто.
6. `REQ-WORLD-006` В хотбаре ресурсы отображаются визуальными иконками блоков.
7. `REQ-WORLD-007` Для `block_grass_dirt` в хотбаре используется текстура боковой грани.
8. `REQ-WORLD-008` Удаление блока ластиком возвращает блок в инвентарь.
9. `REQ-WORLD-009` Цикл `place -> erase` не должен генерировать бесконечный прирост ресурсов; постановка и удаление блока симметричны по ресурсному балансу.
10. `REQ-WORLD-010` При первом запуске и после локального сброса стартовый инвентарь содержит только `24` блока `block_brick_red`.
11. `REQ-WORLD-011` Верхний предел высоты постановки блоков в мире увеличен до `24` (в 2 раза относительно прежнего значения `12`).
12. `REQ-WORLD-012` Build save data must persist and restore player transform: camera position, yaw/pitch, and flying mode survive reload.
13. `REQ-WORLD-013` Every `world` state change must synchronously write a LocalStorage snapshot containing `player`, `inventory`, and `world`.
14. `REQ-WORLD-014` On bootstrap, if the LocalStorage snapshot has a newer `world.updatedAt` than IndexedDB, the app must restore `player`, `inventory`, and `world` from that single snapshot.
15. `REQ-WORLD-015` Resource catalog must include `block_glass` (`Стеклянный блок`) as a buildable block.
16. `REQ-WORLD-016` Hotbar remains the quick-access row for Build mode and is backed by the same inventory data as the full inventory. Moving an item between the inventory grid and hotbar changes only its slot assignment, not the item count.
17. `REQ-WORLD-017` Inventory storage must support overflow beyond the 9-slot hotbar so newly earned, bought, or restored resources are not lost when the hotbar is full. New stackable blocks/resources should first merge into an existing compatible stack, then fill the first free hotbar or inventory-grid slot.
18. `REQ-WORLD-018` Inventory interactions must support basic item management: picking up a stack, placing it into an empty slot, swapping stacks between slots, merging compatible stacks up to the stack limit, and splitting stacks for partial moves.
19. `REQ-WORLD-019` The inventory screen must include a dedicated delete slot. Placing a stack into this slot destroys the stack and removes it from inventory after an explicit confirmation action or equivalent child-safe two-step gesture.
20. `REQ-WORLD-020` Closing the inventory must persist the updated inventory layout and item counts through the existing persistence flow so hotbar assignments, grid contents, and deleted resources survive reload.
21. `REQ-WORLD-021` On bootstrap, a LocalStorage snapshot with more user-built voxels than the IndexedDB world must win over IndexedDB even when IndexedDB has a newer `updatedAt`.
22. `REQ-WORLD-022` LocalStorage persistence must not overwrite a snapshot containing user-built voxels with a different starter world containing no user-built voxels; the older valuable snapshot must be kept under a rescue key.
23. `REQ-WORLD-023` Jumping is allowed only while the player is grounded on a solid block/surface; double jump and air jump are not part of the requirement.
24. `REQ-WORLD-024` Falling must be simulated as continuous gravity-driven movement over time, not as an instant teleport to the nearest lower surface.
25. `REQ-WORLD-025` Minecraft-style inventory operations for MVP include picking up a stack, placing it into an empty slot, drag-and-drop movement of whole stacks between main inventory and hotbar, swapping stacks, merging compatible stacks up to the stack limit, splitting stacks for partial moves, showing visible carried-stack feedback under the pointer during drag/split operations, deleting via the dedicated delete slot, and keeping hotbar assignments synchronized with the same inventory data.
26. `REQ-WORLD-026` Poster rewards are inventory items and must support all ordinary inventory operations defined for Minecraft-style inventory items.
27. `REQ-WORLD-027` A poster is a placeable world item with visual size `2x2` blocks and may be placed only on vertical surfaces.
28. `REQ-WORLD-028` Poster placement requires one valid supporting vertical block face under the placement cursor; it does not require four supporting blocks behind the whole `2x2` area.
29. `REQ-WORLD-029` Posters cannot be placed over other posters or overlapping occupied world cells, including decor and solid blocks.
30. `REQ-SAVE-001` Игрок должен иметь возможность сохранить полное состояние игры (профиль игрока, инвентарь и мир) в файл через штатный браузерный download.
31. `REQ-SAVE-002` Игрок должен иметь возможность восстановить полное состояние игры из ранее сохранённого файла: импортируемые `player`, `inventory` и `world` заменяют текущие данные и сразу персистятся в локальное хранилище.
32. `REQ-SAVE-003` Импорт должен валидировать структуру файла; невалидный JSON или отсутствие одного из блоков `player`/`inventory`/`world` отклоняется без изменения текущего состояния.
33. `REQ-SAVE-004` Формат файла совместим с существующим снимком `player + inventory + world` и legacy-файлами без поля `savedAt` (fallback на `world.updatedAt`).

## 6. UI и визуалы
1. `REQ-UI-001` Lesson cards in the Learning catalog must fill available horizontal space using a responsive multi-column layout.
2. `REQ-UI-002` All lesson cards use a unified structure: title, one-line description, one-line reward row with coin icon and numeric value.
3. `REQ-UI-003` Reward coin icon in lesson cards must use the same visual size as the nav-bar player currency icon.
4. `REQ-UI-004` The inventory screen must follow the familiar Minecraft-like layout: a main storage grid, a visible hotbar row, item icons with stack counts, clear selected/hover states, and large enough cells for mouse and touch interaction.
5. `REQ-UI-005` The full inventory requirement is extended as the baseline Minecraft-style inventory: main storage grid, visible hotbar row, item icons, stack counts, selected/hover states, and large cells suitable for mouse and touch.
6. `REQ-VIS-001` В проекте используется механизм `resource pack`.
7. `REQ-VIS-002` Пак по умолчанию: `cartoon-blocky-v1`.
8. `REQ-VIS-003` Источники ассетов для MVP: бесплатные с лицензией, совместимой с коммерческим использованием (CC0).
9. `REQ-VIS-004` Карточки UI (`card`) в текущем паке без текстуры.
10. `REQ-VIS-005` Для `block_grass_dirt` используются раздельные текстуры граней: `top = grass`, `bottom = dirt`, `side = grass+dirt`.
11. `REQ-VIS-006` Текстура неба текущего пака: `sky_fading_night.png`.
12. `REQ-VIS-007` Фон hotbar полупрозрачный (`opacity ~30%`).
13. `REQ-VIS-008` Первый слот hotbar содержит иконку ластика с тенью.
14. `REQ-VIS-009` Витрина магазина должна отображать ориентацию текстур граней блока консистентно с миром (в т.ч. поворот `side`-текстуры для `res_planks`).
15. `REQ-VIS-010` Resource-pack `cartoon-blocky-v1` must provide texture asset `world/block_coin.png` for `block_coin`.
16. `REQ-VIS-011` `block_glass` must render as a semi-transparent block in the shop preview and Build world, with thin dark-gray edge framing for visibility.
17. `REQ-VIS-012` Resource-pack `cartoon-blocky-v1` must provide texture asset `world/block_glass.svg` for `block_glass`.
18. `REQ-VIS-013` The fall process must be visually animated so the player sees smooth downward motion until landing.
19. `REQ-VIS-014` Poster placement must show a `2x2` wireframe placement preview; the preview communicates valid and invalid placement states before confirmation.
20. `REQ-UI-006` Окно Build (FPV) должно заполнять всю свободную высоту экрана под главным меню: панель навигации с индикатором валюты остается видимой, карточка-подпись и текстовые подсказки не съедают высоту окна мира.
21. `REQ-UI-007` На устройствах с coarse pointer скрываются подписи управления клавиатурой, desktop-подсказки и карточка HUD; компактная touch-подсказка поверх окна мира не показывается; главное меню (панель навигации + индикатор валюты) остается видимым.
22. `REQ-UI-008` На главном экране не отображается заголовок/бренд с версией приложения; версия приложения показывается на экране «Профиль».
23. `REQ-UI-009` Индикатор попукойнов размещается в одной строке с главной навигацией и не перекрывается пунктами меню при прокрутке.

## 7. Технические ограничения и качество
1. `REQ-TECH-001` Стек: React + TypeScript + Vite.
2. `REQ-TECH-002` Требуемое окружение: Node `>=24.14.0`, npm `>=11.11.0`.
3. `REQ-TECH-003` Линт и сборка должны проходить после изменений (`npm run lint`, `npm run build`).
4. `REQ-TECH-004` Любое изменение требований должно синхронно отражаться в документации.
5. `REQ-TECH-005` Offline lexicon pipeline must include commands `orth:build`, `orth:validate`, `orth:program` and produce `src/content/learning/orthography-1.v1.json`.
6. `REQ-TECH-006` QA sample mode must be available via `orth:samples` and save JSON batches to `tmp/orthography/samples/`.
7. `REQ-TECH-007` If a word cannot produce 2 valid distractors after filtering, it must not be emitted into a lesson/sample batch.
8. `REQ-TECH-008` PWA настраивается через `vite-plugin-pwa` (mode `generateSW`, registerType `autoUpdate`, `navigateFallback` на `/index.html`, `cleanupOutdatedCaches`, devOptions для dev-режима); иконки генерируются npm-скриптом `icons` из `coin_icon_popucoin.png` через `@resvg/resvg-js`; сгенерированный `dev-dist` исключен из линта.
