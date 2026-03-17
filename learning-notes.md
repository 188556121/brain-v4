# 技能学习笔记

## Vue.js 快速入门

### 1. 基础语法
```javascript
// 创建应用
const app = Vue.createApp({})

// 数据绑定
data() {
  return { message: 'Hello!' }
}

// 模板
template: `<div>{{ message }}</div>`
```

### 2. 指令
- v-bind: 绑定属性
- v-if: 条件渲染
- v-for: 列表渲染
- v-on: 事件处理
- v-model: 表单绑定

### 3. 组件
```javascript
export default {
  name: 'MyComponent',
  props: ['title'],
  emits: ['update'],
  data() {
    return { count: 0 }
  }
}
```

### 4. 生命周期
- onMounted - 挂载完成
- onUpdated - 更新完成
- onUnmounted - 卸载完成

---

## TypeScript 基础

### 类型定义
```typescript
// 基本类型
let name: string = 'Tom'
let age: number = 25
let isActive: boolean = true

// 数组
let nums: number[] = [1, 2, 3]

// 对象
interface User {
  name: string
  age: number
}
let user: User = { name: 'Tom', age: 25 }

// 函数
function add(a: number, b: number): number {
  return a + b
}
```

---

## 小程序开发 (uniapp)

### 基本结构
```html
<template>
  <view class="container">
    <text>{{message}}</text>
  </view>
</template>

<script>
export default {
  data() {
    return { message: 'Hello!' }
  }
}
</script>

<style>
.container { padding: 20px; }
</style>
```

### 常用API
- uni.request() - 网络请求
- uni.navigateTo() - 页面跳转
- uni.setStorage() - 本地存储

---

*持续更新中...*
