# GitPet 🐶

GitPet is a VS Code extension that brings a virtual pet to your Git repository! Your pet lives in the VS Code sidebar and grows with you as you code. Interact with it, earn XP, unlock achievements, and use helpful productivity tools to stay motivated.

## Features

- **Sidebar Companion**: A fully animated virtual pet that lives in your VS Code Activity Bar.
- **Level Up & Evolve**: Earn XP by writing code and making Git commits. Watch your pet grow and level up!
- **Interact & Play**: Feed, play, and teach your pet new tricks. Keep its mood high to gain bonuses.
- **Morphing**: Want a change? Morph your pet between different animals (Dog, Cat, Rabbit).
- **Focus Timer**: Built-in Pomodoro-style focus timer to keep your coding sessions productive.
- **Smart Commits**: Your pet can analyze your Git changes and suggest automated commit messages.
- **Stats & Achievements**: Track your coding habits and unlock special achievements as you progress.

## How to Use

Once installed, click on the **GitPet** icon in the Activity Bar on the left side of your VS Code window to open the sidebar.

In the GitPet view, you can interact with your pet using the provided buttons:
- **Feed / Play**: Keep your pet happy and full!
- **Stats (S)**: View your current XP, Level, HP, and coding statistics.
- **Awards (A)**: Check which achievements you have unlocked.
- **Timer (T)**: Start a 25-minute focus session.
- **Commit (C)**: Generate smart commit suggestions based on your unstaged/staged changes.
- **Morph (M)**: Transform your pet into a different animal.

Your pet's state is saved automatically to `.gitpet/save.json` within your workspace, so it will remember you next time you open the project!

## Installation

### Install from VSIX (Recommended)

1. Download the `gitpet-extension-0.0.1.vsix` file.
2. Open Visual Studio Code.
3. Go to the **Extensions** view by clicking on the Extensions icon in the Activity Bar or by pressing `Ctrl+Shift+X` (`Cmd+Shift+X` on macOS).
4. Click on the `...` (Views and More Actions) menu in the top right corner of the Extensions view.
5. Select **Install from VSIX...** from the dropdown menu.
6. Locate and select the downloaded `.vsix` file and click **Install**.
7. Reload VS Code if prompted.

### Development Setup

If you want to run the extension from source:

1. Clone or download the repository.
2. Run `npm install` in the terminal to install dependencies.
3. Press `F5` to open a new VS Code window with the extension loaded in debugging mode.

---

**Keep your coding habits in check and have fun with GitPet!**
