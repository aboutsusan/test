// pages/tarot/spread-select.js
const { spreads, questionTypes } = require('../../utils/tarot-data')

Page({
  data: {
    type: '',
    question: '',
    recommendedSpreads: [],
    selectedSpread: ''
  },

  onLoad(options) {
    const type = options.type || ''
    const question = decodeURIComponent(options.question || '')

    this.setData({
      type,
      question
    })

    this.recommendSpreads()
  },

  // 推荐牌阵
  recommendSpreads() {
    const type = this.data.type
    let recommendedSpreads = []

    // 默认推荐单张牌、三张牌、凯尔特十字
    recommendedSpreads = [
      {
        key: 'single',
        ...spreads.single
      },
      {
        key: 'three_card',
        ...spreads.three_card
      },
      {
        key: 'celtic_cross',
        ...spreads.celtic_cross
      }
    ]

    // 根据问题类型添加特定牌阵
    if (type === 'love') {
      recommendedSpreads.splice(1, 0, {
        key: 'love',
        ...spreads.love
      })
    } else if (type === 'career') {
      recommendedSpreads.splice(1, 0, {
        key: 'career',
        ...spreads.career
      })
    } else if (type === 'wealth') {
      recommendedSpreads.splice(1, 0, {
        key: 'wealth',
        ...spreads.wealth
      })
    }

    this.setData({
      recommendedSpreads
    })
  },

  // 选择牌阵
  selectSpread(e) {
    const key = e.currentTarget.dataset.key
    this.setData({
      selectedSpread: key
    })
  },

  // 开始抽牌
  startDraw() {
    if (!this.data.selectedSpread) {
      wx.showToast({
        title: '请选择牌阵',
        icon: 'none'
      })
      return
    }

    const spreadInfo = this.data.recommendedSpreads.find(s => s.key === this.data.selectedSpread)

    wx.navigateTo({
      url: `/pages/tarot/card-draw?spread=${this.data.selectedSpread}&cardCount=${spreadInfo.cardCount}&type=${this.data.type}&question=${encodeURIComponent(this.data.question)}`
    })
  }
})
