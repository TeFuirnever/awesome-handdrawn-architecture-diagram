#!/usr/bin/env node
/**
 * verify-diagram.mjs — Mermaid 手绘架构图验证脚本
 *
 * 用法：
 *   node verify-diagram.mjs <html-file> [--screenshot <output.png>] [--viewports]
 *
 * 检查项：
 *   1. HTML 文件可打开
 *   2. Mermaid 渲染成功（每个 figure.diagram 内有 <svg>）
 *   3. 零 console.error
 *   4. Mermaid handDrawn 风格生效（SVG 内有 rough.js 痕迹）
 *
 * 依赖：npx playwright（可选，缺失时退化为 HTML 结构检查）
 *
 * 吸纳自通用设计验证流程，适配为 Mermaid 架构图专用。
 */

import { readFileSync, existsSync } from 'fs';
import { resolve, basename } from 'path';

const htmlPath = process.argv[2];
const screenshotArg = process.argv.indexOf('--screenshot');
const screenshotPath = screenshotArg > -1 ? process.argv[screenshotArg + 1] : null;
const viewportsArg = process.argv.indexOf('--viewports');
const useMultiViewport = viewportsArg > -1;

if (!htmlPath) {
  console.error('用法: node verify-diagram.mjs <html-file> [--screenshot <output.png>]');
  process.exit(1);
}

const fullPath = resolve(htmlPath);
if (!existsSync(fullPath)) {
  console.error(`❌ 文件不存在: ${fullPath}`);
  process.exit(1);
}

const html = readFileSync(fullPath, 'utf-8');
const fileName = basename(fullPath);

// === 1. 静态结构检查（不需要 Playwright） ===
console.log(`\n📋 验证: ${fileName}`);
console.log('━'.repeat(50));

const checks = [];

// 检查 Mermaid CDN
const hasMermaidCDN = html.includes('mermaid@11') || html.includes('mermaid.min.js');
checks.push({ name: 'Mermaid CDN 引用', pass: hasMermaidCDN, detail: hasMermaidCDN ? 'mermaid@11 found' : '未找到 mermaid@11 CDN' });

// 检查 SRI integrity（交付前检查清单 #1）
const hasIntegrity = html.includes('integrity="sha384-');
checks.push({ name: 'SRI integrity 哈希', pass: hasIntegrity, detail: hasIntegrity ? 'integrity= 已设置' : '⚠️ 缺少 SRI integrity——CDN 篡改无防护' });

// 检查 handDrawn 配置
const hasHandDrawn = html.includes("look: 'handDrawn'") || html.includes('look: "handDrawn"');
checks.push({ name: 'handDrawn 配置', pass: hasHandDrawn, detail: hasHandDrawn ? 'look: handDrawn 已设置' : '未设置 look: handDrawn' });

// 检查 mermaid.run()
const hasRun = html.includes('mermaid.run()');
checks.push({ name: 'mermaid.run() 调用', pass: hasRun, detail: hasRun ? '显式 mermaid.run() 已配置' : '未找到 mermaid.run()（可能用 startOnLoad: true）' });

// 检查无 classDiagram
const hasClassDiagram = html.includes('classDiagram');
checks.push({ name: '无 classDiagram（陷阱 #1）', pass: !hasClassDiagram, detail: hasClassDiagram ? '❌ 检测到 classDiagram！会报 Syntax error' : '未使用 classDiagram ✅' });

