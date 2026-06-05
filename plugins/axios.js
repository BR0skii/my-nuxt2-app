// plugins/axios.js
export default function ({ $axios, redirect, error }) {
  // 删除了这里的 $axios.setBaseURL

  // 请求拦截器
  $axios.onRequest(config => {
    // 加上 config.baseURL 打印出完整的请求路径
    console.log('Making request to: ' + (config.baseURL || '') + config.url)
    return config
  })

  // 错误拦截器
  $axios.onError(err => {
    const code = parseInt(err.response && err.response.status)
    if (code === 404) {
      error({ statusCode: 404, message: '数据未找到' })
    }
  })
}
