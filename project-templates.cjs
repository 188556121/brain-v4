/**
 * 项目模板生成器
 */

const projectTemplates = {
  // 简单Web项目
  simpleWeb: {
    files: {
      'index.html': `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>My App</title>
</head>
<body>
  <div id="app"></div>
  <script src="app.js"></script>
</body>
</html>`,
      'app.js': `// Your code here
console.log('Hello!');`,
      'style.css': `* { margin: 0; padding: 0; box-sizing: border-box; }
body { font-family: sans-serif; }`
    }
  },

  // React项目
  reactApp: {
    files: {
      'src/App.jsx': `import React from 'react';
export default function App() {
  return <div>Hello React!</div>;
}`,
      'src/index.js': `import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';
ReactDOM.render(<App />, document.getElementById('root'));`,
      'package.json': `{
  "name": "my-app",
  "version": "1.0.0",
  "dependencies": {
    "react": "^18.0.0",
    "react-dom": "^18.0.0"
  }
}`
    }
  },

  // Node.js API
  nodeApi: {
    files: {
      'index.js': `const express = require('express');
const app = express();
app.use(express.json());
app.get('/api/hello', (req, res) => {
  res.json({ message: 'Hello API!' });
});
app.listen(3000, () => console.log('Server running!'));`,
      'package.json': `{
  "name": "my-api",
  "version": "1.0.0",
  "main": "index.js",
  "dependencies": {
    "express": "^4.18.0"
  }
}`,
      'README.md': `# My API
Run: npm install && node index.js`
    }
  },

  // 小程序
  miniApp: {
    files: {
      'pages/index/index.vue': `<template>
  <view class="container">
    <text>Hello Mini Program!</text>
  </view>
</template>
<script>
export default {
  data() {
    return {}
  }
}
</script>
<style>
.container { padding: 20px; }
</style>`,
      'pages.json': `{
  "pages": [
    { "path": "pages/index/index", "style": { "navigationBarTitleText": "首页" } }
  ]
}`
    }
  }
};

module.exports = projectTemplates;
