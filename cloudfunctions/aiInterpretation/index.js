// 云开发入口文件
const cloud = require('wx-server-sdk')

cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
})

// DeepSeek API调用
async function callDeepSeekAPI(prompt) {
  const https = require('https')
  const crypto = require('crypto')

  const API_KEY = 'your-deepseek-api-key' // 需要替换为实际的API Key
  const API_URL = 'https://api.deepseek.com/v1/chat/completions'

  return new Promise((resolve, reject) => {
    const data = JSON.stringify({
      model: 'deepseek-chat',
      messages: [
        {
          role: 'system',
          content: '你是一位资深塔罗师，擅长用温柔、正向的语言为用户解读塔罗牌。请给出富有哲理和治愈力量的解读。'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.7,
      max_tokens: 1000,
      stream: false
    })

    const options = {
      hostname: 'api.deepseek.com',
      port: 443,
      path: '/v1/chat/completions',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${API_KEY}`,
        'Content-Length': data.length
      }
    }

    const req = https.request(options, (res) => {
      let responseData = ''

      res.on('data', (chunk) => {
        responseData += chunk
      })

      res.on('end', () => {
        try {
          const result = JSON.parse(responseData)
          if (result.choices && result.choices[0]) {
            resolve(result.choices[0].message.content)
          } else {
            reject(new Error('Invalid response format'))
          }
        } catch (error) {
          reject(error)
        }
      })
    })

    req.on('error', (error) => {
      reject(error)
    })

    req.write(data)
    req.end()
  })
}

// 云函数入口函数
exports.main = async (event, context) => {
  const { type, question, spread, cards } = event

  try {
    // 构建prompt
    let cardDescriptions = cards.map((card, index) => {
      const orientation = card.orientation === 'upright' ? '正位' : '逆位'
      const meaning = card.orientation === 'upright' ? card.meaning : card.reversed
      return `${index + 1}. ${card.name}(${card.position}) - ${orientation}\n   含义：${meaning}`
    }).join('\n')

    const prompt = `用户询问方向：${type}。
用户的问题：${question}
使用的牌阵：${spread}
抽到的牌是：
${cardDescriptions}

请为用户提供温柔、正向且富有哲理的塔罗解读。解读应该：
1. 回应用户的具体问题
2. 分析每张牌的含义及其位置意义
3. 给出积极向上的建议
4. 用温暖、治愈的语言
5. 控制在300-500字之间`

    // 调用DeepSeek API
    const interpretation = await callDeepSeekAPI(prompt)

    return {
      success: true,
      interpretation
    }
  } catch (error) {
    console.error('AI解牌失败:', error)

    // 降级方案：使用本地生成
    return {
      success: true,
      interpretation: generateFallbackInterpretation(type, question, cards)
    }
  }
}

// 降级方案：生成本地解读
function generateFallbackInterpretation(type, question, cards) {
  const interpretations = {
    upright: '这张牌在正位出现，代表着积极的力量和美好的预示。它告诉我们，当前的情况正朝着有利于你的方向发展。',
    reversed: '这张牌在逆位出现，提醒我们需要反思和调整。虽然可能面临一些挑战，但这也是成长和学习的机会。'
  }

  let result = `亲爱的朋友，针对你关于${type}的问题"${question}"，让我为你解读这些神秘的塔罗牌。\n\n`

  cards.forEach((card, index) => {
    const key = card.orientation === 'upright' ? 'upright' : 'reversed'
    result += `${index + 1}. ${card.name}(${card.position})：\n${interpretations[key]}\n\n`
  })

  result += `综合来看，这次占卜为你带来重要的启示。相信自己的直觉，保持积极的心态，勇敢地面对未来的挑战。宇宙会给你最好的安排。`

  return result
}
