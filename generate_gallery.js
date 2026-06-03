// ==========================================
// 🛠️ 本地辅助工具：自动生成画廊数据脚本
// ⚠️ 注意：这个文件不会放在网页里运行，而是用 Node.js 在本地终端运行
// ==========================================
const fs = require('fs');
const path = require('path');

// 🎛️ 配置区：请根据你的实际文件夹路径进行修改
// 1. 照片在电脑里的实际文件夹路径 (相对路径)
const folderToScan = './Projects/Photography/Featured_Works/'; 

// 2. 网页在引用这些照片时的前缀路径
const webPathPrefix = './Projects/Photography/Featured_Works/';

// 允许扫描的图片格式
const allowedExtensions = ['.jpg', '.jpeg', '.png', '.webp', '.gif'];

// 开始扫描文件夹
fs.readdir(folderToScan, (err, files) => {
    if (err) {
        return console.error('🚨 读取文件夹失败，请检查路径是否正确:', err);
    }

    const photoDataArray = [];

    files.forEach(file => {
        // 检查文件后缀名是否为图片
        const ext = path.extname(file).toLowerCase();
        if (allowedExtensions.includes(ext)) {
            
            // 自动为你生成基础的数据结构
            photoDataArray.push({
                image: `${webPathPrefix}${file}`,
                meta: {
                    author: "Xingyan",       // 预填默认作者
                    time: "2026",            // 预填默认时间
                    location: "",            // 留空等你以后补全
                    camera: "",              
                    film: "",
                    pixels: ""
                }
            });
        }
    });

    // 将生成的数组转化为格式化的字符串代码
    const outputCode = `const photoGalleryWorks = ${JSON.stringify(photoDataArray, null, 4)};`;
    
    console.log("✅ 扫描完成！共找到 " + photoDataArray.length + " 张照片。\n");
    console.log("👇 请复制下方分割线内的所有代码，覆盖到你的 script.js 中：");
    console.log("--------------------------------------------------");
    console.log(outputCode);
    console.log("--------------------------------------------------");
});

