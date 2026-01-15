# @toolarc/qrcode

一个轻量级的浏览器端二维码生成与识别库。无需服务器，完全本地处理，保护用户隐私。

[![npm version](https://img.shields.io/npm/v/@toolarc/qrcode.svg)](https://www.npmjs.com/package/@toolarc/qrcode)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

[English](./README.md)

## ✨ 特性

- 🚀 **纯浏览器端运行** - 无需后端服务
- 🎨 **自定义样式** - 支持自定义颜色、Logo、圆角
- 📱 **多格式支持** - 生成 PNG/SVG，支持 WiFi/vCard 格式
- 🔍 **二维码识别** - 从图片中解码二维码内容
- 🔒 **隐私安全** - 数据不离开用户设备
- 📦 **零依赖** - 核心功能无外部依赖

## 📦 安装

```bash
npm install @toolarc/qrcode
# 或
yarn add @toolarc/qrcode
# 或
pnpm add @toolarc/qrcode
```

## 🚀 快速开始

### 生成二维码

```javascript
import { QRCode } from '@toolarc/qrcode';

// 基础用法
const qr = new QRCode({
  text: 'https://662048.xyz',
  size: 300
});

// 渲染到 canvas
qr.toCanvas(document.getElementById('qr-canvas'));

// 获取 Data URL
const dataUrl = await qr.toDataURL();

// 获取 SVG 字符串
const svg = qr.toSVG();
```

### 自定义样式

```javascript
const qr = new QRCode({
  text: 'https://662048.xyz',
  size: 300,
  colorDark: '#3B82F6',      // 前景色
  colorLight: '#FFFFFF',     // 背景色
  correctLevel: 'H',         // 容错级别: L, M, Q, H
  margin: 2,                 // 边距
  logo: '/path/to/logo.png', // Logo 图片 (可选)
  logoSize: 60               // Logo 大小
});
```

### 生成 WiFi 二维码

```javascript
import { generateWiFiQR } from '@toolarc/qrcode';

const qr = generateWiFiQR({
  ssid: 'MyNetwork',
  password: 'MyPassword',
  encryption: 'WPA'  // WPA, WEP, nopass
});
```

### 生成 vCard 名片

```javascript
import { generateVCardQR } from '@toolarc/qrcode';

const qr = generateVCardQR({
  name: '张三',
  phone: '+86 138 0000 0000',
  email: 'zhangsan@example.com',
  company: 'ToolArc',
  title: '软件工程师'
});
```

### 识别二维码

```javascript
import { scanQRCode } from '@toolarc/qrcode';

const fileInput = document.getElementById('file-input');
fileInput.addEventListener('change', async (e) => {
  const file = e.target.files[0];
  const result = await scanQRCode(file);
  console.log('识别结果:', result);
});
```

## 🌐 在线体验

访问 [ToolArc 二维码中心](https://662048.xyz/tools/qr-code-hub/) 在线体验完整功能。

## 📄 许可证

[MIT License](./LICENSE)

---

Made with ❤️ by [ToolArc](https://662048.xyz)
