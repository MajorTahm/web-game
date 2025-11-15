import { Application, Container } from 'pixi.js'

export interface PixiAppOptions {
  container: HTMLElement
  width: number
  height: number
  backgroundColor?: number
}

export class PixiApp {
  private app: Application
  private rootContainer: Container

  constructor(options: PixiAppOptions) {
    this.app = new Application()

    this.app.init({
      width: options.width,
      height: options.height,
      backgroundColor: options.backgroundColor ?? 0x1099bb,
      antialias: true,
    }).then(() => {
      options.container.appendChild(this.app.canvas)
      this.rootContainer = new Container()
      this.app.stage.addChild(this.rootContainer)
      this.setup()
    })
  }

  private setup(): void {
    // Game initialization logic goes here
    console.log('PixiJS application initialized')
  }

  public get stage(): Container {
    return this.rootContainer
  }

  public get application(): Application {
    return this.app
  }

  public destroy(): void {
    this.app.destroy(true, {
      children: true,
      texture: true,
      baseTexture: true,
    })
  }
}

