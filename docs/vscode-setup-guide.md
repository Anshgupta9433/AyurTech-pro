# Visual Studio Code Setup Guide - AyurRecommend Pro

## 🛠️ Essential VS Code Extensions

### **1. Core Development Extensions**

#### **ES7+ React/Redux/React-Native snippets**
- **Extension ID**: `dsznajder.es7-react-js-snippets`
- **Purpose**: Provides React code snippets and shortcuts
- **Why Essential**: Speeds up React component development with pre-built templates

#### **TypeScript Importer**
- **Extension ID**: `pmneo.tsimporter`
- **Purpose**: Automatically imports TypeScript modules
- **Why Essential**: Saves time on import statements and reduces errors

#### **Auto Rename Tag**
- **Extension ID**: `formulahendry.auto-rename-tag`
- **Purpose**: Automatically renames paired HTML/JSX tags
- **Why Essential**: Prevents mismatched tags in JSX components

#### **Bracket Pair Colorizer 2**
- **Extension ID**: `coenraads.bracket-pair-colorizer-2`
- **Purpose**: Colors matching brackets for better code readability
- **Why Essential**: Helps navigate complex nested JSX structures

### **2. React & TypeScript Extensions**

#### **React Extension Pack**
- **Extension ID**: `jawandarajbir.react-vscode-extension-pack`
- **Purpose**: Bundle of React-related extensions
- **Includes**: React snippets, JSX support, component generators

#### **TypeScript Hero**
- **Extension ID**: `rbbit.typescript-hero`
- **Purpose**: Advanced TypeScript support and refactoring
- **Why Essential**: Better IntelliSense and code organization

#### **vscode-styled-components**
- **Extension ID**: `styled-components.vscode-styled-components`
- **Purpose**: Syntax highlighting for styled-components (if used)
- **Why Useful**: Better CSS-in-JS support

### **3. Tailwind CSS Extensions**

#### **Tailwind CSS IntelliSense**
- **Extension ID**: `bradlc.vscode-tailwindcss`
- **Purpose**: Autocomplete and syntax highlighting for Tailwind classes
- **Why Essential**: Critical for Tailwind development - provides class suggestions

#### **Headwind**
- **Extension ID**: `heybourn.headwind`
- **Purpose**: Sorts Tailwind CSS classes automatically
- **Why Useful**: Maintains consistent class ordering

#### **Tailwind Docs**
- **Extension ID**: `austenc.tailwind-docs`
- **Purpose**: Quick access to Tailwind documentation
- **Why Useful**: Instant reference without leaving VS Code

### **4. Code Quality & Formatting**

#### **ESLint**
- **Extension ID**: `dbaeumer.vscode-eslint`
- **Purpose**: JavaScript/TypeScript linting
- **Why Essential**: Catches errors and enforces code standards

#### **Prettier - Code formatter**
- **Extension ID**: `esbenp.prettier-vscode`
- **Purpose**: Code formatting
- **Why Essential**: Maintains consistent code style

#### **Error Lens**
- **Extension ID**: `usernamehw.errorlens`
- **Purpose**: Highlights errors and warnings inline
- **Why Useful**: Immediate error visibility

### **5. Git & Version Control**

#### **GitLens — Git supercharged**
- **Extension ID**: `eamodio.gitlens`
- **Purpose**: Enhanced Git capabilities
- **Why Useful**: Better Git history and blame information

#### **Git Graph**
- **Extension ID**: `mhutchie.git-graph`
- **Purpose**: Visual Git repository graph
- **Why Useful**: Better understanding of Git history

### **6. Development Tools**

#### **Live Server**
- **Extension ID**: `ritwickdey.liveserver`
- **Purpose**: Local development server with live reload
- **Why Useful**: Quick testing of static files

#### **REST Client**
- **Extension ID**: `humao.rest-client`
- **Purpose**: Test API endpoints directly in VS Code
- **Why Useful**: Testing backend APIs without external tools

#### **Thunder Client**
- **Extension ID**: `rangav.vscode-thunder-client`
- **Purpose**: Lightweight REST API client
- **Why Useful**: Alternative to Postman within VS Code

### **7. Productivity Extensions**

#### **Auto Import - ES6, TS, JSX, TSX**
- **Extension ID**: `steoates.autoimport`
- **Purpose**: Automatically imports modules
- **Why Useful**: Reduces manual import statements

#### **Path Intellisense**
- **Extension ID**: `christian-kohler.path-intellisense`
- **Purpose**: Autocompletes file paths
- **Why Useful**: Prevents path errors in imports

#### **npm Intellisense**
- **Extension ID**: `christian-kohler.npm-intellisense`
- **Purpose**: Autocompletes npm modules in import statements
- **Why Useful**: Faster package imports

### **8. Documentation & Comments**

#### **Better Comments**
- **Extension ID**: `aaron-bond.better-comments`
- **Purpose**: Colorful and categorized comments
- **Why Useful**: Better code documentation

#### **Document This**
- **Extension ID**: `oouo-diogo-perdigao.docthis`
- **Purpose**: Generates JSDoc comments
- **Why Useful**: Automatic documentation generation

### **9. Theme & UI Extensions**

#### **Material Icon Theme**
- **Extension ID**: `pkief.material-icon-theme`
- **Purpose**: Better file icons
- **Why Useful**: Improved visual file identification

