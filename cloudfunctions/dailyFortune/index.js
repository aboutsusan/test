// 云开发入口文件
const cloud = require('wx-server-sdk')

cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
})

// DeepSeek API调用
async function callDeepSeekAPI(prompt) {
  const https = require('https')

  const API_KEY = 'your-deepseek-api-key' // 需要替换为实际的API Key
  const API_URL = 'https://api.deepseek.com/v1/chat/completions'

  return new Promise((resolve, reject) => {
    const data = JSON.stringify({
      model: 'deepseek-chat',
      messages: [
        {
          role: 'system',
          content: '你是一位专业的占星师和运势预测师，擅长根据用户的生日和星座生成准确的运势预测。请用积极、温暖的语言。'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.7,
      max_tokens: 800,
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
  const { birthday, constellation, date } = event

  try {
    // 构建prompt
    const prompt = `请为用户生成${date}的每日运势预测。

用户信息：
- 生日：${birthday}
- 星座：${constellation}

请生成JSON格式的运势数据，包含以下字段：
{
  "career": 1-5的整数（事业运势星级）,
  "wealth": 1-5的整数（财运运势星级）,
  "relationship": 1-5的整数（人际关系星级）,
  "health": 1-5的整数（健康运势星级）,
  "luckyColor": "十六进制颜色代码（如#FF6B6B）",
  "luckyColorName": "颜色中文名",
  "luckyNumber": 1-9的整数,
  "luckyDirection": "幸运方位（如东方、南方等）",
  "quote": "一句有哲理、治愈、鼓舞人心的话",
  "advice": "今日建议，100字以内"
}

要求：
1. 只返回JSON格式，不要有其他文字
2. 星级根据星座当日天象合理分配
3. 寄语要温暖、有力量
4. 建议要实用、可操作`

    // 调用DeepSeek API
    const response = await callDeepSeekAPI(prompt)

    // 解析JSON
    const fortune = JSON.parse(response.replace(/```json\n?|\n?```/g, '').trim())

    return {
      success: true,
      fortune
    }
  } catch (error) {
    console.error('生成运势失败:', error)

    // 降级方案：使用本地生成
    return {
      success: true,
      fortune: generateFallbackFortune(birthday, constellation, date)
    }
  }
}

// 降级方案：生成本地运势
function generateFallbackFortune(birthday, constellation, date) {
  // 基于日期生成随机种子
  const seed = parseInt(date.replace(/-/g, '')) % 1000

  const luckyColors = [
    { color: '#FF6B6B', name: '珊瑚红' },
    { color: '#4ECDC4', name: '青绿色' },
    { color: '#FFE66D', name: '阳光黄' },
    { color: '#95E1D3', name: '薄荷绿' },
    { color: '#F38181', name: '珊瑚粉' }
  ]

  const luckyDirections = ['东方', '南方', '西方', '北方', '东南方', '西南方']

  const quotes = [
    '今日的每一份努力，都是明日成功的基石。',
    '相信自己，你比想象中更强大。',
    '保持微笑，好运正在向你走来。',
    '每一个挑战都是成长的机会。',
    '用心感受生活的美好，幸福就在身边。'
  ]

  return {
    career: (seed % 3) + 3,
    wealth: ((seed + 1) % 3) + 3,
    relationship: ((seed + 2) % 3) + 3,
    health: ((seed + 3) % 3) + 3,
    luckyColor: luckyColors[seed % luckyColors.length].color,
    luckyColorName: luckyColors[seed % luckyColors.length].name,
    luckyNumber: (seed % 9) + 1,
    luckyDirection: luckyDirections[seed % luckyDirections.length],
    quote: quotes[seed % quotes.length],
    advice: '今日适合积极行动，把握机遇。注意保持良好心态，好运自会降临。'
  }
}
