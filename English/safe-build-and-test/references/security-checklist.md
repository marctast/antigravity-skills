# Security Checklist

This checklist serves as a guide for the security review before completing programming tasks:

## 1. Data Injection & Injection Protection
- [ ] Are SQL queries executed exclusively using parameterized statements / ORM?
- [ ] Are shell commands or system calls executed without passing unvalidated parameters?

## 2. Input Control & Validation
- [ ] Are all user inputs validated for type (e.g., number, string), expected length, and allowed value ranges?
- [ ] Are special characters or potentially malicious HTML/script code neutralized (escaping/sanitizing)?

## 3. Confidential Data & Secrets
- [ ] Are there no passwords, API keys, private keys, or credentials stored in the source code?
- [ ] Are environment variables (`.env`) or a secure key store used?
- [ ] Are `.env` files listed in `.gitignore`?

## 4. File System & Paths
- [ ] Are file paths protected against Directory Traversal (`../`)?
- [ ] Are uploaded or processed files restricted to allowed file extensions and formats?

## 5. Error Handling & Information Security
- [ ] Are internal error messages, database structures, or stack traces prevented from being exposed to the end user?
- [ ] Are errors logged cleanly without leaving sensitive data in the log file?
