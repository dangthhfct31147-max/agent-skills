---
name: api-and-interface-design
description: "Design or edit REST/GraphQL API and public interface: schema, errors, compatibility, validation and idempotency according to project contract."
license: MIT
---

# Design stable API and interface

Adapted from Addy Osmani. [Source version](references/upstream.md) has contract, error, pagination and idempotency examples; Read the section appropriate to the task. See the [upstream attribution and pinned source](../../README.md#sources).

1. Read existing caller, schema, auth and contract. Specify public input/output, errors, and behavior that must be kept before deployment.
2. Keep project conventions on field names, enums, errors, and pagination. The camelCase, UPPER_SNAKE or PATCH options in the example are illustrative; Changing the convention/API you are using requires a clear migration target.
3. Validate data at the trust boundary, including provider responses. Control authority and operational invariants where they need to be secured; Data coming from the database does not prove that the caller has authority or that the data is valid.
4. Prioritize compatibility changes. If you have to break the contract, identify the caller, migration route and how to check. With collections that can grow large, choose limits and pagination according to needs.
5. For operations with side effects that can be retried, determine how to handle duplicates and unknown states. If you use idempotency key, the key is stable as intended; atomic claim; check payload; Specifies that the request is running and the time saved according to the actual retry path. No default timeout means the side effect has not occurred.
6. Check contracts, errors, access permissions and related retries using existing tests or required regression cases. Update documentation/API types accordingly.

The original document describes many cases; Only apply the necessary mechanism for the scope and risk being treated.
