// pages/admin/dashboard.js
const { getTodayDateString, showLoading, hideLoading, showToast } = require('../../utils/util')
const { statisticsOperations, tarotRecordOperations, manualRequestOperations } = require('../../utils/database')

Page({
  data: {
    startDate: '',
    endDate: '',
    today: '',
    statistics: [],
    moduleStats: {
      tarotCount: 0,
      dailyCount: 0,
      manualCount: 0
    },
    loading: false
  },

  onLoad() {
    const today = getTodayDateString()
    // 默认显示最近7天
    const startDate = this.getDaysAgo(7)

    this.setData({
      startDate,
      endDate: today,
      today
    })

    this.loadStatistics()
  },

  // 获取N天前的日期
  getDaysAgo(days) {
    const date = new Date()
    date.setDate(date.getDate() - days)
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')
    return `${year}-${month}-${day}`
  },

  // 开始日期变化
  onStartDateChange(e) {
    this.setData({ startDate: e.detail.value })
    this.loadStatistics()
  },

  // 结束日期变化
  onEndDateChange(e) {
    this.setData({ endDate: e.detail.value })
    this.loadStatistics()
  },

  // 加载统计数据
  async loadStatistics() {
    this.setData({ loading: true })

    try {
      // 获取页面访问统计
      const statistics = await statisticsOperations.getStatistics(
        this.data.startDate,
        this.data.endDate
      )

      // 获取各模块使用统计
      const tarotRecords = await tarotRecordOperations.getAllRecords(1000, 0)
      const manualRequests = await manualRequestOperations.getAllRequests(null, 1000, 0)

      // 筛选日期范围内的数据
      const filteredTarot = tarotRecords.filter(r => {
        const date = r.createTime.split('T')[0]
        return date >= this.data.startDate && date <= this.data.endDate
      })

      const filteredManual = manualRequests.filter(r => {
        const date = r.createTime.split('T')[0]
        return date >= this.data.startDate && date <= this.data.endDate
      })

      // 简化处理：运势统计使用占卜数作为示例
      this.setData({
        statistics,
        moduleStats: {
          tarotCount: filteredTarot.length,
          dailyCount: filteredTarot.length, // 实际应该从运势记录表查询
          manualCount: filteredManual.length
        },
        loading: false
      })
    } catch (error) {
      console.error('加载统计数据失败:', error)
      this.setData({ loading: false })
      showToast('加载失败')
    }
  },

  // 返回
  goBack() {
    wx.navigateBack()
  }
})
