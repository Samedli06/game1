// ========================================
// Git Quest - Game Logic
// ========================================

// Game State
let currentLevelIndex = 0;
let attemptCount = 0;
let repositoryState = {};

// DOM Elements
const codeEditor = document.getElementById('codeEditor');
const checkBtn = document.getElementById('checkBtn');
const resetBtn = document.getElementById('resetBtn');
const nextLevelBtn = document.getElementById('nextLevelBtn');
const closeModalBtn = document.getElementById('closeModalBtn');
const successModal = document.getElementById('successModal');
const storyContent = document.getElementById('storyContent');
const objectiveContent = document.getElementById('objectiveContent');
const expectedResult = document.getElementById('expectedResult');
const visualResult = document.getElementById('visualResult');
const feedbackMessage = document.getElementById('feedbackMessage');
const hintBox = document.getElementById('hintBox');
const hintContent = document.getElementById('hintContent');
const attemptCountEl = document.getElementById('attemptCount');
const currentLevelEl = document.getElementById('currentLevel');
const totalLevelsEl = document.getElementById('totalLevels');
const progressFill = document.getElementById('progressFill');
const successMessage = document.getElementById('successMessage');

// ========================================
// Level Definitions
// ========================================

const levels = [
    {
        // Level 1: Git Init
        id: 1,
        title: "Level 1: The Beginning",
        story: `
            <p>Welcome, Time Traveler! You've been recruited by the Git Guardians to protect the timeline of code.</p>
            <p>Your first mission: Initialize a new Git repository in an empty project folder.</p>
            <p>Without Git, all changes will be lost in the void of time!</p>
        `,
        objective: "Initialize a Git repository using the correct command.",
        starterCode: "",
        expectedCommands: ["git init"],
        hints: [
            "The command to initialize a Git repository starts with 'git'",
            "Use 'git init' to create a new repository"
        ],
        initialState: {
            initialized: false,
            branches: [],
            commits: [],
            files: []
        },
        validateSolution: function(commands, state) {
            // Check if git init was executed
            if (commands.includes('git init')) {
                return {
                    success: true,
                    message: "Perfect! You've initialized a Git repository. The .git folder is now tracking your project!"
                };
            }
            return {
                success: false,
                message: "Not quite. You need to initialize the repository first."
            };
        }
    },
    {
        // Level 2: First Commit
        id: 2,
        title: "Level 2: First Snapshot",
        story: `
            <p>Great work! The repository is alive. But it's empty...</p>
            <p>A file called <code>README.md</code> has appeared in your project.</p>
            <p>Your mission: Save this file to Git's history by staging and committing it.</p>
        `,
        objective: "Stage the README.md file and create your first commit.",
        starterCode: "",
        expectedCommands: ["git add README.md", "git commit -m"],
        hints: [
            "First, use 'git add' to stage the file",
            "Then use 'git commit -m \"message\"' to save it. Don't forget the commit message!"
        ],
        initialState: {
            initialized: true,
            branches: ["main"],
            commits: [],
            files: [
                { name: "README.md", status: "untracked" }
            ]
        },
        validateSolution: function(commands, state) {
            const hasAdd = commands.some(cmd => cmd.includes('git add') && cmd.includes('readme.md'));
            const hasCommit = commands.some(cmd => cmd.includes('git commit') && cmd.includes('-m'));
            
            if (hasAdd && hasCommit) {
                return {
                    success: true,
                    message: "Excellent! You've created your first commit. This snapshot is now saved in Git's timeline!"
                };
            } else if (!hasAdd) {
                return {
                    success: false,
                    message: "You need to stage the file first with 'git add README.md'"
                };
            } else {
                return {
                    success: false,
                    message: "Don't forget to commit with a message: git commit -m \"your message\""
                };
            }
        }
    },
    {
        // Level 3: Branching
        id: 3,
        title: "Level 3: Parallel Timelines",
        story: `
            <p>The timeline is stable, but a new challenge emerges!</p>
            <p>You need to experiment with a new feature without affecting the main timeline.</p>
            <p>Your mission: Create a new branch called <code>feature</code> and switch to it.</p>
        `,
        objective: "Create a branch named 'feature' and switch to it.",
        starterCode: "",
        expectedCommands: ["git branch feature", "git checkout feature"],
        hints: [
            "Use 'git branch <name>' to create a new branch",
            "Use 'git checkout <name>' to switch to that branch. Or use 'git checkout -b <name>' to do both at once!"
        ],
        initialState: {
            initialized: true,
            branches: ["main"],
            currentBranch: "main",
            commits: [
                { id: "C1", message: "Initial commit" }
            ],
            files: [
                { name: "README.md", status: "committed" }
            ]
        },
        validateSolution: function(commands, state) {
            const hasBranch = commands.some(cmd => 
                (cmd.includes('git branch') && cmd.includes('feature')) ||
                (cmd.includes('git checkout -b') && cmd.includes('feature'))
            );
            const hasCheckout = commands.some(cmd => 
                (cmd.includes('git checkout') && cmd.includes('feature'))
            );
            
            if (hasBranch && hasCheckout) {
                return {
                    success: true,
                    message: "Perfect! You've created a parallel timeline. Changes here won't affect main!"
                };
            } else if (!hasBranch) {
                return {
                    success: false,
                    message: "You need to create the branch first with 'git branch feature'"
                };
            } else {
                return {
                    success: false,
                    message: "Don't forget to switch to the branch with 'git checkout feature'"
                };
            }
        }
    },
    {
        // Level 4: Merging
        id: 4,
        title: "Level 4: Convergence",
        story: `
            <p>Your feature is complete! Time to merge the timelines.</p>
            <p>You're currently on the <code>feature</code> branch with new changes.</p>
            <p>Your mission: Switch back to <code>main</code> and merge the <code>feature</code> branch into it.</p>
        `,
        objective: "Switch to main branch and merge the feature branch.",
        starterCode: "",
        expectedCommands: ["git checkout main", "git merge feature"],
        hints: [
            "First, switch to the main branch with 'git checkout main'",
            "Then merge with 'git merge feature'"
        ],
        initialState: {
            initialized: true,
            branches: ["main", "feature"],
            currentBranch: "feature",
            commits: [
                { id: "C1", message: "Initial commit", branch: "main" },
                { id: "C2", message: "Add feature", branch: "feature" }
            ],
            files: [
                { name: "README.md", status: "committed" },
                { name: "feature.js", status: "committed" }
            ]
        },
        validateSolution: function(commands, state) {
            const hasCheckoutMain = commands.some(cmd => 
                cmd.includes('git checkout') && cmd.includes('main')
            );
            const hasMerge = commands.some(cmd => 
                cmd.includes('git merge') && cmd.includes('feature')
            );
            
            if (hasCheckoutMain && hasMerge) {
                return {
                    success: true,
                    message: "Brilliant! The timelines have converged. Your feature is now part of main!"
                };
            } else if (!hasCheckoutMain) {
                return {
                    success: false,
                    message: "You need to switch to main first before merging"
                };
            } else {
                return {
                    success: false,
                    message: "Use 'git merge feature' to merge the feature branch into main"
                };
            }
        }
    },
    {
        // Level 5: Git Log
        id: 5,
        title: "Level 5: History Viewer",
        story: `
            <p>The Git Guardians need you to investigate the timeline's history.</p>
            <p>Multiple commits have been made, but we need to see them all.</p>
            <p>Your mission: View the commit history to understand what happened.</p>
        `,
        objective: "Use the command to view commit history.",
        starterCode: "",
        expectedCommands: ["git log"],
        hints: [
            "The command to view history is 'git log'",
            "This shows all commits in reverse chronological order"
        ],
        initialState: {
            initialized: true,
            branches: ["main"],
            currentBranch: "main",
            commits: [
                { id: "C1", message: "Initial commit" },
                { id: "C2", message: "Add feature" },
                { id: "C3", message: "Fix bug" }
            ],
            files: []
        },
        validateSolution: function(commands, state) {
            if (commands.some(cmd => cmd.includes('git log'))) {
                return {
                    success: true,
                    message: "Perfect! You can now see the entire history of commits!"
                };
            }
            return {
                success: false,
                message: "Use 'git log' to view the commit history"
            };
        }
    },
    {
        // Level 6: Git Status
        id: 6,
        title: "Level 6: State Inspector",
        story: `
            <p>Files are changing, but you're not sure what's been staged or modified.</p>
            <p>Your mission: Check the current status of your working directory.</p>
            <p>This is one of the most important commands you'll use daily!</p>
        `,
        objective: "Check the repository status to see what files have changed.",
        starterCode: "",
        expectedCommands: ["git status"],
        hints: [
            "Use 'git status' to see the current state",
            "This shows modified, staged, and untracked files"
        ],
        initialState: {
            initialized: true,
            branches: ["main"],
            currentBranch: "main",
            commits: [
                { id: "C1", message: "Initial commit" }
            ],
            files: [
                { name: "README.md", status: "committed" },
                { name: "index.html", status: "untracked" },
                { name: "style.css", status: "staged" }
            ]
        },
        validateSolution: function(commands, state) {
            if (commands.some(cmd => cmd.includes('git status'))) {
                return {
                    success: true,
                    message: "Great! Now you can see what's happening in your repository!"
                };
            }
            return {
                success: false,
                message: "Use 'git status' to check the repository state"
            };
        }
    },
    {
        // Level 7: Remote Connection
        id: 7,
        title: "Level 7: Connect to the Cloud",
        story: `
            <p>Your local timeline is secure, but it needs backup in the cloud!</p>
            <p>GitHub is waiting to host your repository.</p>
            <p>Your mission: Add a remote repository called <code>origin</code> pointing to GitHub.</p>
        `,
        objective: "Add a remote repository named 'origin'.",
        starterCode: "",
        expectedCommands: ["git remote add origin"],
        hints: [
            "Use 'git remote add <name> <url>' to add a remote",
            "The remote name should be 'origin' (standard convention)"
        ],
        initialState: {
            initialized: true,
            branches: ["main"],
            currentBranch: "main",
            commits: [
                { id: "C1", message: "Initial commit" }
            ],
            remotes: []
        },
        validateSolution: function(commands, state) {
            const hasRemote = commands.some(cmd => 
                cmd.includes('git remote add') && cmd.includes('origin')
            );
            
            if (hasRemote) {
                return {
                    success: true,
                    message: "Excellent! Your repository is now connected to GitHub!"
                };
            }
            return {
                success: false,
                message: "Use 'git remote add origin <url>' to connect to GitHub"
            };
        }
    },
    {
        // Level 8: Push to Remote
        id: 8,
        title: "Level 8: Upload to the Cloud",
        story: `
            <p>The connection is established! Now it's time to backup your work.</p>
            <p>Your mission: Push your commits to the remote repository on GitHub.</p>
            <p>This is the final step in sharing your code with the world!</p>
        `,
        objective: "Push your main branch to the remote repository.",
        starterCode: "",
        expectedCommands: ["git push"],
        hints: [
            "Use 'git push origin main' to push to the remote",
            "For the first push, you might need 'git push -u origin main'"
        ],
        initialState: {
            initialized: true,
            branches: ["main"],
            currentBranch: "main",
            commits: [
                { id: "C1", message: "Initial commit" },
                { id: "C2", message: "Add features" }
            ],
            remotes: ["origin"]
        },
        validateSolution: function(commands, state) {
            const hasPush = commands.some(cmd => 
                cmd.includes('git push')
            );
            
            if (hasPush) {
                return {
                    success: true,
                    message: "🎉 Congratulations! You've completed Git Quest! Your code is now safely stored on GitHub!"
                };
            }
            return {
                success: false,
                message: "Use 'git push origin main' to push your commits to GitHub"
            };
        }
    }
];

