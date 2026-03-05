# 团队协作指南

## 🚀 快速开始

### 1. Git 仓库已初始化 ✅

项目已经初始化了 Git，现在可以开始团队协作了！

---

## 📝 第一次提交代码

```bash
# 进入项目目录
cd /Users/susanchen/WeChatProjects/miniprogram-2

# 添加所有文件
git add .

# 提交
git commit -m "Initial commit: 塔罗占卜小程序初始版本"
```

---

## 🌐 推送到远程仓库

### 选项1：推送到 GitHub

1. **在 GitHub 创建仓库**：https://github.com/new

2. **推送代码**：
```bash
git remote add origin https://github.com/你的用户名/miniprogram-2.git
git branch -M main
git push -u origin main
```

### 选项2：推送到腾讯工蜂（CODING）

1. **访问**：https://coding.net

2. **创建项目和仓库**

3. **推送代码**：
```bash
git remote add coding https://e.coding.net/你的团队/项目名/miniprogram-2.git
git push -u coding master
```

### 选项3：推送到 GitLab

```bash
git remote add origin https://gitlab.com/你的用户名/miniprogram-2.git
git push -u origin main
```

---

## 👥 团队成员加入项目

### 1. 克隆项目
```bash
git clone <仓库地址>
cd miniprogram-2
```

### 2. 安装依赖（如果有）
```bash
# 如果使用了 npm 包
cd cloudfunctions/某个云函数
npm install
```

### 3. 打开微信开发者工具
- 导入项目
- 选择 `miniprogram-2` 目录
- 开始开发

---

## 🔄 日常协作工作流

### 标准 Git Flow

#### 成员A：开发新功能

```bash
# 1. 更新主分支
git checkout main
git pull origin main

# 2. 创建功能分支
git checkout -b feature/tarot-animation

# 3. 开发...（修改代码）

# 4. 提交
git add .
git commit -m "feat: 添加塔罗牌翻转动画"

# 5. 推送到远程
git push origin feature/tarot-animation

# 6. 在 GitHub/GitLab/CODING 上创建 Pull Request
```

#### 成员B：修复bug

```bash
# 1. 创建修复分支
git checkout -b fix/database-error

# 2. 修复代码

# 3. 提交
git add .
git commit -m "fix: 修复数据库权限错误"

# 4. 推送
git push origin fix/database-error

# 5. 创建 Pull Request
```

#### 团队Leader：审查和合并

1. 在远程平台查看 Pull Request
2. Code Review（检查代码质量）
3. 测试功能
4. 合并到主分支
5. 删除功能分支

---

## 📋 分支命名规范

| 分支类型 | 命名格式 | 示例 |
|---------|---------|------|
| 主分支 | `main` 或 `master` | main |
| 开发分支 | `develop` | develop |
| 功能分支 | `feature/功能名` | feature/daily-fortune |
| 修复分支 | `fix/问题描述` | fix/page-navigation |
| 优化分支 | `refactor/模块名` | refactor/tarot-cards |
| 文档分支 | `docs/文档名` | docs/api-guide |

---

## 📝 Commit 提交规范

### 格式：
```
<类型>(<范围>): <描述>

[可选的正文]

[可选的脚注]
```

### 类型（type）：

| 类型 | 说明 | 示例 |
|------|------|------|
| `feat` | 新功能 | feat: 添加每日运势功能 |
| `fix` | 修复bug | fix: 修复页面跳转问题 |
| `docs` | 文档更新 | docs: 更新README |
| `style` | 代码格式（不影响功能） | style: 格式化代码 |
| `refactor` | 重构 | refactor: 优化塔罗解读逻辑 |
| `perf` | 性能优化 | perf: 优化图片加载 |
| `test` | 测试 | test: 添加单元测试 |
| `chore` | 构建/工具 | chore: 更新依赖 |

### 示例：

```bash
# 好的提交
git commit -m "feat(tarot): 添加塔罗牌翻转动画效果"
git commit -m "fix(daily): 修复运势生成失败的问题"
git commit -m "docs: 更新团队协作指南"

# 不好的提交
git commit -m "修改"
git commit -m "update"
git commit -m "fix bug"
```

