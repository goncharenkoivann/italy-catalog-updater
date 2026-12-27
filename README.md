# Italy Property Concierge — Бесплатный автопарсер (GitHub Actions)

Автоматически обновляет каталог недвижимости на `https://jesoloappartment.com/catalog` раз в неделю (по понедельникам в 06:00 UTC) без платного сервера.

## Что внутри
- `catalog-data.json` — актуальная база объектов (58 объектов).
- `update_catalog.py` — Python-скрипт проверки активных ссылок, удаления проданных/аукционов, обновления цен и поиска новых квартир в Лидо ди Йезоло (Stella Immobiliare).
- `.github/workflows/update-catalog.yml` — расписание GitHub Actions (`cron: '0 6 * * 1'`) + кнопка ручного запуска.
- `tilda_dynamic_loader.html` — мини-скрипт (T123) для страницы `/catalog` в Tilda, который подтягивает свежий `catalog-data.json` с fallback на встроенную базу.

## Запуск за 2 минуты
1. Создай публичный репозиторий на GitHub (например `italy-catalog-updater`) и загрузи туда содержимое этой папки.
2. Во вкладке **Actions** на GitHub включи workflow **Update Italy Property Catalog** (можно сразу нажать **Run workflow** для теста).
3. В файле `tilda_dynamic_loader.html` замени `YOUR_GITHUB_USER/YOUR_REPO` на свой репозиторий и добавь его в нижний блок **T123** на странице `/catalog` (`pageid=504350409`) в Tilda → **Опубликовать**.
