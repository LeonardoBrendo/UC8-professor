const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');

/**
 * Metro configuration
 * https://reactnative.dev/docs/metro
 *
 * @type {import('@react-native/metro-config').MetroConfig}
 */
const config = {
  resolver: {
    // O pacote @react-navigation/elements usa o campo "exports" do
    // package.json, o que faz o Metro resolver os assets dele (ex:
    // back-icon.png) no caminho errado e gerar "Unable to resolve module".
    // Desabilitar a resolução por "exports" evita esse problema.
    unstable_enablePackageExports: false,
  },
};

module.exports = mergeConfig(getDefaultConfig(__dirname), config);
