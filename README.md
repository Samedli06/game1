# 🚀 Git Quest - Interactive Git Learning Game

An educational game inspired by Flexbox Froggy, designed to teach Git & GitHub commands through interactive, hands-on missions.

## 🎮 Game Overview

**Git Quest** is a level-based coding game where players learn Git commands by solving real-world scenarios. Players take on the role of a "Time Traveler" recruited by the Git Guardians to protect code timelines.

### Core Features
- ✅ 8 progressive levels covering essential Git commands
- ✅ Real-time validation of Git commands
- ✅ Visual feedback showing repository state
- ✅ Hint system after failed attempts
- ✅ Progress saved in localStorage
- ✅ Clean, beginner-friendly UI
- ✅ No frameworks - Pure HTML, CSS, JavaScript

## 📚 What You'll Learn

### Level 1: Git Init
- **Command:** `git init`
- **Concept:** Initialize a Git repository
- **Story:** Start your journey by creating your first repository

### Level 2: First Commit
- **Commands:** `git add`, `git commit -m`
- **Concept:** Staging and committing files
- **Story:** Save your first snapshot to Git history

### Level 3: Branching
- **Commands:** `git branch`, `git checkout`
- **Concept:** Creating and switching branches
- **Story:** Create parallel timelines for experimentation

### Level 4: Merging
- **Commands:** `git checkout`, `git merge`
- **Concept:** Merging branches
- **Story:** Combine your feature branch back into main

### Level 5: History Viewer
- **Command:** `git log`
- **Concept:** Viewing commit history
- **Story:** Investigate the timeline's past

### Level 6: State Inspector
- **Command:** `git status`
- **Concept:** Checking repository status
- **Story:** See what files have changed

### Level 7: Remote Connection
- **Command:** `git remote add`
- **Concept:** Connecting to GitHub
- **Story:** Link your local repo to the cloud

### Level 8: Push to Cloud
- **Command:** `git push`
- **Concept:** Uploading commits to GitHub
- **Story:** Backup your work to the remote repository

## 🎯 How It Works

### Game Mechanics

1. **Split Screen Layout**
   - **Left Panel:** Mission story, objectives, hints, and expected results
   - **Right Panel:** Code editor (terminal) and live repository visualization

2. **Validation System**
   - Players type Git commands (one per line)
   - Click "Check Answer" or press Ctrl+Enter
   - Commands are validated against expected solutions
   - Immediate feedback shows success or helpful error messages

3. **Hint System**
   - Hints appear after 2 failed attempts
   - Progressive hints guide players without giving away the answer
   - Encourages learning through trial and error

4. **Progress Tracking**
   - Current level saved to localStorage
   - Progress bar shows overall completion
   - Players can return and continue where they left off

### Validation Logic

Each level has a custom `validateSolution()` function that:
1. Parses user input (commands split by newlines)
2. Checks for required Git commands
3. Validates command order and parameters
4. Returns success/failure with specific feedback

Example validation (Level 2):
```javascript
validateSolution: function(commands, state) {
    const hasAdd = commands.some(cmd => 
        cmd.includes('git add') && cmd.includes('README.md')
    );
    const hasCommit = commands.some(cmd => 
        cmd.includes('git commit') && cmd.includes('-m')
    );
    
    if (hasAdd && hasCommit) {
        return { success: true, message: "Excellent!" };
    } else if (!hasAdd) {
        return { success: false, message: "Stage the file first" };
    }
    // ... more validation
}
```

## 🛠️ Technical Implementation

### File Structure
```
git-quest/
├── index.html      # Main game structure
├── style.css       # All styling and responsive design
├── script.js       # Game logic, validation, state management
└── README.md       # Documentation
```

### Key Components

#### 1. Level System (`script.js`)
- Array of level objects with:
  - Story and objectives
  - Expected commands
  - Initial repository state
  - Custom validation function
  - Hint progression

#### 2. State Management
- `repositoryState` object tracks:
  - Initialized status
  - Branches and current branch
  - Commits
  - Files and their status
  - Remote connections

#### 3. Visual Rendering
- `renderExpectedState()` - Shows goal state
- `renderCurrentState()` - Shows current repo state
- Dynamic HTML generation for branches, commits, files

#### 4. User Interface
- Terminal-style code editor
- Visual repository representation
- Modal for level completion
- Progress tracking

## 🚀 How to Run

1. **Clone or Download** the project files
2. **Open** `index.html` in any modern web browser
3. **Start Playing!** No build process or dependencies needed

```bash
# If using a local server (optional)
python -m http.server 8000
# or
npx serve
```

Then navigate to `http://localhost:8000`

## 🎨 Design Philosophy

### Inspired by Flexbox Froggy
- **Learn by Doing:** No passive reading, only active coding
- **Immediate Feedback:** See results instantly
- **Progressive Difficulty:** Each level builds on previous knowledge
- **Visual Learning:** See Git concepts visually represented
- **Gamification:** Story-driven missions make learning engaging

### Beginner-Friendly Approach
- One concept per level
- Clear objectives and expectations
- Helpful error messages (not just "wrong")
- Hints that guide without spoiling
- Visual representation of abstract Git concepts

## 🔧 Customization & Extension

### Adding New Levels

Add a new level object to the `levels` array in `script.js`:

```javascript
{
    id: 9,
    title: "Level 9: Your Title",
    story: `<p>Your story here...</p>`,
    objective: "What the player needs to do",
    starterCode: "",
    expectedCommands: ["git command"],
    hints: ["Hint 1", "Hint 2"],
    initialState: {
        // Define initial repo state
    },
    validateSolution: function(commands, state) {
        // Your validation logic
        return { success: true/false, message: "..." };
    }
}
```

### Modifying Validation

Each level's validation is independent. Customize the logic to:
- Check specific command parameters
- Validate command order
- Accept multiple correct solutions
- Provide context-specific feedback

### Styling Changes

All styles are in `style.css` with CSS variables for easy theming:

```css
:root {
    --primary-color: #f05032;  /* Git orange */
    --success-color: #27ae60;
    --error-color: #e74c3c;
    /* ... more variables */
}
```

## 📱 Responsive Design

- Desktop: Full split-screen layout
- Tablet: Stacked layout maintained
- Mobile: Single-column, optimized for touch

## 🎓 Educational Value

### Learning Outcomes
After completing Git Quest, players will be able to:
- ✅ Initialize Git repositories
- ✅ Stage and commit changes
- ✅ Create and manage branches
- ✅ Merge branches
- ✅ View repository history and status
- ✅ Connect to remote repositories (GitHub)
- ✅ Push code to remote servers

### Real-World Application
All commands taught are used daily by professional developers. The game provides a safe environment to practice before working with real repositories.

## 🌟 Future Enhancements

Potential additions:
- More levels (git pull, git clone, git rebase, git stash)
- Conflict resolution scenarios
- Collaborative Git workflows
- Achievement system
- Leaderboard (time-based challenges)
- Multiple difficulty modes
- Sound effects and animations

## 📄 License

This is an educational project. Feel free to use, modify, and distribute for learning purposes.

## 🤝 Contributing

Ideas for improvement:
1. Add more levels for advanced Git commands
2. Improve visual representations
3. Add animations for Git operations
4. Create difficulty modes (beginner/advanced)
5. Add internationalization (multiple languages)

---

**Happy Learning! 🚀**

Master Git one command at a time, and become a Git Guardian!

