// pages/admin/index.js
const { showLoading, hideLoading, showToast } = require('../../utils/util')
const { tarotRecordOperations, manualRequestOperations, statisticsOperations } = require('../../utils/database')

Page({
  data: {
    overview: {
      pv: 0,
      uv: 0,
      tarotCount: 0,
      dailyCount: 0
    },
    pendingCount: 0
  },

  onLoad() {
    this.checkAdmin()
    this.loadOverview()
  },

  // 检查管理员权限
  checkAdmin() {
    const app = getApp()
    if (!app.isAdmin()) {
      showToast('无权限访问')
      setTimeout(() => {
        wx.navigateBack()
      }, 1500)
      return
    }
  },

  // 加载概览数据
  async loadOverview() {
    showLoading('加载中...')

    try {
      // 获取今日统计
      const today = new Date().toISOString().split('T')[0]
      const stats = await statisticsOperations.getStatistics(today, today)

      let pv = 0
      let uv = 0
      stats.forEach(stat => {
        pv += stat.pv || 0
        uv += stat.uv || 0
      })

      // 获取占卜记录数
      const tarotRecords = await tarotRecordOperations.getAllRecords(1000, 0)

      // 获取待处理咨询数
      const pendingRequests = await manualRequestOperations.getAllRequests('pending', 1000, 0)

      this.setData({
        overview: {
          pv,
          uv,
          tarotCount: tarotRecords.length,
          dailyCount: tarotRecords.length // 简化处理，实际应该统计运势记录
        },
        pendingCount: pendingRequests.length
      })

      hideLoading()
    } catch (error) {
      hideLoading()
      console.error('加载概览失败:', error)
      showToast('加载失败')
    }
  },

  // 去数据统计
  goToDashboard() {
    wx.navigateTo({
      url: '/pages/admin/dashboard'
    })
  },

  // 去占卜记录
  goToRecords() {
    wx.navigateTo({
      url: '/pages/admin/records'
    })
  },

  // 去人工咨询
  goToManualRequests() {
    wx.navigateTo({
      url: '/pages/admin/manual-requests'
    })
  },

  // 退出登录
  logout() {
    wx.showModal({
      title: '提示',
      content: '确定要退出管理后台吗？',
      success: (res) => {
        if (res.confirm) {
          wx.reLaunch({
            url: '/pages/index/index'
          })
        }
      }
    })
  },

  // 返回首页
  goHome() {
    wx.reLaunch({
      url: '/pages/index/index'
    })
  }
})
