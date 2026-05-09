# Bug Report

## Bug Title

Duplicate email accepted by API

---

## Module

User Registration API

---

## Severity

High

---

## Priority

High

---

## Steps to Reproduce

1. Open Postman
2. Send POST request to:

```txt
http://localhost:3000/users
```

3. Use existing email:

```json
{
  "name": "Test User",
  "email": "ali@test.com",
  "age": 25
}
```

4. Click Send

---

## Expected Result

API should reject duplicate email.

---

## Actual Result

Duplicate email inserted successfully.

---

## Status

Open