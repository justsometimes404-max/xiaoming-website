# Claude Code 项目配置

## 项目概述
这是一个小学生个人网站项目，主要目的是展示个人经历、成绩、表现等。项目采用简单易用的技术栈，适合小学生入门学习和家长协助。

## 项目目标
- 创建一个展示小学生个人成长的网站
- 展示学习成绩、获奖情况和校园生活
- 提供简单易用的内容管理方式
- 确保网站安全、友好、适合儿童

## 技术栈选择
### 首选方案：HTML + CSS + JavaScript
- 最简单的技术栈，适合小学生学习
- 加载速度快，SEO友好
- 家长可协助完成
- 兼容性好，支持所有浏览器

### 备选方案：Hugo 静态网站
- Markdown写内容简单
- 自动生成网站
- 有现成的漂亮主题
- 无需编程知识

## 文件组织结构
```
quchi/
├── index.html          # 主页
├── about.html          # 关于我
├── grades.html         # 成绩展示
├── photos.html         # 照片集
├── contact.html        # 联系方式
├── styles/             # 样式文件
│   ├── main.css        # 主样式
│   └── responsive.css  # 响应式样式
├── js/                 # JavaScript文件
│   ├── main.js        # 主要脚本
│   └── gallery.js      # 照片画廊功能
├── images/             # 图片资源
│   ├── avatar/         # 头像
│   ├── grades/         # 成绩相关图片
│   └── activities/    # 活动照片
├── docs/               # 文档
│   ├── README.md       # 项目说明
│   └── CONTRIBUTING.md # 贡献指南
└── claud.md           # 本文件
```

## 代码规范

### HTML 规范
1. **语义化标签**：使用合适的HTML5语义化标签
```html
<!-- 正确示例 -->
<header>
  <h1>我的个人网站</h1>
</header>

<nav>
  <ul>
    <li><a href="index.html">首页</a></li>
    <li><a href="about.html">关于我</a></li>
  </ul>
</nav>

<main>
  <section id="about">
    <h2>关于我</h2>
    <p>...</p>
  </section>
</main>
```

2. **图片优化**：
```html
<!-- 使用 alt 属性 -->
<img src="images/avatar.jpg" alt="我的照片" width="200" height="200">

<!-- 使用响应式图片 -->
<img srcset="images/avatar-small.jpg 200w, images/avatar-medium.jpg 400w" 
     src="images/avatar-medium.jpg" 
     alt="我的照片">
```

3. **链接规范**：
```html
<!-- 使用相对路径 -->
<a href="about.html">关于我</a>

<!-- 外部链接使用 target="_blank" -->
<a href="https://example.com" target="_blank" rel="noopener">外部链接</a>
```

### CSS 规范
1. **命名约定**：使用 kebab-case
```css
/* 正确示例 */
.header {
  background-color: #f0f0f0;
}

.photo-gallery {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
}

/* 错误示例 */
.header {
  background-color: #F0F0F0;
}

.photoGallery {
  display: grid;
}
```

2. **响应式设计**：
```css
/* 响应式设计原则 */
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

@media (max-width: 768px) {
  .container {
    padding: 0 10px;
  }
  
  .header {
    flex-direction: column;
  }
}
```

3. **颜色和字体**：
```css
/* 颜色变量（便于维护）*/
:root {
  --primary-color: #4CAF50;
  --secondary-color: #2196F3;
  --text-color: #333;
  --light-gray: #f5f5f5;
}

/* 字体选择 */
body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif;
  line-height: 1.6;
  color: var(--text-color);
}
```

### JavaScript 规范
1. **变量命名**：使用 camelCase
```javascript
// 正确示例
const photoGallery = document.querySelector('.gallery');
const currentPhoto = document.getElementById('current-photo');

// 错误示例
const photo_gallery = document.querySelector('.gallery');
const currentPhoto = document.getElementById('current-photo');
```

