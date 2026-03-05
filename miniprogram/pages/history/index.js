// pages/history/index.js
const { showLoading, hideLoading, showToast, formatDate } = require('../../utils/util')
const { tarotRecordOperations, dailyFortuneOperations, manualRequestOperations } = require('../../utils/database')

Page({
  data: {
    activeTab: 'tarot',
    tarotRecords: [],
    dailyRecords: [],
    manualRecords: [],
    loading: false,
    statusMap: {
      pending: '待处理',
      processing: '处理中',
      completed: '已完成'
    }
  },

  onLoad(options) {
    // 如果有指定tab
    if (options.tab) {
      this.setData({ activeTab: options.tab })
    }
    this.loadRecords()
  },

  // 切换Tab
  switchTab(e) {
    const tab = e.currentTarget.dataset.tab
    this.setData({ activeTab: tab })

    if (tab === 'tarot' && this.data.tarotRecords.length === 0) {
      this.loadTarotRecords()
    } else if (tab === 'daily' && this.data.dailyRecords.length === 0) {
      this.loadDailyRecords()
    } else if (tab === 'manual' && this.data.manualRecords.length === 0) {
      this.loadManualRecords()
    }
  },

  // 加载记录
  loadRecords() {
    const tab = this.data.activeTab
    if (tab === 'tarot') {
      this.loadTarotRecords()
    } else if (tab === 'daily') {
      this.loadDailyRecords()
    } else if (tab === 'manual') {
      this.loadManualRecords()
    }
  },

  // 加载塔罗记录（仅本地）
  async loadTarotRecords() {
    this.setData({ loading: true })

    try {
      let records = []

      // 只从本地获取
      const localRecords = wx.getStorageSync('localTarotRecords') || []
      if (localRecords.length > 0) {
        records = localRecords.map(r => ({
          ...r,
          createTime: formatDate(r.createTime, 'YYYY-MM-DD HH:mm')
        }))
      }

      // 去重（根据时间）
      const uniqueRecords = this.deduplicateRecords(records)

      this.setData({
        tarotRecords: uniqueRecords,
        loading: false
      })
    } catch (error) {
      console.error('加载塔罗记录失败:', error)
      this.setData({ loading: false })
    }
  },

  // 加载运势记录（仅本地）
  async loadDailyRecords() {
    this.setData({ loading: true })

    try {
      let records = []

      // 从本地获取所有运势记录
      try {
        const res = wx.getStorageInfoSync()
        res.keys.forEach(key => {
          if (key.startsWith('fortune_')) {
            const fortune = wx.getStorageSync(key)
            if (fortune) {
              records.push({
                ...fortune,
                date: key.replace('fortune_', '')
              })
            }
          }
        })
      } catch (e) {
        console.log('获取本地运势失败', e)
      }

      // 按日期排序
      records.sort((a, b) => b.date.localeCompare(a.date))

      this.setData({
        dailyRecords: records,
        loading: false
      })
    } catch (error) {
      console.error('加载运势记录失败:', error)
      this.setData({ loading: false })
    }
  },

  // 加载咨询记录
  async loadManualRecords() {
    this.setData({ loading: true })

    try {
      const app = getApp()
      let records = []

      if (app.globalData.isLoggedIn) {
        records = await manualRequestOperations.getUserRequests(app.globalData.userId)
        records = records.map(r => ({
          ...r,
          createTime: formatDate(r.createTime, 'YYYY-MM-DD HH:mm')
        }))
      }

      this.setData({
        manualRecords: records,
        loading: false
      })
    } catch (error) {
      console.error('加载咨询记录失败:', error)
      this.setData({ loading: false })
    }
  },

  // 记录去重
  deduplicateRecords(records) {
    const map = new Map()
    records.forEach(record => {
      const key = record.createTime + record.question
      if (!map.has(key)) {
        map.set(key, record)
      }
    })
    return Array.from(map.values()).sort((a, b) => {
      return new Date(b.createTime) - new Date(a.createTime)
    })
  },

  // 查看塔罗详情
  viewTarotDetail(e) {
    const record = e.currentTarget.dataset.record
    // 保存到本地用于展示
    wx.setStorageSync('currentTarotReading', {
      type: record.type,
      question: record.question,
      spread: record.spread,
      spreadName: record.spreadName,
      cards: record.cards,
      interpretation: record.interpretation
    })

    wx.navigateTo({
      url: '/pages/tarot/result'
    })
  },

  // 查看运势详情
  viewDailyDetail(e) {
    const record = e.currentTarget.dataset.record
    wx.showModal({
      title: record.date,
      content: `${record.quote}\n\n幸运颜色：${record.luckyColorName}\n幸运数字：${record.luckyNumber}\n幸运方位：${record.luckyDirection}`,
      showCancel: false
    })
  },

  // 返回首页
  goHome() {
    wx.reLaunch({
      url: '/pages/index/index'
    })
  }
})
