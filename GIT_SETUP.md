# Git 初始化设置指南

## 📋 第一步：配置 Git 用户信息

在提交代码前，需要配置你的 Git 用户信息：

```bash
# 配置用户名
git config --global user.name "你的名字"

# 配置邮箱
git config --global user.email "你的邮箱@example.com"
```

**示例**：
```bash
git config --global user.name "Susan Chen"
git config --global user.email "susan@example.com"
```

---

## 🔍 验证配置

```bash
# 查看配置
git config --list

# 或者查看特定配置
git config user.name
git config user.email
```

---

## 📝 第二步：提交代码

配置完成后，执行：

```bash
cd /Users/susanchen/WeChatProjects/miniprogram-2

git add .

git commit -m "Initial commit: 塔罗占卜小程序初始版本"
```

---

## 🌐 第三步：推送到远程仓库

### 方式1：GitHub

1. **创建 GitHub 仓库**：
   - 访问：https://github.com/new
   - 仓库名：`miniprogram-2`
   - 选择 Private（私有）或 Public（公开）
   - 不要勾选"Initialize with README"

2. **推送代码**：
```bash
git remote add origin https://github.com/你的用户名/miniprogram-2.git
git branch -M main
git push -u origin main
```

### 方式2：CODING（腾讯）

1. **访问 CODING**：https://coding.net

2. **创建项目**：
   - 新建项目 → DevOps项目
   - 输入项目名称
   - 创建代码仓库

3. **推送代码**：
```bash
git remote add origin https://e.coding.net/你的团队/项目/miniprogram-2.git
git push -u origin master
```

### 方式3：Gitee（码云）

1. **访问 Gitee**：https://gitee.com

2. **创建仓库**：
   - 右上角 + → 新建仓库
   - 仓库名称：`miniprogram-2`
   - 选择私有或公开

3. **推送代码**：
```bash
git remote add origin https://gitee.com/你的用户名/miniprogram-2.git
git push -u origin master
```

---

## 👥 第四步：邀请团队成员

### GitHub
```
仓库页面 → Settings → Collaborators → Add people
```

### CODING
```
项目设置 → 成员管理 → 添加成员
```

### Gitee
```
仓库设置 → 成员管理 → 邀请用户
```

---

## 🎯 团队成员加入

团队成员收到邀请后：

```bash
# 克隆项目
git clone <仓库地址>

# 进入目录
cd miniprogram-2

# 开始开发
```

---

## 📋 快速命令清单

```bash
# 1. 配置Git（首次使用）
git config --global user.name "你的名字"
git config --global user.email "你的邮箱"

# 2. 进入项目目录
cd /Users/susanchen/WeChatProjects/miniprogram-2

# 3. 查看状态
git status

# 4. 添加文件
git add .

# 5. 提交
git commit -m "提交说明"

# 6. 推送（第一次）
git remote add origin <仓库地址>
git push -u origin main

# 7. 推送（之后）
git push
```

---

## ⚠️ 常见问题

### Q1: 推送时要求输入用户名密码？

**A**: 使用 HTTPS 方式会要求验证。建议：

1. **使用 SSH 方式**（推荐）：
```bash
# 生成 SSH 密钥
ssh-keygen -t rsa -C "your_email@example.com"

# 查看公钥
cat ~/.ssh/id_rsa.pub

# 复制公钥，添加到 GitHub/Gitee/CODING 的 SSH 设置中
```

2. **使用 Personal Access Token**：
   - GitHub → Settings → Developer settings → Personal access tokens
   - 生成 token 并保存
   - 使用 token 作为密码

### Q2: 推送被拒绝（rejected）？

**A**: 远程有更新，先拉取：
```bash
git pull origin main --rebase
git push origin main
```

### Q3: 如何切换远程仓库？

**A**: 
```bash
# 查看远程仓库
git remote -v

# 删除旧的
git remote remove origin

# 添加新的
git remote add origin <新仓库地址>
```

---

## 📚 学习资源

- **Git 官方文档**：https://git-scm.com/doc
- **GitHub 官方教程**：https://docs.github.com/cn
- **廖雪峰 Git 教程**：https://www.liaoxuefeng.com/wiki/896043488029600
- **Git 可视化学习**：https://learngitbranching.js.org/

---

## ✅ 检查清单

在开始团队协作前，确保：

- [ ] Git 已安装（`git --version`）
- [ ] 配置了用户名和邮箱
- [ ] 创建了远程仓库
- [ ] 成功推送了代码
- [ ] 邀请了团队成员
- [ ] 团队成员能成功克隆

---

## 🎉 完成！

配置完成后，你和你的团队就可以开始协作开发了！

参考 `TEAM_COLLABORATION.md` 了解详细的协作流程。

---

更新时间：2026年2月13日
