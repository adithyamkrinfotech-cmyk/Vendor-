const reactNativePreset = require('@react-native/jest-preset');

module.exports = {
  ...reactNativePreset,
  transform: {
    ...reactNativePreset.transform,
    '^.+\\.(js|jsx|ts|tsx)$': require.resolve('babel-jest'),
  },
};