// ========================================
// Initialize Game
// ========================================

function initGame() {
    // Load progress from localStorage
    const savedLevel = localStorage.getItem('gitQuestLevel');
    if (savedLevel) {
        currentLevelIndex = parseInt(savedLevel);
    }
    
    totalLevelsEl.textContent = levels.length;
    loadLevel(currentLevelIndex);
}

// ========================================
// Load Level
// ========================================

function loadLevel(index) {
    if (index >= levels.length) {
        showGameComplete();
        return;
    }
    
    const level = levels[index];
    currentLevelIndex = index;
    attemptCount = 0;
    
    // Update UI
    currentLevelEl.textContent = `Level ${level.id}`;
    storyContent.innerHTML = level.story;
    objectiveContent.textContent = level.objective;
    codeEditor.value = level.starterCode;
    attemptCountEl.textContent = attemptCount;
    
    // Hide hint initially
    hintBox.style.display = 'none';
    feedbackMessage.classList.remove('show');
    
    // Update progress bar
    const progress = ((index) / levels.length) * 100;
    progressFill.style.width = `${progress}%`;
    
    // Initialize repository state
    repositoryState = JSON.parse(JSON.stringify(level.initialState));
    
    // Render expected and current state
    renderExpectedState(level);
    renderCurrentState();
    
    // Save progress
    localStorage.setItem('gitQuestLevel', index);
}

