// pages/tarot/question-input.js
const { questionTypes } = require('../../utils/tarot-data')

Page({
  data: {
    type: '',
    typeName: '',
    question: '',
    prompts: []
  },

  onLoad(options) {
    const type = options.type || ''
    const prompts = options.prompts ? JSON.parse(decodeURIComponent(options.prompts)) : []

    const typeInfo = questionTypes.find(t => t.id === type)

    this.setData({
      type,
      typeName: typeInfo ? typeInfo.name : '',
      prompts
    })
  },

  // 问题输入
  onQuestionInput(e) {
    this.setData({
      question: e.detail.value
    })
  },

  // 选择建议问题
  selectSuggestion(e) {
    const text = e.currentTarget.dataset.text
    this.setData({
      question: text
    })
  },

  // 下一步
  goNext() {
    if (!this.data.question.trim()) {
      wx.showToast({
        title: '请输入问题',
        icon: 'none'
      })
      return
    }

    wx.navigateTo({
      url: `/pages/tarot/spread-select?type=${this.data.type}&question=${encodeURIComponent(this.data.question)}`
    })
  }
})