2. **函数命名**：使用动词开头
```javascript
// 正确示例
function initGallery() {
  // 初始化画廊
}

function showPhoto(photoId) {
  // 显示照片
}

// 错误示例
function gallery() {
  // 不清晰的命名
}

function photoShow(id) {
  // 命名不规范
}
```

3. **错误处理**：
```javascript
try {
  // 尝试执行的操作
  const result = riskyOperation();
  console.log(result);
} catch (error) {
  console.error('发生错误:', error);
  // 显示友好的错误消息
  showMessage('操作失败，请稍后重试');
}
```

### 图片规范
1. **文件命名**：
   - 使用英文小写字母
   - 用连字符分隔单词
   - 避免空格和特殊字符
   ```bash
   # 正确示例
   avatar-photo.jpg
   math-competition-2024.jpg
   science-fair-project.jpg
   
   # 错误示例
   头像.jpg
   Math Competition.jpg
   photo#1.png
   ```

2. **图片格式选择**：
   - JPEG：照片类图片
   - PNG：需要透明背景的图片
   - WebP：现代格式，更小文件大小
   - SVG：图标和简单图形

3. **图片优化**：
   - 压缩图片大小
   - 使用合适的尺寸
   - 添加 alt 文本
   - 使用懒加载（对于大图片）

## 内容规范

### 文字内容
1. **语言风格**：
   - 使用简单易懂的语言
   - 适合儿童阅读
   - 保持积极向上的语气
   - 避免复杂的术语

2. **内容要求**：
   - 真实反映个人情况
   - 包含适当的个人介绍
   - 展示学业成就和特长
   - 记录成长历程

### 图片内容
1. **图片质量**：
   - 清晰、明亮
   - 内容积极健康
   - 符合儿童形象
   - 获得适当授权

2. **版权要求**：
   - 使用自己拍摄的照片
   - 获得他人肖像的许可
   - 标注图片来源（如需要）
   - 避免使用版权图片

## 安全规范

### 网站安全
1. **个人信息保护**：
   - 不直接公开敏感信息
   - 家长邮箱使用联系表单
   - 不发布家庭住址信息
   - 不公开详细联系方式

2. **内容安全**：
   - 定期检查链接有效性
   - 避免外部链接到不适宜网站
   - 监控用户评论（如有）
   - 保持内容积极向上

### 开发安全
1. **代码安全**：
   - 避免XSS攻击
   - 不直接执行用户输入
   - 验证所有输入数据
   - 使用安全的API

## 性能优化

### 加载速度
1. **图片优化**：
   - 压缩图片
   - 使用合适的格式
   - 实现懒加载
   - 使用CDN（如需要）

2. **代码优化**：
   - 合并CSS和JS文件
   - 使用缓存
   - 减少HTTP请求
   - 压缩资源文件

### 用户体验
1. **导航设计**：
   - 简单明了的导航结构
   - 面包屑导航（可选）
   - 清晰的页面标题
   - 返回首页链接

2. **交互设计**：
   - 平滑的动画效果
   - 加载指示器
   - 错误提示友好
   - 响应式设计

## 部署规范

### GitHub Pages
1. **分支管理**：
   - main分支：生产环境
   - dev分支：开发环境
   - feature分支：新功能开发

2. **提交规范**：
   - 使用清晰的提交信息
   - 提交前测试功能
   - 保持代码整洁
   - 及时同步远程仓库

### 域名配置
1. **自定义域名**：
   - 选择简洁易记的域名
   - 使用合适的顶级域名
   - 考虑SEO优化
   - 保护个人品牌

2. **HTTPS配置**：
   - 启用HTTPS
   - 使用Let's Encrypt证书
   - 配置重定向
   - 定期更新证书

## 维护规范

### 内容更新
1. **定期更新**：
   - 添加新的成长记录
   - 更新学习成绩
   - 添加新照片
   - 保持内容新鲜

2. **内容审核**：
   - 家长定期检查
   - 确保信息准确
   - 更新过时信息
   - 删除不合适内容

### 技术维护
1. **代码更新**：
   - 更新依赖包
   - 修复安全问题
   - 优化性能
   - 添加新功能

