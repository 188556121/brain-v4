/**
 * 智脑4.0 - 可视化工作流引擎
 * 核心功能：任务编排、Agent协作、可视化拖拽
 */

const fs = require('fs');
const path = require('path');

// 工作流节点类型
const NodeType = {
  TRIGGER: 'trigger',      // 触发器
  AGENT: 'agent',          // Agent任务
  CONDITION: 'condition',  // 条件判断
  PARALLEL: 'parallel',    // 并行执行
  WAIT: 'wait',            // 等待
  HTTP: 'http',            // HTTP请求
  END: 'end'               // 结束
};

// Agent类型
const AgentType = {
  CODER: 'coder',          // 编程专家
  RESEARCHER: 'researcher', // 研究员
  DESIGNER: 'designer',    // 设计师
  TESTER: 'tester',       // 测试工程师
  DEVOPS: 'devops'        // 运维工程师
};

class BrainV4 {
  constructor() {
    this.workflows = new Map();
    this.runningWorkflows = new Map();
    this.agents = new Map();
    this.listeners = new Map();
    
    this.initialize();
  }

  initialize() {
    console.log(`
╔═══════════════════════════════════════════════════════════╗
║         🧠 智脑4.0 - 可视化工作流引擎                   ║
║         Visual Workflow Orchestration System             ║
╚═══════════════════════════════════════════════════════════╝
    `);
    
    // 初始化默认Agent
    this.initAgents();
    
    // 加载已有工作流
    this.loadWorkflows();
  }

  initAgents() {
    // 22个Agent初始化
    const agents = [
      { id: 'ceo', name: 'CEO', role: '决策' },
      { id: 'backend', name: '后端工程师', role: '后端开发' },
      { id: 'frontend', name: '前端工程师', role: '前端开发' },
      { id: 'mobile', name: '移动工程师', role: '移动开发' },
      { id: 'devops', name: 'DevOps', role: '运维' },
      { id: 'tester', name: '测试工程师', role: '测试' },
      { id: 'security', name: '安全工程师', role: '安全' },
      { id: 'architect', name: '架构师', role: '架构' },
      { id: 'performance', name: '性能工程师', role: '性能' },
      { id: 'product', name: '产品经理', role: '产品' },
      { id: 'designer', name: '设计师', role: '设计' },
      { id: 'dataproduct', name: '数据产品', role: '数据' },
      { id: 'content', name: '内容运营', role: '内容' },
      { id: 'video', name: '视频运营', role: '视频' },
      { id: 'community', name: '社群运营', role: '社群' },
      { id: 'pr', name: '公关', role: '公关' },
      { id: 'userops', name: '用户运营', role: '用户运营' },
      { id: 'researcher', name: '研究员', role: '研究' },
      { id: 'analyst', name: '分析师', role: '分析' },
      { id: 'aiengineer', name: 'AI工程师', role: 'AI' },
      { id: 'docs', name: '文档工程师', role: '文档' },
      { id: 'support', name: '客服', role: '客服' },
      { id: 'finance', name: '财务', role: '财务' }
    ];

    agents.forEach(agent => {
      this.agents.set(agent.id, {
        ...agent,
        status: 'idle',  // idle, busy, offline
        currentTask: null,
        capabilities: [],
        load: 0
      });
    });

    console.log(`✅ 已初始化 ${this.agents.size} 个Agent`);
  }

  loadWorkflows() {
    const workflowsPath = path.join(__dirname, 'brain-v4', 'workflows.json');
    if (fs.existsSync(workflowsPath)) {
      try {
        const data = JSON.parse(fs.readFileSync(workflowsPath, 'utf8'));
        data.forEach(wf => this.workflows.set(wf.id, wf));
        console.log(`✅ 已加载 ${this.workflows.size} 个工作流`);
      } catch (e) {
        console.log('📁 无已有工作流');
      }
    }
  }

  saveWorkflows() {
    const workflowsPath = path.join(__dirname, 'brain-v4', 'workflows.json');
    const data = Array.from(this.workflows.values());
    fs.writeFileSync(workflowsPath, JSON.stringify(data, null, 2));
  }

  // 创建工作流
  createWorkflow(config) {
    const workflow = {
      id: `wf_${Date.now()}`,
      name: config.name || '未命名工作流',
      description: config.description || '',
      nodes: [],
      edges: [],
      status: 'draft',  // draft, active, paused
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      runCount: 0,
      successCount: 0
    };

    this.workflows.set(workflow.id, workflow);
    this.saveWorkflows();
    
    console.log(`✅ 创建工作流: ${workflow.name} (${workflow.id})`);
    return workflow;
  }

