# React 用户管理教学项目（二阶段）设计：分页 + 角色筛选

## 1. 目标
- 在现有用户列表页增加：
  - 角色筛选（单选下拉：All/admin/editor/viewer）
  - 分页（每页 10 条 + 页码按钮）
- 保持教学友好：逻辑清晰、组件职责单一、可测试。

## 2. 方案选择
候选方案：
1. 全部放在 `UsersListPage` 本地状态
2. 抽成 `useUsersQuery` 自定义 Hook（选中）
3. URL 查询参数同步

选型原因：
- 方案 2 在教学和工程之间平衡较好：页面代码不臃肿，筛选分页逻辑集中，便于单元测试。

## 3. 架构与模块
### 3.1 新增模块
- `src/hooks/useUsersQuery.ts`
  - 管理查询状态：`keyword`、`role`、`currentPage`
  - 计算派生数据：`filteredUsers`、`pagedUsers`、`totalPages`
  - 提供操作：`setKeyword`、`setRole`、`setCurrentPage`

### 3.2 新增组件
- `src/components/RoleFilter.tsx`
  - 单选下拉框，值域：`all | admin | editor | viewer`
- `src/components/Pagination.tsx`
  - 渲染页码按钮，支持切页

### 3.3 调整现有页面
- `src/pages/UsersListPage.tsx`
  - 使用 `useUsersQuery` 替代原本地筛选逻辑
  - 渲染 `SearchBar + RoleFilter + UserTable + Pagination`

## 4. 数据流
1. 读取全局 `users`
2. 在 Hook 内按 `keyword + role` 过滤
3. 对过滤结果按 `currentPage` 与 `pageSize=10` 分页切片
4. 页面只消费 `pagedUsers` 展示

## 5. 交互规则
- 修改 `keyword` 或 `role` 时，`currentPage` 自动重置为 `1`
- 删除用户后如当前页越界，自动回退到最后一页
- 当总条数不足 1 页时不显示分页条

## 6. 边界与异常
- 筛选后空列表：显示 `No users found`
- 页码输入异常或越界调用：Hook 内部保护到有效范围

## 7. 测试策略
- Hook 单元测试：
  - 过滤正确
  - 分页切片正确
  - 筛选变化重置页码
  - 越界页码保护
- 页面流程测试（扩展 `UsersFlow`）：
  - 角色筛选生效
  - 分页生效
  - 筛选后回到第一页
- 回归：现有新增/编辑/删除流程保持通过
