const webpack = require('webpack');

module.exports = (config) => {
  config.set({
    frameworks: ['jasmine', 'webpack'],
    files: [{ pattern: 'tests/index.js', watched: false }],
    preprocessors: { 'tests/index.js': ['webpack'] },
    webpack: {
      mode: 'development',
      devtool: 'inline-source-map',
      resolve: { extensions: ['.js', '.jsx'], fullySpecified: false },
      module: {
        rules: [{
          test: /\.jsx?$/,
          exclude: /node_modules/,
          resolve: { fullySpecified: false },
          use: {
            loader: 'babel-loader',
            options: {
              babelrc: false,
              presets: [
                ['@babel/preset-env', { targets: { chrome: '110' } }],
                ['@babel/preset-react', { runtime: 'automatic' }]
              ],
              plugins: [['babel-plugin-istanbul', { exclude: ['tests/**'] }]]
            }
          }
        }]
      },
      plugins: [new webpack.DefinePlugin({ 'import.meta.env.VITE_API_URL': JSON.stringify('') })]
    },
    reporters: ['progress', 'coverage'],
    coverageReporter: {
      dir: 'coverage',
      reporters: [{ type: 'html', subdir: 'html' }, { type: 'text' }, { type: 'text-summary' }]
    },
    browsers: ['ChromeHeadless'],
    customLaunchers: { CI: { base: 'ChromeHeadless', flags: ['--no-sandbox'] } }
  });
};