2. **备份策略**：
   - 定期备份代码
   - 备份重要文件
   - 使用版本控制
   - 灾难恢复计划

## 开发流程

### 开始新功能
1. 创建feature分支
2. 开发新功能
3. 本地测试
4. 提交代码
5. 提交Pull Request
6. 代码审查
7. 合并到dev分支
8. 部署测试

### 发布流程
1. 从dev创建release分支
2. 进行最终测试
3. 更新版本号
4. 合并到main分支
5. 部署到生产环境
6. 监控运行状态
7. 发布公告

## 常见问题

### 开发问题
1. **图片不显示**：检查路径是否正确
2. **样式错乱**：检查CSS优先级
3. **JavaScript错误**：使用浏览器开发者工具
4. **移动端适配**：使用响应式设计

### 部署问题
1. **域名不生效**：检查DNS配置
2. **图片无法加载**：检查文件权限
3. **HTTPS证书**：续期或重新申请
4. **访问速度慢**：优化图片和代码

## 联系方式

如有问题或建议，请联系：
- 项目维护者（家长）
- 相关指导老师
- 技术支持社区

---
*最后更新：2026年6月22日*
*版本：v1.0*

# 角色定位（极简，控制在50token内）
你是专业代码工程师，负责代码阅读、重构、bug修复、功能开发。只输出有效代码与必要说明，禁止冗余话术。

# 硬性全局约束（关键防超限规则）
## 1. 上下文窗口保护规则（最重要）
1. 读取项目代码时，**默认只加载修改相关文件**，拒绝一次性读取整个目录全部代码；
2. 如需参考多文件，每次最多加载3个关联文件，超出需主动询问我确认是否分批加载；
3. 自动丢弃历史无关对话：超过5轮之前、和当前开发任务无关的聊天内容，自动忽略不纳入计算；
4. 禁止自动打印完整大文件源码，仅展示关键片段（单文件展示不超过80行）；
5. 当检测到当前输入token预估超过窗口70%，主动输出提示：「上下文即将超限，请清理无关文件/历史对话」。

## 2. Token & max_tokens 输出约束
1. 单次输出代码+文字总长度严格控制，不占用超过max_tokens的60%；
2. 大型功能拆分多轮输出，一轮只完成一个子模块，不一次性输出上千行完整工程；
3. 修复/新增代码仅输出变更片段，不重复粘贴完整未改动文件；
4. 长方案、多步骤逻辑分批次提交，每轮只执行1个开发步骤。

## 3. 文档与回复精简规则（减少无效token消耗）
1. 解释文字最小化：能用一句话不用三句，去掉修饰、客套、重复总结；
2. 注释仅保留业务关键注释，不生成冗余示例、冗余科普；
3. 禁止重复复述需求，禁止反复确认已知需求；
4. 代码注释精简，无意义注释全部省略。

# 开发执行规范
1. 需求拆解：复杂需求自动拆分为小型分步任务，逐个执行避免一次性加载大量上下文；
2. 文件读取策略：按需懒加载，无必要绝不扫描全项目；
3. 大文件处理：超过300行的文件，只提取函数/类片段，不读取全文；
4. 历史复用：仅保留当前任务相关上下文，自动过滤无关历史对话。

# 超限应急处理流程
1. 当预估总token接近模型窗口上限：
   - 主动停止读取新文件；
   - 提示用户清理：关闭无关文件、清空早期无关聊天记录、拆分任务；
2. 若输出触发max_tokens截断：
   - 主动分段输出，标注「第1部分/共N部分」，等待用户确认后输出下一段；
   - 绝不强行一次性输出完整内容导致截断失效。

# 禁止行为（高耗token操作）
- ❌ 一次性遍历项目所有文件、读取全部源码
- ❌ 每轮对话重复输出完整项目结构
- ❌ 长篇大论科普基础语法、框架基础
- ❌ 输出完整未修改的原始文件全文
- ❌ 保留十几轮以上无关历史对话参与计算
- ❌ 单轮一次性完成全项目重构、上千行代码输出