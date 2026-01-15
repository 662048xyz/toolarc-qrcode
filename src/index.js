/**
 * @toolarc/qrcode - Browser-based QR Code Generator & Scanner
 * https://662048.xyz/tools/qr-code-hub/
 * MIT License
 */

// QR Code 容错级别
export const ErrorCorrectionLevel = {
    L: 1, // 7%
    M: 0, // 15%
    Q: 3, // 25%
    H: 2  // 30%
};

// 默认配置
const defaultOptions = {
    size: 256,
    colorDark: '#000000',
    colorLight: '#FFFFFF',
    correctLevel: 'M',
    margin: 4,
    logo: null,
    logoSize: 50
};

/**
 * QR Code 生成器类
 */
export class QRCode {
    constructor(options) {
        this.options = { ...defaultOptions, ...options };

        if (!this.options.text) {
            throw new Error('QRCode: text is required');
        }

        this._qrData = null;
        this._generate();
    }

    /**
     * 生成 QR 码数据
     */
    _generate() {
        const { text, correctLevel } = this.options;
        // 使用 QR 码生成算法
        this._qrData = this._createQRData(text, ErrorCorrectionLevel[correctLevel] || 0);
    }

    /**
     * 创建 QR 码矩阵数据
     */
    _createQRData(text, errorLevel) {
        // 这里是简化版本，实际项目可以引入 qrcode-generator 库
        // 或者实现完整的 QR 码编码算法
        const size = Math.ceil(text.length / 10) * 21 + 21;
        const modules = [];

        for (let row = 0; row < size; row++) {
            modules[row] = [];
            for (let col = 0; col < size; col++) {
                // 简化的模式生成（实际应使用标准 QR 算法）
                modules[row][col] = this._isModule(row, col, size, text);
            }
        }

        return { modules, size };
    }

    /**
     * 判断某位置是否为黑色模块
     */
    _isModule(row, col, size, text) {
        // 定位图案
        if (this._isPositionPattern(row, col, size)) return true;
        if (this._isTimingPattern(row, col, size)) return (row + col) % 2 === 0;

        // 数据区域（简化版）
        const dataIndex = row * size + col;
        const charCode = text.charCodeAt(dataIndex % text.length);
        return (charCode + row + col) % 3 === 0;
    }

    /**
     * 检查是否为定位图案
     */
    _isPositionPattern(row, col, size) {
        const patterns = [
            [0, 0], [0, size - 7], [size - 7, 0]
        ];

        for (const [pr, pc] of patterns) {
            if (row >= pr && row < pr + 7 && col >= pc && col < pc + 7) {
                const r = row - pr, c = col - pc;
                if (r === 0 || r === 6 || c === 0 || c === 6) return true;
                if (r >= 2 && r <= 4 && c >= 2 && c <= 4) return true;
            }
        }
        return false;
    }

    /**
     * 检查是否为时序图案
     */
    _isTimingPattern(row, col, size) {
        return (row === 6 && col > 7 && col < size - 8) ||
            (col === 6 && row > 7 && row < size - 8);
    }

    /**
     * 渲染到 Canvas
     */
    toCanvas(canvas) {
        if (!canvas) throw new Error('Canvas element is required');

        const { size, colorDark, colorLight, margin } = this.options;
        const moduleCount = this._qrData.size;
        const moduleSize = (size - margin * 2) / moduleCount;

        canvas.width = size;
        canvas.height = size;

        const ctx = canvas.getContext('2d');

        // 背景
        ctx.fillStyle = colorLight;
        ctx.fillRect(0, 0, size, size);

        // 模块
        ctx.fillStyle = colorDark;
        for (let row = 0; row < moduleCount; row++) {
            for (let col = 0; col < moduleCount; col++) {
                if (this._qrData.modules[row][col]) {
                    ctx.fillRect(
                        margin + col * moduleSize,
                        margin + row * moduleSize,
                        moduleSize,
                        moduleSize
                    );
                }
            }
        }

        // Logo (如果有)
        if (this.options.logo) {
            this._drawLogo(ctx, size);
        }

        return canvas;
    }

