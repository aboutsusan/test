// pages/admin/records.js
const { formatDate, showLoading, hideLoading, showToast } = require('../../utils/util')
const { tarotRecordOperations } = require('../../utils/database')

Page({
  data: {
    records: [],
    keyword: '',
    loading: false,
    hasMore: true,
    page: 0,
    pageSize: 20
  },

  onLoad() {
    this.loadRecords()
  },

  // 搜索输入
  onSearchInput(e) {
    this.setData({ keyword: e.detail.value })
  },

  // 搜索
  onSearch() {
    this.setData({
      page: 0,
      hasMore: true
    })
    this.loadRecords()
  },

  // 加载记录
  async loadRecords() {
    if (this.data.loading) return

    this.setData({ loading: true })

    try {
      let records = await tarotRecordOperations.getAllRecords(
        this.data.pageSize,
        this.data.page * this.data.pageSize
      )

      // 格式化时间
      records = records.map(r => ({
        ...r,
        createTime: formatDate(r.createTime, 'YYYY-MM-DD HH:mm')
      }))

      // 关键词过滤
      if (this.data.keyword) {
        records = records.filter(r =>
          r.question.includes(this.data.keyword) ||
          r.interpretation.includes(this.data.keyword)
        )
      }

      this.setData({
        records: this.data.page === 0 ? records : [...this.data.records, ...records],
        hasMore: records.length === this.data.pageSize,
        loading: false
      })
    } catch (error) {
      console.error('加载记录失败:', error)
      this.setData({ loading: false })
      showToast('加载失败')
    }
  },

  // 加载更多
  loadMore() {
    if (!this.data.hasMore || this.data.loading) return

    this.setData({
      page: this.data.page + 1
    })
    this.loadRecords()
  },

  // 查看详情
  viewDetail(e) {
    const record = e.currentTarget.dataset.record
    wx.showModal({
      title: '占卜详情',
      content: `问题：${record.question}\n\n解读：${record.interpretation}`,
      showCancel: false,
      confirmText: '关闭'
    })
  },

  // 返回
  goBack() {
    wx.navigateBack()
  }
})
