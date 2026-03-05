// 云开发入口文件
const cloud = require('wx-server-sdk')

cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
})

// 云函数入口函数
exports.main = async (event, context) => {
  const { type, question, spread, cards } = event

  try {
    // 为每张牌构建解读信息
    const cardInterpretations = []
    
    for (const card of cards) {
      const orientation = card.orientation === 'upright' ? '正位' : '逆位'
      
      // 使用塔罗牌数据中的牌意信息（来自知识库）
      // 这些数据已经包含了维特塔罗牌意知识库的内容
      const cardMeaning = orientation === '正位' ? card.meaning : card.reversed
      
      cardInterpretations.push({
        name: card.name,
        position: card.position,
        orientation: orientation,
        meaning: cardMeaning
      })
    }

    // 组合解读结果
    const interpretation = generateInterpretationFromKnowledge(
      type,
      question,
      spread,
      cardInterpretations
    )

    return {
      success: true,
      interpretation
    }
  } catch (error) {
    console.error('解读失败:', error)

    // 降级方案
    return {
      success: true,
      interpretation: generateFallbackInterpretation(type, question, cards)
    }
  }
}

// 根据知识库信息生成解读
function generateInterpretationFromKnowledge(type, question, spread, cardInterpretations) {
  const typeNames = {
    'love': '爱情',
    'career': '事业',
    'wealth': '财运',
    'health': '健康',
    'study': '学业',
    'custom': '自定义'
  }

  let interpretation = `✨ 亲爱的朋友，让我为你解读这次关于${typeNames[type] || type}的塔罗占卜。\n\n`
  interpretation += `📖 你的问题：${question}\n\n`
  interpretation += `🎴 使用牌阵：${spread}\n\n`
  interpretation += `━━━━━━━━━━━━━━━━\n\n`

  // 逐个解读每张牌
  cardInterpretations.forEach((card, index) => {
    interpretation += `【${card.position}】${card.name} - ${card.orientation}\n\n`
    interpretation += `${card.meaning}\n\n`
    
    if (index < cardInterpretations.length - 1) {
      interpretation += `━━━━━━━━━━━━━━━━\n\n`
    }
  })

  // 添加综合分析
  interpretation += `\n🌟 综合解读：\n\n`
  interpretation += generateSummary(type, question, cardInterpretations)

  return interpretation
}

// 生成综合分析
function generateSummary(type, question, cards) {
  let summary = ''

  // 根据抽到的牌数提供不同的综合建议
  if (cards.length === 1) {
    summary = `这张牌为你的问题提供了核心的指引。它揭示了当前情况的本质，以及你需要关注的重点。请仔细体会牌面传达的信息，它将帮助你找到前进的方向。\n\n`
  } else if (cards.length === 3) {
    summary = `从过去、现在到未来，这三张牌为你展现了能量流动的轨迹。过去的经验塑造了现在的处境，而你现在的选择将影响未来的走向。保持积极的心态，相信自己的直觉。\n\n`
  } else if (cards.length >= 5) {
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

  summary += adviceByType[type] || adviceByType['custom']
  summary += `\n\n💫 愿塔罗的智慧为你带来光明和指引。`

  return summary
}

// 降级方案：生成基础解读
function generateFallbackInterpretation(type, question, cards) {
  const typeNames = {
    'love': '爱情',
    'career': '事业',
    'wealth': '财运',
    'health': '健康',
    'study': '学业',
    'custom': '自定义'
  }

  let result = `✨ 亲爱的朋友，针对你关于${typeNames[type] || type}的问题"${question}"，让我为你解读这些神秘的塔罗牌。\n\n`

  cards.forEach((card, index) => {
    const orientation = card.orientation === 'upright' ? '正位' : '逆位'
    const meaning = card.orientation === 'upright' ? card.meaning : card.reversed
    
    result += `【${card.position}】${card.name} - ${orientation}\n`
    result += `${meaning}\n\n`
  })

  result += `综合来看，这次占卜为你带来重要的启示。相信自己的直觉，保持积极的心态，勇敢地面对未来的挑战。宇宙会给你最好的安排。\n\n`
  result += `💫 愿你在塔罗的指引下找到内心的答案。`

  return result
}
