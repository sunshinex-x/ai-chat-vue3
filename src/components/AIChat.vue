<template>
  <div class="chat-container">
    <div class="chat-header">
      <div class="chat-title">AI 助手</div>
    </div>
    <div class="messages-container" ref="messagesContainer">
      <div v-for="msg in messages" :key="msg.id" :class="['message', msg.role]">
        <div class="message-content" v-html="msg.content"></div>
      </div>
      <div v-if="isTyping" class="typing-indicator">
        AI 正在思考
        <span class="typing-dots">
          <span class="typing-dot"></span>
          <span class="typing-dot"></span>
          <span class="typing-dot"></span>
        </span>
      </div>
    </div>
    <div class="input-container">
      <div class="input-wrapper">
        <textarea
            v-model="input"
            class="message-input"
            :disabled="isStreaming"
            :placeholder="isStreaming ? 'AI回复中...' : '输入消息...'"
            rows="1"
            autocapitalize="none"
            autocomplete="off"
            autocorrect="off"
            spellcheck="false"
            @keydown.enter.prevent="send"
            @input="adjustHeight"
            ref="inputRef"
            style="resize:none;overflow-y:auto;max-height:88px;"
            ></textarea>
      </div>
      <button class="send-button" :disabled="isStreaming || !input.trim()" @click="send">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path d="M2 21L23 12L2 3V10L17 12L2 14V21Z" fill="currentColor" />
        </svg>
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, nextTick } from 'vue'
import { Marked } from 'marked'
import {markedHighlight} from 'marked-highlight';
import hljs from 'highlight.js'
import 'highlight.js/styles/atom-one-dark.css'
import '../assets/markdown.css' // 引入自定义的Markdown样式

// 导入mock数据
import { aiMessages as DEMO_MARKDOWN_LIST } from '../assets/mock.js'

const marked = new Marked(
    markedHighlight({
      async: false,
      langPrefix: 'language-',
      emptyLangClass: 'no-lang',
      highlight: (code, language) => {
        // 代码高亮自动识别语言的关键就在这里
        return hljs.highlightAuto(code, [language]).value;
      },
    })
);

const input = ref('')
const messages = ref([])
const isStreaming = ref(false)
const isTyping = ref(false)
const inputRef = ref(null)
const messagesContainer = ref(null)
let currentPlainMarkdown = ''

function getRandomMarkdown() {
  const idx = Math.floor(Math.random() * DEMO_MARKDOWN_LIST.length)
  return DEMO_MARKDOWN_LIST[idx]
}

function adjustHeight() {
  const el = inputRef.value
  if (!el) return
  el.style.height = 'auto'
  el.style.height = Math.min(el.scrollHeight, 88) + 'px'
}

function scrollToBottom() {
  nextTick(() => {
    const el = messagesContainer.value
    if (el) {
      // 只有内容高度超过容器高度才滚动到底部
      if (el.scrollHeight > el.clientHeight + 10) {
        el.scrollTop = el.scrollHeight
      }
    }
  })
}

function send() {
  if (!input.value.trim() || isStreaming.value) return
  messages.value.push({
    id: Date.now() + '_user',
    role: 'user',
    content: input.value
  })
  input.value = ''
  // 发送后恢复输入框高度为一行
  const el = inputRef.value
  if (el) {
    el.style.height = 'auto'
    el.style.height = '44px'
  }
  isTyping.value = true
  isStreaming.value = false // 确保输入区可用，直到AI回复开始
  scrollToBottom()
  setTimeout(() => startStreaming(), 500)
}

function startStreaming() {
    currentPlainMarkdown = ''
    isTyping.value = false
    isStreaming.value = true // 只有AI回复时禁用输入区
    const messageId = Date.now() + '_ai'
    messages.value.push({
        id: messageId,
        role: 'ai',
        content: ''
    })
    let content = getRandomMarkdown()
    let index = 0
    function streamNextChunk() {
        if (index < content.length) {
            const chunkSize = Math.floor(Math.random() * 3) + 1
            const chunk = content.slice(index, index + chunkSize)
            index += chunkSize
            const msg = messages.value.find(m => m.id === messageId)
            if (msg) {
                currentPlainMarkdown += chunk
                msg.content = marked.parse(currentPlainMarkdown)
                // console.log('Streaming chunk:', currentPlainMarkdown)
            }
            scrollToBottom()
            setTimeout(streamNextChunk, 50)
        } else {
            finishStreaming(messageId)
        }
    }
    setTimeout(streamNextChunk, 300)
}

function finishStreaming(messageId) {
  isStreaming.value = false // 回复结束，输入区可用
  currentPlainMarkdown = ''
  scrollToBottom()
}

</script>

