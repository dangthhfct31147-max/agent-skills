# Russian output guidelines

Use these conventions when generating knowledge graph content in Russian.

## Tag conventions

Use Russian tags or familiar English technical terms. Keep widely recognised terms such as `middleware` and `api-handler` in English.

| Pattern | Suggested tags |
| --- | --- |
| Entry point | `точка-входа`, `barrel`, `exports`, `entry-point` |
| Utility function | `утилиты`, `helpers`, `common`, `utility` |
| API handler | `api-handler`, `контроллер`, `endpoint` |
| Data model | `модель-данных`, `entity`, `schema`, `data-model` |
| Test file | `тесты`, `unit-test`, `test` |
| Configuration | `конфигурация`, `build-system`, `settings`, `configuration` |
| Infrastructure | `инфраструктура`, `deployment`, `контейнеризация`, `infrastructure` |
| Documentation | `документация`, `руководство`, `documentation` |

## Summary style

Write one or two sentences in Russian. Describe the purpose and role of the file, use the active voice, and avoid repeating the filename.

- Strong example in the target locale: «Предоставляет вспомогательные функции для форматирования дат и очистки строк, широко используемые на API-слое.»
- Weak example in the target locale: «Файл utils содержит утилитарные функции.»

## Technical terms

Keep the following terms in English where there is no established translation.

- `middleware`, `hook`, `barrel`, `entry-point`
- `ORM`, `REST API`, `CI/CD`, `CRUD`
- `singleton`, `factory`, `observer`
- `interceptor`, `guard`

## Layer names

Use the following Russian labels, or follow the team's English naming convention.

- `API-слой`, `сервисный слой`, `слой данных`, `UI-слой`
- `инфраструктура`, `конфигурация`, `документация`
- `утилитарный слой`, `слой middleware`, `тестовый слой`
- `API Layer`, `Service Layer`, `Data Layer`