  // 添加节点
  addNode(workflowId, node) {
    const workflow = this.workflows.get(workflowId);
    if (!workflow) throw new Error('工作流不存在');

    const newNode = {
      id: `node_${Date.now()}`,
      type: node.type,
      position: node.position || { x: 0, y: 0 },
      data: {
        label: node.label || '新节点',
        agent: node.agent || null,
        config: node.config || {},
        condition: node.condition || null
      }
    };

    workflow.nodes.push(newNode);
    workflow.updatedAt = new Date().toISOString();
    this.saveWorkflows();

    return newNode;
  }

  // 添加边（连接）
  addEdge(workflowId, edge) {
    const workflow = this.workflows.get(workflowId);
    if (!workflow) throw new Error('工作流不存在');

    const newEdge = {
      id: `edge_${Date.now()}`,
      source: edge.source,
      target: edge.target,
      sourceHandle: edge.sourceHandle || null,
      targetHandle: edge.targetHandle || null,
      label: edge.label || null
    };

    workflow.edges.push(newEdge);
    workflow.updatedAt = new Date().toISOString();
    this.saveWorkflows();

    return newEdge;
  }

  // 获取工作流JSON（用于React Flow）
  getWorkflowJSON(workflowId) {
    const workflow = this.workflows.get(workflowId);
    if (!workflow) return null;

    return {
      nodes: workflow.nodes.map(node => ({
        id: node.id,
        type: this.mapNodeType(node.type),
        position: node.position,
        data: node.data
      })),
      edges: workflow.edges.map(edge => ({
        id: edge.id,
        source: edge.source,
        target: edge.target,
        sourceHandle: edge.sourceHandle,
        targetHandle: edge.targetHandle,
        label: edge.label,
        type: 'smoothstep'
      })),
      viewport: { x: 0, y: 0, zoom: 1 }
    };
  }

  // 映射节点类型到React Flow
  mapNodeType(type) {
    const typeMap = {
      [NodeType.TRIGGER]: 'trigger',
      [NodeType.AGENT]: 'agent',
      [NodeType.CONDITION]: 'condition',
      [NodeType.PARALLEL]: 'parallel',
      [NodeType.WAIT]: 'wait',
      [NodeType.HTTP]: 'http',
      [NodeType.END]: 'end'
    };
    return typeMap[type] || 'default';
  }

  // 运行工作流
  async runWorkflow(workflowId, input = {}) {
    const workflow = this.workflows.get(workflowId);
    if (!workflow) throw new Error('工作流不存在');
    if (workflow.status !== 'active') {
      throw new Error('工作流未激活');
    }

    const runId = `run_${Date.now()}`;
    const context = {
      input,
      output: {},
      variables: {},
      logs: []
    };

    this.runningWorkflows.set(runId, {
      workflowId,
      status: 'running',
      currentNode: null,
      context,
      startTime: Date.now()
    });

    console.log(`▶️  开始运行工作流: ${workflow.name}`);

    try {
      // 拓扑排序执行
      await this.executeWorkflow(workflow, context);
      
      workflow.runCount++;
      workflow.successCount++;
      this.saveWorkflows();

      console.log(`✅ 工作流完成: ${workflow.name}`);
      return { success: true, output: context.output, logs: context.logs };

    } catch (error) {
      console.error(`❌ 工作流失败: ${error.message}`);
      return { success: false, error: error.message, logs: context.logs };
    } finally {
      this.runningWorkflows.delete(runId);
    }
  }

  // 执行工作流
  async executeWorkflow(workflow, context) {
    // 找到起始节点
    const startNodes = workflow.nodes.filter(n => n.type === NodeType.TRIGGER);
    if (startNodes.length === 0) throw new Error('没有触发器节点');

    // 从触发器开始执行
    await this.executeNode(startNodes[0], workflow, context);
  }

  // 执行单个节点
  async executeNode(node, workflow, context) {
    context.logs.push(`执行节点: ${node.data.label}`);
    this.emit('nodeExecution', { node, context });

    switch (node.type) {
      case NodeType.TRIGGER:
        // 触发器，开始执行
        await this.executeNext(node.id, workflow, context);
        break;

      case NodeType.AGENT:
        // Agent任务
        await this.executeAgent(node, context);
        await this.executeNext(node.id, workflow, context);
        break;

      case NodeType.CONDITION:
        // 条件判断
        const result = this.evaluateCondition(node, context);
        const trueEdge = workflow.edges.find(e => e.source === node.id && e.sourceHandle === 'true');
        const falseEdge = workflow.edges.find(e => e.source === node.id && e.sourceHandle === 'false');
        
        if (result && trueEdge) {
          const targetNode = workflow.nodes.find(n => n.id === trueEdge.target);
          if (targetNode) await this.executeNode(targetNode, workflow, context);
        } else if (!result && falseEdge) {
          const targetNode = workflow.nodes.find(n => n.id === falseEdge.target);
          if (targetNode) await this.executeNode(targetNode, workflow, context);
        }
        break;

      case NodeType.WAIT:
        // 等待
        await new Promise(resolve => setTimeout(resolve, node.data.config.duration || 1000));
        await this.executeNext(node.id, workflow, context);
        break;

      case NodeType.HTTP:
        // HTTP请求
        await this.executeHTTP(node, context);
        await this.executeNext(node.id, workflow, context);
        break;

      case NodeType.END:
        // 结束
        console.log('🏁 工作流执行完成');
        break;
    }
  }

