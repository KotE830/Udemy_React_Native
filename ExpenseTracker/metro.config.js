const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// TurboModules 관련 설정 추가
config.resolver.platforms = ['ios', 'android', 'native', 'web'];

// 캐시 무효화 설정
config.resetCache = true;

module.exports = config;
