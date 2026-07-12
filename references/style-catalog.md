# Architecture Diagram Style Catalog
> 5 style DNAs for Mermaid + 4+1 architecture diagrams. Adapted from huashu-design pattern.

## Temperature System
| Temp | Styles | When |
|---|---|---|
| 大胆 Bold | Warm Paper HandDrawn | Default, architecture reviews, onboarding |
| 中性 Neutral | Blueprint Technical, Whiteboard Workshop | Technical docs, collaborative sessions |
| 安静 Quiet | Notebook Field, Classic Fallback | Personal notes, accessibility-sensitive |

**Forced diversity:** When generating 3 variations, ≥1 must differ in temperature from default.

---

## 1. Warm Paper HandDrawn (Default) — Fidelity 98%
**Visual DNA:** bg `#FDF6E3` / text `#3E2723` / accent `#8D6E63` / border `#BCAAA4` / display `Caveat` / body `Patrick Hand` / mono `Kalam`

```javascript
mermaid.initialize({ startOnLoad:false, theme:'base', look:'handDrawn', handDrawnSeed:42,
  themeVariables:{ primaryColor:'#FFF8E1', primaryTextColor:'#3E2723',
    primaryBorderColor:'#795548', lineColor:'#8D6E63',
    secondaryColor:'#FFFDE7', tertiaryColor:'#FDF6E3',
    fontFamily:'"Patrick Hand","Kalam","PingFang SC","Noto Sans SC","Microsoft YaHei",sans-serif',
    fontSize:'15px' },
  flowchart:{ curve:'basis', padding:20 } });
```

```css
:root{ --bg-page:#FDF6E3; --bg-card:#FFFDE7; --bg-note:#FFF9C4;
  --text-primary:#3E2723; --text-secondary:#5D4037; --text-muted:#8D6E63;
  --border-default:#BCAAA4; --border-accent:#8D6E63; --accent-link:#8D6E63; }
```

**Fidelity 98%:** Mermaid rough.js + handwritten fonts match the paper metaphor almost perfectly. Micro-gap: SVG strokes can't replicate real ink bleed on paper.

**Use when:** Architecture reviews · Onboarding docs · Team presentations where warmth and approachability matter.
**Skip when:** Accessibility audits (contrast borderline on accent combos) · Formal regulatory docs.
**Cross-tweak:** Template default. `handDrawnSeed` shifts randomness only, not color. No classDiagram in v11.15 — use flowchart.

---

## 2. Blueprint Technical — Fidelity 85%
**Visual DNA:** bg `#1A237E`+grid / text `#E0E1DD` / accent `#778DA9` / border `#415A77` / display `JetBrains Mono` / body `Inter` / mono `JetBrains Mono`

```javascript
mermaid.initialize({ startOnLoad:false, theme:'base', look:'handDrawn', handDrawnSeed:12,
  themeVariables:{ primaryColor:'#283593', primaryTextColor:'#E0E1DD',
    primaryBorderColor:'#415A77', lineColor:'#778DA9',
    secondaryColor:'#1A237E', tertiaryColor:'#283593',
    fontFamily:'"Inter","JetBrains Mono","Noto Sans SC",sans-serif',
    fontSize:'13px' },
  flowchart:{ curve:'basis', padding:16 } });
```

```css
:root{ --bg-page:#1A237E; --bg-card:#283593; --bg-note:#303F9F;
  --text-primary:#E0E1DD; --text-secondary:#A2AEBB; --text-muted:#778DA9;
  --border-default:#415A77; --border-accent:#778DA9; --accent-link:#64B5F6;
  --bg-grid:repeating-linear-gradient(0deg,transparent,transparent 19px,#28359340 19px,#28359340 20px),
            repeating-linear-gradient(90deg,transparent,transparent 19px,#28359340 19px,#28359340 20px); }
```

**Fidelity 85%:** Grid + navy creates strong blueprint feel, but rough.js strokes were designed for light backgrounds. Dark mode forces thicker borders for legibility.

**Use when:** Deployment diagrams · Infrastructure docs · Technical audiences who associate blueprints with engineering rigor.
**Skip when:** Print/PDF export (dark bg wastes ink) · Users with photophobia/screen sensitivity.
**Cross-tweak:** Forces `padding:16` for tighter grid. Grid via `background-image:var(--bg-grid)` on body. Fonts: `JetBrains+Mono:wght@400;700&family=Inter:wght@400;600`. Seed 12 → more angular strokes.

---

## 3. Whiteboard Workshop — Fidelity 90%
**Visual DNA:** bg `#FFFFFF` / text `#212121` / accent `#1565C0` / border `#BDBDBD` / display `Kalam` / body `Patrick Hand` / mono `Kalam` · Post-it: yellow `#FFF9C4`, green `#B2F2BB`, orange `#FFD8A8`

```javascript
mermaid.initialize({ startOnLoad:false, theme:'base', look:'handDrawn', handDrawnSeed:99,
  themeVariables:{ primaryColor:'#FFF9C4', primaryTextColor:'#212121',
    primaryBorderColor:'#BDBDBD', lineColor:'#424242',
    secondaryColor:'#B2F2BB', tertiaryColor:'#FFD8A8',
    fontFamily:'"Patrick Hand","Kalam","PingFang SC","Noto Sans SC","Microsoft YaHei",sans-serif',
    fontSize:'16px' },
  flowchart:{ curve:'basis', padding:24 } });
```

