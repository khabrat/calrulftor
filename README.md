# Калькулятор калорийности блюд

React-приложение для расчёта калорий и БЖУ блюда по ингредиентам. Интегрируется в WordPress через shortcode.

## Функции

- Выбор продукта из базы (~100 продуктов)
- Единицы: г, мл, ст. л., ч. л., шт.
- Расчёт калорий и БЖУ на блюдо, на 100 г, на порцию
- Экспорт в JSON и TXT
- Поделиться ссылкой (ингредиенты в URL)
- Светлая/тёмная тема
- Компактный вид
- Адаптивная вёрстка

## Разработка

```bash
npm install
npm run dev
```

## Сборка

```bash
npm run build
```

Результат в `dist/`:
- `calculator.js` — основной бандл
- `calculator.css` — стили

## Интеграция в WordPress

1. Скопировать `dist/calculator.js` и `dist/calculator.css` в `wordpress-plugin/assets/`
2. Загрузить папку `wordpress-plugin` как плагин в `wp-content/plugins/calorie-calculator/`
3. Активировать плагин
4. Создать страницу и вставить shortcode `[calorie_calculator]`

## Standalone

Открыть `dist/index.html` в браузере или разместить `dist/` на хостинге.
