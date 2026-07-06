# Project Setup Guide for Windows

Welcome! Guide for setting up and run this website locally on your Windows computer.

### Step 1: Install Node.js

Node.js is like an engine that runs JavaScript code on your computer (not just in web browsers).

1. **Download Node.js:**
    - Open your web browser (Chrome, Edge, Firefox, etc.)
    - Go to: https://nodejs.org
    - You'll see two download buttons. Click the **LTS** version (it stands for "Long Term Support" and is more stable)
    - The website should automatically detect you're using Windows and show "Windows Installer"

2. **Install Node.js:**
    - Once downloaded, find the file in your Downloads folder (usually called something like `node-v20.x.x-x64.msi`)
    - Double-click the file to start installation
    - Click "Next" through all the screens, keeping all the default settings
    - When you see "Add to PATH", make sure it's checked ✅
    - Click "Install" and wait for it to finish
    - Click "Finish"

3. **Verify Installation:**
    - Press `Windows key + R` on your keyboard
    - Type `cmd` and press Enter (this opens Command Prompt)
    - In the black window that appears, type: `node --version`
    - Press Enter
    - You should see something like `v20.11.0` (the numbers might be different)
    - If you see this, Node.js is installed correctly!

### Step 2: Install a Code Editor

While not required to run the website, having a code editor helps if you want to look at or modify the code.

1. **Download Visual Studio Code:**
    - Go to: https://code.visualstudio.com
    - Click "Download for Windows"

2. **Install VS Code:**
    - Run the downloaded file
    - Accept the license agreement
    - Keep all default settings and click "Next" through everything
    - Make sure "Add to PATH" is checked ✅
    - Click "Install"

## Getting the Project

Now we'll download the project code to your computer.

### Step 3: Download the Project

1. **Open project in VS Code:**
    - Open VS Code
    - Click "File" > "Open Folder"
    - Navigate to the folder where you want to save the project
    - Click "Select Folder"
    - Select your project folder named "cleandhara-website"
    - VS Code should open the project folder

## Setting Up the Project

### Step 4: Install Project Dependencies

1. **Install Project Packages:**
    - Open CMD in project folder in VS Code
    - Type: `npm install`
    - Press Enter
    - Wait for it to finish
    - When it's done, you'll see your cursor ready for the next command

## Running the Website

### Step 5: Start the Development Server

1. **Start the Website:**
    - In Command Prompt (still in your project folder), type: `npm dev`
    - Press Enter
    - Wait a moment, and you should see messages like:
      ```
      ▲ Next.js 15.4.7
      - Local:        http://localhost:3000
      - Ready in 2.3s
      ```

2. **View the Website:**
    - Open your web browser
    - Go to: `http://localhost:3000`
    - You should see your website running!

### Step 8: Stopping the Website

When you're done viewing the website:
1. Go back to the Command Prompt window
2. Press `Ctrl + C` on your keyboard
3. If asked "Terminate batch job (Y/N)?", type `Y` and press Enter
4. The website will stop running
