const {getDefaultConfig, mergeConfig} = require('@react-native/metro-config');

const defaultConfig = getDefaultConfig(__dirname);

const config = {
  resolver: {
    blockList: [
      /android[\/\\]app[\/\\]\.cxx[\/\\].*/,
      /android[\/\\]build[\/\\].*/,
    ],
  },
  watchFolders: [],
};

module.exports = mergeConfig(defaultConfig, config);