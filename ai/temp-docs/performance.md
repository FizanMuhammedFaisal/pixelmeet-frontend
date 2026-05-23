# Map Editor Performance Optimization Guide

> **Last Updated:** January 22, 2026

## Overview

This document covers performance optimization techniques for the PixiJS-based map editor. The editor renders up to 20,000 tiles (200×100 grid) per layer.

---

## Current Map Size

```
WORLD_WIDTH  = 200 tiles × 32px = 6,400 pixels
WORLD_HEIGHT = 100 tiles × 32px = 3,200 pixels
```

> [!NOTE]
> The map exceeds 4096×4096 pixels in width, which limits some GPU caching techniques.

---

## Implemented Optimizations

| Optimization                          | File                       | Impact                             |
| ------------------------------------- | -------------------------- | ---------------------------------- |
| Parallel asset loading                | `deserializeJson.ts`       | 30-50% faster map load             |
| Throttled coordinate updates (60fps)  | `Editor.ts`, `throttle.ts` | Reduces state updates              |
| Viewport decelerate tuning            | `App.ts`                   | Eliminates "swimming" textures     |
| `antialias: false`                    | `App.ts`                   | Sharper pixel art, better GPU perf |
| `roundPixels: true`                   | `App.ts`                   | Crisp tile rendering               |
| `powerPreference: 'high-performance'` | `App.ts`                   | Uses dedicated GPU                 |
| `cullable: true` on containers        | `Editor.ts`                | Only renders visible tiles         |
| `eventMode: 'none'` on sprites        | `deserializeJson.ts`       | No event overhead                  |

---

## Viewport Configuration

```typescript
const viewport = new Viewport({
   worldWidth: WORLD_WIDTH,
   worldHeight: WORLD_HEIGHT,
   screenWidth: window.innerWidth,
   screenHeight: window.innerHeight,
   events: this.app.renderer.events,
   disableOnContextMenu: true,
   passiveWheel: false,
   ticker: this.app.ticker,
})
   .drag()
   .pinch({ percent: 1 })
   .wheel({ smooth: 5 })
   .decelerate({
      friction: 0.92,
      minSpeed: 3, // Prevents texture swimming
   })
   .clampZoom({
      minScale: 0.45,
      maxScale: 16,
   })
```

---

## Potential Future Optimizations

### 1. Texture Caching

Cache tile textures to prevent creating new `Texture` objects on every tile placement.

### 2. `cacheAsBitmap` for Layers

Convert inactive layers to single textures. **Limitation**: Requires chunking for maps larger than 4096×4096 pixels.

### 3. ParticleContainer

Use for read-only background layers (10x faster, but limited features).

### 4. @pixi/tilemap Package

Specialized tilemap renderer with automatic batching. Consider for major refactors.

---

## References

- [PixiJS Performance Tips](https://pixijs.com/guides/advanced/performance-tips)
- [pixi-viewport Documentation](https://viewport.pixijs.io/jsdoc/)
- [Viewport GitHub](https://github.com/pixijs-userland/pixi-viewport)