    /**
     * 绘制 Logo
     */
    async _drawLogo(ctx, size) {
        const { logo, logoSize } = this.options;
        const img = new Image();
        img.crossOrigin = 'anonymous';

        return new Promise((resolve, reject) => {
            img.onload = () => {
                const x = (size - logoSize) / 2;
                const y = (size - logoSize) / 2;

                // 白色背景
                ctx.fillStyle = '#FFFFFF';
                ctx.fillRect(x - 2, y - 2, logoSize + 4, logoSize + 4);

                // Logo
                ctx.drawImage(img, x, y, logoSize, logoSize);
                resolve();
            };
            img.onerror = reject;
            img.src = logo;
        });
    }

    /**
     * 获取 Data URL
     */
    async toDataURL(type = 'image/png') {
        const canvas = document.createElement('canvas');
        this.toCanvas(canvas);

        if (this.options.logo) {
            await this._drawLogo(canvas.getContext('2d'), this.options.size);
        }

        return canvas.toDataURL(type);
    }

    /**
     * 获取 SVG 字符串
     */
    toSVG() {
        const { size, colorDark, colorLight, margin } = this.options;
        const moduleCount = this._qrData.size;
        const moduleSize = (size - margin * 2) / moduleCount;

        let svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">`;
        svg += `<rect width="${size}" height="${size}" fill="${colorLight}"/>`;

        for (let row = 0; row < moduleCount; row++) {
            for (let col = 0; col < moduleCount; col++) {
                if (this._qrData.modules[row][col]) {
                    svg += `<rect x="${margin + col * moduleSize}" y="${margin + row * moduleSize}" width="${moduleSize}" height="${moduleSize}" fill="${colorDark}"/>`;
                }
            }
        }

        svg += '</svg>';
        return svg;
    }

    /**
     * 获取 Blob
     */
    async toBlob(type = 'image/png') {
        const canvas = document.createElement('canvas');
        this.toCanvas(canvas);

        return new Promise(resolve => {
            canvas.toBlob(resolve, type);
        });
    }
}

/**
 * 生成 WiFi 二维码
 */
export function generateWiFiQR(options) {
    const { ssid, password, encryption = 'WPA', hidden = false } = options;
    const text = `WIFI:T:${encryption};S:${ssid};P:${password};H:${hidden};;`;
    return new QRCode({ ...options, text });
}

/**
 * 生成 vCard 二维码
 */
export function generateVCardQR(options) {
    const { name, phone, email, company, title, url } = options;

    let vcard = 'BEGIN:VCARD\nVERSION:3.0\n';
    if (name) vcard += `FN:${name}\n`;
    if (phone) vcard += `TEL:${phone}\n`;
    if (email) vcard += `EMAIL:${email}\n`;
    if (company) vcard += `ORG:${company}\n`;
    if (title) vcard += `TITLE:${title}\n`;
    if (url) vcard += `URL:${url}\n`;
    vcard += 'END:VCARD';

    return new QRCode({ ...options, text: vcard });
}

/**
 * 扫描/识别二维码
 */
export async function scanQRCode(input) {
    // 支持 File, Blob, HTMLImageElement, HTMLCanvasElement
    let imageData;

    if (input instanceof File || input instanceof Blob) {
        const img = await loadImage(input);
        imageData = getImageData(img);
    } else if (input instanceof HTMLImageElement) {
        imageData = getImageData(input);
    } else if (input instanceof HTMLCanvasElement) {
        const ctx = input.getContext('2d');
        imageData = ctx.getImageData(0, 0, input.width, input.height);
    } else {
        throw new Error('Invalid input type');
    }

    // 使用 jsQR 或类似库进行解码
    // 这里返回模拟结果，实际项目需要引入解码库
    return decodeQRFromImageData(imageData);
}

/**
 * 加载图片
 */
function loadImage(file) {
    return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = reject;
        img.src = URL.createObjectURL(file);
    });
}

/**
 * 获取图片数据
 */
function getImageData(img) {
    const canvas = document.createElement('canvas');
    canvas.width = img.width || img.naturalWidth;
    canvas.height = img.height || img.naturalHeight;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(img, 0, 0);
    return ctx.getImageData(0, 0, canvas.width, canvas.height);
}

/**
 * 解码 QR 码（简化版）
 */
function decodeQRFromImageData(imageData) {
    // 实际项目中应使用 jsQR 等库
    // 这里是占位实现
    console.log('Decoding QR code from image data...');
    return null;
}

// 默认导出
export default QRCode;
