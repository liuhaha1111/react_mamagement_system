# React Management System 教学章节优化设计

## 目标
- 仅优化 `react_mamagement_system.md` 中 `## React Management System 项目实战教学（基于本文 React 基础）` 章节。
- 增加“接近完整实现”的代码与逐段解释。
- 明确介绍项目代码结构与分层职责。
- 不新增、不恢复“自学版”内容。

## 范围
- 原理先行：先解释为什么，再给代码，再解释代码。
- 覆盖模块：
  - 路由层（`App.tsx`）
  - 状态层（`userReducer.ts` + `UsersContext.tsx`）
  - 持久化层（`usersStorage.ts`）
  - 表单层（`UserForm.tsx`）
  - 查询层（`useUsersQuery.ts`）
  - 页面编排（`UsersListPage.tsx`）
  - 新增/编辑页面（`UserCreatePage.tsx` + `UserEditPage.tsx`）
  - 测试层（核心测试文件说明）

## 改写方式
- 替换该章节内容为结构化教学版：
  1. 项目定位与能力地图
  2. 代码结构与分层表
  3. 核心模块原理 + 接近完整代码 + 逐段解释
  4. 数据流与测试策略
  5. 总结

## 非目标
- 不改动章节外内容。
- 不改动项目源码逻辑。
- 不引入新功能。