<style scoped>
.chat-container {
    display: flex;
    flex-direction: column;
    height: 100vh;
    height: -webkit-fill-available;
    /* Safari 移动端兼容 */
    max-width: 100%;
    overflow: hidden;
    position: relative;
}
.chat-header {
  background: rgba(255,255,255,0.95);
  backdrop-filter: blur(10px);
  padding: 16px 20px;
  border-bottom: 1px solid rgba(0,0,0,0.1);
  text-align: center;
  position: sticky;
  top: 0;
  z-index: 100;
}
.chat-title {
  font-size: 18px;
  font-weight: 600;
  color: #1a1a1a;
}
.messages-container {
  flex: 1 1 auto;
  overflow-y: auto;
  padding: 20px;
  scroll-behavior: smooth;
  overscroll-behavior: contain;
  background: #f8f9fa;
  /* 滚动条美化：白色背景 */
  scrollbar-color: #d3d3d3 #fff;
  scrollbar-width: thin;
  display: flex;
  flex-direction: column;
}
.messages-container::-webkit-scrollbar {
  width: 8px;
  background: #fff;
}
.messages-container::-webkit-scrollbar-thumb {
  background: #e5e8ef;
  border-radius: 8px;
}
.message {
  margin-bottom: 24px;
  word-wrap: break-word;
  overflow-wrap: break-word;
  animation: fadeInUp 0.3s ease-out;
}
@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
.message.user {
  display: flex;
  justify-content: flex-end;
}
.message-content {
  max-width: 85vw;
  width: auto;
  min-width: 0;
  box-sizing: border-box;
  padding: 16px 20px;
  border-radius: 20px;
  position: relative;
  line-height: 1.5;
  background: white;
  color: #1a1a1a;
  border: 1px solid rgba(0,0,0,0.08);
  box-shadow: 0 2px 12px rgba(0,0,0,0.08);
  word-break: break-word;
  overflow-wrap: break-word;
}
.message.user .message-content {
  background: linear-gradient(135deg, #007AFF, #5856D6);
  color: white;
  border-bottom-right-radius: 8px;
}
.message.ai .message-content {
  border-bottom-left-radius: 8px;
}
.input-container {
  background: rgba(255,255,255,0.95);
  backdrop-filter: blur(10px);
  border-top: 1px solid rgba(0,0,0,0.1);
  padding: 12px 16px;
  display: flex;
  align-items: center;
  gap: 8px;
  position: relative;
  z-index: 10;
  min-height: 64px;
  box-sizing: border-box;
}
.input-wrapper {
  flex: 1 1 auto;
  position: relative;
  min-width: 0;
  display: flex;
}
.message-input {
  width: 100%;
  min-height: 40px;
  max-height: 88px;
  padding: 10px 14px;
  border: 1px solid rgba(0,0,0,0.12);
  border-radius: 18px;
  font-size: 16px;
  font-family: inherit;
  resize: none;
  outline: none;
  background: #fff;
  color: #222;
  transition: all 0.2s ease;
  line-height: 20px;
  overflow-y: auto;
  box-sizing: border-box;
  scrollbar-width: none; /* Firefox */
  -ms-overflow-style: none; /* IE 10+ */
}
.message-input::-webkit-scrollbar {
  display: none;
}
.send-button {
  width: 40px;
  height: 40px;
  border: none;
  border-radius: 20px;
  background: linear-gradient(135deg, #007AFF, #5856D6);
  color: white;
  font-size: 18px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
  flex-shrink: 0;
}
.send-button:disabled {
  background: #ccc;
  cursor: not-allowed;
}
.typing-indicator {
  display: flex;
  align-items: center;
  padding: 16px 20px;
  color: #666;
  font-style: italic;
}
.typing-dots {
  display: inline-flex;
  margin-left: 8px;
}
.typing-dot {
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: #666;
  margin: 0 1px;
  animation: typingDots 1.4s infinite;
}
.typing-dot:nth-child(2) { animation-delay: 0.2s; }
.typing-dot:nth-child(3) { animation-delay: 0.4s; }
@keyframes typingDots {
  0%,60%,100% { opacity: 0.3; transform: translateY(0); }
  30% { opacity: 1; transform: translateY(-4px); }
}
.streaming-cursor {
  display: inline-block;
  width: 2px;
  height: 1.2em;
  background: #007AFF;
  margin-left: 2px;
  animation: blink 1s infinite;
  vertical-align: text-bottom;
}
@keyframes blink {
  0%,50% { opacity: 1; }
  51%,100% { opacity: 0; }
}
@media (max-width: 768px) {
  .chat-header { display: none; }
  .chat-container, .messages-container { height: 100vh; }
  .messages-container { padding: 12px 12px 60px; }
  .message-content { max-width: 95%; padding: 10px 12px; word-break: break-word; hyphens: auto; }
  .input-container {
    padding: 8px 8px;
    position: fixed;
    bottom: 0; left: 0; right: 0;
    background: rgba(255,255,255,0.98);
    z-index: 1000;
    min-height: 56px;
    box-sizing: border-box;
    gap: 6px;
  }
  .send-button {
    width: 40px;
    height: 40px;
    border-radius: 20px;
    font-size: 16px;
  }
  .message-input {
    min-height: 44px;
    padding: 8px 10px;
    border-radius: 14px;
    font-size: 15px;
    background: #fff;
    color: #222;
    scrollbar-width: none;
    -ms-overflow-style: none;
 }
    .message-input::-webkit-scrollbar {
        display: none;
    }
}
</style>
