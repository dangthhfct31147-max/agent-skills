# Vietnamese output guidelines

Use these conventions when generating knowledge graph content in Vietnamese.

## Tag conventions

Use Vietnamese tags or familiar English technical terms. Keep widely recognised terms such as `middleware` and `api-handler` in English.

| Pattern | Suggested tags |
| --- | --- |
| Entry point | `điểm-vào`, `barrel`, `exports`, `entry-point` |
| Utility function | `tiện-ích`, `helpers`, `utility` |
| API handler | `api-handler`, `controller`, `endpoint` |
| Data model | `mô-hình-dữ-liệu`, `entity`, `schema`, `data-model` |
| Test file | `kiểm-thử`, `unit-test`, `test` |
| Configuration | `cấu-hình`, `build-system`, `configuration` |
| Infrastructure | `hạ-tầng`, `deployment`, `infrastructure` |
| Documentation | `tài-liệu`, `guide`, `documentation` |

## Summary style

Write one or two sentences in Vietnamese. Describe the purpose and role of the file, use the active voice, and avoid repeating the filename.

- Strong example in the target locale: "Cung cấp các hàm tiện ích định dạng ngày và làm sạch chuỗi được dùng trong toàn bộ tầng API."
- Weak example in the target locale: "Tệp utils chứa các hàm tiện ích."

## Technical terms

Keep the following terms in English where there is no established translation.

- `middleware`, `hook`, `barrel`, `entry-point`
- `ORM`, `REST API`, `CI/CD`, `CRUD`
- `singleton`, `factory`, `observer`
- `interceptor`, `guard`

## Layer names

Use the following Vietnamese labels, or follow the team's English naming convention.

- `Tầng API`, `Tầng dịch vụ`, `Tầng dữ liệu`, `Tầng giao diện`
- `Hạ tầng`, `Cấu hình`, `Tài liệu`
- `Tầng tiện ích`, `Tầng middleware`, `Tầng kiểm thử`
- `API Layer`, `Service Layer`, `Data Layer`
