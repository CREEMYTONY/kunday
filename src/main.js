import { COLORS, GAME_HEIGHT, GAME_WIDTH } from './config/GameConfig.js';
import { BootScene } from './scenes/BootScene.js';
import { PreloadScene } from './scenes/PreloadScene.js';
import { MainMenuScene } from './scenes/MainMenuScene.js';
import { SettingsScene } from './scenes/SettingsScene.js';
import { CharacterCreateScene } from './scenes/CharacterCreateScene.js';
import { MarketScene } from './scenes/MarketScene.js';
import { SquareScene } from './scenes/SquareScene.js';
import { CentralStreetScene } from './scenes/CentralStreetScene.js';
import { ParkScene } from './scenes/ParkScene.js';
import { ShopInteriorScene } from './scenes/ShopInteriorScene.js';

if (typeof window.Phaser !== 'undefined') {
  const config = {
    type: Phaser.AUTO,
    parent: 'game-container',
    width: GAME_WIDTH,
    height: GAME_HEIGHT,
    backgroundColor: COLORS.BG_DARK,
    scale: {
      mode: Phaser.Scale.FIT,
      autoCenter: Phaser.Scale.CENTER_BOTH
    },
    input: {
      activePointers: 3
    },
    render: {
      antialias: true,
      roundPixels: true
    },
    scene: [
      BootScene,
      PreloadScene,
      MainMenuScene,
      SettingsScene,
      CharacterCreateScene,
      MarketScene,
      SquareScene,
      CentralStreetScene,
      ParkScene,
      ShopInteriorScene
    ]
  };

  window.addEventListener('load', () => {
    new Phaser.Game(config);
  });
}
