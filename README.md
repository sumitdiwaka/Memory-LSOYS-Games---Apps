Mind Meld: A Memory Match Game
Mind Meld is a sleek, modern, and responsive card-matching memory game built as a frontend development assignment. The game challenges players to find all matching pairs of cards in the shortest amount of time and with the fewest moves. It features a clean user interface, smooth animations, and a persistent leaderboard to encourage replayability.

Features
Interactive Dashboard: A welcoming main menu that displays the game's title, description, and the current leaderboard.

Player Name Entry: Personalizes the experience by asking for the player's name before starting.

Classic Memory Gameplay: A 4x4 grid of cards that players flip two at a time to find matching pairs.

Score Tracking: The game tracks both the number of moves and the elapsed time.

Persistent Leaderboard: Automatically saves the top 5 scores (based on time, then moves) to the browser's local storage. The leaderboard logic ensures only the best score for each player is recorded.

Game State Management: Includes a pause/resume feature, a restart button, and options to return to the dashboard or play again after winning.

Stunning UI & Animations: Built with Tailwind CSS for a clean, modern aesthetic and Framer Motion for fluid, satisfying animations on card flips and screen transitions.

Fully Responsive: The layout is optimized for a seamless experience on all devices, from mobile phones to desktops.

Tech Stack
Framework: React

Build Tool: Vite

Styling: Tailwind CSS

Animations: Framer Motion

Project Setup and Installation
To run this project locally, follow these simple steps:

Clone the repository:

git clone <your-repository-url>

Navigate to the project directory:

cd mind-meld-game

Install dependencies:

npm install

Start the development server:

npm run dev

The application will now be running on http://localhost:5173 (or the next available port).

Code Structure
To meet the assignment's requirement for a single-file deliverable, the entire application has been developed within src/App.jsx.

However, the code is intentionally organized internally to demonstrate professional best practices. This simulates how the project would be structured in a real-world, multi-file environment with a clear separation of concerns.

The ideal, multi-file structure would be:

src/components/: For reusable UI components like Card.jsx and LeaderboardDisplay.jsx.

src/views/ or src/pages/: For major application screens like DashboardView.jsx, NameEntryView.jsx, and GameView.jsx.

src/App.jsx: The main application root that manages state and renders the appropriate view.

This simulated structure is used within the single file to keep the code clean, modular, and easy to understand.