---

## 🔍 常用 Git 命令

### 基础操作
```bash
# 查看状态
git status

# 查看修改
git diff

# 查看提交历史
git log --oneline --graph

# 查看分支
git branch -a
```

### 同步更新
```bash
# 拉取最新代码
git pull origin main

# 拉取并变基（避免多余的merge提交）
git pull --rebase origin main
```

### 撤销操作
```bash
# 撤销工作区修改
git checkout -- 文件名

# 撤销暂存
git reset HEAD 文件名

# 撤销最后一次提交（保留修改）
git reset --soft HEAD^

# 撤销最后一次提交（丢弃修改）
git reset --hard HEAD^
```

### 处理冲突
```bash
# 1. 拉取最新代码时发现冲突
git pull origin main

# 2. 手动解决冲突（打开冲突文件，编辑）

# 3. 标记为已解决
git add .

# 4. 完成合并
git commit -m "merge: 解决与main分支的冲突"
```

---

## 🛠️ 推荐的协作工具

### 代码托管
- **GitHub**：https://github.com （国际主流）
- **CODING**：https://coding.net （腾讯出品，国内快）
- **GitLab**：https://gitlab.com （功能最全）
- **Gitee**：https://gitee.com （国内访问快）

### 项目管理
- **TAPD**：https://www.tapd.cn （腾讯敏捷协作）
- **Jira**：https://www.atlassian.com/software/jira
- **Trello**：https://trello.com

### 沟通工具
- **企业微信**：团队沟通
- **腾讯会议**：视频会议
- **腾讯文档**：文档协作

---

## 📂 项目结构说明

```
miniprogram-2/
├── miniprogram/          # 小程序主目录
│   ├── pages/           # 页面文件
│   │   ├── tarot/      # 塔罗占卜相关页面
│   │   ├── daily/      # 每日运势页面
│   │   └── history/    # 历史记录页面
│   ├── utils/          # 工具函数
│   └── components/     # 组件
├── cloudfunctions/      # 云函数（当前未使用）
├── .gitignore          # Git忽略文件 ✅
├── README.md           # 项目说明
└── *.md               # 各种文档
```

---

## 🎯 协作最佳实践

### 1. 经常拉取更新
```bash
# 每天开始工作前
git checkout main
git pull origin main
```

### 2. 小步提交
- 一个功能点一个提交
- 提交信息清晰明了
- 避免一次提交太多修改

### 3. 代码审查
- 提交 Pull Request 前自己先审查一遍
- 及时响应团队成员的审查意见
- 学习他人的代码

### 4. 保持沟通
- 重大修改前与团队讨论
- 及时同步进度
- 遇到问题及时求助

### 5. 遵守规范
- 代码风格统一
- 命名规范一致
- 注释清晰

---

## 🚨 注意事项

### ⚠️ 不要提交的文件
- ✅ 已在 `.gitignore` 中配置
- `node_modules/` - npm依赖
- `project.private.config.json` - 个人配置
- `.DS_Store` - Mac系统文件
- 临时文件、日志文件

### ⚠️ 敏感信息保护
- 不要提交 API Key
- 不要提交数据库密码
- 不要提交个人证书

### ⚠️ 冲突处理
- 先理解冲突原因
- 与相关同事沟通
- 谨慎处理，避免覆盖他人代码

---

## 📞 获取帮助

### Git 教程
- 官方文档：https://git-scm.com/doc
- 廖雪峰Git教程：https://www.liaoxuefeng.com/wiki/896043488029600
- GitHub 官方教程：https://docs.github.com/cn

### 微信小程序开发
- 官方文档：https://developers.weixin.qq.com/miniprogram/dev/framework/

---

## 🎉 开始协作吧！

现在项目已经准备好团队协作了，按照上面的步骤：

1. ✅ 提交当前代码到本地仓库
2. ✅ 推送到远程平台（GitHub/CODING等）
3. ✅ 邀请团队成员
4. ✅ 开始协作开发

**祝协作愉快！** 🚀

---

更新时间：2026年2月13日