// ========================================
// Render Visual States
// ========================================

function renderExpectedState(level) {
    // Show what the repository should look like after correct commands
    let html = '<div class="git-visual">';
    
    if (level.id === 1) {
        html += '<p>✅ Repository initialized (.git folder created)</p>';
    } else if (level.id === 2) {
        html += `
            <div class="branch-line">
                <span class="branch-name">main</span>
                <div class="commit-chain">
                    <div class="commit">C1</div>
                </div>
            </div>
            <div class="file-list">
                <div class="file-item">
                    <span>📄 README.md</span>
                    <span class="file-status status-committed">Committed</span>
                </div>
            </div>
        `;
    } else if (level.id === 3) {
        html += `
            <div class="branch-line">
                <span class="branch-name">main</span>
                <div class="commit-chain">
                    <div class="commit">C1</div>
                </div>
            </div>
            <div class="branch-line">
                <span class="branch-name">feature ⭐</span>
                <div class="commit-chain">
                    <div class="commit">C1</div>
                </div>
            </div>
            <p style="margin-top: 1rem;">⭐ = Current branch</p>
        `;
    } else if (level.id === 4) {
        html += `
            <div class="branch-line">
                <span class="branch-name">main ⭐</span>
                <div class="commit-chain">
                    <div class="commit">C1</div>
                    <div class="commit">C2</div>
                </div>
            </div>
            <p style="margin-top: 1rem;">Feature merged into main!</p>
        `;
    } else if (level.id === 5) {
        html += `
            <p><strong>Commit History:</strong></p>
            <div style="background: #f5f5f5; padding: 1rem; border-radius: 5px; margin-top: 0.5rem;">
                <p>C3 - Fix bug</p>
                <p>C2 - Add feature</p>
                <p>C1 - Initial commit</p>
            </div>
        `;
    } else if (level.id === 6) {
        html += `
            <div class="file-list">
                <div class="file-item">
                    <span>📄 README.md</span>
                    <span class="file-status status-committed">Committed</span>
                </div>
                <div class="file-item">
                    <span>📄 index.html</span>
                    <span class="file-status status-untracked">Untracked</span>
                </div>
                <div class="file-item">
                    <span>📄 style.css</span>
                    <span class="file-status status-staged">Staged</span>
                </div>
            </div>
        `;
    } else if (level.id === 7) {
        html += `
            <p><strong>Remote Repositories:</strong></p>
            <div style="background: #f5f5f5; padding: 1rem; border-radius: 5px; margin-top: 0.5rem;">
                <p>✅ origin → https://github.com/user/repo.git</p>
            </div>
        `;
    } else if (level.id === 8) {
        html += `
            <p><strong>Local:</strong></p>
            <div class="branch-line">
                <span class="branch-name">main</span>
                <div class="commit-chain">
                    <div class="commit">C1</div>
                    <div class="commit">C2</div>
                </div>
            </div>
            <p style="margin-top: 1rem;"><strong>Remote (GitHub):</strong></p>
            <div class="branch-line">
                <span class="branch-name">origin/main</span>
                <div class="commit-chain">
                    <div class="commit">C1</div>
                    <div class="commit">C2</div>
                </div>
            </div>
            <p style="margin-top: 1rem;">✅ All commits pushed to GitHub!</p>
        `;
    }
    
    html += '</div>';
    expectedResult.innerHTML = html;
}

