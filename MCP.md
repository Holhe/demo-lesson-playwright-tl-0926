# Работа с Playwright MCP

## Промпт

```text
С помощью Playwright MCP открой https://fe-delivery.tallinn-learning.ee и изучи, как работает поиск заказа
(кнопка поиска статуса, поле номера заказа, страница найденного заказа). Не входи под реальными учётными данными.
Затем добавь в tests/ui/uiOnMocks.spec.ts тест TL-22-6 по образцу TL-22-3:
подмени ответ GET-запроса поиска заказа данными заказа со статусом DELIVERED
и проверь, что на странице активен статус DELIVERED (data-name status-DELIVERED-active).
Используй существующие функции signInWithMockedAuth и mockGetOrder и page objects из pom/.
Запусти тест и покажи результат.
```

## Что было сделано через MCP

Через Playwright MCP я открыл https://fe-delivery.tallinn-learning.ee, и сайт перенаправил на `/signin`. Реальные учётные данные не использовались. В браузере MCP я подменил через `page.route` ответ `POST https://backend.tallinn-learning.ee/login/student` фейковым токеном, а ответ на `https://backend.tallinn-learning.ee/orders/*` — заказом 1001 со статусом `DELIVERED`. После этого вошёл со случайным логином и паролем.
Кнопка `openStatusPopup-button` открывает окно поиска. В нём есть поле `searchOrder-input` (`type="number"`) и кнопка `searchOrder-submitButton` с текстом «track». После нажатия адрес сразу меняется на `/order/1001`, а данные заказа появляются чуть позже. Когда появилось поле `customerName-value` с текстом «Mock User», на странице были элементы статусов `status-OPEN`, `status-ACCEPTED`, `status-INPROGRESS` и `status-DELIVERED-active`.
Поэтому тест TL-22-6 сначала дожидается имени клиента через `OrderFoundPage.customerName`, а затем проверяет видимость `status-DELIVERED-active`.
