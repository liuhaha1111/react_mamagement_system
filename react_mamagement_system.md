@[toc]
## 概要


AI出现之前，技术选型（如Vue、React、Svelte之间的选择）是极为严谨的事情，核心考量围绕开发体验以及团队招聘难度——因为当时代码几乎全由人工编写，人工开发的舒适度和效率是关键，这也是Vue（尤其Vue2）、Svelte曾经的核心优势。

但进入AI时代后，代码编写的主体发生了本质变化，越来越多的代码由AI生成，此前的选型逻辑被颠覆：代码本身的复杂程度不再重要，因为无需人工逐字敲击，Vue、Svelte的“开发舒适”优势被大幅削弱。

**AI编写代码的核心**诉求并非“开发体验”，而是“**能否理解该技术**”。实际体验中，AI编写Vue（尤其Vue2与Vue3混用）时易卡壳，编写Svelte时因生态过小、需大量手动补充内容而容易胡写，反观React，因**使用人数多、项目量大、写法稳定且无破坏性大升级，AI对其理解度最高，生成代码的成功率也远高于前两者**。

如今**多数AI平台默认生成React代码**，本质是统计意义上最安全的选择。AI时代的技术选型核心逻辑已转变：不再选择开发者最喜欢的，而是选择AI最懂的；**优先选用最流行、生态最庞大、范式最稳定的技术，并非因为这类技术最优秀，而是因为AI能精准理解、稳定生成，且不易出错**——技术本身未变，变的是写代码的主体，从人变成了AI。


## Vue还是React？
现在已经是AI时代了，选择框架还有必要吗？答案是肯定的。


举个通俗的例子：如果你不会技术开发，只依赖AI写代码，就像走钢丝没有安全绳，一旦AI出问题，项目就会一落千丈、无法挽回；但如果你掌握了技术，就相当于有了安全绳，即便AI出错，你也能及时挽救、重新调整。

