const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

// ==========================================
// ⬇️ 你只需要修改这一个地方！
// ==========================================
const inputFolder = './Assets/New Folder With Items'; 

// ==========================================
// 🌟 核心新功能：动态生成镜像输出文件夹
// ==========================================
// 1. 获取输入文件夹的所在目录 (例如: ./Projects/Bela_Fin_2025)
const parentDir = path.dirname(inputFolder);

// 2. 获取输入文件夹的本身名字 (例如: CNSTIL800)
const folderName = path.basename(inputFolder);

// 3. 拼接出新的镜像文件夹路径 (例如: ./Projects/Bela_Fin_2025/CNSTIL800_WebP)
const outputFolder = path.join(parentDir, `${folderName}_WebP`);

console.log("🚀 图片极速转换引擎已启动...");
console.log(`📂 输入目录: ${inputFolder}`);
console.log(`✨ 镜像输出目录将设为: ${outputFolder}`);

// 安全检查：输入文件夹存在吗？
if (!fs.existsSync(inputFolder)) {
    console.error(`❌ 致命错误：系统找不到指定的输入文件夹 [${inputFolder}]。`);
    process.exit(1); 
}

// 准备输出空间：如果镜像文件夹不存在，则自动创建
if (!fs.existsSync(outputFolder)){
    console.log(`📁 正在为你自动创建镜像文件夹: ${outputFolder}`);
    fs.mkdirSync(outputFolder);
}

// 扫描并执行转换
const files = fs.readdirSync(inputFolder);
let imageCount = 0;

files.forEach(file => {
    if (file.match(/\.(png|jpg|jpeg)$/i)) {
        imageCount++;
        const inputPath = path.join(inputFolder, file);
        const outputPath = path.join(outputFolder, file.replace(/\.[^/.]+$/, ".webp"));
        
        sharp(inputPath)
            .webp({ quality: 80 })
            .toFile(outputPath)
            .then(() => console.log(`✅ 成功转换: ${file} -> .webp`))
            .catch(err => console.error(`❌ 转换失败 [${file}]:`, err));
    }
});

// 最终状态报告
if (imageCount === 0) {
    console.log("⚠️ 警告：没有在指定文件夹找到任何可转换的图像。");
} else {
    console.log(`🎉 任务派发完毕！共 ${imageCount} 张图像正在存入镜像文件夹。`);
}