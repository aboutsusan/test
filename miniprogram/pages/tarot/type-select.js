// pages/tarot/type-select.js
const { questionTypes } = require('../../utils/tarot-data')
const { statisticsOperations } = require('../../utils/database')

Page({
  data: {
    questionTypes: questionTypes,
    selectedType: ''
  },

  onLoad() {
    this.recordPageView()
  },

  // 记录页面访问
  async recordPageView() {
    try {
      const app = getApp()
      await statisticsOperations.recordPageView('tarot-type-select', app.globalData.userId)
    } catch (error) {
      console.error('记录页面访问失败:', error)
    }
  },

  // 选择类型
  selectType(e) {
    const typeId = e.currentTarget.dataset.id
    this.setData({
      selectedType: typeId
    })
  },

  // 下一步
  goNext() {
    if (!this.data.selectedType) {
      wx.showToast({
        title: '请选择问题类型',
        icon: 'none'
      })
      return
    }

    const selectedTypeInfo = this.data.questionTypes.find(t => t.id === this.data.selectedType)

    wx.navigateTo({
      url: `/pages/tarot/question-input?type=${this.data.selectedType}&prompts=${encodeURIComponent(JSON.stringify(selectedTypeInfo.prompts))}`
    })
  }
})