#### **One Dark Pro**
- **Extension ID**: `zhuangtongfa.material-theme`
- **Purpose**: Popular dark theme
- **Why Useful**: Comfortable coding environment

## ⚙️ VS Code Settings Configuration

### **Create `.vscode/settings.json`**
```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true,
    "source.organizeImports": true
  },
  "emmet.includeLanguages": {
    "javascript": "javascriptreact",
    "typescript": "typescriptreact"
  },
  "typescript.preferences.importModuleSpecifier": "relative",
  "typescript.suggest.autoImports": true,
  "tailwindCSS.includeLanguages": {
    "typescript": "typescript",
    "typescriptreact": "typescriptreact"
  },
  "tailwindCSS.experimental.classRegex": [
    "tw`([^`]*)",
    ["clsx\\(([^)]*)\\)", "(?:'|\"|`)([^']*)(?:'|\"|`)"]
  ],
  "files.associations": {
    "*.css": "tailwindcss"
  },
  "editor.quickSuggestions": {
    "strings": true
  }
}
```

### **Create `.vscode/extensions.json`**
```json
{
  "recommendations": [
    "dsznajder.es7-react-js-snippets",
    "bradlc.vscode-tailwindcss",
    "dbaeumer.vscode-eslint",
    "esbenp.prettier-vscode",
    "pmneo.tsimporter",
    "formulahendry.auto-rename-tag",
    "eamodio.gitlens",
    "usernamehw.errorlens",
    "christian-kohler.path-intellisense",
    "pkief.material-icon-theme"
  ]
}
```

## 🚀 Quick Setup Commands

### **1. Install Node.js and npm**
```bash
# Check if Node.js is installed
node --version
npm --version

# If not installed, download from https://nodejs.org/
```

### **2. Install Project Dependencies**
```bash
# Navigate to project directory
cd ayur-recommend-pro

# Install dependencies
npm install

# Start development server
npm run dev
```

### **3. VS Code Workspace Setup**
```bash
# Open project in VS Code
code .

# Install recommended extensions (VS Code will prompt)
# Or install manually using Command Palette (Ctrl+Shift+P)
# Type: Extensions: Install Extensions
```

## 🔧 Development Workflow

### **1. File Structure Navigation**
- Use `Ctrl+P` (Quick Open) to quickly navigate files
- Use `Ctrl+Shift+E` to open Explorer panel
- Use `Ctrl+Shift+F` for global search

### **2. Code Editing Shortcuts**
- `Ctrl+D` - Select next occurrence
- `Alt+Shift+Down` - Duplicate line
- `Ctrl+/` - Toggle comment
- `Shift+Alt+F` - Format document

### **3. Terminal Integration**
- `Ctrl+`` (backtick) - Toggle integrated terminal
- Run multiple terminals for different tasks:
  - Terminal 1: `npm run dev` (development server)
  - Terminal 2: `npm run lint` (linting)
  - Terminal 3: Git commands

### **4. Debugging Setup**
Create `.vscode/launch.json`:
```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "name": "Launch Chrome",
      "request": "launch",
      "type": "chrome",
      "url": "http://localhost:5173",
      "webRoot": "${workspaceFolder}/src"
    }
  ]
}
```

## 📦 Package Manager Integration

### **npm Scripts in VS Code**
- Use `npm` extension to run scripts from sidebar
- Or use Command Palette: `npm: Run Script`

### **Available Scripts**
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run lint         # Run ESLint
npm run preview      # Preview production build
```

## 🎨 Tailwind CSS Development

### **IntelliSense Configuration**
Ensure Tailwind CSS IntelliSense works properly:
1. Install `bradlc.vscode-tailwindcss` extension
2. Create `tailwind.config.js` in project root
3. Restart VS Code for full IntelliSense

### **Class Sorting**
Install Headwind extension for automatic class sorting:
- Classes will be sorted on save
- Maintains consistent ordering

## 🔍 Debugging Tips

### **Common Issues & Solutions**

#### **TypeScript Errors**
- Ensure TypeScript extension is enabled
- Check `tsconfig.json` configuration
- Restart TypeScript server: `Ctrl+Shift+P` → "TypeScript: Restart TS Server"

#### **Import Errors**
- Use relative imports for local files
- Check file paths and extensions
- Ensure proper export/import syntax

#### **Tailwind Classes Not Working**
- Verify Tailwind CSS extension is installed
- Check `tailwind.config.js` content paths
- Ensure CSS imports are correct

#### **ESLint/Prettier Conflicts**
- Configure Prettier to work with ESLint
- Use `.prettierrc` for Prettier config
- Disable conflicting ESLint rules

## 📚 Additional Resources

### **VS Code Documentation**
- [VS Code React Tutorial](https://code.visualstudio.com/docs/nodejs/reactjs-tutorial)
- [TypeScript in VS Code](https://code.visualstudio.com/docs/languages/typescript)

### **Extension Documentation**
- [Tailwind CSS IntelliSense](https://marketplace.visualstudio.com/items?itemName=bradlc.vscode-tailwindcss)
- [ESLint Extension](https://marketplace.visualstudio.com/items?itemName=dbaeumer.vscode-eslint)

This setup will provide you with a complete development environment optimized for React, TypeScript, and Tailwind CSS development in VS Code.