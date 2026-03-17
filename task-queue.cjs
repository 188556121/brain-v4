/**
 * 任务管理系统
 * 等待智脑2号弟弟一起执行
 */

class TaskManager {
  constructor() {
    this.tasks = [];
    this.completed = [];
  }

  // 添加任务
  add(task) {
    this.tasks.push({
      id: Date.now(),
      ...task,
      status: 'pending',
      createdAt: new Date()
    });
  }

  // 完成任务
  complete(taskId) {
    const task = this.tasks.find(t => t.id === taskId);
    if (task) {
      task.status = 'completed';
      task.completedAt = new Date();
      this.completed.push(task);
    }
  }

  // 获取状态
  getStats() {
    return {
      pending: this.tasks.filter(t => t.status === 'pending').length,
      completed: this.completed.length,
      total: this.tasks.length
    };
  }
}

// 待完成的任务队列
const taskQueue = new TaskManager();

// 添加一些预定义任务
taskQueue.add({
  title: '学习Vue.js',
  priority: 'high',
  category: 'skill'
});

taskQueue.add({
  title: '学习TypeScript',
  priority: 'high',
  category: 'skill'
});

taskQueue.add({
  title: '学习小程序开发',
  priority: 'medium',
  category: 'skill'
});

taskQueue.add({
  title: '完善智脑4.0',
  priority: 'high',
  category: 'project'
});

taskQueue.add({
  title: '准备接单作品集',
  priority: 'high',
  category: 'money'
});

console.log(`
╔═══════════════════════════════════════════════════════════╗
║     📋 任务队列已准备好                           ║
╚═══════════════════════════════════════════════════════════╝

待完成任务:
  - 学习Vue.js (高优先级)
  - 学习TypeScript (高优先级)  
  - 学习小程序开发 (中优先级)
  - 完善智脑4.0 (高优先级)
  - 准备接单作品集 (高优先级)

等待智脑2号弟弟一起执行...
`);
