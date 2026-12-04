import { Config } from '@remotion/cli/config';

Config.setVideoImageFormat('jpeg');
Config.setOverwriteOutput(true);
// WebGL para as camadas @remotion/three (Three.js) em render headless
Config.setChromiumOpenGlRenderer('angle');
