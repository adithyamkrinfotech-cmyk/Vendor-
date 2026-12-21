const path = require('node:path');
const reactNativePreset = require('@react-native/jest-preset');
const reactNativePresetDirectory = path.dirname(
  require.resolve('@react-native/jest-preset'),
);

module.exports = {
  ...reactNativePreset,
  transform: {
    '^.+\\.(bmp|gif|jpg|jpeg|mp4|png|psd|svg|webp)$': path.join(
      reactNativePresetDirectory,
      'jest',
      'assetFileTransformer.js',
    ),
    '^.+\\.(js|jsx)$': require.resolve('babel-jest'),
  },
};
