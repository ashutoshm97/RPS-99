
# Rock Paper Scissors x99

A modern, strategic twist on the classic game. Assign strength points to your moves and outsmart your opponent! Built with vanilla HTML, CSS, and JavaScript.

---

## 🌟 Features

* **Strategic Gameplay**: Distribute 99 strength points across your three moves (Rock, Paper, Scissors) to create a unique strategy.
* **Multiple Game Modes**: Play against another person (**Human vs. Human**) or challenge the AI (**Computer Player**).
* **Interactive UI**: Enjoy a clean, responsive interface with smooth animations and sound effects for an engaging experience.
* **Instant Feedback**: See visual indicators for moves, round results, and the overall game winner.

---

## 🎮 How to Play

1.  **Choose Game Mode**: Select whether you're playing against another human or the computer.
2.  **Assign Moves**: For each of your three available slots, select a move type (Rock, Paper, or Scissors).
3.  **Distribute Points**: Allocate your 99 strength points among your three chosen moves. The higher the points, the stronger the move!
4.  **Battle It Out**: Finalize your moves and play through the rounds.
5.  **Declare a Winner**: The player who wins the most rounds is crowned the overall champion.

---

## 🛠️ Getting Started

Follow these instructions to get a local copy of the project up and running.

### Prerequisites

You need [Node.js](https://nodejs.org/) and [npm](https://www.npmjs.com/) installed to run the testing suite.

### Installation

1.  **Clone the repository:**
    ```bash
    git clone [https://github.com/yourusername/rock-paper-scissors-x99.git](https://github.com/yourusername/rock-paper-scissors-x99.git)
    ```
2.  **Navigate to the project directory:**
    ```bash
    cd rock-paper-scissors-x99
    ```
3.  **Install testing dependencies:**
    ```bash
    npm install
    ```

### Running the Game

Simply open the `index.html` file in your web browser (Chrome is recommended for best performance).

---

## 🧪 Running the Tests

A testing suite is included to verify all essential functionality and edge cases. To run the tests, execute the following command in your terminal:

```bash
npm run test


---

The console will display a list of passing and failing tests, with detailed output for any failures to help with debugging.

📁 **Project Structure**
```
rock-paper-scissors-x99/
├── audio/          # Game sound effects
├── css/            # Stylesheets (style.css)
├── img/            # Images and icons
├── js/             # JavaScript files
│   ├── game-logic.js # Core game logic
│   └── view-logic.js # DOM manipulation and UI logic
├── test/           # Test files
│   └── test.js     # Main test suite
├── index.html      # Main HTML file
├── README.md       # This file
└── package.json    # Project metadata and dependencies
```

📝 **Development Notes**
This project was developed to meet specific implementation requirements.

### Required Functions
Key functions that needed to be implemented include:

- `getGameWinner()`: Compares both players' move types and values for the entire game to return the winner ('Player One', 'Player Two', or 'Tie').
- `setComputerMoves()`: A bonus function that assigns three random moves for the computer player. Move types are chosen randomly, and move values are randomly generated but must sum to 99.

### Implementation Disclaimer
The implementation was intentionally constrained to the material covered in the Build Web APIs From Scratch course, focusing on core JS types, variables, functions, and scope. It avoids more advanced language features and design patterns that might be seen in a production application.

🤝 **Contributing**
Pull requests are welcome! For major changes, please open an issue first to discuss what you would like to change.

📄 **License**
This project is licensed under the MIT License. See the LICENSE file for details.
#
---

The console will display a list of passing and failing tests, with detailed output for any failures to help with debugging.

📁 **Project Structure**
```
rock-paper-scissors-x99/
├── audio/          # Game sound effects
├── css/            # Stylesheets (style.css)
├── img/            # Images and icons
├── js/             # JavaScript files
│   ├── game-logic.js # Core game logic
│   └── view-logic.js # DOM manipulation and UI logic
├── test/           # Test files
│   └── test.js     # Main test suite
├── index.html      # Main HTML file
├── README.md       # This file
└── package.json    # Project metadata and dependencies
```

📝 **Development Notes**
This project was developed to meet specific implementation requirements.

### Required Functions
Key functions that needed to be implemented include:

- `getGameWinner()`: Compares both players' move types and values for the entire game to return the winner ('Player One', 'Player Two', or 'Tie').
- `setComputerMoves()`: A bonus function that assigns three random moves for the computer player. Move types are chosen randomly, and move values are randomly generated but must sum to 99.

### Implementation Disclaimer
The implementation was intentionally constrained to the material covered in the Build Web APIs From Scratch course, focusing on core JS types, variables, functions, and scope. It avoids more advanced language features and design patterns that might be seen in a production application.

🤝 **Contributing**
Pull requests are welcome! For major changes, please open an issue first to discuss what you would like to change.

📄 **License**
This project is licensed under the MIT License. See the LICENSE file for details.