function renderCurrentState() {
    const level = levels[currentLevelIndex];
    let html = '<div class="git-visual">';
    
    if (level.id === 1) {
        html += repositoryState.initialized 
            ? '<p>✅ Repository initialized</p>' 
            : '<p>❌ Repository not initialized yet</p>';
    } else if (level.id === 2) {
        if (repositoryState.files && repositoryState.files.length > 0) {
            html += '<div class="file-list">';
            repositoryState.files.forEach(file => {
                html += `
                    <div class="file-item">
                        <span>📄 ${file.name}</span>
                        <span class="file-status status-${file.status}">${file.status}</span>
                    </div>
                `;
            });
            html += '</div>';
        }
    } else if (level.id === 3) {
        if (repositoryState.branches) {
            repositoryState.branches.forEach(branch => {
                const isCurrent = branch === repositoryState.currentBranch;
                html += `
                    <div class="branch-line">
                        <span class="branch-name">${branch} ${isCurrent ? '⭐' : ''}</span>
                        <div class="commit-chain">
                            <div class="commit">C1</div>
                        </div>
                    </div>
                `;
            });
        }
    } else if (level.id === 6) {
        if (repositoryState.files && repositoryState.files.length > 0) {
            html += '<div class="file-list">';
            repositoryState.files.forEach(file => {
                html += `
                    <div class="file-item">
                        <span>📄 ${file.name}</span>
                        <span class="file-status status-${file.status}">${file.status}</span>
                    </div>
                `;
            });
            html += '</div>';
        }
    } else {
        html += '<p>Execute commands to see changes...</p>';
    }
    
    html += '</div>';
    visualResult.innerHTML = html;
}

