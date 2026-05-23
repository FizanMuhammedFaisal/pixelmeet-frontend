# Map Editor Performance Optimization Report

## Executive Summary

After deep research on PixiJS tilemap performance, I found **15 optimization techniques**. Here's what was missed and the priority order for implementation.

---

## 🔴 CRITICAL - Major Performance Wins

### 1. `@pixi/tilemap` Package (MISSED!)

**What**: Official PixiJS tilemap package optimized for rectangular tiles
**Why**: Specifically designed for high-performance tile rendering, batches tiles into single draw calls
**Impact**: Could reduce draw calls from 20,000+ to ~10

```bash
npm install @pixi/tilemap
```

```typescript
import { CompositeTilemap } from "@pixi/tilemap";

const tilemap = new CompositeTilemap();
tilemap.tile(texture, x, y); // Much faster than individual sprites
```

> [!IMPORTANT]
> This is the single biggest optimization available. The package handles batching, culling, and GPU optimization automatically.

---

### 2. `cacheAsBitmap` for Inactive Layers (YOUR IDEA!)

**What**: Render layer to single texture when not editing
**Why**: Reduces 20,000 sprites → 1 texture per inactive layer
**Impact**: 10x fewer draw calls for multi-layer maps

```typescript
// When switching away from layer
container.cacheAsBitmap = true;

// When editing layer
container.cacheAsBitmap = false;
```

---

### 3. Texture Caching (PARTIALLY MENTIONED)

**What**: Reuse Texture objects instead of creating new ones per tile
**Why**: Avoids GC pressure and GPU texture uploads
**Impact**: Eliminates texture thrashing during editing

```typescript
// Create cache
const textureCache = new Map<string, Texture>()

// Reuse instead of creating new
const key = `${image}:${x}:${y}`
if (!textureCache.has(key)) {
  textureCache.set(key, new Texture({...}))
}
return textureCache.get(key)
```

---

## 🟠 HIGH - Significant Improvements

### 4. ParticleContainer for Background Tiles

**What**: Use `ParticleContainer` instead of regular `Container` for static tiles
**Why**: 10x faster rendering for non-interactive sprites
**Limitation**: No filters/masks, basic transforms only

```typescript
import { ParticleContainer } from "pixi.js";

const backgroundLayer = new ParticleContainer(20000, {
  position: true,
  tint: true,
});
```

---

### 5. Pre-render Static Elements to RenderTexture

**What**: Render complex elements to a single texture once
**Why**: Static elements don't need to be redrawn every frame

```typescript
const renderTexture = PIXI.RenderTexture.create({ width, height });
renderer.render(complexContainer, { renderTexture });
const cachedSprite = new Sprite(renderTexture);
```

---

### 6. Viewport Culling Updates

**What**: Update `cullArea` when viewport moves
**Why**: Current implementation sets `cullArea` once at layer creation
**Fix**: Update on viewport movement

```typescript
viewport.on("moved", () => {
  layerContainers.forEach((container) => {
    container.cullArea = viewport.getVisibleBounds();
  });
});
```

---

## 🟡 MEDIUM - Nice-to-Have

### 7. Texture Atlas / Spritesheets

**What**: Pack all tileset images into a single texture atlas
**Why**: Enables maximum sprite batching (up to 16 textures per batch)
**Impact**: Fewer state changes between draws

---

### 8. Draw Order Optimization

**What**: Group sprites by texture before adding to container
**Why**: `sprite/sprite/graphic/graphic` is faster than `sprite/graphic/sprite/graphic`

---

### 9. Avoid Modifying Graphics Every Frame

**What**: Don't recreate selection rectangle graphics every mouse move
**Why**: Graphics modifications are expensive
**Current Issue**: Selection graphic is cleared and redrawn on every move

---

### 10. TilingSprite for Grid

**What**: Already using for grid lines ✅
**Status**: Correctly implemented

---

## 🟢 LOW - Minor Polish

### 11. Remove Debug Console Logs

### 12. Clean Up Unused Variables

### 13. WebGL Context Loss Handling

---

## ✅ Already Implemented

| Optimization                          | Status  |
| ------------------------------------- | ------- |
| Parallel asset loading                | ✅ Done |
| Throttled coordinate updates          | ✅ Done |
| Viewport settings tuned               | ✅ Done |
| `cullable: true` on containers        | ✅ Done |
| `eventMode: 'none'` on sprites        | ✅ Done |
| `antialias: false`                    | ✅ Done |
| `roundPixels: true`                   | ✅ Done |
| `powerPreference: 'high-performance'` | ✅ Done |

---

## Recommended Implementation Order

1. **cacheAsBitmap** for inactive layers (Quick - 1 hour)
2. **Texture caching** for tile placement (Medium - 2 hours)
3. **@pixi/tilemap** migration (Large - 4-8 hours, breaking change)
4. **ParticleContainer** for read-only layers (Medium - 2 hours)

---

## Questions for You

1. **@pixi/tilemap**: This would require refactoring how tiles are stored/rendered. Worth it?
2. **cacheAsBitmap**: Should I implement this now?
3. **Texture caching**: Want me to create the TextureCache utility?