```css
:root{ --bg-page:#FFFFFF; --bg-card:#FFF9C4; --bg-note:#B2F2BB;
  --text-primary:#212121; --text-secondary:#424242; --text-muted:#757575;
  --border-default:#BDBDBD; --border-accent:#1565C0; --accent-link:#1565C0;
  --postit-yellow:#FFF9C4; --postit-green:#B2F2BB; --postit-orange:#FFD8A8; }
```

**Fidelity 90%:** Post-it subgraph colors + thick dry-erase strokes at `handDrawnSeed:99` (max wobble) convincing. Minor gap: real whiteboards have ghost marks that SVG can't easily simulate.

**Use when:** Brainstorming sessions · Early-stage architecture exploration · Collaborative workshops where imperfection signals "work in progress."
**Skip when:** Final deliverables · Executive presentations where polish matters.
**Cross-tweak:** `handDrawnSeed:99` = maximum stroke randomness. Post-it vars are skill-only (not Mermaid-consumed). `padding:24` → loose spacing mimicking whiteboard sprawl.

---

## 4. Notebook Field — Fidelity 80%
**Visual DNA:** bg `#F5F0E8` / text `#4A4A4A` / accent `#C62828` (margin red) / border `#D7CCC8` / display `Kalam` / body `Patrick Hand` / mono `Kalam`

```javascript
mermaid.initialize({ startOnLoad:false, theme:'base', look:'handDrawn', handDrawnSeed:27,
  themeVariables:{ primaryColor:'#F5F0E8', primaryTextColor:'#4A4A4A',
    primaryBorderColor:'#D7CCC8', lineColor:'#8D6E63',
    secondaryColor:'#EDE7DB', tertiaryColor:'#F5F0E8',
    fontFamily:'"Patrick Hand","Kalam","PingFang SC","Noto Sans SC","Microsoft YaHei",sans-serif',
    fontSize:'14px' },
  flowchart:{ curve:'basis', padding:18 } });
```

```css
:root{ --bg-page:#F5F0E8; --bg-card:#EDE7DB; --bg-note:#FFF8E1;
  --text-primary:#4A4A4A; --text-secondary:#616161; --text-muted:#9E9E9E;
  --border-default:#D7CCC8; --border-accent:#C62828; --accent-link:#8D6E63;
  --ruled-lines:repeating-linear-gradient(transparent,transparent 27px,#D7CCC880 27px,#D7CCC880 28px);
  --margin-line:#C6282860; }
```
**Fidelity 80%:** Ruled lines + red margin create strong notebook feel, but Mermaid diagrams sit "on top" of lines rather than "drawn between" them. The illusion breaks slightly at diagram edges.

**Use when:** Developer journals · Informal documentation · Personal architecture sketches, "notes to self" style docs.
**Skip when:** Formal architecture decision records · Client-facing deliverables.
**Cross-tweak:** Ruled lines via `background-image:var(--ruled-lines)` on `.diagram-section`. Red margin: `::before` pseudo at `margin-left:72px;width:1px;background:var(--margin-line)`. Line spacing 28px ≈ college-ruled paper.

---

## 5. Classic Fallback — Fidelity 100%
**Visual DNA:** bg `#FFFFFF` / text `#1F2937` / accent `#3B82F6` / border `#D1D5DB` / display `Segoe UI` / body `system-ui` / mono `Cascadia Code`

```javascript
mermaid.initialize({ startOnLoad:false, theme:'base',
  themeVariables:{ primaryColor:'#EBF5FF', primaryTextColor:'#1F2937',
    primaryBorderColor:'#3B82F6', lineColor:'#6B7280',
    secondaryColor:'#F3F4F6', tertiaryColor:'#FFFFFF',
    fontFamily:'"Segoe UI",system-ui,"PingFang SC","Microsoft YaHei",sans-serif',
    fontSize:'14px' },
  flowchart:{ curve:'basis', padding:16 } });
```

```css
:root{ --bg-page:#FFFFFF; --bg-card:#F9FAFB; --bg-note:#EBF5FF;
  --text-primary:#1F2937; --text-secondary:#4B5563; --text-muted:#9CA3AF;
  --border-default:#D1D5DB; --border-accent:#3B82F6; --accent-link:#3B82F6; }
```

**Fidelity 100%:** This IS Mermaid's native rendering. No rough.js, no handwritten fonts, no simulation. Everything works exactly as Mermaid intends, including classDiagram.

**Use when:** Accessibility-sensitive contexts (WCAG AA guaranteed) · CJK-heavy content that needs CJK-first font rendering · Print/PDF · When classDiagram syntax is unavoidable.
**Skip when:** When hand-drawn aesthetic IS the goal — this removes the entire visual identity.
**Cross-tweak:** **Removes** `look` + `handDrawnSeed` entirely. No Google Fonts needed. Supports ALL diagram types incl. classDiagram. WCAG: text `#1F2937` on `#FFFFFF` = 13.5:1 (AAA), accent `#3B82F6` on `#FFFFFF` = 4.6:1 (AA).
