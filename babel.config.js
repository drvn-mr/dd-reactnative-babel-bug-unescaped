module.exports = {
  presets: ['@babel/preset-typescript', 'module:@react-native/babel-preset'],
  plugins: [
    ['@datadog/mobile-react-native-babel-plugin', {
      components: { useContent: true },
    }],

    // Must be last, see library documentation
    'react-native-reanimated/plugin',
  ],
};
