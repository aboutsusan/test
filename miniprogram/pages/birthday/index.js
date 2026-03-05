// pages/birthday/index.js
const { showToast, showLoading, hideLoading } = require('../../utils/util')
const { userOperations } = require('../../utils/database')

Page({
  data: {
    birthday: '',
    constellation: '',
    today: '',
    canSkip: true,
    fromPage: '' // 来源页面
  },

  onLoad(options) {
    const today = new Date()
    const year = today.getFullYear()
    const month = String(today.getMonth() + 1).padStart(2, '0')
    const day = String(today.getDate()).padStart(2, '0')

    this.setData({
      today: `${year}-${month}-${day}`,
      fromPage: options.from || ''
    })

    // 检查是否可以跳过
    const app = getApp()
    if (app.globalData.birthday) {
      this.setData({
        birthday: app.globalData.birthday,
        constellation: this.getConstellation(app.globalData.birthday),
        canSkip: false
      })
    }
  },

  // 生日变化
  onBirthdayChange(e) {
    const birthday = e.detail.value
    const constellation = this.getConstellation(birthday)
    this.setData({
      birthday,
      constellation
    })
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
        // 同月
        if (month === c.start[0] && day >= c.start[1] && day <= c.end[1]) {
          return c.name
        }
      } else {
        // 跨月
        if ((month === c.start[0] && day >= c.start[1]) ||
            (month === c.end[0] && day <= c.end[1])) {
          return c.name
        }
      }
    }

    return '未知'
  },

  // 保存生日
  async handleSave() {
    if (!this.data.birthday) {
      showToast('请选择生日')
      return
    }

    showLoading('保存中...')

    try {
      const app = getApp()
      app.saveBirthday(this.data.birthday)

      // 如果已登录，更新到数据库
      if (app.globalData.isLoggedIn) {
        await userOperations.createOrUpdateUser({
          birthday: this.data.birthday,
          constellation: this.data.constellation
        })
      }

      hideLoading()
      showToast('保存成功')

      // 根据来源页面跳转
      setTimeout(() => {
        if (this.data.fromPage === 'daily') {
          wx.redirectTo({
            url: '/pages/daily/index'
          })
        } else {
          wx.navigateBack()
        }
      }, 1500)

    } catch (error) {
      hideLoading()
      showToast('保存失败，请重试')
      console.error('保存生日失败:', error)
    }
  },

  // 跳过
  handleSkip() {
    wx.navigateBack()
  }
})
