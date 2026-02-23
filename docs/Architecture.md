# Architecture: mdhtml

- Runtime: Node.js
- CLI entrypoint in `src/cli.js`
- Markdown conversion using a markdown parser library (e.g. `marked`)
- File I/O using Node fs APIs
- Package bin mapping exposes `mdhtml`
- Tests in `test/` using Node built-in test runner
