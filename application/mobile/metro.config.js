const path = require('node:path')
const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config')

module.exports = mergeConfig(getDefaultConfig(__dirname), {
  watchFolders: [path.resolve(__dirname, '../../node_modules')],
  resolver: {
    resolveRequest(context, moduleName, platform) {
      // Hoisted native packages must use the mobile app's React, including the JSX runtime.
      if (moduleName === 'react' || moduleName.startsWith('react/')) {
        context = { ...context, originModulePath: path.join(__dirname, 'index.js') }
      }
      return context.resolveRequest(context, moduleName, platform)
    },
  },
})
