# React Developer Tools Debugging Sample

This is a sample React application designed specifically for learning how to debug React applications using React Developer Tools. The application contains intentional issues and performance problems that can be identified and fixed using the debugging tools.

## Features

- **Multi-component architecture** with state management and props passing
- **User Profile Management** with form editing capabilities
- **Interactive Counter** with step controls and history
- **Todo List** with filtering and CRUD operations
- **Intentional bugs and performance issues** for debugging practice

## Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Install React Developer Tools

**Browser Extension (Recommended):**
- [Chrome Extension](https://chrome.google.com/webstore/detail/react-developer-tools/fmkadmapgofadopljbjfkapdkoienihi)
- [Firefox Extension](https://addons.mozilla.org/en-US/firefox/addon/react-devtools/)

**Standalone Application:**
```bash
npm install -g react-devtools
```

### 3. Start the Application
```bash
npm start
```

The app will open at [http://localhost:3000](http://localhost:3000)

### 4. Open React Developer Tools
- **Browser**: Open DevTools (F12) and look for "Components" and "Profiler" tabs
- **Standalone**: Run `react-devtools` in a separate terminal

## Debugging Challenges

This application contains several intentional issues to practice debugging:

### 🐛 Issue 1: Missing useEffect Dependencies
- **Component**: App.js
- **Problem**: Missing dependencies in useEffect
- **Impact**: Potential stale closure issues

### 🐛 Issue 2: Props Not Syncing
- **Component**: UserProfile.js  
- **Problem**: Form doesn't update when switching users
- **Impact**: UI state inconsistency

### 🐛 Issue 3: Infinite Re-renders
- **Component**: Counter.js
- **Problem**: useEffect without dependency array
- **Impact**: Browser performance issues

### 🐛 Issue 4: Expensive Calculations
- **Component**: Counter.js
- **Problem**: Calculations run on every render
- **Impact**: Performance degradation

### 🐛 Issue 5: Unnecessary Re-renders
- **Component**: TodoList.js
- **Problem**: Missing React.memo optimization
- **Impact**: Child components render unnecessarily

### 🐛 Issue 6: Non-memoized Callbacks
- **Component**: TodoList.js
- **Problem**: Functions recreated on every render
- **Impact**: Cascading re-renders

## Debugging Workflow

1. **Initial Inspection**: Use Components tab to explore the component tree
2. **Performance Analysis**: Use Profiler tab to identify performance issues
3. **State Debugging**: Inspect and modify state/props in real-time
4. **Console Integration**: Use `$r` to access selected components
5. **Fix Implementation**: Apply solutions and verify improvements

## Key React DevTools Features to Practice

- 🔍 **Component Tree Navigation**
- 📊 **Performance Profiling**
- 🎛️ **Props and State Editing**
- 🪝 **Hooks Inspection**
- 🔧 **Component Search and Filtering**
- 📈 **Render Frequency Analysis**

## Learning Resources

- [React Developer Tools Documentation](https://react.dev/learn/react-developer-tools)
- [Debugging React Performance](https://react.dev/reference/react/Profiler)
- [React Hooks Debugging](https://react.dev/reference/react/hooks)

## Available Scripts

### `npm start`
Runs the app in development mode at [http://localhost:3000](http://localhost:3000)

### `npm test`
Launches the test runner in interactive watch mode

### `npm run build`
Builds the app for production to the `build` folder

## Next Steps

After completing the debugging exercises:
1. Review the `DEBUGGING_GUIDE.md` for detailed solutions
2. Implement the fixes and verify improvements
3. Use the Profiler to measure performance gains
4. Experiment with additional React DevTools features

Happy debugging! 🐛➡️✨

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
