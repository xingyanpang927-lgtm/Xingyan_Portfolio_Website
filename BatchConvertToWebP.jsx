// ==========================================
// Photoshop 批量转 WebP 自动化脚本
// ==========================================

#target photoshop // 告诉系统这是给 Photoshop 运行的脚本

// 1. 让用户选择输入文件夹（存放你原始 PNG 的地方）
var inputFolder = Folder.selectDialog("请选择包含需要转换的图片的文件夹 (例如你的 Assets 文件夹):");

// 2. 让用户选择输出文件夹（存放转换后 WebP 的地方）
var outputFolder = Folder.selectDialog("请选择保存 WebP 图片的输出文件夹:");

// 如果用户都选择了，就继续执行
if (inputFolder != null && outputFolder != null) {
    
    // 获取输入文件夹中所有的 PNG 和 JPG 文件
    var fileList = inputFolder.getFiles(/\.(jpg|jpeg|png)$/i);
    var convertedCount = 0;

    // 循环处理每一张图片
    for (var i = 0; i < fileList.length; i++) {
        var currentFile = fileList[i];
        
        // 在 Photoshop 中打开文件
        var doc = app.open(currentFile);
        
        // 构建输出文件的路径和名称 (去掉原来的后缀，加上 .webp)
        var fileName = doc.name.split('.')[0]; 
        var saveFile = new File(outputFolder + "/" + fileName + ".webp");
        
        // 设置 WebP 保存选项 (这是最核心的参数部分)
        var webpSaveOptions = new WebPSaveOptions();
        webpSaveOptions.compQuality = 80; // 质量设置：0-100。80是一个非常好的平衡点
        webpSaveOptions.lossless = false; // 有损压缩模式（针对照片最佳），如果是纯色图形可设为 true
        
        // 尝试保存文件并关闭
        try {
            // 注意：某些旧版 PS 可能不支持直接用 SaveAs 存 webp，如果报错请看下方说明
            doc.saveAs(saveFile, webpSaveOptions, true, Extension.LOWERCASE);
            convertedCount++;
        } catch (e) {
            alert("保存 " + fileName + " 时出错。\n请确保你的 Photoshop 版本支持原生 WebP 导出。\n错误信息: " + e.message);
        }
        
        // 关闭当前文档，不保存对原图的修改
        doc.close(SaveOptions.DONOTSAVECHANGES);
    }
    
    // 脚本运行结束提示
    alert("转换完成！共成功转换了 " + convertedCount + " 张图片。");
} else {
    alert("操作已取消。");
}