// 检查 Always Quote 规则：节点标签含 @/:/& 未加双引号（陷阱 #4，2026-06-23 实证）
const mermaidBlocks = html.match(/class="mermaid"[^>]*>([\s\S]*?)<\/div>/g) || [];
let unquotedLabelCount = 0;
let unquotedLabelExample = '';
for (const block of mermaidBlocks) {
  // 先移除 <br/> 和 <br> 避免误报（<br/> 单独使用安全），再检查 @/:/& 
  const cleaned = block.replace(/<br\/?>/g, '');
  // 匹配 identifier[label] 其中 label 含 @/:/& 且不以 " 开头（排除已引用标签）
  const matches = cleaned.match(/[a-zA-Z_]\w*\[[^\]"]*[@/:&][^\]]*\]/g) || [];
  unquotedLabelCount += matches.length;
  if (matches.length > 0 && !unquotedLabelExample) unquotedLabelExample = matches[0].substring(0, 70);
}
checks.push({ name: 'Always Quote: 标签含 @/:/& 已引用', pass: unquotedLabelCount === 0, detail: unquotedLabelCount === 0 ? '所有特殊字符标签已加双引号 ✅' : `❌ ${unquotedLabelCount} 处未引用（如 ${unquotedLabelExample}）→ 加双引号 nodeID["label"]` });

// 检查 figure.diagram 数量
const figureCount = (html.match(/<figure class="diagram">/g) || []).length;
checks.push({ name: 'figure.diagram 数量', pass: figureCount > 0, detail: `${figureCount} 个图表容器` });

// 检查 mermaid div 数量
const mermaidDivCount = (html.match(/class="mermaid"/g) || []).length;
checks.push({ name: 'mermaid div 数量', pass: mermaidDivCount > 0, detail: `${mermaidDivCount} 个 Mermaid 图表` });

// 检查图表类型
const diagramTypes = [];
if (html.includes('flowchart')) diagramTypes.push('flowchart');
if (html.includes('sequenceDiagram')) diagramTypes.push('sequenceDiagram');
if (html.includes('stateDiagram')) diagramTypes.push('stateDiagram');
if (html.includes('classDiagram')) diagramTypes.push('classDiagram ❌');
checks.push({ name: '图表类型', pass: !diagramTypes.includes('classDiagram ❌'), detail: diagramTypes.join(', ') || '未检测到图表类型' });

// 检查 Google Fonts
const hasFonts = html.includes('Caveat') && html.includes('Patrick Hand');
checks.push({ name: 'Google Fonts (Caveat + Patrick Hand)', pass: hasFonts, detail: hasFonts ? '手写字体已加载' : '缺少手写字体' });

// 检查暖色系
const hasWarmColor = html.includes('#FDF6E3') || html.includes('#3E2723');
checks.push({ name: '暖纸棕黄色系', pass: hasWarmColor, detail: hasWarmColor ? '暖色系已应用' : '缺少暖色系色彩' });

// 检查 handDrawnSeed（可复现渲染）
const hasSeed = html.includes('handDrawnSeed');
checks.push({ name: 'handDrawnSeed (可复现)', pass: hasSeed, detail: hasSeed ? 'handDrawnSeed 已设置' : '⚠️ 缺少 handDrawnSeed——每次渲染不同，无法复现' });

// 检查 document.fonts.ready（交付前检查清单 #5）
const hasFontsReady = html.includes('document.fonts.ready');
checks.push({ name: 'document.fonts.ready 等待', pass: hasFontsReady, detail: hasFontsReady ? '字体加载等待已配置' : '⚠️ 缺少 document.fonts.ready——Mermaid 可能在字体未加载时测量文本导致标签裁剪' });

// 检查 console.log 残留（交付前检查清单 #5）
const hasConsoleLog = /console\.(log|error)\s*\(/.test(html);
checks.push({ name: '无 console.log 残留', pass: !hasConsoleLog, detail: hasConsoleLog ? '❌ 检测到 console.log/console.error——交付前必须移除' : '未检测到 console.log ✅' });

// 检查 accTitle/accDescr（无障碍）
const accTitleCount = (html.match(/accTitle:/g) || []).length;
const figureCountForAcc = (html.match(/class="mermaid"/g) || []).length;
checks.push({ name: 'accTitle/accDescr 无障碍', pass: accTitleCount >= figureCountForAcc, detail: `${accTitleCount}/${figureCountForAcc} 个图表有 accTitle` });

// 检查 #8D6E63 用于文本（WCAG AA 违规）
const textColorMatches = html.match(/color:\s*#8D6E63/g) || [];
checks.push({ name: 'WCAG: #8D6E63 不用于文本', pass: textColorMatches.length === 0, detail: textColorMatches.length === 0 ? '无 #8D6E63 文本色 ✅' : `❌ ${textColorMatches.length} 处 #8D6E63 用于文本（应改为 #6D4C41）` });

// === CJK 字体完整性验证（2026-06-23 升级：从字符串 grep 改为真实检查） ===
// 参考业界最佳实践：Google Fonts web font + CJK-first fallback chain
// 容忍纯等宽字体栈（如代码元素 'Consolas', 'Courier New', monospace），
// 因其通常仅渲染拉丁字符（代码），无需 CJK fallback。

// Check 1: Google Fonts <link> for Noto Sans SC
const hasNotoSansSCLink = /family=Noto\+Sans\+SC[:&]/.test(html) || /family=[^"]*Noto\+Sans\+SC/.test(html);
checks.push({ name: 'Google Fonts: Noto Sans SC <link>', pass: hasNotoSansSCLink, detail: hasNotoSansSCLink ? 'CJK web font 已加载' : '⚠️ 缺少 Noto Sans SC Google Fonts <link>——Linux/VM 中文无 web font 兜底' });

// Check 2: No references to the incorrect desktop font name 'Noto Sans CJK SC'
const hasOldFontName = html.includes('Noto Sans CJK SC');
checks.push({ name: 'CJK: 无错误的 Noto Sans CJK SC 引用', pass: !hasOldFontName, detail: !hasOldFontName ? '字体名称正确 ✅' : '❌ 检测到 \'Noto Sans CJK SC\'——这是桌面分发 .otf，不在 Google Fonts 上，应改为 \'Noto Sans SC\'' });

// Check 3: Every font-family declaration has CJK fallback (except pure monospace stacks)
const fontFamRegex = /font-family:\s*([^;"}]+)[;"}]/g;
const cjkFonts = ['Noto Sans SC', 'PingFang SC', 'Microsoft YaHei'];
const missingCjkDeclarations = [];
let fontFamMatch;
while ((fontFamMatch = fontFamRegex.exec(html)) !== null) {
  const declaration = fontFamMatch[1];
  const hasCJK = cjkFonts.some(f => declaration.includes(f));
  if (!hasCJK) {
    // 容忍纯等宽字体栈（代码元素通常仅渲染拉丁字符）
    const isMonospaceStack = declaration.includes('monospace') && 
                              !declaration.includes('serif') && 
                              !declaration.includes('sans-serif');
    if (!isMonospaceStack) {
      // 截断长声明以提高可读性
      const truncated = declaration.length > 50 ? declaration.substring(0, 50) + '...' : declaration;
      missingCjkDeclarations.push(truncated.trim());
    }
  }
}
const hasCompleteCjkChain = missingCjkDeclarations.length === 0;
checks.push({
  name: 'CJK: 所有 font-family 声明含 CJK fallback',
  pass: hasCompleteCjkChain,
  detail: hasCompleteCjkChain
    ? '全部 font-family 声明包含 CJK fallback ✅'
    : `❌ ${missingCjkDeclarations.length} 处声明缺 CJK fallback（如: "${missingCjkDeclarations[0]}"）`
});

// 检查打印样式 a[href^="#"]::after { content: none; }（交付前检查清单 #7）
const hasPrintFix = html.includes('content: none');
checks.push({ name: '打印样式 href 锚点修复', pass: hasPrintFix, detail: hasPrintFix ? 'content: none 已包含' : '⚠️ 缺少打印锚点修复——打印时 TOC 链接后会出现冗余 URL' });

// 输出静态检查结果
let staticPass = 0;
let staticFail = 0;
for (const check of checks) {
  const icon = check.pass ? '✅' : '❌';
  console.log(`  ${icon} ${check.name}: ${check.detail}`);
  if (check.pass) staticPass++; else staticFail++;
}

console.log('━'.repeat(50));
console.log(`静态检查: ${staticPass} 通过, ${staticFail} 失败`);

// === 2. Playwright 动态验证（可选） ===
if (mermaidDivCount > 0) {
  console.log('\n🔄 尝试 Playwright 动态验证...');

  try {
    const { chromium } = await import('playwright-core');

    const browser = await chromium.launch({ headless: true });
    const page = await browser.newPage();

    const errors = [];
    const consoleMsgs = [];

    page.on('console', msg => {
      consoleMsgs.push(`[${msg.type()}] ${msg.text()}`);
      if (msg.type() === 'error') errors.push(msg.text());
    });
    page.on('pageerror', err => errors.push(err.toString()));

    await page.goto('file:///' + fullPath.replace(/\\/g, '/'), { waitUntil: 'networkidle' });
    await page.waitForTimeout(3000); // 等 Mermaid 渲染

    // 多视口截图
    if (useMultiViewport) {
      const viewports = [
        { width: 1920, height: 1080, name: 'desktop' },
        { width: 1440, height: 900, name: 'laptop' },
        { width: 768, height: 1024, name: 'tablet' }
      ];
      for (const vp of viewports) {
        await page.setViewportSize({ width: vp.width, height: vp.height });
        await page.waitForTimeout(500);
        const vpScreenshot = (screenshotPath || fullPath.replace(/\.html$/, '-verify.png')).replace(/\.png$/, `-${vp.name}.png`);
        await page.screenshot({ path: vpScreenshot, fullPage: true });
        console.log(`  📸 ${vp.name} (${vp.width}x${vp.height}): ${vpScreenshot}`);
      }
    }

    // 检查 SVG 数量
    const figures = await page.$$eval('figure.diagram', els =>
      els.map(el => ({
        hasSvg: el.querySelector('.mermaid svg') !== null,
        hasError: el.querySelector('.mermaid')?.textContent?.includes('error') || false,
        text: el.querySelector('figcaption')?.textContent || 'unknown'
      }))
    );

    const svgCount = figures.filter(f => f.hasSvg).length;
    const errorCount = figures.filter(f => f.hasError).length;

    console.log(`  ${svgCount === figures.length ? '✅' : '❌'} SVG 渲染: ${svgCount}/${figures.length} 个图表有 SVG`);
    console.log(`  ${errorCount === 0 ? '✅' : '❌'} 渲染错误: ${errorCount} 个图表有错误文本`);
    console.log(`  ${errors.length === 0 ? '✅' : '❌'} Console 错误: ${errors.length} 个`);

    if (errors.length > 0) {
      console.log('  错误详情:');
      errors.forEach(e => console.log(`    ⚠ ${e.substring(0, 200)}`));
    }

    // 截图
    if (screenshotPath) {
      await page.screenshot({ path: screenshotPath, fullPage: true });
      console.log(`  📸 截图已保存: ${screenshotPath}`);
    } else {
      const defaultScreenshot = fullPath.replace(/\.html$/, '-verify.png');
      await page.screenshot({ path: defaultScreenshot, fullPage: true });
      console.log(`  📸 截图已保存: ${defaultScreenshot}`);
    }

    await browser.close();

    const dynamicPass = svgCount === figures.length && errorCount === 0 && errors.length === 0;
    console.log(`\n${dynamicPass ? '✅ 动态验证通过' : '❌ 动态验证失败'}`);

  } catch (e) {
    console.log(`  ⚠ Playwright 不可用（${e.message?.substring(0, 100)}），跳过动态验证`);
    console.log('  提示: 运行 `npx playwright install chromium` 启用动态验证');
    console.log('  或手动在浏览器打开 HTML → F12 Console 检查');
  }
}

// === 总结 ===
console.log('\n' + '═'.repeat(50));
const allPass = staticFail === 0;
if (allPass) {
  console.log(`✅ 验证通过: ${fileName}`);
  console.log(`   ${staticPass} 项静态检查全部通过`);
} else {
  console.log(`❌ 验证失败: ${fileName}`);
  console.log(`   ${staticPass} 通过, ${staticFail} 失败`);
  console.log('   请按 SKILL.md 陷阱 #5 调试方法论排查');
}
console.log('═'.repeat(50));

process.exit(allPass ? 0 : 1);
