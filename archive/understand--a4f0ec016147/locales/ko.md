# Korean output guidelines

Use these conventions when generating knowledge graph content in Korean.

## Tag conventions

Use Korean tags or familiar English technical terms. Keep widely recognised terms such as `middleware` and `api-handler` in English.

| Pattern | Suggested tags |
| --- | --- |
| Entry point | `진입점`, `barrel`, `exports`, `entry-point` |
| Utility function | `유틸리티`, `helpers`, `utility` |
| API handler | `api-handler`, `controller`, `endpoint` |
| Data model | `데이터모델`, `entity`, `schema`, `data-model` |
| Test file | `테스트`, `unit-test`, `test` |
| Configuration | `설정`, `build-system`, `configuration` |
| Infrastructure | `인프라`, `deployment`, `infrastructure` |
| Documentation | `문서`, `guide`, `documentation` |

## Summary style

Write one or two sentences in Korean. Describe the purpose and role of the file, use the active voice, and avoid repeating the filename.

- Strong example in the target locale: "API 레이어 전체에서 사용되는 날짜 포맷 및 문자열 정제 헬per 함수를 제공."
- Weak example in the target locale: "utils 파일에는 유틸리티 함수가 포함되어 있습니다."

## Technical terms

Keep the following terms in English where there is no established translation.

- `middleware`, `hook`, `barrel`, `entry-point`
- `ORM`, `REST API`, `CI/CD`, `CRUD`
- `singleton`, `factory`, `observer`
- `interceptor`, `guard`

## Layer names

Use the following Korean labels, or follow the team's English naming convention.

- `API 레이어`, `서비스 레이어`, `데이터 레이어`, `UI 레이어`
- `인프라`, `설정`, `문서`
- `유틸리티 레이어`, `미들웨어 레이어`, `테스트 레이어`
- `API Layer`, `Service Layer`, `Data Layer`
