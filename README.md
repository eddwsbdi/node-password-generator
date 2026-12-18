# Node Password Generator

A simple command-line password generator written in JavaScript. It uses Node's built-in `crypto` module for secure random numbers and has no dependencies.

## Features
- Custom password length (4 to 128)
- Always includes lowercase and uppercase letters
- Optional digits and symbols
- Generate several passwords at once
- Strength estimate in bits

## Requirements
- Node.js 14 or newer

## Usage
```bash
node password.js                          # 16 characters
node password.js 24                       # 24 characters
node password.js 20 --no-symbols          # letters and digits only
node password.js 12 --no-digits --count=5 # five passwords
```

## Options
| Option | Description |
|--------|-------------|
| `[length]` | Password length, 4 to 128 (default 16) |
| `--no-symbols` | Leave out symbols |
| `--no-digits` | Leave out digits |
| `--count=N` | Generate N passwords, 1 to 50 (default 1) |

## Example Output
```
k7#Qm2x!Vb9eTr4w

Length: 16 | Strength: Strong (~105 bits)
```
(Your password will differ.)

## Project Structure
```
node-password-generator/
├── password.js
├── README.md
└── .gitignore
```

## License
MIT
