/**
 * 常用代码模板库
 * 快速生成代码
 */

const templates = {
  // React组件模板
  reactComponent: (name) => `import React from 'react';
import './${name}.css';

export default function ${name}(props) {
  return (
    <div className="${name.toLowerCase()}">
      {props.children}
    </div>
  );
}`,

  // Vue组件模板
  vueComponent: (name) => `<template>
  <div class="${name.toLowerCase()}">
    <slot></slot>
  </div>
</template>

<script>
export default {
  name: '${name}',
  props: {},
  data() {
    return {};
  }
};
</script>

<style scoped>
.${name.toLowerCase()} {}
</style>`,

  // Node.js API模板
  nodeApi: (name) => `const express = require('express');
const router = express.Router();

// ${name}列表
router.get('/', async (req, res) => {
  try {
    res.json({ success: true, data: [] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;`,

  // React Hook模板
  reactHook: (name) => `import { useState, useEffect } from 'react';

export function use${name}() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // TODO: 实现逻辑
  }, []);

  return { data, loading, error };
}`,

  // CSS工具类
  cssUtils: `
/* Flex布局 */
.flex { display: flex; }
.flex-col { flex-direction: column; }
.items-center { align-items: center; }
.justify-center { justify-content: center; }
.justify-between { justify-content: space-between; }
.gap-2 { gap: 8px; }
.gap-4 { gap: 16px; }

/* 间距 */
.p-2 { padding: 8px; }
.p-4 { padding: 16px; }
.m-2 { margin: 8px; }
.m-4 { margin: 16px; }

/* 颜色 */
.text-primary { color: #1890ff; }
.bg-primary { background: #1890ff; }
.text-white { color: white; }
`
};

module.exports = templates;
