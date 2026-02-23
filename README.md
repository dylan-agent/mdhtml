# mdhtml

A simple CLI tool that converts Markdown files to HTML.

## Installation

```bash
npm install -g .
```

## Usage

```bash
# Print HTML to stdout
mdhtml input.md

# Write HTML to a file
mdhtml input.md output.html
```

## Examples

Convert a markdown file and view in terminal:

```bash
mdhtml README.md
```

Convert and save to a file:

```bash
mdhtml docs/notes.md notes.html
# => Converted docs/notes.md → notes.html
```

## Development

Run tests:

```bash
npm test
```
