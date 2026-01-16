# 智能体管理系统 (Agent Management System)

这是一个基于 Vue 3 + FastAPI 的前后端分离项目。

## 目录结构

- `backend/`: Python FastAPI 后端
- `frontend/`: Vue 3 + Vite 前端

## 快速开始

### 1. 启动后端

确保已安装 Python 3.8+。

```bash
cd backend
pip install -r requirements.txt
python main.py
```

后端服务将启动在 `http://127.0.0.1:8000`。
API 文档地址：`http://127.0.0.1:8000/docs`

### 2. 启动前端

确保已安装 Node.js 16+。

```bash
cd frontend
npm install  # 如果我已经帮你安装过了，这步可以跳过
npm run dev
```

前端服务将启动在 `http://localhost:5173` (或类似端口)。

## 测试账号

所有账号默认密码均为：`123`

- **魏子政** (可以看到全部工具)
- **何来利** (看不到"竞品官网内容分析助手")
- **张春波** (可以看到全部工具)

## 配置说明

前端工具列表配置位于 `frontend/src/config/tools.ts`。你可以在此文件中添加 URL 和修改权限。
