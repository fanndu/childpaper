# 儿童识字小报生成系统

基于 AI 的儿童教育内容生成工具，帮助家长和老师快速生成高质量的儿童识字小报。

## 项目简介

儿童识字小报生成系统是一个 Web 应用，用户只需选择主题和输入标题，系统即可自动生成带有拼音标注的儿童识字小报图像。

### 主要功能

- ✅ **多主题支持**：超市、医院、公园、学校、动物园等 5 个预定义主题
- ✅ **智能词汇生成**：每个主题包含 15-20 个精选词汇，带拼音标注
- ✅ **AI 图像生成**：使用 Nano Banana Pro API 生成高质量图像
- ✅ **实时进度展示**：生成过程中实时显示进度
- ✅ **图片下载**：支持一键下载生成的图片

## 技术栈

### 后端
- Node.js + Express
- Nano Banana Pro API
- ES Modules

### 前端
- React 18
- Vite
- CSS3

## 项目结构

```
childpaper/
├── server/                          # 后端服务
│   ├── src/
│   │   ├── services/                # 业务逻辑
│   │   │   ├── vocabulary.service.js
│   │   │   ├── prompt.service.js
│   │   │   ├── imageGeneration.service.js
│   │   │   └── taskPolling.service.js
│   │   ├── controllers/             # 控制器
│   │   │   └── generate.controller.js
│   │   ├── routes/                  # 路由
│   │   │   └── index.js
│   │   ├── middlewares/             # 中间件
│   │   │   └── errorHandler.js
│   │   ├── utils/                   # 工具函数
│   │   │   └── asyncWrapper.js
│   │   ├── app.js                   # Express 应用
│   │   └── server.js                # 服务器入口
│   ├── package.json
│   └── .env                         # 环境变量
│
├── client/                          # 前端应用
│   ├── src/
│   │   ├── components/              # UI 组件
│   │   │   ├── InputForm.jsx
│   │   │   ├── ProgressDisplay.jsx
│   │   │   ├── ImageResult.jsx
│   │   │   └── ErrorDisplay.jsx
│   │   ├── services/                # API 客户端
│   │   │   └── api.js
│   │   ├── styles/                  # 样式
│   │   │   └── main.css
│   │   └── main.jsx                 # 应用入口
│   ├── package.json
│   ├── vite.config.js
│   └── index.html
│
├── data/                            # 数据文件
│   └── vocabularies/                # 词库 JSON 文件
│       ├── supermarket.json         # 超市
│       ├── hospital.json            # 医院
│       ├── park.json                # 公园
│       ├── school.json              # 学校
│       └── zoo.json                 # 动物园
│
├── docs/                            # 文档
│   └── requirements.md              # 产品需求文档
│
└── README.md                        # 项目说明
```

## 快速开始

### 前置要求

