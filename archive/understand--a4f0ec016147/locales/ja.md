# Japanese output guidelines

Use these conventions when generating knowledge graph content in Japanese.

## Tag conventions

Use Japanese tags or familiar English technical terms. Keep widely recognised terms such as `middleware` and `api-handler` in English.

| Pattern | Suggested tags |
| --- | --- |
| Entry point | `入口点`, `barrel`, `exports`, `entry-point` |
| Utility function | `ユーティリティ`, `helpers`, `utility` |
| API handler | `api-handler`, `controller`, `endpoint` |
| Data model | `データモデル`, `entity`, `schema`, `data-model` |
| Test file | `テスト`, `unit-test`, `test` |
| Configuration | `設定`, `build-system`, `configuration` |
| Infrastructure | `インフラ`, `deployment`, `infrastructure` |
| Documentation | `ドキュメント`, `guide`, `documentation` |

## Summary style

Write one or two sentences in Japanese. Describe the purpose and role of the file, use the active voice, and avoid repeating the filename.

- Strong example in the target locale: "API層全体で使用される日付フォーマットと文字列サニタイズのヘルパー関数を提供。"
- Weak example in the target locale: "utilsファイルにはユーティリティ関数が含まれています。"

## Technical terms

Keep the following terms in English where there is no established translation.

- `middleware`, `hook`, `barrel`, `entry-point`
- `ORM`, `REST API`, `CI/CD`, `CRUD`
- `singleton`, `factory`, `observer`
- `interceptor`, `guard`

## Layer names

Use the following Japanese labels, or follow the team's English naming convention.

- `API層`, `サービス層`, `データ層`, `UI層`
- `インフラ`, `設定`, `ドキュメント`
- `ユーティリティ層`, `ミドルウェア層`, `テスト層`
- `API Layer`, `Service Layer`, `Data Layer`
