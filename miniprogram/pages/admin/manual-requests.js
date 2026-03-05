// pages/admin/manual-requests.js
const { formatDate, showLoading, hideLoading, showToast, showModal } = require('../../utils/util')
const { manualRequestOperations } = require('../../utils/database')

Page({
  data: {
    requests: [],
    activeFilter: 'all',
    statusMap: {
      pending: '待处理',
      processing: '处理中',
      completed: '已完成'
    },
    filterNames: {
      pending: '待处理',
      processing: '处理中',
      completed: '已完成'
    },
    counts: {
      all: 0,
      pending: 0,
      processing: 0,
      completed: 0
    },
    loading: false
  },

  onLoad() {
    this.loadRequests()
    this.loadCounts()
  },

  onShow() {
    this.loadRequests()
    this.loadCounts()
  },

  // 按状态筛选
  filterByStatus(e) {
    const status = e.currentTarget.dataset.status
    this.setData({ activeFilter: status })
    this.loadRequests()
  },

  // 加载请求列表
  async loadRequests() {
    this.setData({ loading: true })

    try {
      let requests = await manualRequestOperations.getAllRequests(
        this.data.activeFilter === 'all' ? null : this.data.activeFilter,
        1000,
        0
      )

      // 格式化时间
      requests = requests.map(r => ({
        ...r,
        createTime: formatDate(r.createTime, 'YYYY-MM-DD HH:mm')
      }))

      this.setData({
        requests,
        loading: false
      })
    } catch (error) {
      console.error('加载请求失败:', error)
      this.setData({ loading: false })
      showToast('加载失败')
    }
  },

  // 加载各状态数量
  async loadCounts() {
    try {
      const all = await manualRequestOperations.getAllRequests(null, 1000, 0)
      const pending = await manualRequestOperations.getAllRequests('pending', 1000, 0)
      const processing = await manualRequestOperations.getAllRequests('processing', 1000, 0)
      const completed = await manualRequestOperations.getAllRequests('completed', 1000, 0)

      this.setData({
        counts: {
          all: all.length,
          pending: pending.length,
          processing: processing.length,
          completed: completed.length
        }
      })
    } catch (error) {
      console.error('加载统计失败:', error)
    }
  },

  // 更新状态
  async updateStatus(e) {
    const requestId = e.currentTarget.dataset.id
    const status = e.currentTarget.dataset.status

    const confirmed = await showModal(
      '确认操作',
      `确定要标记为${this.data.statusMap[status]}吗？`
    )

    if (!confirmed) return

    showLoading('更新中...')

    try {
      await manualRequestOperations.updateStatus(requestId, status)
      hideLoading()
      showToast('更新成功')
      this.loadRequests()
      this.loadCounts()
    } catch (error) {
      hideLoading()
      showToast('更新失败')
      console.error('更新状态失败:', error)
    }
  },

  // 联系用户
  contactUser(e) {
    const wechatId = e.currentTarget.dataset.wechat
    wx.setClipboardData({
      data: wechatId,
      success: () => {
        showToast('微信号已复制')
      }
    })
  },

  // 返回
  goBack() {
    wx.navigateBack()
  }
})
