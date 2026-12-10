# Simplified Chinese output guidelines

Use these conventions when generating knowledge graph content in Simplified Chinese.

## Tag conventions

Use Simplified Chinese tags or familiar English technical terms. Keep widely recognised terms such as `middleware` and `api-handler` in English.

| Pattern | Suggested tags |
| --- | --- |
| Entry point | `入口点`, `barrel`, `导出`, `entry-point` |
| Utility function | `工具函数`, `helpers`, `common`, `utility` |
| API handler | `api-handler`, `控制器`, `端点` |
| Data model | `数据模型`, `entity`, `schema`, `data-model` |
| Test file | `测试`, `单元测试`, `test` |
| Configuration | `配置`, `构建系统`, `settings`, `configuration` |
| Infrastructure | `基础设施`, `部署`, `容器化`, `infrastructure` |
| Documentation | `文档`, `指南`, `参考`, `documentation` |

## Summary style

Write one or two sentences in Simplified Chinese. Describe the purpose and role of the file, use the active voice, and avoid repeating the filename.

- Strong example in the target locale: "提供日期格式化和字符串清洗工具函数，被 API 层广泛使用。"
- Weak example in the target locale: "utils 文件包含工具函数。"

## Technical terms

Keep the following terms in English where there is no established translation.

- `middleware`, `hook`, `barrel`, `entry-point`
- `ORM`, `REST API`, `CI/CD`, `CRUD`
- `singleton`, `factory`, `observer`
- `interceptor`, `guard`

## Layer names

Use the following Simplified Chinese labels, or follow the team's English naming convention.

- `API 层`, `服务层`, `数据层`, `UI 层`
- `基础设施`, `配置`, `文档`
- `工具层`, `中间件层`, `测试层`
- `API Layer`, `Service Layer`, `Data Layer`
