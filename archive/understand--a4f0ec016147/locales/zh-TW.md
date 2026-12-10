# Traditional Chinese output guidelines

Use these conventions when generating knowledge graph content in Traditional Chinese.

## Tag conventions

Use Traditional Chinese tags or familiar English technical terms. Keep widely recognised terms such as `middleware` and `api-handler` in English.

| Pattern | Suggested tags |
| --- | --- |
| Entry point | `入口點`, `barrel`, `匯出`, `entry-point` |
| Utility function | `工具函數`, `helpers`, `common`, `utility` |
| API handler | `api-handler`, `控制器`, `端點` |
| Data model | `資料模型`, `entity`, `schema`, `data-model` |
| Test file | `測試`, `單元測試`, `test` |
| Configuration | `設定`, `建構系統`, `settings`, `configuration` |
| Infrastructure | `基礎架構`, `部署`, `容器化`, `infrastructure` |
| Documentation | `文件`, `指南`, `參考`, `documentation` |

## Summary style

Write one or two sentences in Traditional Chinese. Describe the purpose and role of the file, use the active voice, and avoid repeating the filename.

- Strong example in the target locale: "提供日期格式化和字串清洗工具函數，被 API 層廣泛使用。"
- Weak example in the target locale: "utils 檔案包含工具函數。"

## Technical terms

Keep the following terms in English where there is no established translation.

- `middleware`, `hook`, `barrel`, `entry-point`
- `ORM`, `REST API`, `CI/CD`, `CRUD`
- `singleton`, `factory`, `observer`
- `interceptor`, `guard`

## Layer names

Use the following Traditional Chinese labels, or follow the team's English naming convention.

- `API 層`, `服務層`, `資料層`, `UI 層`
- `基礎架構`, `設定`, `文件`
- `工具層`, `中介軟體層`, `測試層`
- `API Layer`, `Service Layer`, `Data Layer`
