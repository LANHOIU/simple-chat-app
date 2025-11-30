const express = require('express');
const path = require('path');

// 创建Express应用
const app = express();

// 提供静态文件（前端HTML/CSS/JS）
app.use(express.static(path.join(__dirname, 'public')));

// 健康检查接口 - 必须要有！
app.get('/api/health', (req, res) => {
  console.log('健康检查被调用');
  res.json({ 
    status: 'OK', 
    message: '服务器运行正常',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development'
  });
});

// 简单的API接口
app.get('/api/test', (req, res) => {
  console.log('测试接口被调用');
  res.json({ 
    message: 'Hello World! 这是后端API的响应',
    serverTime: new Date().toLocaleTimeString(),
    success: true
  });
});

// 主页路由
app.get('/', (req, res) => {
  console.log('主页被访问');
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Vercel适配：直接导出app
const PORT = process.env.PORT || 3000;

// 开发环境监听端口，生产环境由Vercel处理
if (process.env.NODE_ENV !== 'production') {
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`简易服务器运行在 http://localhost:${PORT}`);
  });
}

// Vercel需要这个导出
module.exports = app;