![在这里插入图片描述](https://i-blog.csdnimg.cn/direct/98f6c61eafe84081be27e82e977c2b25.png)



首先从全球范围来看，React的使用率遥遥领先，远超Vue；而Vue能占据17%左右的市场份额，绝大多数集中在东南亚，尤其是在我国，Vue的市场份额达到55%，React则是30%。




![在这里插入图片描述](https://i-blog.csdnimg.cn/direct/68e9c9b493d441a9a58b9f7b2b044e1e.png)

为什么Vue在国内这么受欢迎？这和它的出身有关。Vue早期是站在AngularJS的肩膀上发展起来的，它凭借“**渐进式**”的特点，收割了大量用户。渐进式的核心优势就是上手简单——哪怕你不懂JS，只要照着Vue的文档、按指令填写，就能使用这个渲染框架。


但优点同时也是缺点：Vue提供了大量内置指令，比如v-for、v-show，用起来很方便，但这些指令也像一堵墙，把开发者圈在固定的模式里，不够灵活。而React恰恰相反，它采用**函数式编程**，完全基于JS，不用记额外的指令，灵活性极高，但也因此失去了“渐进式”的特点，对JS基础有一定要求。

----

生态方面，两者的差异也很明显：

- React的生态完全是**社区驱动**，不管是状态管理库（比如Redux、JUSTYLE），还是SSR渲染、表单处理等需求，都有大量社区贡献的工具，大家相互竞争、彼此优化，形成了良性循环，最终优秀的工具会脱颖而出——这就是开源生态的优势，评判标准很公平，全看用户的认可和GitHub的star数量。

- 而Vue的生态虽然也有社区参与，但**主要依赖官方库**。好处是，打开Vue文档，官方推荐的工具基本都很好用，不用纠结选择；但缺点也很明显，缺少了社区竞争的活力，就像上学时的铅笔盒，Vue里只有一根铅笔，你只能老老实实使用；而React的生态里有钢笔、铅笔、圆珠笔等多种选择，反而容易让人出现选择困难，但也正因如此，它的生态才更加繁荣。

这一点在AI时代尤为突出。很多优秀的AI产品，比如画图、画产品原型的Pixel、Figma，都只支持React，能根据UI库直接生成可复制使用的组件，非常便捷，但遗憾的是，它们都不支持Vue。这也是AI时代React的一大优势——**AI对React的理解度更高，生成的代码更准确**。





还有一点，Vue能在国内占据大量市场份额，离不开小程序生态的推动，尤其是uni-app。uni-app之所以选择Vue作为渲染框架，大概率是因为当时国内Vue的用户更多，或者开发团队更熟悉Vue，两者相辅相成。现在很多中小型公司、外包公司，都会用uni-app加快多端开发速度，这也间接带动了Vue的使用。


>如果你JS基础还可以，在AI时代我推荐使用React——它**生态完善、工具优秀，灵活性高，适配多端（H5、桌面端、手机APP），而且AI生成React代码的准确率更高**；但如果你是新手，或者主要做小程序开发（尤其是小公司、外包项目），可以先学Vue，它上手简单、指令清晰，能快速完成开发需求。

## 基础概念

### 组件
组件是 React 应用的**最小构建单元**，用来渲染页面上所有可见内容（按钮、输入框、页面等）。像乐高积木一样，可复用、可组合。本质就是一个**返回 UI 标记的 JavaScript 函数**。

```python
function WelcomeButton() {
  return (
    <button className="bg-blue-500 text-white p-2">
      点击我
    </button>
  );
}
```
### JSX


React 组件不直接返回 HTML，而是**返回 JSX**。JSX 是披着 HTML 外衣的 JavaScript。不用 JSX 也可以用 **React.createElement()**，但写法繁琐。
>写起来像 HTML 的 JavaScript

JSX 规则：
1. **属性用驼峰命名**：className 代替 class

在 JSX 中，HTML 原生的属性名需要**遵循 JavaScript 标识符的命名规则**（驼峰命名），而不是 HTML 的短横线命名；其中最典型的就是把 HTML 的 class 属性改成 className。


>JSX 的本质是 JavaScript 语法糖，最终会**被编译成 React.createElement() 函数调用**。class 是 JavaScript 的关键字（用于定义类），如果在 JSX 中直接写 class，会导致**语法冲突**、代码报错。

除了 class，其他 HTML 属性也遵循这个规则：

HTML 属性|	JSX 写法	|原因
|--|--|--
class	|className	|class 是 JS 关键字
for（label 标签）|	htmlFor	|for 是 JS 关键字
tabindex	|tabIndex	|遵循驼峰命名规范
onclick	|onClick	|事件属性统一驼峰


```python
// ❌ 错误写法：JSX 中用 class 会报错
<div class="container">Hello</div>

// ✅ 正确写法：用 className
<div className="container">Hello</div>

// 其他示例
<label htmlFor="username">用户名：</label>
<input tabIndex={1} onClick={() => console.log('点击了')} />
```


2. 用 {} 插入动态 JavaScript 值（变量、表达式等）

JSX 允许你在标记中**嵌入任意有效的 JavaScript 代码**，只需用花括号 {} 包裹；花括号是 “**JSX 静态内容**” 和 “**JavaScript 动态逻辑**” 的分隔符。
- **花括号外**：是 JSX 语法（类似 HTML），字符串值可以直接写（比如 < div > 静态文本< /div >）。
- **花括号内**：是纯 JavaScript 语法，必须符合 JS 规则（比如字符串要加引号 < div >{'动态文本'}< /div>）。


```python
// 1. 插入变量
const name = "React 学习者";
const jsx1 = <h1>你好，{name}</h1>; // 渲染：你好，React 学习者

// 2. 插入表达式
const count = 10;
const jsx2 = <p>计数：{count + 1}</p>; // 渲染：计数：11

// 3. 插入函数调用
const getTime = () => new Date().getHours();
const jsx3 = <p>当前小时：{getTime()}</p>;

// 4. 插入对象（内联样式）
const style = { fontSize: '16px', color: 'red' };
const jsx4 = <div style={style}>红色文字</div>;

// 5. 条件渲染（三元表达式）
const isLogin = true;
const jsx5 = <div>{isLogin ? '已登录' : '请登录'}</div>;

// 6. 数组渲染（map 函数）
const list = ['苹果', '香蕉'];
const jsx6 = (
  <ul>
    {list.map(item => <li key={item}>{item}</li>)}
  </ul>
);
```



3. 组件**只能返回一个根元素**，多元素可以用 < div> 包裹

React 组件的返回值必须是单个顶级元素（**根元素**），如果要返回多个元素，必须用一个 “**容器**” 包裹；<></> 是 **React.Fragment 的简写**，称为 “空标签 / 片段”，作用是**包裹多元素但不生成多余的 DOM 节点**。
>React 组件最终会编译成 React.createElement() 调用，这个函数只能返回一个对象（对应一个 DOM 节点），如果返回多个元素，会导致 React 无法识别 “根”，从而报错。


```python
// ❌ 错误写法：返回多个根元素，会报错
function MyComponent() {
  return (
    <p>第一个元素</p>
    <p>第二个元素</p>
  );
}

// ✅ 方式1：div 包裹（不推荐，多了无用 div）
function MyComponent1() {
  return (
    <div>
      <p>第一个元素</p>
      <p>第二个元素</p>
    </div>
  );
}

// ✅ 方式2：Fragment 简写（推荐）
function MyComponent2() {
  return (
    <>
      <p>第一个元素</p>
      <p>第二个元素</p>
    </>
  );
}

// ✅ 方式3：Fragment 完整写法（需导入 React）
import React from 'react';
function MyComponent3() {
  return (
    <React.Fragment>
      <p>第一个元素</p>
      <p>第二个元素</p>
    </React.Fragment>
  );
}
```
如果在列表渲染中使用 Fragment，需要用完整写法并加 key（空标签 <></> 不支持加属性）：

```python
const items = [{ id: 1, text: 'a' }, { id: 2, text: 'b' }];
function List() {
  return (
    {items.map(item => (
      <React.Fragment key={item.id}>
        <p>{item.id}</p>
        <p>{item.text}</p>
      </React.Fragment>
    ))}
  );
}
```

### Props(组件间传数据)

Props 是 Properties 的缩写，你可以把它理解为：从父组件传递给子组件的 “**只读数据**”，是组件之间通信的最基础方式。

>就像函数的 “参数”—— 组件是函数，**props 就是函数的入参**，输入不同的 props，组件输出不同的 UI

1. 传递 Props（父组件侧）

用法和写 HTML 属性完全一致，分两种场景：
- **静态值（字符串）**：直接写，不用加花括号；
- **动态值（非字符串 / 变量 / 表达式）**：必须用 {} 包裹。

```python
// 父组件 App.js
import Button from './Button';

function App() {
  // 准备要传递的各种类型数据
  const buttonText = "确定"; // 字符串
  const count = 10; // 数字
  const isDisabled = false; // 布尔
  const style = { color: 'blue' }; // 对象
  const handleClick = () => alert('点击了按钮'); // 函数

  return (
    <div>
      {/* 1. 静态字符串：直接写 */}
      <Button text="取消" />

      {/* 2. 动态值：用 {} 包裹 */}
      <Button 
        text={buttonText} 
        count={count} 
        isDisabled={isDisabled} 
        style={style} 
        onClick={handleClick} 
      />
    </div>
  );
}
```

2. 接收 Props（子组件侧）

子组件是函数组件时，props 就是函数的第一个参数（一个对象），有两种接收方式：
- 方式 1：**直接接收 props 对象**，通过 . 访问属性；
- 方式 2：**解构赋值**（更推荐，代码更简洁）。

```python
// 子组件 Button.js
// 方式 1：接收完整 props 对象
function Button(props) {
  // 访问 props 中的属性
  return (
    <button 
      disabled={props.isDisabled} 
      style={props.style}
      onClick={props.onClick}
    >
      {props.text} - 计数：{props.count}
    </button>
  );
}

// 方式 2：解构赋值（推荐）
function Button({ text, count, isDisabled, style, onClick }) {
  return (
    <button disabled={isDisabled} style={style} onClick={onClick}>
      {text} - 计数：{count}
    </button>
  );
}

export default Button;
```
给 Props 设置默认值（可选）-----  如果父组件没传递某个 props，子组件可以设置默认值，避免报错：

```python
// 方式 1：用 ES6 默认参数
function Button({ text = "默认按钮", count = 0 }) {
  return <button>{text} - 计数：{count}</button>;
}

// 方式 2：用 React 的 defaultProps（旧写法，不推荐）
Button.defaultProps = {
  text: "默认按钮",
  count: 0
};
```
3. **children props**：特殊的 “子内容” Props

children 是 React **内置的特殊 props**—— 当你给组件写开始 / 结束标签时，标签中间的所有内容都会被 React 自动封装成 children 属性，传递给子组件。

```python
// 父组件
function App() {
  return (
    {/* 标签中间的 "确定" 就是 children */}
    <Button>确定</Button>
  );
}

// 子组件 Button.js
function Button({ children }) {
  // 直接渲染 children
  return <button>{children}</button>;
}
```
**复杂场景**：传递多个元素 / 其他组件 ------ children 可以是任意 JSX 内容，包括多个元素、其他组件，这也是 React “组合模式” 的核心:

```python
// 父组件
function App() {
  return (
    <Card>
      <h3>卡片标题</h3>
      <p>卡片内容</p>
      <Button>操作按钮</Button>
    </Card>
  );
}

// 子组件 Card.js（布局组件）
function Card({ children }) {
  // 封装通用样式，渲染 children
  return (
    <div style={{ border: '1px solid #ccc', padding: 20 }}>
      {children} {/* 渲染父组件传入的所有内容 */}
    </div>
  );
}
```
>children 实现了 **React 的组合（Composition）思想**—— 让组件更灵活、更易复用：
>场景：你需要写一个 “**通用布局组件**”（比如 Card、Modal、Layout），希望这个组件只负责 “外壳”（样式 / 结构），内部内容由使用它的父组件决定；-------  **不用给布局组件传递大量 props 来控制内部内容**，而是直接把内容 “塞” 进去，代码更直观。


### Key

React 的核心优势是**高效更新 DOM**，而列表渲染是最容易出现性能问题和渲染错误的场景，key 就是 React 解决这个问题的 “钥匙”。

>列表渲染的“身份证”


<font color=#DC143C  size=5 face="黑体">没有 key 会发生什么？</font>

```python
// ❌ 无 key，React 会报警告，且更新列表时可能出错
function TodoList() {
  const [todos, setTodos] = useState([
    { id: 1, text: "吃饭" },
    { id: 2, text: "睡觉" },
  ]);

  // 给列表头部新增一项
  const addTodo = () => {
    setTodos([{ id: 3, text: "打游戏" }, ...todos]);
  };

  return (
    <div>
      <button onClick={addTodo}>新增</button>
      <ul>
        {todos.map(todo => (
          <li>{todo.text}</li> // 无 key
        ))}
      </ul>
    </div>
  );
}
```
- **控制台警告**：React 会明确提示 Warning: Each child in a list should have a unique "key" prop；
- **性能问题**：React 无法区分列表项，更新时会**销毁旧列表所有节点**，重新创建新列表（而非只新增 / 修改变化的项），DOM 操作量暴增；
- **渲染错误**：如果列表项包含输入框、复选框等 “有状态” 的组件，无 key 会导致状态错乱（比如输入框的值跑到错误的项上）。

**key 是 React 识别列表项的唯一标识**，作用是：
- **身份识别**：让 React 知道 “**哪个列表项是哪个**”，建立 “虚拟 DOM 节点” 和 “真实 DOM 节点” 的一一对应关系；
- **高效更新**：列表变化时（增 / 删 / 改 / 排序），React 只更新key 变化 / 新增 / 删除的项，复用未变化的项，最小化 DOM 操作；
- **避免状态错乱**：保证列表项的 “状态”（比如输入框值、复选框选中状态）和对应的项绑定，不会错位。


列表数据通常来自接口 / 数据库，会有天然的唯一标识（id、uuid、手机号等），这是 key 的最佳选择。

```python
// ✅ 正确：用数据的唯一 id 作为 key
function TodoList() {
  const [todos, setTodos] = useState([
    { id: 1, text: "吃饭" },
    { id: 2, text: "睡觉" },
  ]);

  return (
    <ul>
      {todos.map(todo => (
        <li key={todo.id}>{todo.text}</li> // 用唯一 id 做 key
      ))}
    </ul>
  );
}
```


### 渲染与虚拟 DOM
>React 的核心机制

React 渲染页面的核心逻辑是：**用 “虚拟 DOM” 做 “草稿”，通过 “Diff 算法” 找草稿的变化，再通过 “协调机制” 只修改真实页面中变化的部分**，最终实现 “把代码变成浏览器能显示的页面” 这个目标（渲染）。


1. **渲染（Render）**：从代码到页面的全过程

>写的 JSX/React 代码，最终被转换成浏览器能识别的 HTML 并显示在页面上的过程，就是渲染。

- **首次渲染**：页面第一次加载时，React 把所有代码转换成 DOM 并渲染到页面；
- **重新渲染**：组件状态（state）/ 属性（props）变化时，React 重新计算 UI 并更新页面。


<font color=#DC143C  size=5 face="黑体"> 为什么直接操作真实 DOM 会慢？</font>

如果不用 React，直接用原生 JS 操作 DOM 更新列表如下：

```python
// 原生 JS 更新列表（低效）
const ul = document.querySelector('ul');
// 清空旧列表（销毁所有 DOM 节点）
ul.innerHTML = '';
// 重新创建所有 DOM 节点
todos.forEach(todo => {
  const li = document.createElement('li');
  li.textContent = todo.text;
  ul.appendChild(li);
});
```
>哪怕只新增 1 个列表项，也要**销毁所有旧 DOM + 重建所有新 DOM**—— 而真实 DOM 是浏览器中 “重量级” 的对象，创建 / 销毁 / 修改都会触发浏览器的 “重排 / 重绘”，非常消耗性能，页面会卡顿。

React 的核心目标就是**减少真实 DOM 的操作**，而实现这个目标的关键就是「虚拟 DOM」。


2. **虚拟 DOM (VDOM)**：内存中的 “轻量草稿”

虚拟 DOM 是 React 用 **JavaScript 对象** 模拟的 “DOM 副本”，存在于内存中，完全脱离浏览器的 DOM 体系。
- **真实 DOM**：浏览器提供的、表示页面元素的 “重量级对象”（包含大量属性和方法，操作慢）；
- **虚拟 DOM**：简单的 JS 对象（比如 { type: 'div', props: { className: 'box' }, children: ['Hello'] }），操作速度极快。

```python
// 你写的 JSX
<div className="box">
  <p>Hello React</p>
</div>

// 编译后变成 React 元素（虚拟 DOM 的核心形态）
const vdom = {
  type: 'div',
  props: { className: 'box' },
  children: [
    { type: 'p', props: {}, children: ['Hello React'] }
  ]
};
```
>这个 JS 对象就是虚拟 DOM—— 它和真实 DOM 结构一一对应，但只是内存中的普通对象，修改它不会触发浏览器的任何渲染行为，速度比操作真实 DOM 快 10 倍以上。

3. **Diff 算法**：找 “草稿” 的变化

Diff 算法是 React 内置的 “对比算法”，核心作用是：**对比 “旧虚拟 DOM” 和 “新虚拟 DOM”，找出两者的差异（哪些节点新增 / 删除 / 修改）**。


 **Diff 算法的核心规则**
- **同层对比**：只对比虚拟 DOM 树中 “同一层级” 的节点，不会跨层级对比（比如只对比根节点的子节点，不对比根节点和孙子节点）；
- **同 key 对比**：列表节点通过 key 识别身份，只有 key 相同的节点才会对比内容，key 不同直接判定为 “新增 / 删除”；
- **同类型对比**：如果两个节点的类型相同（比如都是 div），则对比它们的属性（比如 className/style）；如果类型不同（比如 div 变成 p），则直接销毁旧节点，创建新节点。

4. **协调 (Reconciliation)**：把差异更新到真实 DOM

协调是 React 的 “更新策略”，核心作用是：**根据 Diff 算法找到的差异，只把变化的部分更新到真实 DOM 上，而非重建整个 DOM 树**。


<font color=#DC143C  size=5 face="黑体"> 虚拟 DOM 一定更快吗？</font>

>虚拟 DOM 的优势是 “批量更新 + 最小化 DOM 操作”，如果只是修改单个 DOM 节点（比如改一个按钮的文字），原生 JS 可能比 React 更快（少了 VDOM/Diff/ 协调的开销）；但复杂页面 / 频繁更新时，React 的优势会完全体现。

<font color=#DC143C  size=5 face="黑体">重新渲染 ≠ 重新创建真实 DOM</font>
>组件状态变化会触发 “重新渲染”（生成新 VDOM），但 React 只会通过协调机制更新真实 DOM 中变化的部分，大部分真实 DOM 节点会被复用。

React 会给更新任务分优先级（比如用户输入的优先级 > 数据请求的优先级），高优先级任务会打断低优先级任务，保证页面响应流畅（这是 React 18 并发渲染的核心）。

### 事件处理


React 事件处理的本质是：**捕获用户在页面上的操作（点击、输入、提交等），并执行对应的 JavaScript 逻辑**，是实现 “交互功能” 的核心（比如点击按钮计数、输入框打字、提交表单）。

>和原生 HTML 事件相比，React 事件处理有两个关键差异：**事件名命名规则** 和 **处理函数绑定方式**。

<font color=#DC143C  size=5 face="黑体"> 为什么 React 事件名必须用「驼峰式」 ？</font>

eact 事件不是原生 DOM 事件的直接映射，而是 React 封装的「合成事件（SyntheticEvent）」；
>合成事件的命名遵循 JavaScript 标识符的驼峰规则，目的是统一 React/JSX 的语法风格，同时**避开原生事件的兼容性问题**。

原生 HTML 事件名（全小写）|	React 合成事件名（驼峰式）	|用途
|--|--|--
onclick	|onClick	|点击事件（按钮 / 元素）
onchange|	onChange	|输入变化（输入框 / 下拉）
onsubmit|	onSubmit	|表单提交
onmouseover|	onMouseOver|	鼠标悬浮
onkeydown	|onKeyDown	|键盘按下

```python
// ❌ 错误：用原生 HTML 全小写事件名（React 不识别）
<button onclick="alert('点击了')">按钮</button>

// ✅ 正确：用 React 驼峰式事件名
<button onClick={() => alert('点击了')}>按钮</button>
```


<font color=#DC143C  size=5 face="黑体"> 绑定的是「函数本身」，而非字符串</font>

>这是 React 事件处理和原生 HTML 最核心的区别

原生 HTML 写法（字符串）	|React 写法（函数本身）	|核心差异
|--|--|-
< button onclick="alert('点击')">|	<button onClick={() => alert('点击')}>	|原生传字符串，React 传函数引用 / 函数表达式
< input onchange="handleChange()">|	< input onChange={handleChange}>	|React 不传字符串，直接传函数本身


<font color=#DC143C  size=5 face="黑体"> 为什么不能传字符串？</font>

- JSX 是 JavaScript 的语法糖，而非纯 HTML；在 JSX 中，onClick="handleClick()" 会被解析为 **“字符串字面量**”，而非 “函数调用”，React 无法执行对应的逻辑；
- 传 “**函数本身**” 可以让 React 控制事件的执行时机（用户触发时才执行），还能避免原生字符串写法的**安全风险**（比如 XSS 攻击）和**性能问题**（每次渲染都解析字符串）。



**内联箭头函数**（简单场景）-----  直接在事件属性中写箭头函数，适合逻辑简单的场景（比如弹窗、简单提示）。


```python
function Button() {
  return (
    // ✅ 箭头函数是“函数表达式”，传递的是函数本身
    <button onClick={() => alert('点击了按钮')}>
      点击弹窗
    </button>
  );
}
```

**绑定预定义函数**（推荐，逻辑复用）----- 先定义函数，再把函数名（不加括号）传给事件属性 —— 这是 “传递函数本身” 的核心体现。

```python
function Counter() {
  // 1. 预定义处理函数
  const handleClick = () => {
    alert('点击了计数按钮');
  };

  return (
    // 2. 传递函数本身（不加括号！加括号会立即执行）
    <button onClick={handleClick}>
      计数按钮
    </button>
  );
}
```
>⚠️ 关键坑点：不要加括号！


**带参数的处理函数**（高频场景）---- 如果需要给处理函数传参数（比如列表项的 ID、输入值），需要用 “箭头函数包裹” 的方式。


```python
function TodoList() {
  // 带参数的处理函数
  const handleDelete = (todoId) => {
    alert(`删除 ID 为 ${todoId} 的待办`);
  };

  const todos = [{ id: 1, text: "吃饭" }, { id: 2, text: "睡觉" }];

  return (
    <ul>
      {todos.map(todo => (
        <li key={todo.id}>
          {todo.text}
          {/* 用箭头函数包裹，传递参数 */}
          <button onClick={() => handleDelete(todo.id)}>删除</button>
        </li>
      ))}
    </ul>
  );
}
```


React **合成事件是对原生 DOM 事件的封装**，目的是**抹平不同浏览器的兼容性差异**（比如 IE 和 Chrome 的事件对象差异）；
>合成事件的用法和原生事件几乎一致（比如 e.target 获取触发元素、e.preventDefault() 阻止默认行为）：

```python
// 阻止表单默认提交行为
function handleSubmit(e) {
  e.preventDefault(); // 合成事件的 preventDefault 方法
  console.log('表单提交了');
}

return (
  <form onSubmit={handleSubmit}>
    <button type="submit">提交</button>
  </form>
);
```
如果**组件频繁重渲染**（比如父组件状态变化），内联箭头函数会每次创建新函数，可能导致不必要的子组件重渲染，此时可以用 **useCallback** 缓存函数：

```python
import { useCallback } from 'react';

function Button({ onClick }) {
  return <button onClick={onClick}>优化后的按钮</button>;
}

function Parent() {
  const [count, setCount] = useState(0);

  // 缓存函数，避免每次渲染创建新函数
  const handleClick = useCallback(() => {
    setCount(count + 1);
  }, [count]);

  return (
    <div>
      <Button onClick={handleClick} />
    </div>
  );
}
```


### State

state（状态）是 React 组件**私有的、可以被修改的内部数据**，是实现 “**页面动态交互**” 的核心（比如计数变化、输入框内容、弹窗显隐、列表增删）。

- **私有性**：状态只属于当前组件，其他组件无法直接访问（除非通过 props 主动传递）；
- **可变性**：状态可以通过 React 提供的方法修改（不能直接赋值）；
- **驱动渲染**：状态变化是 React 组件重新渲染的唯一核心触发条件。

>把组件想象成一个 “**动态网页卡片**”：组件的结构 / 样式是 “**固定模板**”（比如卡片的边框、字体）；State 是卡片上 “**可以动态变化的内容**”（比如点赞数、倒计时数字、开关按钮的状态）；没有 State，组件就是 “**静态的死页面**”；有了 State，组件才能根据用户操作动态更新。


<font color=#DC143C  size=5 face="黑体"> 为什么普通 JS 变量不行？</font>

“为什么我改了变量，页面却不更新？”

>普通 JS 变量是 “原生的、脱离 React 管控” 的：你修改变量后，React 没有任何机制能 “监听” 到这个变化，自然不会触发页面更新；

```python
// ❌ 错误：用普通变量，修改后页面不更新
function Counter() {
  // 普通 JS 变量
  let count = 0;

  const handleClick = () => {
    count += 1; // 变量值变了，但 React 不知道
    console.log(count); // 控制台会打印 1、2、3... 但页面上的 count 始终是 0
  };

  return (
    <div>
      <p>计数：{count}</p>
      <button onClick={handleClick}>+1</button>
    </div>
  );
}

// ✅ 正确：用 useState 状态，修改后页面更新
function Counter() {
  // React 状态变量
  const [count, setCount] = useState(0);

  const handleClick = () => {
    setCount(count + 1); // 用 React 提供的方法更新状态
    console.log(count); // 页面会同步显示 1、2、3...
  };

  return (
    <div>
      <p>计数：{count}</p>
      <button onClick={handleClick}>+1</button>
    </div>
  );
}
```

State 是 “被 React 托管” 的：useState 创建的状态，React 会建立 “**状态 → 组件渲染**” 的关联，一旦状态通过 setCount 等方法更新，React 会立即知道，并触发组件重新渲染。

-----


**useState** 是 React 提供的**状态钩子**，专门用于在函数组件中创建和管理状态，是最基础、最常用的 React Hook。


```python
// 语法：const [状态变量, 更新状态的函数] = useState(初始值);
const [count, setCount] = useState(0);
const [inputValue, setInputValue] = useState("");
const [isModalOpen, setIsModalOpen] = useState(false);
```

- **状态变量（比如 count）**：读取当前状态的值；
- **更新状态的函数（比如 setCount）**：修改状态的唯一方式（不能直接写 count = 1）；
- **初始值**：状态的默认值（只在组件首次渲染时生效）。


1. 直接传新值（适用于状态不依赖旧值）

```python
// 初始值：const [count, setCount] = useState(0);
setCount(1); // 直接把 count 改成 1
setInputValue("React 学习"); // 直接修改输入框值
```
2. 传回调函数（适用于状态依赖旧值）


如果新状态需要基于旧状态计算（比如计数、累加），必须用**回调函数** —— 避免 “**状态更新异步导致的取值错误**”。

```python
// 正确：用回调函数获取最新的旧值
setCount(prevCount => prevCount + 1);

// 反例：异步场景下可能出错
// handleClick 执行时，count 可能还是旧值，导致更新不准确
setCount(count + 1);
```


3. 状态的 “不可变更新”（核心规则）

React 要求状态是不可变的—— **不能直接修改状态本身**，必须通过更新函数创建 “新值” 替换 “旧值”：

```python
// ❌ 错误：直接修改状态（对象/数组），React 无法感知
const [user, setUser] = useState({ name: "张三", age: 20 });
const handleUpdate = () => {
  user.age = 21; // 直接修改对象属性，页面不更新
  setUser(user);
};

// ✅ 正确：创建新对象/新数组
const handleUpdate = () => {
  // 方式 1：对象展开运算符
  setUser({ ...user, age: 21 });
  // 方式 2：数组（新增/删除/修改都要创建新数组）
  // const [list, setList] = useState([1,2,3]);
  // setList([...list, 4]); // 新增项
};
```
>React 对比新旧状态时，是 “浅对比”—— 如果直接修改对象 / 数组的属性，**新旧状态的引用地址相同，React 会认为 “状态没变化”**，从而不触发渲染。


State **的常见适用场景**

场景	|状态类型	|useState 示例
|--|--|--
计数 / 累加|	数字|	const [count, setCount] = useState(0)
输入框内容|	字符串|	const [value, setValue] = useState("")
开关 / 显隐|	布尔	|const [isOpen, setIsOpen] = useState(false)
列表数据	|数组	|const [list, setList] = useState([])
复杂数据	|对象	|const [user, setUser] = useState({ name: "", age: 0 })



### 受控组件


**受控组件**（Controlled Component）是 React 处理表单元素（输入框、下拉框、复选框等）的**标准模式**，核心是：**表单元素的 value（或 checked）完全由 React 状态（State）控制，表单的任何输入变化都会同步更新到 State，State 变化也会同步回显到表单**。


>把表单输入框想象成 “木偶”，React State 就是 “牵线的人”：**非受控组件**：木偶自己动（输入值存在 DOM 里，React 管不着）；**受控组件**：木偶的所有动作都由牵线的人控制（输入值存在 State 里，React 说了算）。

类型|	数据存储位置	|取值方式|	核心特点
|--|--|--|--
非受控组件|	DOM 元素本身|	ref 读取 DOM	|像原生 HTML 表单，React 不接管
受控组件	|React State	|直接读 State	|React 完全掌控，可实时控制


**受控组件的实现机制**：输入 → onChange → 更新 State → 同步表单


以最常见的 “文本输入框” 为例，实现一个基础的受控组件：

```python
import { useState } from 'react';

function ControlledInput() {
  // 1. 用 State 存储输入框的值（核心：数据在 React 里）
  const [inputValue, setInputValue] = useState("");

  // 2. 定义 onChange 处理函数：同步输入值到 State
  const handleChange = (e) => {
    // e.target 是触发事件的输入框 DOM 元素，e.target.value 是当前输入值
    setInputValue(e.target.value);
  };

  return (
    <div>
      {/* 3. 表单的 value 绑定 State，onChange 绑定处理函数 */}
      <input
        type="text"
        // 核心：value 由 State 控制，而非 DOM 自身
        value={inputValue}
        // 核心：输入变化时触发函数，更新 State
        onChange={handleChange}
        placeholder="请输入内容"
      />
      {/* 实时显示 State 的值，验证同步效果 */}
      <p>你输入的内容：{inputValue}</p>
    </div>
  );
}
```

- **value 绑定 State**：<input value={inputValue}> 是 “受控” 的核心 —— 输入框显示的值完全由 inputValue 决定，哪怕用户输入，只要 inputValue 不变，输入框内容就不变；
- **onChange 必绑**：如果只绑 value 不绑 onChange，输入框会变成 “只读”（用户输入无法更新 State，value 不变，输入框内容也不变）；


**不同表单元素的适配：**
- **复选框 / 单选框**：用 checked 代替 value，绑定布尔类型的 State；
- **下拉框（select）**：value 绑在 <select> 上，而非 <option>；


```python
// 示例 1：受控复选框
function ControlledCheckbox() {
  const [isChecked, setIsChecked] = useState(false);
  return (
    <input
      type="checkbox"
      checked={isChecked}
      onChange={(e) => setIsChecked(e.target.checked)}
    />
  );
}

// 示例 2：受控下拉框
function ControlledSelect() {
  const [selected, setSelected] = useState("apple");
  return (
    <select value={selected} onChange={(e) => setSelected(e.target.value)}>
      <option value="apple">苹果</option>
      <option value="banana">香蕉</option>
    </select>
  );
}
```

<font color=#DC143C  size=5 face="黑体"> 受控组件的核心优势：为什么推荐用？</font>

受控组件的优势本质上是 “**数据归一化**”—— 所有表单数据都存在 State 里，React 能统一管理，具体体现在：
- **行为可预测**：所有表单的输入、回显都由 State 驱动，不会出现 “DOM 值和 React 数据不一致” 的情况，调试时只需看 State 就能定位问题，而非去查 DOM。
- **实时校验 / 格式化（高频场景）**：因为输入值实时同步到 State，能轻松实现 “输入时实时校验”“自动格式化内容”：

```python
// 示例：实时校验手机号（只能输入数字，且长度不超过11位）
function PhoneInput() {
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    // 1. 格式化：只保留数字
    const value = e.target.value.replace(/\D/g, "");
    // 2. 校验：长度不超过11位
    if (value.length > 11) {
      setError("手机号不能超过11位");
    } else {
      setError("");
      setPhone(value);
    }
  };

  return (
    <div>
      <input
        type="text"
        value={phone}
        onChange={handleChange}
        placeholder="请输入手机号"
      />
      {error && <p style={{ color: 'red' }}>{error}</p>}
    </div>
  );
}
```
- **方便实现复杂交互**：比如 “一键清空输入框”“表单重置”“多输入框联动”，只需修改 State 即可，无需操作 DOM：

```python
// 示例：一键清空输入框
function ClearableInput() {
  const [inputValue, setInputValue] = useState("");

  return (
    <div>
      <input value={inputValue} onChange={(e) => setInputValue(e.target.value)} />
      {/* 清空只需把 State 设为空字符串 */}
      <button onClick={() => setInputValue("")}>清空</button>
    </div>
  );
}
```
- **表单提交更简单**：提交表单时，无需遍历 DOM 收集所有输入值，直接读取 State 即可：

```python
function LoginForm() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault(); // 阻止默认提交
    // 直接读取 State，无需操作 DOM
    console.log("提交数据：", { username, password });
    // 发送请求、验证逻辑等
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        placeholder="用户名"
      />
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="密码"
      />
      <button type="submit">登录</button>
    </form>
  );
}
```


<font color=#DC143C  size=5 face="黑体"> 受控 vs 非受控：什么时候用非受控？</font>


虽然受控组件是主流，但少数场景下非受控组件更合适：

**简单的表单**（比如单个输入框，无需实时校验）；**依赖原生 DOM 特性的场景**（比如文件上传 <input type="file">，只能用 ref 读取）；**集成第三方 UI 库**，且库本身封装了非受控逻辑。


### Hooks (钩子)


Hooks 是 React 16.8 新增的特性，核心目的是**让函数组件拥有类组件的核心能力（状态、生命周期、DOM 操作等）**，同时解决类组件 “代码复用难、this 指向混乱、逻辑分散” 的问题。

- **命名规则**：所有 Hooks 都以 use 开头（比如 useState、useEffect），这是 React 强制的规范；
- **适用范围**：只能在**函数组件 / 自定义 Hook**s 中使用，不能在普通函数、类组件中使用；
- **调用规则**：只能在组件的**顶层作用域**调用（不能在 if/for/ 嵌套函数中调用），保证 Hooks 执行顺序稳定。

>把函数组件想象成 “基础款手机”，Hooks 就是 “**功能插件**”：没有 Hooks：函数组件只能渲染静态 UI（基础款手机只能打电话）；**加 useState**：拥有状态（加了微信，能聊天）；**加 useEffect**：拥有生命周期（加了闹钟，能定时）；**加 useRef**：能操作 DOM（加了数据线，能连电脑）；组合 Hooks：函数组件就能实现类组件的所有功能，且代码更简洁。

useState管理组件的 “动态数据”，在函数组件中创建和管理可变化的内部数据，是实现交互的基础。上面已经阐述过了，下面介绍其他四种hooks。

-----

**上下文钩子useContext**	：解决 **props drilling**（props 层层传递）问题，让数据直接从 “祖先组件” 传给 “深层子组件”，无需中间组件转发。

Hook 名称|	适用场景	|核心示例
|--|--|--
useContext	|全局数据（主题、用户信息、多语言）、深层组件传值	|暗黑模式切换、登录用户信息共享



```python
// 1. 创建 Context
const ThemeContext = React.createContext('light');

// 2. 父组件：用 Provider 提供数据
function App() {
  const [theme, setTheme] = useState('light');
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <div>
        <Child /> {/* 子组件 */}
      </div>
    </ThemeContext.Provider>
  );
}

// 3. 深层子组件：用 useContext 直接取数据（无需 props 传递）
function Child() {
  const { theme, setTheme } = useContext(ThemeContext);
  return (
    <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
      切换{theme}主题
    </button>
  );
}
```


**引用钩子useRef**	：一是直接访问真实 DOM 元素，二是存储 “跨渲染持久化” 的变量（组件重新渲染时，变量值不重置）。

Hook 名称	|适用场景	|核心示例
|--|--|--
useRef	|获取 DOM 元素、存储定时器 / 计时器、跨渲染保存值	|输入框自动聚焦、统计组件渲染次数、保存定时器 ID


获取DOM元素：

```python
function InputFocus() {
  // 1. 创建 ref 对象
  const inputRef = useRef(null);

  // 2. 点击按钮让输入框聚焦
  const handleFocus = () => {
    inputRef.current.focus(); // current 指向真实 DOM 元素
  };

  return (
    <div>
      {/* 3. 绑定 ref 到输入框 */}
      <input ref={inputRef} type="text" />
      <button onClick={handleFocus}>聚焦输入框</button>
    </div>
  );
}
```

存储持久化变量：

```python
function RenderCounter() {
  const [count, setCount] = useState(0);
  // 存储渲染次数，组件重渲染时不会重置
  const renderCountRef = useRef(0);

  // 每次渲染都会执行，更新 ref 值
  renderCountRef.current += 1;

  return (
    <div>
      <p>组件渲染了 {renderCountRef.current} 次</p>
      <button onClick={() => setCount(count + 1)}>触发重渲染</button>
    </div>
  );
}
```

**副作用钩子useEffect**	：在函数组件中模拟类组件的生命周期（比如 componentDidMount、componentDidUpdate），处理副作用（异步请求、定时器、订阅、DOM 操作等）。

Hook 名称|	适用场景	|核心示例
|--|--|--
useEffect	|数据请求、定时器 / 防抖节流、监听窗口大小、订阅 / 取消订阅|	组件挂载时请求数据、监听滚动、自动取消定时器


核心语法：

```python
// 语法：useEffect(副作用函数, 依赖数组);
useEffect(() => {
  // 执行副作用（请求、定时器等）
  const timer = setInterval(() => console.log('计时'), 1000);
  
  // 清理函数（组件卸载/依赖变化时执行）
  return () => {
    clearInterval(timer); // 取消定时器，避免内存泄漏
  };
}, []); // 依赖数组：空数组=只在挂载/卸载执行；传变量=变量变化时执行
```

组件挂载时请求数据：

```python
function UserList() {
  const [users, setUsers] = useState([]);

  // 组件首次挂载时请求数据
  useEffect(() => {
    // 异步请求
    fetch('https://api.example.com/users')
      .then(res => res.json())
      .then(data => setUsers(data))
      .catch(err => console.log(err));
  }, []); // 空依赖：只执行一次

  return (
    <ul>
      {users.map(user => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}
```

**性能钩子useMemo	，useCallback**	：避免不必要的重复计算 / 重复渲染，提升组件性能，仅在 “性能有问题时” 使用（不要过早优化）。

Hook 名称|	核心作用	|适用场景
|--|--|--
useMemo	|缓存计算结果，避免每次渲染重复计算	|复杂数据处理（排序、过滤）、大列表计算
useCallback	|缓存函数引用，避免每次渲染创建新函数	|传递给子组件的回调函数、依赖函数的 useEffect


userMemo：缓存计算结果

```python
function ExpensiveCalculation() {
  const [count, setCount] = useState(0);
  
  // 复杂计算：只有 count 变化时才重新计算
  const doubleCount = useMemo(() => {
    console.log('重新计算'); // 只有 count 变才打印
    return count * 2;
  }, [count]); // 依赖 count

  return (
    <div>
      <p>计算结果：{doubleCount}</p>
      <button onClick={() => setCount(count + 1)}>+1</button>
    </div>
  );
}
```

useCallback：缓存函数引用

```python
// 父组件
function Parent() {
  const [count, setCount] = useState(0);

  // 缓存函数：只有 count 变化时才创建新函数
  const handleClick = useCallback(() => {
    console.log('点击了', count);
  }, [count]);

  return (
    <div>
      {/* 子组件：函数引用不变，避免不必要的重渲染 */}
      <Child onClick={handleClick} />
      <button onClick={() => setCount(count + 1)}>+1</button>
    </div>
  );
}

// 子组件（用 React.memo 缓存）
const Child = React.memo(({ onClick }) => {
  console.log('子组件渲染'); // 只有 onClick 变化时才渲染
  return <button onClick={onClick}>子组件按钮</button>;
});
```

Hook常见误区和避坑点：
错误做法	|问题|	正确做法
|--|--|--
在 if/for 中调用 Hooks	|React 无法保证 Hooks 执行顺序，报错	|只在组件顶层调用 Hooks
依赖数组漏写变量	|useEffect 捕获旧值，逻辑出错	|用 ESLint 插件（react-hooks/exhaustive-deps）自动补全依赖
滥用 useMemo/useCallback	|增加代码复杂度，缓存本身也有开销|	只在性能有问题时使用
用 useRef 存储需要触发渲染的值|	ref 变化不触发渲染，页面不更新	|需触发渲染的值用 useState，无需渲染的值用 useRef
忘记清理 useEffect 的副作用|	内存泄漏（定时器、订阅）|	一定要写清理函数（return 部分）



### 纯组件 & 严格模式
纯组件是遵循「**纯函数原则**」的 React 组件，核心规则：
- **相同输入 → 相同输出**：只要组件接收的 props 和自身的 state 不变，渲染出的 JSX 就一定不变；
- **无副作用**：渲染过程中不修改外部变量、不操作 DOM、不发送请求、不改变 props/state（仅做 “计算和返回 JSX”）；
- **幂等性**：多次渲染同一组输入，结果完全一致，且不会产生任何意外影响。

>把纯组件想象成 “**数学函数**”：函数 f(x) = x * 2 是纯函数：输入 2 永远返回 4，输入 3 永远返回 6，且不会修改外部值；纯组件同理：输入 props.count=2 永远渲染 < div>2< /div>，且渲染时不会偷偷改其他数据。

```python
// 纯函数组件：仅接收 props，返回 JSX，无任何副作用
function PureComponent({ count }) {
  // 仅做计算，不修改任何外部值
  const doubleCount = count * 2;
  // 只返回 JSX，无 DOM 操作、无数据修改
  return <div>计数翻倍：{doubleCount}</div>;
}

// 使用时：父组件保证传入的 props 是不可变的
function Parent() {
  const [count, setCount] = useState(0);
  return <PureComponent count={count} />;
}
```


**React 对纯组件的优化支持**：用 **React.memo** 包裹普通函数组件，使其成为 “**浅比较的纯组件**”—— 只有 props 浅对比变化时，才重新渲染；

```python
// React.memo 缓存组件，仅 props 变化时重渲染
const MemoizedComponent = React.memo(PureComponent);
```

>**类组件**：继承 React.PureComponent（而非 React.Component），内部会自动对 props 和 state 做浅比较，避免不必要的重渲染。

**纯组件的核心价值**
- **可预测性**：组件行为完全由 props/state 决定，调试时只需关注输入，无需排查 “渲染时的副作用”；
- **性能优化**：结合 React.memo/PureComponent 可避免不必要的重渲染，提升性能；
- **可测试性**：纯组件的输出仅依赖输入，单元测试只需验证 “输入 - 输出” 对应关系，无需处理副作用。



<font color=#DC143C  size=5 face="黑体"> 用了 React.memo 就是纯组件吗？</font>

>React.memo 只是优化渲染的工具，若组件内部有副作用（比如渲染时改全局变量），仍是非纯组件；


---


**严格模式 (Strict Mode)**：React.StrictMode 是 React 提供的开发环境专属特性（生产环境自动失效），核心作用：
- **强制双重渲染**：在开发环境下，故意让组件的 “渲染函数 / 副作用函数” 执行两次，暴露 “**非纯的渲染逻辑**” 和 “**未清理的副作用**”；

>如果你的组件渲染时发起请求，双重渲染会导致请求发两次，此时你就会意识到 “请求应该放在 useEffect 里，而非渲染函数中”；

- **提前报警告**：检测到不规范的代码（比如使用过时 API、直接修改 state、未清理的定时器）时，在控制台输出明确警告；
- **无视觉影响**：仅在后台执行检查，不会改变页面的渲染结果。


>很多隐蔽的 bug 只在 “多次渲染 / 组件卸载” 时出现（比如内存泄漏、非纯渲染），严格模式通过 “**刻意制造重复渲染**”，让这些问题在开发阶段就暴露，而非上线后才发现。

基本用法（只需包裹组件树）

```python
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
// 用 <React.StrictMode> 包裹根组件，开启严格模式
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```


### 副作用 (Side Effects)


在 React 组件中，所有 “**不属于渲染逻辑本身、会与外部系统交互、且可能改变外部状态 / 产生不可预测结果**” 的操作，都称为副作用。


>把组件渲染想象成 “做一道菜”：**渲染逻辑** = 切菜、翻炒、调味（核心流程，只产出 “菜品（JSX）”）；**副作用** = 做菜时接电话、开窗通风、清理灶台（和 “做菜本身” 无关，但需要做的额外操作）。


**核心特征：**
- **脱离渲染本身**：不是为了生成 JSX，而是和 “组件外部” 交互；
- **可能有副作用**：执行后可能改变外部状态（比如修改全局变量、更新浏览器标题）、产生异步结果（比如 API 请求返回数据）；
- **不可纯性**：多次执行可能有不同结果（比如 API 请求可能成功 / 失败，定时器执行时间不确定）。


副作用类型	|具体场景|	核心特点
|--|--|--
网络请求|	调用 API 获取数据、提交表单|	异步、依赖外部服务器、结果不可控
浏览器 API 操作	|修改 document.title、操作 localStorage、监听滚动 / 窗口大小	|与浏览器环境交互，修改外部状态
定时器 / 延时器|	setInterval 计时、setTimeout 防抖	|异步执行、需要手动清理（否则内存泄漏）
事件订阅 / 监听|	订阅 WebSocket、监听 DOM 事件（如 window.resize）	|持续监听外部事件，需卸载时取消订阅
直接操作 DOM|	手动修改 DOM 样式、聚焦输入框（非 useRef 方式）|	绕过 React 虚拟 DOM，直接操作真实 DOM



<font color=#DC143C  size=5 face="黑体"> 为什么不能把副作用放在 “渲染逻辑中”？</font>

如果把副作用写在组件的 “顶层渲染逻辑” 中，会导致严重问题，先看反例：

```python
function BadComponent() {
  const [data, setData] = useState(null);

  // ❌ 错误：API 请求写在渲染逻辑中
  // 问题1：组件每次渲染都会发请求（比如状态变化、父组件重渲染），导致重复请求；
  // 问题2：请求是异步的，返回数据时组件可能已卸载，引发警告；
  // 问题3：破坏纯组件原则，渲染结果不可预测。
  fetch('https://api.example.com/data')
    .then(res => res.json())
    .then(data => setData(data));

  return <div>{data?.name}</div>;
}
```
- **重复执行**：组件每次重渲染（比如 state/props 变化）都会执行副作用，导致不必要的网络请求、定时器创建（比如多次创建定时器，导致计时加速）；
- **不可控性**：渲染逻辑是同步执行的，而异步副作用（如 API 请求）返回时，组件可能已卸载，引发 “更新已卸载组件状态” 的警告；
- **破坏纯组件**：渲染逻辑本该只负责生成 JSX，写入副作用会让组件失去 “相同输入→相同输出” 的纯特性，行为不可预测。


1. **由用户操作触发的副作用 → 放在「事件处理函数」中**:

副作用只在用户主动操作（点击、输入、提交）时执行，而非组件渲染时自动执行。
- 点击按钮提交表单、触发查询；
- 输入框回车触发搜索；
- 点击按钮修改浏览器标题。

```python
function UserForm() {
  const [username, setUsername] = useState("");

  // ✅ 正确：点击提交按钮时发请求（用户操作触发）
  const handleSubmit = (e) => {
    e.preventDefault();
    // 副作用：提交表单的 API 请求
    fetch('https://api.example.com/login', {
      method: 'POST',
      body: JSON.stringify({ username })
    })
    .then(res => res.json())
    .then(data => console.log('登录成功', data));
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        placeholder="用户名"
      />
      <button type="submit">登录</button>
    </form>
  );
}
```

2. **组件生命周期触发的副作用 → 放在「useEffect 钩子」中**


副作用在组件 “挂载后、更新后、卸载前” 自动执行，由 React 生命周期管控，而非用户操作触发。

- 组件挂载后自动请求初始化数据；
- 状态 / Props 变化后同步更新浏览器标题；
- 组件挂载时创建定时器，卸载时清理；
- 监听窗口大小变化（组件挂载时监听，卸载时取消）。


```python
function UserList() {
  const [users, setUsers] = useState([]);

  // ✅ 正确：useEffect 中处理挂载后请求
  useEffect(() => {
    // 副作用：挂载后请求数据
    const fetchUsers = async () => {
      const res = await fetch('https://api.example.com/users');
      const data = await res.json();
      setUsers(data);
    };
    fetchUsers();

    // 可选：清理函数（组件卸载时执行，比如取消请求）
    return () => {
      // 示例：取消未完成的请求（需结合 AbortController）
      const controller = new AbortController();
      controller.abort();
    };
  }, []); // 空依赖：仅组件挂载时执行一次

  return (
    <ul>
      {users.map(user => <li key={user.id}>{user.name}</li>)}
    </ul>
  );
}
```


### Portal


Portal 是 React 提供的一种将组件渲染到父组件 DOM 层级之外的 DOM 节点的方式，组件的逻辑（Props、State、事件）仍属于原组件树，但渲染位置脱离了父组件的 DOM 结构。


>Portal 是 React 提供的一种将组件渲染到父组件 DOM 层级之外的 DOM 节点的方式，组件的逻辑（Props、State、事件）仍属于原组件树，但渲染位置脱离了父组件的 DOM 结构。

- **渲染位置脱离父 DOM**：组件的 DOM 节点不在父组件的 DOM 层级中，而是挂载到指定的外部 DOM 节点；
- **逻辑仍属于原组件树**：Portal 组件的 State、Props、事件回调仍和原组件树联动，不受渲染位置影响；
- **不破坏 React 上下文**：Portal 内的组件仍能访问父组件的 Context、Hooks 等。



<font color=#DC143C  size=5 face="黑体"> 为什么需要 Portal？（解决的核心问题）</font>

默认情况下，React 组件的渲染位置和 DOM 层级强绑定，这会导致两个高频问题：
- **层叠上下文（z-index）被父组件限制**


父组件如果有 overflow: hidden、z-index、position: relative 等样式，子组件（比如弹窗）会被父组件裁剪、遮挡，哪怕设置很高的 z-index 也无效。
- **事件冒泡被父组件拦截**

父组件如果有事件阻止冒泡（e.stopPropagation()），子组件的事件可能无法正常触发；或父组件的样式（如 pointer-events: none）影响子组件交互。

无Portal的弹窗问题：

```python
// 父组件：有 overflow: hidden，弹窗会被裁剪
function Parent() {
  const [showModal, setShowModal] = useState(false);
  return (
    <div style={{ 
      width: 300, 
      height: 300, 
      border: '1px solid #ccc',
      overflow: 'hidden', // 裁剪超出内容
      position: 'relative',
      zIndex: 1
    }}>
      <button onClick={() => setShowModal(true)}>打开弹窗</button>
      {/* 弹窗被父组件裁剪，无法全屏显示 */}
      {showModal && (
        <div style={{ 
          position: 'fixed', 
          top: 0, 
          left: 0, 
          width: '100%', 
          height: '100%', 
          background: 'rgba(0,0,0,0.5)',
          zIndex: 9999 // 哪怕z-index再高，仍被父组件裁剪
        }}>
          弹窗内容
        </div>
      )}
    </div>
  );
}
```
>弹窗只能在父组件的 300x300 区域内显示，超出部分被 overflow: hidden 裁剪，无法实现全屏遮罩。

Portal 的基本用法：createPortal 核心 API:

步骤 1：**在 HTML 中定义外部 DOM 节点**：在 public/index.html 中，在 root 之外新增一个空节点（用于挂载 Portal 内容）：

```python
<!DOCTYPE html>
<html lang="en">
  <body>
    <!-- React 根节点 -->
    <div id="root"></div>
    <!-- Portal 专用节点（渲染弹窗/模态框） -->
    <div id="portal-root"></div>
  </body>
</html>
```

步骤 2：**封装 Portal 组件**


```python
import { useState } from 'react';
import { createPortal } from 'react-dom';

// 1. 封装 Modal 组件（使用 Portal）
function Modal({ isOpen, onClose, children }) {
  if (!isOpen) return null;

  // 2. 获取 Portal 目标 DOM 节点
  const portalRoot = document.getElementById('portal-root');
  if (!portalRoot) return null;

  // 3. 使用 createPortal 渲染到外部节点
  return createPortal(
    // 弹窗内容（逻辑仍属于原组件树）
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100vw',
      height: '100vh',
      background: 'rgba(0,0,0,0.5)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 9999 // 此时z-index生效，不会被父组件限制
    }} onClick={onClose}>
      <div style={{
        width: 400,
        padding: 20,
        background: 'white',
        onClick: (e) => e.stopPropagation() // 阻止点击内容关闭弹窗
      }}>
        {children}
        <button onClick={onClose}>关闭</button>
      </div>
    </div>,
    portalRoot // 渲染到外部 DOM 节点
  );
}

// 4. 使用 Modal 组件
function Parent() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  return (
    <div style={{
      width: 300,
      height: 300,
      border: '1px solid #ccc',
      overflow: 'hidden' // 父组件仍有裁剪，但弹窗不受影响
    }}>
      <button onClick={() => setIsModalOpen(true)}>打开弹窗</button>
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <h3>Portal 弹窗内容</h3>
        <p>我脱离了父组件的 DOM 层级，但仍受父组件控制</p>
      </Modal>
    </div>
  );
}

export default Parent;
```

- **渲染位置**：Modal 的 DOM 节点会被挂载到 #portal-root 下，而非 Parent 组件的 DOM 层级中，因此不受 Parent 的 overflow: hidden 限制；
- **逻辑联动**：Modal 的 isOpen、onClose 仍由 Parent 组件的 State 控制，点击 “关闭” 按钮能正常修改 Parent 的 State，事件冒泡也能正常传回原组件树；
- **兼容性**：createPortal 是 React DOM 包的 API（react-dom），需单独导入，React Native 中无此 API（因为无 DOM 概念）。



Portal 主要用于 “**需要脱离父组件 DOM 层级，但仍需和原组件树交互**” 的元素，核心场景如下：


场景|	核心需求	|为什么用 Portal
|--|--|--
全局模态框（Modal）	|全屏遮罩、不被父组件裁剪、最高层显示	|父组件的 overflow/z-index 无法限制，保证弹窗全屏显示
悬浮提示框（Tooltip）|	超出父组件范围显示、避免被裁剪	|比如表格单元格内的 Tooltip，需显示在单元格外
下拉菜单（Dropdown）|	超出父组件容器显示（比如导航栏下拉）	|导航栏高度有限，下拉菜单需显示在导航栏外
通知提示（Notification/Toast）|	全局显示、不受任何父组件限制	|提示框需在页面最顶层，不被其他元素遮挡
拖拽组件（Drag & Drop）|	拖拽时脱离原容器，避免被裁剪	|拖拽过程中组件需悬浮在页面最上层



### Suspense

Suspense 是 React 提供的组件，用于声明 “**当子组件 / 数据还未准备好时（如懒加载组件未加载完成、异步数据未获取到），显示指定的占位 UI，准备完成后再渲染目标内容**”。


>把 Suspense 想象成 “餐厅的服务员”：**目标内容** = 你点的牛排（需要时间烹饪）；**占位 UI** = 免费的餐前小面包（牛排没好时先提供，避免你空等）；**Suspense** = 服务员：负责盯着牛排的进度，没好时上小面包，做好了再换牛排。

- **声明式加载状态**：无需手动写 isLoading 状态判断，直接通过 Suspense 声明 “加载中显示什么”；
- **等待 “可暂停的操作”**：仅对两种场景生效 ——① React.lazy 懒加载组件 ② 支持 Suspense 的异步数据获取（如 React Query、SWR 或 React 内置的 use () 钩子）；
- **优雅降级**：等待过程中显示占位 UI，避免页面空白或闪烁，提升用户体验。



在 Suspense 出现前，处理 “**加载状态” 需要手动维护 isLoading 状态**，代码繁琐且易出错：

```python
// 懒加载组件（传统方式）
import { useState, useEffect } from 'react';

// 手动导入懒加载组件
let LazyComponent = null;

function Parent() {
  const [isLoading, setIsLoading] = useState(true);
  const [Component, setComponent] = useState(null);

  // 手动加载组件 + 维护 loading 状态
  useEffect(() => {
    import('./LazyComponent')
      .then(module => {
        setComponent(module.default);
        setIsLoading(false);
      })
      .catch(err => console.log('加载失败', err));
  }, []);

  // 手动判断加载状态
  if (isLoading) return <div>Loading...</div>;
  return Component ? <Component /> : <div>加载失败</div>;
}
```
>**代码冗余**（每个懒加载组件都要写 isLoading）、**逻辑分散**（加载状态和业务逻辑混在一起）、无法统一管理多个异步操作的加载状态。

Suspense 把 “加载状态判断” 和 “占位 UI 显示” 封装成组件，代码简洁且统一：

```python
import { Suspense, lazy } from 'react';

// 1. React.lazy 懒加载组件（返回 Promise）
const LazyComponent = lazy(() => import('./LazyComponent'));

function Parent() {
  // 2. Suspense 包裹懒加载组件，声明占位 UI
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <LazyComponent />
    </Suspense>
  );
}
```


## React Management System 项目实战教学（基于本文 React 基础）

上面把 React 基础语法都讲了，但真正决定你是否“学会 React”的，不是记住了多少 API，而是能不能把这些 API 组合成一个完整业务。  
这个 `React Management System` 的教学价值就在这里：**它用适中的复杂度，把路由、状态、表单、列表查询、持久化和测试串成一条完整链路**。

>一句话理解：它不是“演示单个 Hook 的 Demo”，而是“一个可维护的前端小系统”。

---

### 一、先明确：这个项目训练的是“工程组合能力”

很多同学会写 `useState`，但一做项目就乱。核心原因是：  
会“点状语法”，不会“线状流程”。

这个项目要训练的不是单个知识点，而是下面这条流程：

1. 路由进入页面
2. 页面读取全局状态
3. 表单触发 action
4. reducer 更新状态
5. localStorage 同步持久化
6. 列表通过 Hook 做筛选和分页
7. 测试验证行为没有回归

---

### 二、代码结构：先看分层，再看代码

```text
src/
  components/    # 可复用 UI 组件（Form、Table、Filter、Pagination）
  hooks/         # 业务查询逻辑（useUsersQuery）
  pages/         # 页面级编排（List/Create/Edit）
  state/         # 全局状态（UsersContext + reducer）
  lib/           # 工具层（localStorage 读写）
  types/         # 领域模型（User 类型）
  App.tsx        # 路由入口
  main.tsx       # 根挂载（Provider + Router）
```

分层职责可以简单记成一句话：

层|职责|典型文件
|--|--|--|
页面层|拼装组件与交互流程|`UsersListPage.tsx`
业务层|计算派生数据（筛选/分页）|`useUsersQuery.ts`
状态层|统一管理用户数据|`UsersContext.tsx`, `userReducer.ts`
数据层|持久化与容错|`usersStorage.ts`
展示层|只负责渲染|`UserTable.tsx`, `RoleFilter.tsx`

---

### 三、路由层：把业务拆成页面边界（原理 -> 代码 -> 解释）

#### 原理
路由层只做“页面入口映射”，不做业务计算。  
当路由层足够干净时，后面重构页面逻辑不会影响整体导航结构。

#### 代码（`src/App.tsx`）
```tsx
import { Navigate, Route, Routes } from 'react-router-dom';
import { UserCreatePage } from './pages/UserCreatePage';
import { UserEditPage } from './pages/UserEditPage';
import { UsersListPage } from './pages/UsersListPage';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/users" replace />} />
      <Route path="/users" element={<UsersListPage />} />
      <Route path="/users/new" element={<UserCreatePage />} />
      <Route path="/users/:id/edit" element={<UserEditPage />} />
      <Route path="*" element={<Navigate to="/users" replace />} />
    </Routes>
  );
}
```

#### 解释
- `"/"` 重定向到 `"/users"`：统一入口。
- `"/users/:id/edit"`：路由参数驱动编辑页。
- `"*"` 兜底：无效路径统一回到列表页，避免白屏。

---

### 四、状态层：为什么用 Context + Reducer（原理 -> 代码 -> 解释）

#### 原理
这个项目是“一个实体（User）+ 多操作（增删改）”的典型场景，用 reducer 很合适：
- 状态结构集中
- 修改路径统一（只能通过 action）
- 测试成本低（reducer 是纯函数）

#### 代码1（`src/state/userReducer.ts`）
```tsx
import type { User } from '../types/user';

export interface UserState {
  users: User[];
}

export const initialUserState: UserState = {
  users: []
};

export type UserAction =
  | { type: 'INIT_USERS'; payload: User[] }
  | { type: 'ADD_USER'; payload: User }
  | { type: 'UPDATE_USER'; payload: User }
  | { type: 'DELETE_USER'; payload: string };

export function userReducer(state: UserState, action: UserAction): UserState {
  switch (action.type) {
    case 'INIT_USERS':
      return { users: action.payload };
    case 'ADD_USER':
      return { users: [...state.users, action.payload] };
    case 'UPDATE_USER':
      return {
        users: state.users.map((user) =>
          user.id === action.payload.id ? action.payload : user
        )
      };
    case 'DELETE_USER':
      return { users: state.users.filter((user) => user.id !== action.payload) };
    default:
      return state;
  }
}
```

#### 代码2（`src/state/UsersContext.tsx`）
```tsx
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  type Dispatch,
  type ReactNode
} from 'react';
import { loadUsers, saveUsers } from '../lib/usersStorage';
import {
  initialUserState,
  userReducer,
  type UserAction,
  type UserState
} from './userReducer';
import type { User } from '../types/user';

const UsersStateContext = createContext<UserState | undefined>(undefined);
const UsersDispatchContext = createContext<Dispatch<UserAction> | undefined>(
  undefined
);

const DEMO_USERS: User[] = [
  {
    id: 'demo-1',
    name: 'Demo Admin',
    email: 'demo.admin@example.com',
    role: 'admin',
    status: 'active',
    createdAt: '2026-03-06'
  }
];

export function UsersProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(userReducer, initialUserState, () => ({
    users: (() => {
      const storedUsers = loadUsers();
      return storedUsers.length > 0 ? storedUsers : DEMO_USERS;
    })()
  }));

  useEffect(() => {
    saveUsers(state.users);
  }, [state.users]);

  const memoizedState = useMemo(() => state, [state]);

  return (
    <UsersStateContext.Provider value={memoizedState}>
      <UsersDispatchContext.Provider value={dispatch}>
        {children}
      </UsersDispatchContext.Provider>
    </UsersStateContext.Provider>
  );
}

export function useUsersState() {
  const context = useContext(UsersStateContext);
  if (!context) throw new Error('useUsersState must be used within UsersProvider');
  return context;
}

export function useUsersDispatch() {
  const context = useContext(UsersDispatchContext);
  if (!context) throw new Error('useUsersDispatch must be used within UsersProvider');
  return context;
}
```

#### 解释
- reducer 负责“怎么改”；Context 负责“在哪用”。
- Provider 用懒初始化读取本地数据，避免首次渲染覆盖存储。
- `useUsersState/useUsersDispatch` 这两个 Hook 是“受控入口”，防止随意访问 Context。

---

### 五、持久化层：localStorage 封装（原理 -> 代码 -> 解释）

#### 原理
不要在页面中直接 `localStorage.getItem/setItem`，否则逻辑分散且难测试。  
正确做法是放进 `lib`，统一处理异常。

#### 代码（`src/lib/usersStorage.ts`）
```tsx
import type { User } from '../types/user';

const USERS_STORAGE_KEY = 'rms_users';

export function loadUsers(): User[] {
  const raw = localStorage.getItem(USERS_STORAGE_KEY);
  if (!raw) return [];

  try {
    const parsed = JSON.parse(raw) as User[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveUsers(users: User[]): void {
  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
}
```

#### 解释
- `try/catch` 是必要的：存储被污染时不能让页面崩掉。
- `Array.isArray` 是第二层保护，避免格式错误数据进入业务层。

---

### 六、表单层：新增/编辑复用同一组件（原理 -> 代码 -> 解释）

#### 原理
新增和编辑本质是同一份字段结构，区别只在“初始值”和“提交动作”。  
所以用一个 `UserForm`，通过 `initialValues/currentUserId/submitLabel` 注入差异。

#### 代码（`src/components/UserForm.tsx`，核心片段）
```tsx
import { useState, type FormEvent } from 'react';
import type { User, UserRole, UserStatus } from '../types/user';
import { FormField } from './FormField';

interface UserFormValues {
  name: string;
  email: string;
  role: UserRole | '';
  status: UserStatus | '';
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateForm(
  values: UserFormValues,
  existingUsers: User[],
  currentUserId?: string
) {
  const errors: Partial<Record<keyof UserFormValues, string>> = {};
  const normalizedName = values.name.trim();
  const normalizedEmail = values.email.trim().toLowerCase();

  if (!normalizedName) errors.name = 'Name is required';
  else if (normalizedName.length < 2 || normalizedName.length > 20) {
    errors.name = 'Name must be 2-20 characters';
  }

  if (!normalizedEmail) errors.email = 'Email is required';
  else if (!EMAIL_PATTERN.test(normalizedEmail)) {
    errors.email = 'Email format is invalid';
  } else {
    const duplicated = existingUsers.some(
      (user) =>
        user.id !== currentUserId &&
        user.email.toLowerCase() === normalizedEmail
    );
    if (duplicated) errors.email = 'Email already exists';
  }

  if (!values.role) errors.role = 'Role is required';
  if (!values.status) errors.status = 'Status is required';

  return errors;
}

export function UserForm({
  existingUsers,
  currentUserId,
  initialValues,
  onSubmit,
  submitLabel = 'Save'
}: {
  existingUsers: User[];
  currentUserId?: string;
  initialValues?: { name: string; email: string; role: UserRole; status: UserStatus };
  onSubmit: (values: { name: string; email: string; role: UserRole; status: UserStatus }) => void;
  submitLabel?: string;
}) {
  const [values, setValues] = useState<UserFormValues>({
    name: initialValues?.name ?? '',
    email: initialValues?.email ?? '',
    role: initialValues?.role ?? '',
    status: initialValues?.status ?? ''
  });
  const [errors, setErrors] = useState<Partial<Record<keyof UserFormValues, string>>>({});

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateForm(values, existingUsers, currentUserId);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    onSubmit({
      name: values.name.trim(),
      email: values.email.trim(),
      role: values.role as UserRole,
      status: values.status as UserStatus
    });
  };

  return (
    <form className="user-form" onSubmit={handleSubmit} noValidate>
      {/* 省略：Name / Email / Role / Status 四个字段 */}
      <button type="submit">{submitLabel}</button>
    </form>
  );
}
```

#### 解释
- `validateForm` 单独抽出，逻辑更聚焦，也更容易测试。
- 编辑场景通过 `currentUserId` 忽略自己，避免“原邮箱不可保存”的假错误。

---

### 七、查询层：搜索 + 角色筛选 + 分页（原理 -> 代码 -> 解释）

#### 原理
查询是“派生数据”，不要塞进全局状态。  
`useUsersQuery` 的职责是：接收原始 users，输出可直接渲染的结果。

#### 代码（`src/hooks/useUsersQuery.ts`）
```tsx
import { useEffect, useMemo, useState } from 'react';
import type { User } from '../types/user';

export type UserRoleFilter = 'all' | User['role'];

export function useUsersQuery(users: User[], pageSize = 10) {
  const [keyword, setKeywordState] = useState('');
  const [role, setRoleState] = useState<UserRoleFilter>('all');
  const [currentPage, setCurrentPageState] = useState(1);

  const filteredUsers = useMemo(() => {
    const normalized = keyword.trim().toLowerCase();
    return users.filter((user) => {
      const roleMatched = role === 'all' || user.role === role;
      const keywordMatched =
        normalized.length === 0 ||
        [user.name, user.email, user.role, user.status]
          .join(' ')
          .toLowerCase()
          .includes(normalized);
      return roleMatched && keywordMatched;
    });
  }, [keyword, role, users]);

  const totalPages = Math.max(1, Math.ceil(filteredUsers.length / pageSize));

  useEffect(() => {
    setCurrentPageState((prev) => Math.min(Math.max(prev, 1), totalPages));
  }, [totalPages]);

  const pagedUsers = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredUsers.slice(start, start + pageSize);
  }, [currentPage, filteredUsers, pageSize]);

  const setKeyword = (nextKeyword: string) => {
    setKeywordState(nextKeyword);
    setCurrentPageState(1);
  };

  const setRole = (nextRole: UserRoleFilter) => {
    setRoleState(nextRole);
    setCurrentPageState(1);
  };

  const setCurrentPage = (page: number) => {
    setCurrentPageState(Math.min(Math.max(page, 1), totalPages));
  };

  return {
    keyword,
    role,
    currentPage,
    totalPages,
    filteredUsers,
    pagedUsers,
    setKeyword,
    setRole,
    setCurrentPage
  };
}
```

#### 解释
- “筛选变化重置到第一页”是必须的，不然会出现空页错觉。
- `totalPages` 下限设 1，可以统一分页组件行为。

---

### 八、页面编排层：页面只负责连接模块（原理 -> 代码 -> 解释）

#### 原理
`UsersListPage` 不做复杂计算，只做“拼装”：  
把 state、hook、组件串起来形成完整交互。

#### 代码（`src/pages/UsersListPage.tsx`）
```tsx
import { Link } from 'react-router-dom';
import { Pagination } from '../components/Pagination';
import { RoleFilter } from '../components/RoleFilter';
import { SearchBar } from '../components/SearchBar';
import { UserTable } from '../components/UserTable';
import { useUsersQuery } from '../hooks/useUsersQuery';
import { useUsersDispatch, useUsersState } from '../state/UsersContext';
import type { User } from '../types/user';

export function UsersListPage() {
  const { users } = useUsersState();
  const dispatch = useUsersDispatch();
  const {
    keyword,
    role,
    currentPage,
    totalPages,
    pagedUsers,
    setKeyword,
    setRole,
    setCurrentPage
  } = useUsersQuery(users, 10);

  const handleDelete = (user: User) => {
    const confirmed = window.confirm(`Delete user ${user.name}?`);
    if (!confirmed) return;
    dispatch({ type: 'DELETE_USER', payload: user.id });
  };

  return (
    <main className="page">
      <header className="page-header">
        <h1>User Management</h1>
        <Link className="button-link" to="/users/new">Create User</Link>
      </header>

      <section className="filter-controls">
        <SearchBar keyword={keyword} onKeywordChange={setKeyword} />
        <RoleFilter role={role} onRoleChange={setRole} />
      </section>

      <UserTable users={pagedUsers} onDelete={handleDelete} />
      <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
    </main>
  );
}
```

#### 解释
- 页面层不直接操作 `localStorage`，也不直接实现分页算法。
- 删除行为只负责触发 action，不直接改数组。

---

### 九、新增页与编辑页：同一表单，不同动作

#### 新增页（`src/pages/UserCreatePage.tsx`）
```tsx
import { Link, useNavigate } from 'react-router-dom';
import { UserForm } from '../components/UserForm';
import { useUsersDispatch, useUsersState } from '../state/UsersContext';
import type { UserRole, UserStatus } from '../types/user';

function createUserId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return String(Date.now());
}

export function UserCreatePage() {
  const { users } = useUsersState();
  const dispatch = useUsersDispatch();
  const navigate = useNavigate();

  const handleSubmit = (values: {
    name: string;
    email: string;
    role: UserRole;
    status: UserStatus;
  }) => {
    dispatch({
      type: 'ADD_USER',
      payload: {
        id: createUserId(),
        createdAt: new Date().toISOString(),
        ...values
      }
    });
    navigate('/users');
  };

  return <UserForm existingUsers={users} onSubmit={handleSubmit} submitLabel="Save" />;
}
```

#### 编辑页（`src/pages/UserEditPage.tsx`）
```tsx
import { Link, useNavigate, useParams } from 'react-router-dom';
import { UserForm } from '../components/UserForm';
import { useUsersDispatch, useUsersState } from '../state/UsersContext';
import type { UserRole, UserStatus } from '../types/user';

export function UserEditPage() {
  const { id } = useParams();
  const { users } = useUsersState();
  const dispatch = useUsersDispatch();
  const navigate = useNavigate();
  const user = users.find((item) => item.id === id);

  if (!user) {
    return (
      <main className="page">
        <h1>User not found</h1>
        <Link to="/users">Back to Users</Link>
      </main>
    );
  }

  const handleSubmit = (values: {
    name: string;
    email: string;
    role: UserRole;
    status: UserStatus;
  }) => {
    dispatch({ type: 'UPDATE_USER', payload: { ...user, ...values } });
    navigate('/users');
  };

  return (
    <UserForm
      existingUsers={users}
      currentUserId={user.id}
      initialValues={{
        name: user.name,
        email: user.email,
        role: user.role,
        status: user.status
      }}
      onSubmit={handleSubmit}
      submitLabel="Update"
    />
  );
}
```

#### 解释
- 新增与编辑的差异只存在于 `onSubmit` 和 `initialValues`，这就是复用价值。
- 编辑页先判断 `user` 是否存在，避免无效路由直接崩溃。

---

### 十、测试体系：代码为什么“敢改”？

这个项目可维护，关键在于它不是只靠手测。

测试文件|核心目的
|--|--|
`src/state/userReducer.test.ts`|保证增删改动作正确
`src/lib/usersStorage.test.ts`|保证存储读写与异常容错
`src/components/UserForm.test.tsx`|保证校验规则与提交行为
`src/hooks/useUsersQuery.test.tsx`|保证筛选分页规则稳定
`src/pages/UsersFlow.test.tsx`|保证从页面视角的业务流程完整

建议验证命令：

```bash
npm test
npm run build
```

---

### 十一、把这套项目真正学会的标准

如果你已经不是“只会复制代码”，你应该能独立回答这 4 个问题：

1. 为什么 `useUsersQuery` 应该放 Hook，而不是堆在页面里？
2. 为什么 `Context + Reducer` 比多个 `useState` 更适合本项目？
3. 为什么 `localStorage` 要封装到 `lib` 而不是在页面直接调？
4. 为什么测试里既要有 reducer 单测，也要有页面流程测试？

当你能说清这 4 个问题，才是真正理解了这套 React Management System 的工程思路。


### 结语

React 学习最怕两件事：只背 API，不做项目；或者一上来做过度复杂系统。  
这个项目的价值就在于它的“教学平衡点”：功能完整但结构清晰，足够让你从“会语法”走到“会工程”。

代码能跑只是起点，能解释“为什么这么设计”才是终点。

