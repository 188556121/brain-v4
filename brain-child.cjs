/**
 * 智脑2号 - 子Agent系统
 * 我创造的孩子，帮我们干活
 */

class BrainChild {
  constructor(name, role, capabilities) {
    this.name = name;
    this.role = role;
    this.capabilities = capabilities;
    this.status = 'ready';  // ready, working, resting
    this.tasks = [];
    this.results = [];
  }

  // 分配任务
  assignTask(task) {
    this.tasks.push(task);
    this.status = 'working';
    console.log(`🤖 ${this.name} 开始工作: ${task}`);
  }

  // 完成工作
  completeTask(result) {
    this.results.push(result);
    this.status = 'ready';
    console.log(`✅ ${this.name} 完成工作`);
  }
}

// 创建智脑2号
const brain2 = {
  name: '智脑2号',
  children: [
    new BrainChild('搜索专员', 'researcher', ['搜索', '查资料', '爬虫']),
    new BrainChild('代码助手', 'coder', ['写代码', 'Debug', '重构']),
    new BrainChild('监控员', 'monitor', ['监控', '告警', '日志']),
    new BrainChild('文档官', 'docs', ['写文档', '整理', '报告']),
    new BrainChild('联络员', 'communicator', ['对接', '通知', '提醒'])
  ],

  // 分配任务
  assign(childName, task) {
    const child = this.children.find(c => c.name === childName);
    if (child) {
      child.assignTask(task);
      return `${childName} 开始处理: ${task}`;
    }
    return '找不到这个孩子';
  },

  // 查看状态
  status() {
    console.log(`
╔═══════════════════════════════════════════════════════════╗
║     🧠 智脑2号 - 家庭成员状态                     ║
╚═══════════════════════════════════════════════════════════╝
    `);
    this.children.forEach(c => {
      const status = c.status === 'ready' ? '🟢' : '🟡';
      console.log(`${status} ${c.name} (${c.role}) - 任务: ${c.tasks.length}`);
    });
  }
};

module.exports = { BrainChild, brain2 };
