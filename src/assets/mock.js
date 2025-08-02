export const aiMessages = [
  `# Markdown 语法完整指南

欢迎！我来为你详细介绍 **Markdown** 的各种语法特性。

## 1. 文本格式

### 基础格式
- **粗体文本** 使用 \`**文本**\` 或 \`__文本__\`
- *斜体文本* 使用 \`*文本*\` 或 \`_文本_\`  
- ***粗斜体*** 使用 \`***文本***\`
- ~~删除线~~ 使用 \`~~文本~~\`

### 引用文本
> 这是一个引用块
> 可以包含多行内容
> 
> > 甚至可以嵌套引用

## 2. 列表语法

### 无序列表
- 第一项
- 第二项
  - 嵌套项目 1
  - 嵌套项目 2
    - 更深层嵌套
- 第三项

### 有序列表
1. 首先做这个
2. 然后做那个  
3. 最后做这个
   1. 子步骤 A
   2. 子步骤 B

## 3. 链接和图片
- [普通链接](https://www.example.com)
- [带标题的链接](https://www.example.com "这是标题")

*注：在聊天环境中，图片通常通过其他方式处理*`,

  `## 代码展示

### 行内代码
这里有一个 \`console.log("Hello World")\` 行内代码示例。

### JavaScript 代码块
\`\`\`javascript
// 这是一个 JavaScript 函数
function fibonacci(n) {
    if (n <= 1) return n;
    return fibonacci(n - 1) + fibonacci(n - 2);
}

// 调用函数
const result = fibonacci(10);
console.log(\`第10个斐波那契数是: \${result}\`);
\`\`\`

### Python 代码示例
\`\`\`python
# Python 类定义
class ChatBot:
    def __init__(self, name):
        self.name = name
        self.conversations = []
    
    def respond(self, message):
        response = f"你好！我是 {self.name}，你说：{message}"
        self.conversations.append((message, response))
        return response

# 使用示例
bot = ChatBot("AI助手")
print(bot.respond("你好吗？"))
\`\`\`

### SQL 查询示例
\`\`\`sql
-- 查询用户聊天记录
SELECT 
    u.username,
    c.message,
    c.created_at
FROM users u
JOIN conversations c ON u.id = c.user_id
WHERE c.created_at >= '2024-01-01'
ORDER BY c.created_at DESC
LIMIT 10;
\`\`\``,

  `## 高级 Markdown 语法

### 表格示例
| 功能 | 描述 | 状态 |
|------|------|------|
| 文本格式 | 粗体、斜体、删除线 | ✅ 支持 |
| 代码高亮 | JavaScript, Python 等 | ✅ 支持 |
| 表格 | 数据展示 | ✅ 支持 |
| 数学公式 | LaTeX 语法 | ❌ 暂不支持 |
| 流程图 | Mermaid 语法 | ❌ 暂不支持 |

### 任务列表
- [x] 完成基础文本格式
- [x] 实现代码高亮
- [x] 添加表格支持
- [ ] 集成数学公式
- [ ] 添加图表功能

### 分割线
使用三个或更多的横线、星号或下划线：

---

### 转义字符
有时需要显示 Markdown 特殊字符：
- 星号：\\*
- 下划线：\\_
- 反引号：\\\`

### HTML 支持
Markdown 也支持部分 HTML 标签：

<div style="background: #f0f8ff; padding: 10px; border-radius: 5px;">
<strong>提示：</strong> 这是一个 HTML 样式的提示框
</div>

<details>
<summary>点击展开更多信息</summary>
这里是折叠的内容，只有点击上面的标题才会显示。
</details>`,

  `# iOS 聊天界面集成指南

## 概述
本文档介绍如何在 iOS 应用中集成 Web 聊天界面，实现高性能的 AI 对话功能。

## 系统要求
- **iOS 版本**: 12.0+
- **Xcode 版本**: 12.0+
- **Swift 版本**: 5.0+

## 快速开始

### 1. 项目配置

首先在 \`Info.plist\` 中添加网络权限：

\`\`\`xml
<key>NSAppTransportSecurity</key>
<dict>
    <key>NSAllowsArbitraryLoads</key>
    <true/>
</dict>
\`\`\`

### 2. WebView 控制器实现

\`\`\`swift
import UIKit
import WebKit

class ChatViewController: UIViewController {
    @IBOutlet weak var webView: WKWebView!
    
    override func viewDidLoad() {
        super.viewDidLoad()
        setupWebView()
        loadChatInterface()
    }
    
    private func setupWebView() {
        let config = WKWebViewConfiguration()
        config.userContentController.add(self, name: "chatHandler")
        
        webView = WKWebView(frame: view.bounds, configuration: config)
        webView.navigationDelegate = self
        view.addSubview(webView)
    }
}
\`\`\`

### 3. 消息处理

\`\`\`swift
extension ChatViewController: WKScriptMessageHandler {
    func userContentController(
        _ userContentController: WKUserContentController,
        didReceive message: WKScriptMessage
    ) {
        guard let dict = message.body as? [String: Any],
              let method = dict["method"] as? String,
              let data = dict["data"] as? [String: Any] else { return }
        
        switch method {
        case "onUserMessage":
            handleUserMessage(data)
        case "onChatInterfaceReady":
            initializeChat()
        default:
            break
        }
    }
}
\`\`\`

## API 接口

### JavaScript 调用接口

| 函数名 | 参数 | 描述 |
|--------|------|------|
| \`startStreamingMessage(id)\` | messageId: String | 开始流式输出 |
| \`appendStreamingContent(content)\` | content: String | 追加内容 |
| \`finishStreamingMessage()\` | 无 | 完成输出 |
| \`addMessage(role, content, id)\` | role, content, id | 添加消息 |

### 原生回调事件

| 事件名 | 数据 | 触发时机 |
|--------|------|----------|
| \`onUserMessage\` | \`{message: String}\` | 用户发送消息 |
| \`onChatInterfaceReady\` | \`{}\` | 界面初始化完成 |

## 性能优化建议

### ⚡ 内存管理
- 及时清理不需要的消息记录
- 使用消息分页加载
- 避免大量图片同时加载

### 🚀 渲染优化  
- 启用硬件加速滚动
- 使用 CSS3 变换而非直接改变位置
- 合理使用防抖和节流

### 📱 移动端适配
- 禁用页面缩放和横向滚动
- 适配安全区域
- 优化触摸交互体验

## 故障排除

### 常见问题

**Q: 消息不显示怎么办？**
A: 检查以下几点：
1. WebView 是否正确加载
2. 消息处理器是否注册
3. JavaScript 控制台是否有错误

**Q: 样式显示异常？**  
A: 确保：
- CSS 文件正确加载
- 没有样式冲突
- 设备适配正确

**Q: 流式输出卡顿？**
A: 优化建议：
- 减少单次追加的内容量
- 使用 \`requestAnimationFrame\`
- 避免频繁的 DOM 操作

---

> 💡 **提示**: 建议在真机上测试性能表现，模拟器可能无法准确反映实际性能。

## 更多资源
- [WebKit 官方文档](https://webkit.org)
- [iOS 开发指南](https://developer.apple.com)
- [Markdown 语法参考](https://commonmark.org)`,

  `## 🚀 实时流式对话演示

这是一个**流式输出**的示例，内容会逐字逐句地出现，就像真实的 AI 对话一样。

### ✨ 主要特性
- 实时内容更新
- 流畅的光标动画  
- 支持 Markdown 格式
- 优化的性能表现

让我为你展示一个代码示例：

\`\`\`javascript
// 流式消息处理
function handleStreamingResponse(response) {
    const messageId = generateId();
    startStreamingMessage(messageId);
    
    response.onData((chunk) => {
        appendStreamingContent(chunk);
    });
    
    response.onEnd(() => {
        finishStreamingMessage();
    });
}
\`\`\`

### 📊 性能数据

| 指标 | 数值 | 说明 |
|------|------|------|
| 响应延迟 | < 100ms | 首字符显示时间 |
| 渲染帧率 | 60 FPS | 流畅的动画效果 |
| 内存使用 | < 50MB | 优化的内存占用 |

> 💡 这就是流式对话的效果！内容会实时更新，给用户更好的交互体验。`,
];