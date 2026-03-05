// pages/daily/index.js
const { getTodayDateString, showLoading, hideLoading, showToast, randomSelect } = require('../../utils/util')
const { dailyFortuneOperations } = require('../../utils/database')

const luckyColors = [
  { color: '#FF6B6B', name: '珊瑚红' },
  { color: '#4ECDC4', name: '青绿色' },
  { color: '#FFE66D', name: '阳光黄' },
  { color: '#95E1D3', name: '薄荷绿' },
  { color: '#F38181', name: '珊瑚粉' },
  { color: '#AA96DA', name: '薰衣草紫' },
  { color: '#FCBAD3', name: '樱花粉' },
  { color: '#A8D8EA', name: '天蓝色' },
  { color: '#FF9F43', name: '橙金色' },
  { color: '#54A0FF', name: '宝石蓝' }
]

const luckyDirections = ['东方', '南方', '西方', '北方', '东南方', '西南方', '东北方', '西北方']

const dailyQuotes = [
  '今日的每一份努力，都是明日成功的基石。',
  '相信自己，你比想象中更强大。',
  '保持微笑，好运正在向你走来。',
  '每一个挑战都是成长的机会。',
  '用心感受生活的美好，幸福就在身边。',
  '保持好奇心，世界会给你惊喜。',
  '今日的坚持，将成就明日的辉煌。',
  '相信直觉，它会指引你走向正确的方向。',
  '每一个清晨都是新的开始，把握当下。',
  '用积极的心态迎接每一个挑战。'
]

Page({
  data: {
    birthday: '',
    constellation: '',
    today: '',
    fortune: null,
    loading: false,
    saved: false
  },

  onLoad() {
    this.initPage()
  },

  // 初始化页面
  initPage() {
    const app = getApp()

    if (!app.globalData.birthday) {
      wx.showModal({
        title: '提示',
        content: '请先设置生日以获取运势',
        confirmText: '去设置',
        success: (res) => {
          if (res.confirm) {
            wx.redirectTo({
              url: '/pages/birthday/index?from=daily'
            })
          } else {
            wx.navigateBack()
          }
        }
      })
      return
    }

    const today = getTodayDateString()
    const constellation = this.getConstellation(app.globalData.birthday)

    this.setData({
      birthday: app.globalData.birthday,
      constellation,
      today
    })

    this.checkTodayFortune()
  },

  // 获取星座
  getConstellation(birthday) {
    const month = parseInt(birthday.split('-')[1])
    const day = parseInt(birthday.split('-')[2])

    const constellations = [
      { name: '水瓶座', start: [1, 20], end: [2, 18] },
      { name: '双鱼座', start: [2, 19], end: [3, 20] },
      { name: '白羊座', start: [3, 21], end: [4, 19] },
      { name: '金牛座', start: [4, 20], end: [5, 20] },
      { name: '双子座', start: [5, 21], end: [6, 21] },
      { name: '巨蟹座', start: [6, 22], end: [7, 22] },
      { name: '狮子座', start: [7, 23], end: [8, 22] },
      { name: '处女座', start: [8, 23], end: [9, 22] },
      { name: '天秤座', start: [9, 23], end: [10, 23] },
      { name: '天蝎座', start: [10, 24], end: [11, 22] },
      { name: '射手座', start: [11, 23], end: [12, 21] },
      { name: '摩羯座', start: [12, 22], end: [1, 19] }
    ]

    for (const c of constellations) {
      if (c.start[0] === c.end[0]) {
        if (month === c.start[0] && day >= c.start[1] && day <= c.end[1]) {
          return c.name
        }
      } else {
        if ((month === c.start[0] && day >= c.start[1]) ||
            (month === c.end[0] && day <= c.end[1])) {
          return c.name
        }
      }
    }

    return '未知'
  },

  // 检查今日运势（仅本地）
  checkTodayFortune() {
    try {
      const today = this.data.today

      // 只从本地存储检查，不访问云端
      const localFortune = wx.getStorageSync('fortune_' + today)
      if (localFortune) {
        this.setData({ fortune: localFortune })
      }
    } catch (error) {
      console.error('检查今日运势失败:', error)
    }
  },

  // 生成运势（直接随机生成）
  generateFortune() {
    this.setData({ loading: true })

    // 直接使用随机生成，不调用AI
    this.generateLocalFortune()
  },

  // 本地生成运势（降级方案）
  generateLocalFortune() {
    const today = this.data.today
    const seed = parseInt(today.replace(/-/g, '')) % 1000

    const fortune = {
      career: (seed % 3) + 3,
      wealth: ((seed + 1) % 3) + 3,
      relationship: ((seed + 2) % 3) + 3,
      health: ((seed + 3) % 3) + 3,
      luckyColor: luckyColors[seed % luckyColors.length].color,
      luckyColorName: luckyColors[seed % luckyColors.length].name,
      luckyNumber: (seed % 9) + 1,
      luckyDirection: luckyDirections[seed % luckyDirections.length],
      quote: dailyQuotes[seed % dailyQuotes.length],
      advice: '今日适合积极行动，把握机遇。注意保持良好心态，好运自会降临。'
    }

    // 保存到本地
    wx.setStorageSync('fortune_' + today, fortune)

    this.setData({
      fortune,
      loading: false
    })
    showToast('运势生成成功')
  },

  // 保存运势
  async saveFortune() {
    const app = getApp()
    if (!app.globalData.isLoggedIn) {
      showToast('请先登录')
      return
    }

    showLoading('保存中...')

    try {
      await dailyFortuneOperations.createOrGetFortune(
        app.globalData.userId,
        this.data.today,
        this.data.fortune
      )

      hideLoading()
      this.setData({ saved: true })
      showToast('保存成功')
    } catch (error) {
      hideLoading()
      showToast('保存失败')
      console.error('保存运势失败:', error)
    }
  },

  // 返回首页
  goHome() {
    wx.reLaunch({
      url: '/pages/index/index'
    })
  }
})
