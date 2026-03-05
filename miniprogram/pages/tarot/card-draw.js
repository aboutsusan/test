// pages/tarot/card-draw.js
const { tarotCards, spreads } = require('../../utils/tarot-data')
const { shuffle, randomOrientation, showLoading, hideLoading } = require('../../utils/util')

Page({
  data: {
    spread: '',
    spreadName: '',
    cardCount: 0,
    type: '',
    question: '',
    allCards: [],
    availableCards: [],
    drawnCards: []
  },

  onLoad(options) {
    const spread = options.spread || 'single'
    const cardCount = parseInt(options.cardCount) || 1
    const type = options.type || ''
    const question = decodeURIComponent(options.question || '')

    const spreadInfo = spreads[spread]

    this.setData({
      spread,
      spreadName: spreadInfo ? spreadInfo.name : '',
      cardCount,
      type,
      question
    })

    this.initCards()
  },

  // 初始化卡牌
  initCards() {
    // 打乱所有卡牌
    const shuffledCards = shuffle([...tarotCards])

    // 生成卡牌池的扇形布局
    const availableCards = shuffledCards.slice(0, this.data.cardCount + 20).map((card, index) => {
      const angle = (index / (this.data.cardCount + 20)) * 60 - 30 // -30度到30度的扇形
      const radius = 300 + Math.random() * 100
      const x = 375 + Math.cos(angle * Math.PI / 180) * radius
      const y = 400 + Math.sin(angle * Math.PI / 180) * radius * 0.6
      const rotation = angle + Math.random() * 10 - 5

      return {
        ...card,
        x: x - 70, // 居中
        y: y - 105,
        rotation,
        zIndex: index
      }
    })

    this.setData({
      allCards: availableCards,
      availableCards
    })
  },

  // 抽牌
  drawCard(e) {
    const index = e.currentTarget.dataset.index

    if (this.data.drawnCards.length >= this.data.cardCount) {
      wx.showToast({
        title: '已抽完所有牌',
        icon: 'none'
      })
      return
    }

    const selectedCard = this.data.availableCards[index]
    const orientation = randomOrientation()

    // 从可用卡牌中移除
    const newAvailableCards = [...this.data.availableCards]
    newAvailableCards.splice(index, 1)

    // 添加到已抽卡牌
    const newDrawnCards = [
      ...this.data.drawnCards,
      {
        ...selectedCard,
        orientation,
        selected: true
      }
    ]

    this.setData({
      availableCards: newAvailableCards,
      drawnCards: newDrawnCards
    })

    // 检查是否抽完
    if (newDrawnCards.length === this.data.cardCount) {
      setTimeout(() => {
        this.goToResult()
      }, 500)
    }
  },

  // 重新抽牌
  resetDraw() {
    wx.showModal({
      title: '提示',
      content: '确定要重新抽牌吗？',
      success: (res) => {
        if (res.confirm) {
          this.setData({
            drawnCards: []
          })
          this.initCards()
        }
      }
    })
  },

  // 去结果页
  goToResult() {
    // 获取牌阵位置信息
    const spreadInfo = spreads[this.data.spread]
    const positions = spreadInfo ? spreadInfo.positions : []

    const cardsWithPositions = this.data.drawnCards.map((card, index) => ({
      ...card,
      position: positions[index] || `位置${index + 1}`
    }))

    // 保存到本地存储
    wx.setStorageSync('currentTarotReading', {
      type: this.data.type,
      question: this.data.question,
      spread: this.data.spread,
      spreadName: this.data.spreadName,
      cards: cardsWithPositions,
      createTime: new Date().toISOString()
    })

    wx.redirectTo({
      url: '/pages/tarot/result'
    })
  }
})
