/*
 * 星创学社前端运行配置
 *
 * 以后切换服务器、迁移公网入口、改接口版本，只改这一个文件。
 * 页面里不要再写死 API 地址。
 *
 * API_BASE：当前服务器公网根地址。必须是 https://，不要带结尾斜杠。
 * API_VERSION：接口契约版本，用于和 docs/api-reference.md 对照。
 */
window.XC_CONFIG = Object.freeze({
  API_BASE: 'https://goals-audience-approve-greensboro.trycloudflare.com',
  API_VERSION: 'v1',
  CLIENT_NAME: 'xingchuang-web',
  CLIENT_MODE: 'native'
});
