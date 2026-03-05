// pages/index/index.js
const { formatDate, getTodayDateString, showToast, showLoading, hideLoading } = require('../../utils/util')
const { statisticsOperations } = require('../../utils/database')

const dailyQuotes = [
  '每一天都是新的开始，相信宇宙会给你最好的安排。',
  '塔罗不会告诉你未来，但会帮你看见内心的答案。',
  '相信直觉，它比你想象的更智慧。',
  '星辰指引方向，内心照亮前路。',
  '命运掌握在自己手中，塔罗只是镜子。',
  '保持开放的心态，奇迹就在身边。',
  '所有的遇见都是最好的安排。',
  '相信过程，结果自然会来。'
]

Page({
  data: {
    userInfo: null,
    birthday: null,
    isLoggedIn: false,
    isAdmin: false,
    greetingText: '',
    dailyQuote: ''
  },

  onLoad() {
    this.initPage()
    this.setGreeting()
    this.setDailyQuote()
    this.recordPageView()
  },

  onShow() {
    this.checkUserInfo()
  },

  // 初始化页面
  initPage() {
    const app = getApp()
    this.setData({
      userInfo: app.globalData.userInfo,
      birthday: app.globalData.birthday,
      isLoggedIn: app.globalData.isLoggedIn,
      isAdmin: app.isAdmin()
    })
  },

  // 检查用户信息
  checkUserInfo() {
    const app = getApp()
    this.setData({
      userInfo: app.globalData.userInfo,
      birthday: app.globalData.birthday,
      isLoggedIn: app.globalData.isLoggedIn
    })
  },

  // 设置问候语
  setGreeting() {
    const hour = new Date().getHours()
    let greeting = ''
    if (hour < 6) {
      greeting = '夜深了，愿星光守护你'
    } else if (hour < 12) {
      greeting = '清晨好，愿今日充满能量'
    } else if (hour < 18) {
      greeting = '下午好，愿心情愉悦'
    } else {
      greeting = '晚上好，愿内心平静'
    }
    this.setData({ greetingText: greeting })
  },

  // 设置每日一句
  setDailyQuote() {
    const today = getTodayDateString()
    const index = parseInt(today.replace(/-/g, '')) % dailyQuotes.length
    this.setData({ dailyQuote: dailyQuotes[index] })
  },

  // 记录页面访问
  async recordPageView() {
    try {
      const app = getApp()
      await statisticsOperations.recordPageView('home', app.globalData.userId)
    } catch (error) {
      console.error('记录页面访问失败:', error)
    }
  },

  // 登录
  handleLogin() {
    showLoading('登录中...')
    wx.getUserProfile({
      desc: '用于完善用户资料',
      success: (res) => {
        this.processLogin(res)
      },
      fail: (err) => {
        hideLoading()
        showToast('登录失败，请重试')
        console.error('登录失败:', err)
      }
    })
  },

  // 处理登录
  async processLogin(profileRes) {
    try {
      // 获取openid
      const loginRes = await wx.cloud.callFunction({
        name: 'login'
      })

      if (!loginRes.result.openid) {
        throw new Error('获取openid失败')
      }

      const userInfo = {
        nickName: profileRes.userInfo.nickName,
        avatarUrl: profileRes.userInfo.avatarUrl,
        openId: loginRes.result.openid
      }

      const app = getApp()
      app.saveUserInfo(userInfo)

      this.setData({
        userInfo: userInfo,
        isLoggedIn: true
      })

      hideLoading()
      showToast('登录成功')

    } catch (error) {
      hideLoading()
      showToast('登录失败，请重试')
      console.error('处理登录失败:', error)
    }
  },

  // 去设置生日
  goToBirthday() {
    wx.navigateTo({
      url: '/pages/birthday/index'
    })
  },

  // 去塔罗占卜
  goToTarot() {
    wx.navigateTo({
      url: '/pages/tarot/type-select'
    })
  },

  // 去每日运势
  goToDaily() {
    const app = getApp()
    if (!app.globalData.birthday) {
      wx.showModal({
        title: '提示',
        content: '请先设置生日以获取更准确的运势',
        confirmText: '去设置',
        success: (res) => {
          if (res.confirm) {
            wx.navigateTo({
              url: '/pages/birthday/index?from=daily'
            })
          }
        }
      })
      return
    }
    wx.navigateTo({
      url: '/pages/daily/index'
    })
  },

  // 去人工占卜
  goToManual() {
    wx.navigateTo({
      url: '/pages/manual/index'
    })
  },

  // 去历史记录
  goToHistory() {
    if (!this.data.isLoggedIn) {
      wx.showModal({
        title: '提示',
        content: '请先登录查看历史记录',
        confirmText: '去登录',
        success: (res) => {
          if (res.confirm) {
            this.handleLogin()
          }
        }
      })
      return
    }
    wx.navigateTo({
      url: '/pages/history/index'
    })
  },

  // 去管理后台
  goToAdmin() {
    if (!this.data.isAdmin) {
      showToast('无权限访问')
      return
    }
    wx.navigateTo({
      url: '/pages/admin/index'
    })
  }
})