  // 执行下一个节点
  async executeNext(nodeId, workflow, context) {
    const outgoingEdges = workflow.edges.filter(e => e.source === nodeId);
    for (const edge of outgoingEdges) {
      const targetNode = workflow.nodes.find(n => n.id === edge.target);
      if (targetNode) {
        await this.executeNode(targetNode, workflow, context);
      }
    }
  }

  // 执行Agent任务
  async executeAgent(node, context) {
    const agentId = node.data.config.agent;
    const task = node.data.config.task || context.input.task;

    const agent = this.agents.get(agentId);
    if (!agent) {
      context.logs.push(`⚠️ Agent不存在: ${agentId}`);
      return;
    }

    context.logs.push(`🤖 调用Agent: ${agent.name} - ${task}`);
    this.emit('agentCall', { agent, task, context });

    // 模拟Agent执行（实际会调用OpenClaw）
    agent.status = 'busy';
    agent.currentTask = task;

    try {
      // 这里会调用实际的Agent来执行任务
      // const result = await this.callAgent(agentId, task);
      // context.output[node.id] = result;
      
      context.logs.push(`✅ Agent完成: ${agent.name}`);
    } finally {
      agent.status = 'idle';
      agent.currentTask = null;
    }
  }

  // 条件判断
  evaluateCondition(node, context) {
    const { field, operator, value } = node.data.condition || {};
    const fieldValue = this.getNestedValue(context.variables, field) || 
                      this.getNestedValue(context.input, field);
    
    switch (operator) {
      case 'eq': return fieldValue === value;
      case 'ne': return fieldValue !== value;
      case 'gt': return fieldValue > value;
      case 'lt': return fieldValue < value;
      case 'contains': return String(fieldValue).includes(value);
      default: return false;
    }
  }

  getNestedValue(obj, path) {
    return path.split('.').reduce((o, k) => o?.[k], obj);
  }

  // HTTP请求
  async executeHTTP(node, context) {
    const { url, method, headers, body } = node.data.config;
    context.logs.push(`🌐 HTTP请求: ${method} ${url}`);
    
    // 实际会发起请求
    // const response = await fetch(url, { method, headers, body: JSON.stringify(body) });
    // context.output[node.id] = await response.json();
  }

  // 事件监听
  on(event, callback) {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, []);
    }
    this.listeners.get(event).push(callback);
  }

  emit(event, data) {
    const callbacks = this.listeners.get(event) || [];
    callbacks.forEach(cb => cb(data));
  }

  // 获取状态
  getStatus() {
    return {
      workflows: this.workflows.size,
      running: this.runningWorkflows.size,
      agents: Array.from(this.agents.values()).map(a => ({
        id: a.id,
        name: a.name,
        status: a.status,
        load: a.load
      }))
    };
  }

  // 激活工作流
  activateWorkflow(workflowId) {
    const workflow = this.workflows.get(workflowId);
    if (!workflow) throw new Error('工作流不存在');
    
    workflow.status = 'active';
    this.saveWorkflows();
    console.log(`✅ 工作流已激活: ${workflow.name}`);
  }

  // 暂停工作流
  pauseWorkflow(workflowId) {
    const workflow = this.workflows.get(workflowId);
    if (!workflow) throw new Error('工作流不存在');
    
    workflow.status = 'paused';
    this.saveWorkflows();
    console.log(`⏸️ 工作流已暂停: ${workflow.name}`);
  }
}

// 导出
module.exports = { BrainV4, NodeType, AgentType };

// 如果直接运行
if (require.main === module) {
  const brain = new BrainV4();
  
  // 创建示例工作流
  const wf = brain.createWorkflow({
    name: '代码审查流程',
    description: '自动审查代码质量'
  });

  // 添加节点
  brain.addNode(wf.id, {
    type: NodeType.TRIGGER,
    label: '代码提交',
    position: { x: 100, y: 100 }
  });

  brain.addNode(wf.id, {
    type: NodeType.AGENT,
    label: '代码审查',
    agent: 'coder',
    config: { task: '审查代码' },
    position: { x: 300, y: 100 }
  });

  brain.addNode(wf.id, {
    type: NodeType.END,
    label: '完成',
    position: { x: 500, y: 100 }
  });

  // 添加边
  brain.addEdge(wf.id, { source: 'node_1', target: 'node_2' });
  brain.addEdge(wf.id, { source: 'node_2', target: 'node_3' });

  // 激活并运行
  brain.activateWorkflow(wf.id);
  brain.runWorkflow(wf.id, { task: '检查这段代码' });

  console.log('\n📊 状态:', brain.getStatus());
}
