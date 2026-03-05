// pages/manual/index.js
const { getTodayDateString, showLoading, hideLoading, showToast } = require('../../utils/util')
const { manualRequestOperations } = require('../../utils/database')

Page({
  data: {
    form: {
      question: '',
      background: '',
      preferredDate: '',
      wechatId: ''
    },
    today: '',
    submitting: false,
    hasRequests: false
  },

  onLoad() {
    const today = getTodayDateString()
    this.setData({ today })
    this.checkHasRequests()
  },

  // 检查是否有历史咨询
  async checkHasRequests() {
    try {
      const app = getApp()
      if (app.globalData.isLoggedIn) {
        const requests = await manualRequestOperations.getUserRequests(app.globalData.userId, 1, 0)
        this.setData({ hasRequests: requests.length > 0 })
      }
    } catch (error) {
      console.error('检查历史咨询失败:', error)
    }
  },

  // 输入变化
  onInputChange(e) {
    const field = e.currentTarget.dataset.field
    const value = e.detail.value
    this.setData({
      [`form.${field}`]: value
    })
  },

  // 日期选择
  onDateChange(e) {
    this.setData({
      'form.preferredDate': e.detail.value
    })
  },

  // 提交表单
  async handleSubmit() {
    const { question, background, preferredDate, wechatId } = this.data.form

    // 验证
    if (!question.trim()) {
      showToast('请输入咨询问题')
      return
    }

    if (!preferredDate) {
      showToast('请选择方便日期')
      return
    }

    if (!wechatId.trim()) {
      showToast('请输入微信号')
      return
    }

    this.setData({ submitting: true })

    try {
      const app = getApp()
      const requestData = {
        userId: app.globalData.userId || 'guest',
        question: question.trim(),
        background: background.trim(),
        preferredDate,
        wechatId: wechatId.trim(),
        status: 'pending'
      }

      await manualRequestOperations.createRequest(requestData)

      hideLoading()
      showToast('提交成功，我们将尽快联系您')

      // 清空表单
      this.setData({
        form: {
          question: '',
          background: '',
          preferredDate: '',
          wechatId: ''
        },
        submitting: false
      })

      this.setData({ hasRequests: true })

    } catch (error) {
      hideLoading()
      this.setData({ submitting: false })
      showToast('提交失败，请重试')
      console.error('提交咨询失败:', error)
    }
  },

  // 去历史记录
  goToHistory() {
    wx.navigateTo({
      url: '/pages/history/index?tab=manual'
    })
  }
})
