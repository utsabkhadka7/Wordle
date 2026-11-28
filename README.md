<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# React Wordle Game

A Wordle-style word guessing game developed using React and Vite as a university project.

## Features

- 6 attempts to guess a 5-letter word
- Interactive 6 × 5 game board
- Physical keyboard support
- Virtual on-screen keyboard
- Green, yellow, and gray feedback
- Correct handling of repeated letters
- Win and lose conditions
- Game restart functionality

## Technologies Used

- React
- JavaScript
- CSS
- Vite

## Installation and Setup

1. Clone or download the repository.
2. Open the project folder in a terminal.
3. Install dependencies:

   `npm install`

4. Start the development server:

   `npm run dev`

5. Open the local URL displayed in the terminal.

## Build

To generate a production build:

`npm run build`

## Project Structure

- `src/App.jsx` – Main application and game state
- `src/components/` – Reusable React components
- `src/utils/gameLogic.js` – Guess evaluation logic
