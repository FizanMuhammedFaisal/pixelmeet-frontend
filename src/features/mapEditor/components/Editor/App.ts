import { Application } from 'pixi.js'
import { Viewport } from 'pixi-viewport'
import type { ThemeType } from '../../types/types'
import { WORLD_HEIGHT, WORLD_WIDTH } from '../../types/config'
import type { MapWithManifest } from '@/shared/types'
import { initDevtools } from '@pixi/devtools'

export class App {
   protected app: Application = new Application()
   protected isInitialized: boolean = false
   protected backgroundColor: string = '#000000'
   public accentColor: string = '#E5BEB0'
   protected resolvedDark: string = '#E5BEB0'
   protected resolvedLight: string = '#573022'
   protected themeMode: ThemeType = 'dark'
   public viewport!: Viewport
   public mapData: MapWithManifest

   public async init(theme: ThemeType) {
      const container = document.getElementById('map-editor')
      if (!container) {
         throw new Error('Map editor now found')
      }

      this.themeMode = theme
      this.backgroundColor = this.themeMode == 'dark' ? '#000000' : '#ffffff'
      this.resolvedDark =
         getComputedStyle(document.documentElement)
            .getPropertyValue('--editor-select-dark')
            .trim() ?? '#E5BEB0'

      this.resolvedLight =
         getComputedStyle(document.documentElement)
            .getPropertyValue('--editor-select-light')
            .trim() ?? '#573022'
      this.accentColor = this.themeMode == 'dark' ? this.resolvedDark : this.resolvedLight
      await this.app.init({
         antialias: false, // Disable for pixel art - sharper tiles, better perf
         resizeTo: container,
         backgroundColor: this.backgroundColor,
         roundPixels: true, // Keeps pixels crisp for tile-based editor
         powerPreference: 'high-performance', // Request dedicated GPU
         // resolution: window.devicePixelRatio || 1,
      })
      const app = this.app
      initDevtools({ app })
      this.isInitialized = true

      const viewport = new Viewport({
         worldWidth: WORLD_WIDTH,
         worldHeight: WORLD_HEIGHT,
         screenWidth: window.innerWidth,
         screenHeight: window.innerHeight,
         events: this.app.renderer.events,
         disableOnContextMenu: true,
         passiveWheel: false, // Prevents page scroll during zoom
         ticker: this.app.ticker, // Use shared ticker for performance
      })
         .drag()
         .pinch({ percent: 1 })
         .wheel({ smooth: 5 })
         .decelerate({
            friction: 0.92,     // Quick slowdown
            minSpeed: 3,        // Higher value = stops sooner (prevents swimming)
         })
         .clampZoom({
            minScale: 0.45,
            maxScale: 16,
         })


      this.viewport = viewport
      this.app.stage.addChild(viewport)
      const onResize = () => {
         this.app.renderer.resize(window.innerWidth, window.innerHeight)
         viewport.resize(window.innerWidth, window.innerHeight)
      }
      window.addEventListener('resize', onResize)
   }
   public getApp() {
      return this.app
   }
   constructor(map: MapWithManifest) {
      this.mapData = map
   }
}
