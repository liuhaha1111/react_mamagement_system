# React 用户管理教学项目设计（多页面）

## 1. 项目目标
- 基于 React 基础语法（组件、Props、State、条件渲染、列表渲染、表单、路由）构建一个可教学的简易管理系统。
- 技术栈：React + TypeScript + Vite + CSS。
- 形态：多页面路由。
- 数据层：纯前端，使用 localStorage 持久化。

## 2. 功能范围
- 用户列表展示
- 关键词搜索（前端过滤）
- 新增用户
- 编辑用户
- 删除用户（含二次确认）

## 3. 方案选择
候选方案：
1. React Router + useState + localStorage
2. React Router + Context + useReducer + localStorage（选中）
3. React Router + Zustand + localStorage

选型结论：
- 采用方案 2。该方案在保持实现简单的前提下，能完整体现教学价值：状态集中管理、动作驱动更新、组件职责清晰。

## 4. 架构设计
### 4.1 路由
- `/users`：用户列表页（搜索、删除入口）
- `/users/new`：新增用户页
- `/users/:id/edit`：编辑用户页

### 4.2 页面
- `UsersListPage`
- `UserCreatePage`
- `UserEditPage`

### 4.3 核心模块
- `UserContext`：暴露全局状态和 dispatch
- `userReducer`：处理用户增删改和初始化
- `useUsersStorage`：负责 localStorage 读写
- `UserForm`：新增/编辑复用表单
- `UserTable`：列表展示与操作
- `SearchBar`：搜索输入组件

## 5. 数据模型
```ts
type UserRole = 'admin' | 'editor' | 'viewer';
type UserStatus = 'active' | 'inactive';

interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  createdAt: string;
}
```

## 6. 状态与数据流
- 全局状态：`users: User[]`
- action：
  - `INIT_USERS`
  - `ADD_USER`
  - `UPDATE_USER`
  - `DELETE_USER`
- 流程：
  1. 应用启动读取 localStorage 并 dispatch `INIT_USERS`
  2. 页面触发增删改 dispatch
  3. reducer 产生新 state
  4. `users` 变化后写回 localStorage

## 7. 表单与校验规则
- `name`：必填，2-20 字符
- `email`：必填，邮箱格式
- `email`：新增/编辑都需做重复校验（编辑时忽略自身）
- `role`：必选（admin/editor/viewer）
- `status`：必选（active/inactive）

## 8. 异常与边界处理
- localStorage 读失败：回退空数组并给出提示
- 编辑页找不到用户：显示“用户不存在”并提供返回列表按钮
- 删除操作：浏览器确认框二次确认

## 9. 测试策略（教学最小集）
- reducer 单测：新增、编辑、删除、初始化
- 表单测试：必填校验、邮箱校验、重复邮箱校验
- 列表交互测试：搜索过滤、删除流程

## 10. 教学演示节奏
1. 先搭路由和页面骨架
2. 再接入 Context + Reducer
3. 然后完成表单复用与校验
4. 最后补齐 localStorage 持久化和测试

## 11. 当前环境说明
- 当前目录 `D:\codex_code\react_management_system` 不包含 `.git`，因此无法执行“提交设计文档 commit”。
