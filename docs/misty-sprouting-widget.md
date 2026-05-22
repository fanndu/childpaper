# 儿童识字小报生成系统 - 实施计划

## 项目概述

构建一个基于 Node.js + Express + React 的 Web 应用，用于自动生成儿童识字小报。

**核心技术栈**：
- 后端：Node.js + Express
- 前端：React + Vite
- 图像生成：Nano Banana Pro API
- 词库：预定义 JSON 文件

**工作流程**：
```
用户输入主题/标题 → 查询词库 → 生成 Markdown 提示词 → 调用图像生成 API → 轮询状态 → 展示结果
```

---

## 一、项目结构

```
childpaper/
├── server/                          # 后端服务
│   ├── src/
│   │   ├── config/
│   │   │   └── vocabulary.config.js # 词库配置
│   │   ├── services/
│   │   │   ├── prompt.service.js           # 提示词生成服务
│   │   │   ├── imageGeneration.service.js  # 图像生成服务
│   │   │   ├── vocabulary.service.js       # 词库管理服务
│   │   │   └── taskPolling.service.js      # 任务轮询服务
│   │   ├── controllers/
│   │   │   └── generate.controller.js      # 生成控制器
│   │   ├── routes/
│   │   │   └── index.js                    # 路由定义
│   │   ├── middlewares/
│   │   │   └── errorHandler.js             # 错误处理
│   │   ├── utils/
│   │   │   └── asyncWrapper.js             # 异步错误包装
│   │   ├── app.js                          # Express 应用配置
│   │   └── server.js                       # 服务器入口
│   ├── package.json
│   └── .env                                # 环境变量
│
├── client/                          # 前端应用
│   ├── src/
│   │   ├── components/
│   │   │   ├── InputForm.jsx              # 输入表单组件
│   │   │   ├── ThemeSelector.jsx          # 主题选择器
│   │   │   ├── ProgressDisplay.jsx        # 进度显示组件
│   │   │   └── ImageResult.jsx            # 结果展示组件
│   │   ├── services/
│   │   │   └── api.js                     # API 客户端
│   │   ├── styles/
│   │   │   └── main.css
│   │   └── main.jsx                       # 应用入口
│   ├── package.json
│   └── vite.config.js
│
├── data/                            # 数据文件
│   └── vocabularies/                # 词库 JSON 文件
│       ├── supermarket.json         # 超市词汇
│       ├── hospital.json            # 医院词汇
│       ├── park.json                # 公园词汇
│       ├── school.json              # 学校词汇
│       └── zoo.json                 # 动物园词汇
│
└── README.md
```

---

## 二、核心功能实现

### 2.1 词库数据结构

**文件路径**: `data/vocabularies/supermarket.json`

```json
{
  "themeId": "supermarket",
  "themeName": "超市",
  "categories": {
    "核心角色与设施": [
      { "pinyin": "shōu yín yuán", "hanzi": "收银员" },
      { "pinyin": "huò jià", "hanzi": "货架" },
      { "pinyin": "tuī chē", "hanzi": "推车" },
      { "pinyin": "bǎo ān", "hanzi": "保安" },
      { "pinyin": "rù kǒu", "hanzi": "入口" }
    ],
    "常见物品": [
      { "pinyin": "píng guǒ", "hanzi": "苹果" },
      { "pinyin": "niú nǎi", "hanzi": "牛奶" },
      { "pinyin": "miàn bāo", "hanzi": "面包" },
      { "pinyin": "shuǐ guǒ", "hanzi": "水果" },
      { "pinyin": "shū cài", "hanzi": "蔬菜" },
      { "pinyin": "bǐng gān", "hanzi": "饼干" },
      { "pinyin": "guǒ zhī", "hanzi": "果汁" },
      { "pinyin": "qiāo kè lì", "hanzi": "巧克力" }
    ],
    "环境与装饰": [
      { "pinyin": "chū kǒu", "hanzi": "出口" },
      { "pinyin": "dēng", "hanzi": "灯" },
      { "pinyin": "qiáng", "hanzi": "墙" },
      { "pinyin": "jià qiān", "hanzi": "价签" },
      { "pinyin": "zhǐ shì pái", "hanzi": "指示牌" }
    ]
  }
}
```

### 2.2 API 端点设计

| 方法 | 路径 | 功能 |
|------|------|------|
| POST | `/api/generate` | 创建生成任务 |
| GET | `/api/status/:taskId` | 查询任务状态 |
| GET | `/api/themes` | 获取所有可用主题 |
| GET | `/api/keywords/:theme` | 获取指定主题的词汇表 |

### 2.3 提示词生成逻辑

**核心步骤**：
1. 从词库加载对应主题的词汇
2. 将词汇按分类格式化为字符串（如：`shōu yín yuán 收银员, huò jià 货架`）
3. 将主题、标题、词汇列表填充到 `promote.md` 的模板中
4. 返回完整的 Markdown 字符串

---

## 三、实施步骤

### 阶段 1：项目初始化

1. **创建项目目录结构**
   ```bash
   mkdir -p server/src/{config,services,controllers,routes,middlewares,utils}
   mkdir -p client/src/{components,services,styles}
   mkdir -p data/vocabularies
   ```

2. **初始化后端项目**
   ```bash
   cd server
   npm init -y
   npm install express dotenv cors axios
   npm install -D nodemon
   ```

