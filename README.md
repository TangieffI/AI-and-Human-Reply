# AI or Human Guesser

A single-page web application where users guess whether a reply was written by AI or a Human.

## Features

- Display original post and reply text
- Two-button guessing interface (AI/Human)
- Real-time statistics (attempts, correct answers, accuracy)
- 10 attempt limit per session
- Clean, responsive UI

## Setup

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

## Dataset Structure

The application supports loading datasets from **Excel** (.xlsx, .xls) or **JSON** (.json) files.

### Required Format

Your dataset must have the following columns/fields:
- **`post`** (string): The original post text
- **`reply`** (string): The reply text  
- **`isAI`** (number): `1` for AI, `0` for Human

### Excel Format

Create an Excel file with three columns:
| post | reply | isAI |
|------|-------|------|
| Your post text here | Your reply text here | 1 |
| Another post | Another reply | 0 |

The first row should contain the column headers: `post`, `reply`, `isAI`

### JSON Format

Create a JSON file with an array of objects:
```json
[
  {
    "post": "Your post text here",
    "reply": "Your reply text here",
    "isAI": 1
  },
  {
    "post": "Another post",
    "reply": "Another reply",
    "isAI": 0
  }
]
```

See `example-dataset.json` for a complete example.

### How to Upload

1. Click the "Upload Dataset" button at the top of the page
2. Select your Excel (.xlsx, .xls) or JSON (.json) file
3. The application will validate and load your data automatically
4. If there are errors, they will be displayed with details

## Tech Stack

- React 18
- Vite
- Vanilla CSS
- xlsx library (for future Excel import)



