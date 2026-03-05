// pages/tarot/result.js
const { showLoading, hideLoading, showToast, typeWriter } = require('../../utils/util')
const { tarotRecordOperations } = require('../../utils/database')

Page({
  data: {
    type: '',
    question: '',
    spread: '',
    spreadName: '',
    cards: [],
    interpretation: '',
    displayInterpretation: '',
    loading: false,
    isTyping: false,
    saved: false
  },

  onLoad() {
    this.loadReadingData()
    this.generateInterpretation()
  },

  // 加载占卜数据
  loadReadingData() {
    const reading = wx.getStorageSync('currentTarotReading')
    if (!reading) {
      wx.showToast({
        title: '数据丢失',
        icon: 'none'
      })
      setTimeout(() => {
        wx.navigateBack()
      }, 1500)
      return
    }

    this.setData({
      type: reading.type,
      question: reading.question,
      spread: reading.spread,
      spreadName: reading.spreadName,
      cards: reading.cards
    })
  },

  // 生成解读（直接本地生成，使用知识库牌意）
  async generateInterpretation() {
    this.setData({ loading: true })

    try {
      // 直接在前端生成解读，使用牌意数据（来自知识库）
      const interpretation = this.generateLocalInterpretation()
      
      this.setData({
        interpretation,
        loading: false
      })
      this.startTypingEffect(interpretation)
    } catch (error) {
      console.error('生成解读失败:', error)
      this.setData({
        interpretation: '抱歉，解读生成失败，请稍后重试。',
        displayInterpretation: '抱歉，解读生成失败，请稍后重试。',
        loading: false
      })
      showToast('解读生成失败')
    }
  },

  // 本地生成解读
  generateLocalInterpretation() {
    const typeNames = {
      'love': '爱情',
      'career': '事业',
      'wealth': '财运',
      'health': '健康',
      'study': '学业',
      'custom': '自定义'
    }

    const typeName = typeNames[this.data.type] || this.data.type
    let interpretation = '✨ 亲爱的朋友，让我为你解读这次关于' + typeName + '的塔罗占卜。\n\n'
    interpretation += '📖 你的问题：' + this.data.question + '\n\n'
    interpretation += '🎴 使用牌阵：' + this.data.spreadName + '\n\n'
    interpretation += '━━━━━━━━━━━━━━━━\n\n'

    // 逐个解读每张牌（使用知识库牌意）
    this.data.cards.forEach((card, index) => {
      const orientation = card.orientation === 'upright' ? '正位' : '逆位'
      const meaning = card.orientation === 'upright' ? card.meaning : card.reversed
      
      interpretation += '【' + card.position + '】' + card.name + ' - ' + orientation + '\n\n'
      interpretation += meaning + '\n\n'
      
      if (index < this.data.cards.length - 1) {
        interpretation += '━━━━━━━━━━━━━━━━\n\n'
      }
    })

    // 添加综合分析
    interpretation += '\n🌟 综合解读：\n\n'
    interpretation += this.generateSummary()

    return interpretation
  },

  // 生成综合分析
  generateSummary() {
    let summary = ''

    // 根据抽到的牌数提供不同的综合建议
    const cardCount = this.data.cards.length
    
    if (cardCount === 1) {
      summary = `这张牌为你的问题提供了核心的指引。它揭示了当前情况的本质，以及你需要关注的重点。请仔细体会牌面传达的信息，它将帮助你找到前进的方向。\n\n`
    } else if (cardCount === 3) {
      summary = `从过去、现在到未来，这三张牌为你展现了能量流动的轨迹。过去的经验塑造了现在的处境，而你现在的选择将影响未来的走向。保持积极的心态，相信自己的直觉。\n\n`
    } else if (cardCount >= 5) {
      summary = `这个牌阵为你提供了全面而深入的洞察。每张牌都在不同的层面为你揭示真相，它们共同构成了一幅完整的图景。请综合考虑所有牌的含义，从整体上把握问题的本质。\n\n`
    }

    // 根据问题类型添加特定建议
    const adviceByType = {
      'love': '在感情的道路上，真诚和理解是最重要的。倾听你的内心，同时也要关注对方的感受。爱需要双方的付出和经营。',
      'career': '事业发展需要智慧和行动的结合。保持专注，持续学习，把握机会的同时也要谨慎决策。相信自己的能力，勇敢追求目标。',
      'wealth': '财富的积累需要耐心和规划。理性投资，避免冲动决策。记住，真正的富足不仅是物质上的，更是心灵的丰盈。',
      'health': '健康是一切的基础。关注身心的平衡，保持良好的生活习惯。倾听身体的信号，必要时寻求专业的帮助。',
      'study': '学习是一个持续的过程。保持好奇心和求知欲，找到适合自己的学习方法。坚持和努力终将带来收获。',
      'custom': '每个问题都有其独特性。保持开放的心态，相信宇宙的指引。答案往往在你的内心深处，静心聆听就能找到。'
    }

    summary += adviceByType[this.data.type] || adviceByType['custom']
    summary += '\n\n💫 愿塔罗的智慧为你带来光明和指引。'

    return summary
  },

  // 打字机效果
  startTypingEffect(text) {
    this.setData({ isTyping: true })

    let index = 0
    const interval = setInterval(() => {
      if (index < text.length) {
        this.setData({
          displayInterpretation: text.slice(0, index + 1)
        })
        index++
      } else {
        clearInterval(interval)
        this.setData({ isTyping: false })
      }
    }, 50) // 每50ms显示一个字
  },

  // 保存记录（仅本地）
  saveRecord() {
    if (!this.data.interpretation) {
      showToast('请等待解读完成')
      return
    }

    // 直接保存到本地，不使用云数据库
    this.saveToLocal()
  },

  // 保存到本地
  saveToLocal() {
    try {
      let localRecords = wx.getStorageSync('localTarotRecords') || []
      localRecords.push({
        type: this.data.type,
        question: this.data.question,
        spread: this.data.spread,
        spreadName: this.data.spreadName,
        cards: this.data.cards,
        interpretation: this.data.interpretation,
        createTime: new Date().toISOString()
      })
      wx.setStorageSync('localTarotRecords', localRecords)
      this.setData({ saved: true })
      showToast('已保存到本地')
    } catch (error) {
      console.error('保存到本地失败:', error)
    }
  },

  // 返回首页
  goHome() {
    wx.reLaunch({
      url: '/pages/index/index'
    })
  },

  // 新的占卜
  newReading() {
    wx.redirectTo({
      url: '/pages/tarot/type-select'
    })
  }
})