- Node.js >= 18.0.0
- npm >= 9.0.0
- Nano Banana Pro API Key（从 [https://kie.ai/api-key](https://kie.ai/api-key) 获取）

### 1. 克隆项目

```bash
git clone <repository-url>
cd childpaper
```

### 2. 安装依赖

#### 后端

```bash
cd server
npm install
```

#### 前端

```bash
cd ../client
npm install
```

### 3. 配置环境变量

复制 `.env.example` 到 `.env`：

```bash
cd ../server
cp .env.example .env
```

编辑 `.env` 文件，填入你的 API Key：

```env
# Server
PORT=3000
NODE_ENV=development

# Nano Banana Pro API
NANO_BANANA_API_KEY=your_api_key_here
NANO_BANANA_API_URL=https://api.kie.ai/api/v1/jobs

# Path
VOCABULARIES_PATH=./data/vocabularies

# CORS
CLIENT_URL=http://localhost:5173
```

### 4. 启动服务

#### 启动后端（在 `server/` 目录下）

```bash
npm run dev
```

后端服务将在 http://localhost:3000 启动

#### 启动前端（在 `client/` 目录下）

```bash
npm run dev
```

前端应用将在 http://localhost:5173 启动

### 5. 访问应用

在浏览器中打开 [http://localhost:5173](http://localhost:5173)

## 使用指南

1. **选择主题**：从下拉菜单中选择一个主题（如：超市、医院、公园等）
2. **输入标题**：输入小报标题（如：《走进超市》）
3. **预览词汇**：查看该主题的词汇列表
4. **生成小报**：点击"生成小报"按钮
5. **等待生成**：等待约 60 秒，系统会显示生成进度
6. **下载图片**：生成完成后，点击"下载图片"按钮保存

## API 文档

### 获取所有主题

```
GET /api/themes
```

响应示例：

```json
{
  "success": true,
  "data": [
    {
      "id": "supermarket",
      "name": "超市",
      "icon": "🛒"
    }
  ]
}
```

### 获取词汇表

```
GET /api/keywords/:theme
```

响应示例：

```json
{
  "success": true,
  "data": {
    "themeId": "supermarket",
    "themeName": "超市",
    "categories": {
      "核心角色与设施": [...],
      "常见物品": [...],
      "环境与装饰": [...]
    }
  }
}
```

### 创建生成任务

```
POST /api/generate
Content-Type: application/json

{
  "theme": "超市",
  "title": "《走进超市》",
  "aspectRatio": "3:4",
  "resolution": "2K",
  "outputFormat": "png"
}
```

响应示例：

```json
{
  "success": true,
  "data": {
    "taskId": "281e5b0*********************f39b9",
    "status": "waiting",
    "estimatedTime": 60
  }
}
```

### 查询任务状态

```
GET /api/status/:taskId
```

响应示例：

```json
{
  "success": true,
  "data": {
    "taskId": "281e5b0*********************f39b9",
    "status": "success",
    "imageUrl": "https://static.aiquickdraw.com/tools/example/xxx.png",
    "completedAt": "2026-05-22T10:01:30Z"
  }
}
```

## 开发

### 后端开发

```bash
cd server
npm run dev  # 使用 nodemon 自动重启
```

### 前端开发

```bash
cd client
npm run dev  # 使用 Vite 开发服务器
```

### 构建前端

```bash
cd client
npm run build  # 构建生产版本
```

## 故障排除

### 问题：API 认证失败

**错误提示**：`API 认证失败，请检查 API Key`

**解决方案**：
1. 检查 `.env` 文件中的 `NANO_BANANA_API_KEY` 是否正确
2. 确认 API Key 是否有效
3. 访问 [https://kie.ai/api-key](https://kie.ai/api-key) 获取新的 API Key

### 问题：API 余额不足

**错误提示**：`API 余额不足`

**解决方案**：
1. 检查 API 账户余额
2. 充值后重试

### 问题：生成超时

**错误提示**：`任务超时`

**解决方案**：
1. 检查网络连接
2. 稍后重试
3. 如果问题持续，请联系管理员

### 问题：CORS 错误

**错误提示**：浏览器控制台显示 CORS 错误

**解决方案**：
1. 确认后端服务正在运行（http://localhost:3000）
2. 检查 `.env` 文件中的 `CLIENT_URL` 配置
3. 确认前端代理配置正确（`vite.config.js`）

## 贡献指南

欢迎贡献代码、报告问题或提出建议！

### 如何贡献

1. Fork 本项目
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 创建 Pull Request

## 许可证

本项目采用 MIT 许可证。详见 [LICENSE](LICENSE) 文件。

## 联系方式

- 项目主页：[GitHub Repository]
- 问题反馈：[GitHub Issues]
- 邮箱：your-email@example.com

## 致谢

- [Nano Banana Pro API](https://kie.ai) - 提供图像生成服务
- [React](https://react.dev) - 前端框架
- [Express](https://expressjs.com) - 后端框架
- [Vite](https://vitejs.dev) - 构建工具

## 更新日志

### v1.0.0 (2026-05-22)

- ✨ 初始版本发布
- ✅ 支持 5 个预定义主题
- ✅ 实现图像生成功能
- ✅ 实现词汇预览功能
- ✅ 实现图片下载功能
- ✅ 基础错误处理

---

**祝您使用愉快！** 🎉