// ========================================
// Check Answer
// ========================================

function checkAnswer() {
    const userCode = codeEditor.value.trim();
    if (!userCode) {
        showFeedback('Please enter some Git commands!', false);
        return;
    }
    
    attemptCount++;
    attemptCountEl.textContent = attemptCount;
    
    // Parse commands (one per line)
    const commands = userCode.split('\n')
        .map(cmd => cmd.trim().toLowerCase())
        .filter(cmd => cmd.length > 0);
    
    // Validate solution
    const level = levels[currentLevelIndex];
    const result = level.validateSolution(commands, repositoryState);
    
    if (result.success) {
        showFeedback(result.message, true);
        setTimeout(() => {
            showSuccessModal(level);
        }, 1000);
    } else {
        showFeedback(result.message, false);
        
        // Show hint after 2 failed attempts
        if (attemptCount >= 2 && level.hints) {
            const hintIndex = Math.min(attemptCount - 2, level.hints.length - 1);
            hintContent.textContent = level.hints[hintIndex];
            hintBox.style.display = 'block';
        }
    }
}

// ========================================
// Feedback & Modal
// ========================================

function showFeedback(message, isSuccess) {
    feedbackMessage.textContent = message;
    feedbackMessage.className = 'feedback-message show ' + (isSuccess ? 'success' : 'error');
}

function showSuccessModal(level) {
    successMessage.textContent = `You've mastered: ${level.objective}`;
    successModal.classList.add('show');
}

function hideSuccessModal() {
    successModal.classList.remove('show');
}

function showGameComplete() {
    storyContent.innerHTML = `
        <h2>🎉 Congratulations, Git Guardian!</h2>
        <p>You've completed all missions and mastered the essential Git commands!</p>
        <p>You're now ready to manage code like a pro.</p>
    `;
    objectiveContent.textContent = "Game Complete!";
    expectedResult.innerHTML = '<p style="text-align: center; font-size: 3rem;">🏆</p>';
    visualResult.innerHTML = '<p style="text-align: center; font-size: 3rem;">🎊</p>';
    codeEditor.disabled = true;
    checkBtn.disabled = true;
}

// ========================================
// Reset Level
// ========================================

function resetLevel() {
    codeEditor.value = levels[currentLevelIndex].starterCode;
    attemptCount = 0;
    attemptCountEl.textContent = attemptCount;
    hintBox.style.display = 'none';
    feedbackMessage.classList.remove('show');
    repositoryState = JSON.parse(JSON.stringify(levels[currentLevelIndex].initialState));
    renderCurrentState();
}

// ========================================
// Event Listeners
// ========================================

checkBtn.addEventListener('click', checkAnswer);
resetBtn.addEventListener('click', resetLevel);

nextLevelBtn.addEventListener('click', () => {
    hideSuccessModal();
    loadLevel(currentLevelIndex + 1);
});

closeModalBtn.addEventListener('click', () => {
    hideSuccessModal();
});

// Allow Enter key to submit (with Shift+Enter for new line)
codeEditor.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && e.ctrlKey) {
        e.preventDefault();
        checkAnswer();
    }
});

// ========================================
// Start Game
// ========================================

initGame();

