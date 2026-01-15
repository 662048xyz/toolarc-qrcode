# @toolarc/qrcode

A lightweight browser-based QR code generator and scanner. No server required, completely client-side, privacy-first.

[![npm version](https://img.shields.io/npm/v/@toolarc/qrcode.svg)](https://www.npmjs.com/package/@toolarc/qrcode)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

[中文文档](./README_zh.md)

## ✨ Features

- 🚀 **Pure Browser-Side** - No backend required
- 🎨 **Customizable Styles** - Custom colors, logo, rounded corners
- 📱 **Multiple Formats** - Generate PNG/SVG, support WiFi/vCard
- 🔍 **QR Code Scanner** - Decode QR codes from images
- 🔒 **Privacy-First** - Data never leaves the user's device
- 📦 **Zero Dependencies** - Core functionality with no external deps

## 📦 Installation

```bash
npm install @toolarc/qrcode
# or
yarn add @toolarc/qrcode
# or
pnpm add @toolarc/qrcode
```

## 🚀 Quick Start

### Generate QR Code

```javascript
import { QRCode } from '@toolarc/qrcode';

// Basic usage
const qr = new QRCode({
  text: 'https://662048.xyz',
  size: 300
});

// Render to canvas
qr.toCanvas(document.getElementById('qr-canvas'));

// Get Data URL
const dataUrl = await qr.toDataURL();

// Get SVG string
const svg = qr.toSVG();
```

### Custom Styles

```javascript
const qr = new QRCode({
  text: 'https://662048.xyz',
  size: 300,
  colorDark: '#3B82F6',      // Foreground color
  colorLight: '#FFFFFF',     // Background color
  correctLevel: 'H',         // Error correction: L, M, Q, H
  margin: 2,                 // Margin
  logo: '/path/to/logo.png', // Logo image (optional)
  logoSize: 60               // Logo size
});
```

### Generate WiFi QR Code

```javascript
import { generateWiFiQR } from '@toolarc/qrcode';

const qr = generateWiFiQR({
  ssid: 'MyNetwork',
  password: 'MyPassword',
  encryption: 'WPA'  // WPA, WEP, nopass
});
```

### Generate vCard QR Code

```javascript
import { generateVCardQR } from '@toolarc/qrcode';

const qr = generateVCardQR({
  name: 'John Doe',
  phone: '+1 234 567 8900',
  email: 'john@example.com',
  company: 'ToolArc',
  title: 'Software Engineer'
});
```

### Scan QR Code

```javascript
import { scanQRCode } from '@toolarc/qrcode';

const fileInput = document.getElementById('file-input');
fileInput.addEventListener('change', async (e) => {
  const file = e.target.files[0];
  const result = await scanQRCode(file);
  console.log('Result:', result);
});
```

## 📖 API Reference

### QRCode Class

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| text | string | - | QR code content (required) |
| size | number | 256 | QR code size (pixels) |
| colorDark | string | '#000000' | Foreground color |
| colorLight | string | '#FFFFFF' | Background color |
| correctLevel | string | 'M' | Error correction: L(7%), M(15%), Q(25%), H(30%) |
| margin | number | 4 | Margin (module count) |
| logo | string | - | Logo image URL |
| logoSize | number | 50 | Logo size (pixels) |

### Methods

| Method | Returns | Description |
|--------|---------|-------------|
| toCanvas(canvas) | void | Render to Canvas element |
| toDataURL(type?) | Promise<string> | Get Data URL |
| toSVG() | string | Get SVG string |
| toBlob(type?) | Promise<Blob> | Get Blob object |

## 🌐 Try Online

Visit [ToolArc QR Code Hub](https://662048.xyz/tools/qr-code-hub/) to try the full-featured online version.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit Issues and Pull Requests.

## 📄 License

[MIT License](./LICENSE)

---

Made with ❤️ by [ToolArc](https://662048.xyz)
