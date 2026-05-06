# Assignment 2(a) - Git & GitHub Version Control

## Step-by-Step Git Commands

---

### Step 1: Install Git
Download from: https://www.git-scm.com/

```bash
# Check if Git is installed
git --version
```

---

### Step 2: Configure Git (First Time Setup)
```bash
git config --global user.name "Your Name"
git config --global user.email "youremail@example.com"

# Verify config
git config --list
```

---

### Step 3: Create a Project Folder & Initialize Git
```bash
mkdir myproject
cd myproject
git init
```
Output: `Initialized empty Git repository in /myproject/.git/`

---

### Step 4: Create Files and Check Status
```bash
# Create a file
echo "Hello World" > index.html

# Check status
git status
```

---

### Step 5: Add Files to Staging Area
```bash
# Add a specific file
git add index.html

# Add ALL files
git add --all
# or
git add .
```

---

### Step 6: Commit the Changes
```bash
git commit -m "First commit - added index.html"
```

---

### Step 7: View Commit History
```bash
git log
git log --oneline
```

---

### Step 8: Create & Switch Branches
```bash
# Create a new branch
git branch feature-login

# Switch to that branch
git checkout feature-login

# Create and switch in one command
git checkout -b feature-login

# List all branches
git branch
```

---

### Step 9: Merge Branch back to Main
```bash
# Go back to main branch
git checkout master

# Merge feature branch
git merge feature-login
```

---

### Step 10: Create GitHub Repository
1. Go to https://github.com
2. Sign up / Login
3. Click "New Repository"
4. Name it `myproject` → Click "Create repository"

---

### Step 11: Connect Local Repo to GitHub
```bash
git remote add origin https://github.com/your-username/myproject.git
```

---

### Step 12: Push Code to GitHub
```bash
git push --set-upstream origin master
# or simply after first push:
git push origin master
```

---

### Step 13: Pull Latest Code from GitHub
```bash
git fetch origin
git merge origin/master

# OR in one command:
git pull origin master
```

---

### Step 14: Clone a Repository
```bash
git clone https://github.com/your-username/myproject.git
```

---

## Quick Reference Table

| Command | Description |
|--------|-------------|
| `git init` | Initialize empty repository |
| `git status` | Check current status |
| `git add .` | Stage all changed files |
| `git commit -m "msg"` | Save snapshot with message |
| `git push origin master` | Upload to GitHub |
| `git pull origin master` | Download from GitHub |
| `git branch name` | Create new branch |
| `git checkout name` | Switch to branch |
| `git merge name` | Merge branch into current |
| `git log --oneline` | View commit history |
| `git clone <url>` | Copy remote repo locally |

---

## Conclusion
Git allows tracking code changes, collaborating with teams, and maintaining history of the project.
GitHub is the remote hosting service for Git repositories.