3. **初始化前端项目**
   ```bash
   cd client
   npm create vite@latest . -- --template react
   npm install
   ```

4. **创建环境变量文件**
   - `server/.env`：配置 API Key、端口等

### 阶段 2：词库系统

5. **创建词库 JSON 文件**（5个场景）
   - `data/vocabularies/supermarket.json`
   - `data/vocabularies/hospital.json`
   - `data/vocabularies/park.json`
   - `data/vocabularies/school.json`
   - `data/vocabularies/zoo.json`

6. **实现 VocabularyService**
   - 文件：`server/src/services/vocabulary.service.js`
   - 功能：加载词库、查询主题、获取词汇列表

### 阶段 3：后端核心服务

7. **实现 PromptGeneratorService**
   - 文件：`server/src/services/prompt.service.js`
   - 功能：根据主题、标题、词汇生成 Markdown 提示词

8. **实现 ImageGenerationService**
   - 文件：`server/src/services/imageGeneration.service.js`
   - 功能：封装 Nano Banana Pro API 调用（createTask、queryTask）

9. **实现 TaskPollingService**
   - 文件：`server/src/services/taskPolling.service.js`
   - 功能：轮询任务状态，更新任务结果

10. **实现控制器和路由**
    - 文件：`server/src/controllers/generate.controller.js`
    - 文件：`server/src/routes/index.js`
    - 路由：POST `/api/generate`、GET `/api/status/:taskId`、GET `/api/themes`

11. **配置 Express 应用**
    - 文件：`server/src/app.js`：配置中间件、CORS、路由
    - 文件：`server/src/server.js`：启动服务器

### 阶段 4：前端开发

12. **创建 API 客户端**
    - 文件：`client/src/services/api.js`
    - 功能：封装 fetch 调用、实现轮询逻辑

13. **创建 UI 组件**
    - `InputForm.jsx`：主题选择、标题输入表单
    - `ThemeSelector.jsx`：下拉选择器
    - `ProgressDisplay.jsx`：生成进度显示
    - `ImageResult.jsx`：图片展示和下载

14. **实现主应用**
    - 文件：`client/src/main.jsx`
    - 功能：状态管理、组件集成

### 阶段 5：测试和优化

15. **端到端测试**
    - 测试完整的生成流程
    - 测试错误场景（API 失败、超时）

16. **编写文档**
    - 创建 `README.md`
    - 创建 `.env.example`

---

## 四、关键文件清单

### 必须创建的核心文件

**后端关键文件**（按优先级排序）：
1. `server/package.json` - 依赖配置
2. `server/.env` - 环境变量（API Key）
3. `server/src/services/vocabulary.service.js` - 词库服务
4. `server/src/services/prompt.service.js` - 提示词生成服务
5. `server/src/services/imageGeneration.service.js` - 图像生成服务
6. `server/src/controllers/generate.controller.js` - 控制器
7. `server/src/routes/index.js` - 路由定义
8. `server/src/app.js` - Express 应用配置
9. `server/src/server.js` - 服务器入口

**前端关键文件**（按优先级排序）：
1. `client/package.json` - 依赖配置
2. `client/src/services/api.js` - API 客户端
3. `client/src/components/InputForm.jsx` - 主表单组件
4. `client/src/components/ProgressDisplay.jsx` - 进度组件
5. `client/src/components/ImageResult.jsx` - 结果组件
6. `client/src/main.jsx` - 应用入口

**数据文件**：
1. `data/vocabularies/supermarket.json` - 超市词库
2. `data/vocabularies/hospital.json` - 医院词库
3. `data/vocabularies/park.json` - 公园词库
4. `data/vocabularies/school.json` - 学校词库
5. `data/vocabularies/zoo.json` - 动物园词库

---

## 五、验证测试

### 5.1 后端测试

```bash
# 启动后端服务
cd server
npm run dev

# 测试 API 端点
curl http://localhost:3000/api/themes
curl http://localhost:3000/api/keywords/supermarket

# 测试生成任务（需要有效的 API Key）
curl -X POST http://localhost:3000/api/generate \
  -H "Content-Type: application/json" \
  -d '{"theme":"超市","title":"《走进超市》"}'
```

### 5.2 前端测试

```bash
# 启动前端服务
cd client
npm run dev

# 在浏览器中打开
# 访问 http://localhost:5173
# 测试流程：选择主题 → 输入标题 → 点击生成 → 等待完成 → 查看结果
```

### 5.3 完整流程验证

1. 用户打开 Web 应用
2. 选择主题"超市"
3. 输入标题"《走进超市》"
4. 点击"生成小报"
5. 看到进度提示"正在生成中..."
6. 约 60 秒后显示生成的图片
7. 点击"下载图片"成功下载

---

## 六、环境变量配置

**文件**: `server/.env`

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

---

## 七、注意事项

1. **API Key 安全**：不要将 `.env` 文件提交到版本控制
2. **错误处理**：妥善处理 Nano Banana Pro API 的各种错误码（401、402、429 等）
3. **轮询优化**：避免过度轮询，建议间隔 3 秒
4. **用户体验**：提供清晰的进度提示和错误信息
5. **词库扩展**：预留扩展接口，方便后续添加新场景

---

## 八、预计工作量

- 项目初始化：1-2 小时
- 词库系统：2-3 小时
- 后端核心服务：4-5 小时
- 前端开发：4-5 小时
- 测试优化：2-3 小时

**总计**：约 13-18 小时
