// 塔罗牌数据
const tarotCards = [
  // 大阿卡纳 (22张)
  { id: 0, name: '愚者', nameEn: 'The Fool', meaning: '新的开始、冒险、纯真', reversed: '鲁莽、冒险、天真', type: 'major' },
  { id: 1, name: '魔术师', nameEn: 'The Magician', meaning: '创造力、技能、意志力', reversed: '欺骗、意志薄弱、滥用技能', type: 'major' },
  { id: 2, name: '女祭司', nameEn: 'The High Priestess', meaning: '直觉、神秘、潜意识', reversed: '隐藏的动机、表面知识', type: 'major' },
  { id: 3, name: '皇后', nameEn: 'The Empress', meaning: '丰饶、母性、自然', reversed: '依赖、创造力受阻', type: 'major' },
  { id: 4, name: '皇帝', nameEn: 'The Emperor', meaning: '权威、结构、控制', reversed: '暴政、僵化、冷酷', type: 'major' },
  { id: 5, name: '教皇', nameEn: 'The Hierophant', meaning: '传统、精神指导、学习', reversed: '反叛、新的信仰、限制', type: 'major' },
  { id: 6, name: '恋人', nameEn: 'The Lovers', meaning: '爱、和谐、选择', reversed: '不和谐、不平衡、错误选择', type: 'major' },
  { id: 7, name: '战车', nameEn: 'The Chariot', meaning: '胜利、意志力、决心', reversed: '失控、缺乏方向', type: 'major' },
  { id: 8, name: '力量', nameEn: 'Strength', meaning: '勇气、耐心、控制', reversed: '自我怀疑、软弱', type: 'major' },
  { id: 9, name: '隐士', nameEn: 'The Hermit', meaning: '内省、独处、寻求真理', reversed: '孤独、孤立、迷失', type: 'major' },
  { id: 10, name: '命运之轮', nameEn: 'Wheel of Fortune', meaning: '改变、循环、命运', reversed: '坏运气、抵制变化', type: 'major' },
  { id: 11, name: '正义', nameEn: 'Justice', meaning: '公平、真理、法律', reversed: '不公正、缺乏责任', type: 'major' },
  { id: 12, name: '倒吊人', nameEn: 'The Hanged Man', meaning: '牺牲、新视角、等待', reversed: '拖延、无谓牺牲', type: 'major' },
  { id: 13, name: '死神', nameEn: 'Death', meaning: '结束、转变、重生', reversed: '抵抗变化、停滞', type: 'major' },
  { id: 14, name: '节制', nameEn: 'Temperance', meaning: '平衡、适度、耐心', reversed: '失衡、过度、不耐烦', type: 'major' },
  { id: 15, name: '恶魔', nameEn: 'The Devil', meaning: '束缚、物质主义、诱惑', reversed: '释放、打破枷锁', type: 'major' },
  { id: 16, name: '高塔', nameEn: 'The Tower', meaning: '突变、启示、解放', reversed: '避免灾难、恐惧变化', type: 'major' },
  { id: 17, name: '星星', nameEn: 'The Star', meaning: '希望、灵感、平静', reversed: '绝望、缺乏信心', type: 'major' },
  { id: 18, name: '月亮', nameEn: 'The Moon', meaning: '幻觉、恐惧、潜意识', reversed: '释放恐惧、困惑解除', type: 'major' },
  { id: 19, name: '太阳', nameEn: 'The Sun', meaning: '喜悦、成功、活力', reversed: '暂时的阴霾、过度乐观', type: 'major' },
  { id: 20, name: '审判', nameEn: 'Judgement', meaning: '重生、内在召唤、宽恕', reversed: '自我怀疑、拒绝召唤', type: 'major' },
  { id: 21, name: '世界', nameEn: 'The World', meaning: '完成、成就、旅行', reversed: '未完成、缺乏闭合', type: 'major' },
  
  // 小阿卡纳 - 权杖 (14张)
  { id: 22, name: '权杖王牌', nameEn: 'Ace of Wands', meaning: '新的开始、灵感、激情', reversed: '延迟、缺乏激情', type: 'wands' },
  { id: 23, name: '权杖二', nameEn: 'Two of Wands', meaning: '规划、决定、发现', reversed: '恐惧未知、拖延', type: 'wands' },
  { id: 24, name: '权杖三', nameEn: 'Three of Wands', meaning: '扩张、远见、等待', reversed: '挫折、延迟', type: 'wands' },
  { id: 25, name: '权杖四', nameEn: 'Four of Wands', meaning: '庆祝、和谐、放松', reversed: '缺乏和谐、紧张', type: 'wands' },
  { id: 26, name: '权杖五', nameEn: 'Five of Wands', meaning: '冲突、竞争、张力', reversed: '避免冲突、内部斗争', type: 'wands' },
  { id: 27, name: '权杖六', nameEn: 'Six of Wands', meaning: '成功、骄傲、公众认可', reversed: '虚假成功、自我膨胀', type: 'wands' },
  { id: 28, name: '权杖七', nameEn: 'Seven of Wands', meaning: '挑战、防御、坚持', reversed: '感到不知所措、放弃', type: 'wands' },
  { id: 29, name: '权杖八', nameEn: 'Eight of Wands', meaning: '快速行动、移动、旅行', reversed: '延迟、挫折', type: 'wands' },
  { id: 30, name: '权杖九', nameEn: 'Nine of Wands', meaning: '韧性、坚持、防御', reversed: '疲惫、不堪重负', type: 'wands' },
  { id: 31, name: '权杖十', nameEn: 'Ten of Wands', meaning: '负担、责任、努力', reversed: '卸下负担、委托他人', type: 'wands' },
  { id: 32, name: '权杖侍从', nameEn: 'Page of Wands', meaning: '灵感、新想法、发现', reversed: '拖延、缺乏计划', type: 'wands' },
  { id: 33, name: '权杖骑士', nameEn: 'Knight of Wands', meaning: '行动、冒险、冲动', reversed: '急躁、鲁莽', type: 'wands' },
  { id: 34, name: '权杖王后', nameEn: 'Queen of Wands', meaning: '自信、独立、决心', reversed: '自私、不安全感', type: 'wands' },
  { id: 35, name: '权杖国王', nameEn: 'King of Wands', meaning: '领导力、愿景、企业家精神', reversed: '专制、冲动', type: 'wands' },
  
  // 小阿卡纳 - 圣杯 (14张)
  { id: 36, name: '圣杯王牌', nameEn: 'Ace of Cups', meaning: '新的爱情、情感直觉', reversed: '情感受阻、悲伤', type: 'cups' },
  { id: 37, name: '圣杯二', nameEn: 'Two of Cups', meaning: '伙伴关系、统一、关系', reversed: '失衡、分手', type: 'cups' },
  { id: 38, name: '圣杯三', nameEn: 'Three of Cups', meaning: '庆祝、友谊、群体', reversed: '过度、社交疲劳', type: 'cups' },
  { id: 39, name: '圣杯四', nameEn: 'Four of Cups', meaning: '沉思、冷漠、无聊', reversed: '觉醒、新机会', type: 'cups' },
  { id: 40, name: '圣杯五', nameEn: 'Five of Cups', meaning: '失去、悲伤、失望', reversed: '接受、走出悲伤', type: 'cups' },
  { id: 41, name: '圣杯六', nameEn: 'Six of Cups', meaning: '怀旧、童年、纯真', reversed: '活在过去、不成熟', type: 'cups' },
  { id: 42, name: '圣杯七', nameEn: 'Seven of Cups', meaning: '选择、幻想、幻觉', reversed: '清晰、现实', type: 'cups' },
  { id: 43, name: '圣杯八', nameEn: 'Eight of Cups', meaning: '离开、放弃、探索', reversed: '害怕改变、停滞', type: 'cups' },
  { id: 44, name: '圣杯九', nameEn: 'Nine of Cups', meaning: '满足、奢侈、愿望实现', reversed: '贪心、不满足', type: 'cups' },
  { id: 45, name: '圣杯十', nameEn: 'Ten of Cups', meaning: '和谐、家庭、幸福', reversed: '家庭不和、破裂', type: 'cups' },
  { id: 46, name: '圣杯侍从', nameEn: 'Page of Cups', meaning: '创造力、直觉、敏感性', reversed: '情绪不稳定', type: 'cups' },
  { id: 47, name: '圣杯骑士', nameEn: 'Knight of Cups', meaning: '浪漫、魅力、想象力', reversed: '情绪化、不现实', type: 'cups' },
  { id: 48, name: '圣杯王后', nameEn: 'Queen of Cups', meaning: '直觉、同情、情感安全', reversed: '不安全感、依赖性', type: 'cups' },
  { id: 49, name: '圣杯国王', nameEn: 'King of Cups', meaning: '情感平衡、同情心、智慧', reversed: '情绪不稳定、操控', type: 'cups' },
  
  // 小阿卡纳 - 宝剑 (14张)
  { id: 50, name: '宝剑王牌', nameEn: 'Ace of Swords', meaning: '突破、新想法、精神清晰', reversed: '困惑、思维受阻', type: 'swords' },
  { id: 51, name: '宝剑二', nameEn: 'Two of Swords', meaning: '困难决定、僵局、避免真相', reversed: '信息过载、决定', type: 'swords' },
  { id: 52, name: '宝剑三', nameEn: 'Three of Swords', meaning: '心碎、悲伤、痛苦', reversed: '恢复、继续前进', type: 'swords' },
  { id: 53, name: '宝剑四', nameEn: 'Four of Swords', meaning: '休息、恢复、沉思', reversed: '休息不足、焦虑', type: 'swords' },
  { id: 54, name: '宝剑五', nameEn: 'Five of Swords', meaning: '冲突、失败、背叛', reversed: '走开、妥协', type: 'swords' },
  { id: 55, name: '宝剑六', nameEn: 'Six of Swords', meaning: '过渡、改变、远离', reversed: '抵制变化', type: 'swords' },
  { id: 56, name: '宝剑七', nameEn: 'Seven of Swords', meaning: '欺骗、策略、逃跑', reversed: '忏悔、回归诚实', type: 'swords' },
  { id: 57, name: '宝剑八', nameEn: 'Eight of Swords', meaning: '束缚、限制、自我设限', reversed: '释放、开悟', type: 'swords' },
  { id: 58, name: '宝剑九', nameEn: 'Nine of Swords', meaning: '焦虑、担忧、噩梦', reversed: '释放焦虑、真相', type: 'swords' },
  { id: 59, name: '宝剑十', nameEn: 'Ten of Swords', meaning: '痛苦、结束、背叛', reversed: '恢复、治愈', type: 'swords' },
  { id: 60, name: '宝剑侍从', nameEn: 'Page of Swords', meaning: '好奇心、新想法、沟通', reversed: '八卦、不敏感', type: 'swords' },
  { id: 61, name: '宝剑骑士', nameEn: 'Knight of Swords', meaning: '行动、野心、追求', reversed: '鲁莽、残忍', type: 'swords' },
  { id: 62, name: '宝剑王后', nameEn: 'Queen of Swords', meaning: '独立、客观、直接', reversed: '冷漠、孤立', type: 'swords' },
  { id: 63, name: '宝剑国王', nameEn: 'King of Swords', meaning: '智力、权威、真理', reversed: '滥用权力、操控', type: 'swords' },
  
  // 小阿卡纳 - 星币 (14张)
  { id: 64, name: '星币王牌', nameEn: 'Ace of Pentacles', meaning: '新的经济机会、繁荣', reversed: '错失机会、贪婪', type: 'pentacles' },
  { id: 65, name: '星币二', nameEn: 'Two of Pentacles', meaning: '平衡、适应、时间管理', reversed: '失衡、压力', type: 'pentacles' },
  { id: 66, name: '星币三', nameEn: 'Three of Pentacles', meaning: '团队合作、协作、技能', reversed: '缺乏合作、平庸', type: 'pentacles' },
  { id: 67, name: '星币四', nameEn: 'Four of Pentacles', meaning: '安全、保守、控制', reversed: '贪婪、吝啬', type: 'pentacles' },
  { id: 68, name: '星币五', nameEn: 'Five of Pentacles', meaning: '经济困难、贫困、孤独', reversed: '恢复、财务改善', type: 'pentacles' },
  { id: 69, name: '星币六', nameEn: 'Six of Pentacles', meaning: '慷慨、慈善、分享财富', reversed: '债务、不平衡', type: 'pentacles' },
  { id: 70, name: '星币七', nameEn: 'Seven of Pentacles', meaning: '耐心、投资、长期目标', reversed: '不耐烦、缺乏成果', type: 'pentacles' },
  { id: 71, name: '星币八', nameEn: 'Eight of Pentacles', meaning: '勤奋、技能发展、勤奋', reversed: '懒惰、缺乏技能', type: 'pentacles' },
  { id: 72, name: '星币九', nameEn: 'Nine of Pentacles', meaning: '奢华、自给自足、成就感', reversed: '过度消费、依赖', type: 'pentacles' },
  { id: 73, name: '星币十', nameEn: 'Ten of Pentacles', meaning: '遗产、家庭、长期成功', reversed: '财务纠纷、失去遗产', type: 'pentacles' },
  { id: 74, name: '星币侍从', nameEn: 'Page of Pentacles', meaning: '野心、勤奋、学习', reversed: '贪婪、缺乏焦点', type: 'pentacles' },
  { id: 75, name: '星币骑士', nameEn: 'Knight of Pentacles', meaning: '勤奋、可靠、脚踏实地', reversed: '固执、缓慢', type: 'pentacles' },
  { id: 76, name: '星币王后', nameEn: 'Queen of Pentacles', meaning: '养育、实用、慷慨', reversed: '过度物质主义、自给自足', type: 'pentacles' },
  { id: 77, name: '星币国王', nameEn: 'King of Pentacles', meaning: '财富、商业、领导力', reversed: '贪婪、腐败', type: 'pentacles' }
]

// 牌阵数据
const spreads = {
  single: {
    name: '单张牌',
    description: '快速获取针对单一问题的直接答案',
    cardCount: 1,
    positions: ['核心指引']
  },
  three_card: {
    name: '三张牌',
    description: '了解过去、现在和未来的能量流动',
    cardCount: 3,
    positions: ['过去', '现在', '未来']
  },
  celtic_cross: {
    name: '凯尔特十字',
    description: '深入探索复杂问题的全面分析',
    cardCount: 10,
    positions: ['现状', '挑战', '过去', '未来', '潜在结果', '近期', '自己看法', '外部影响', '希望与恐惧', '最终结果']
  },
  love: {
    name: '爱情牌阵',
    description: '探索感情关系和爱情问题',
    cardCount: 5,
    positions: ['你的心态', '对方的心态', '关系现状', '挑战', '建议']
  },
  career: {
    name: '事业牌阵',
    description: '分析职业发展和工作状况',
    cardCount: 4,
    positions: ['当前状况', '优势', '挑战', '建议']
  },
  wealth: {
    name: '财运牌阵',
    description: '了解财务状况和财富运势',
    cardCount: 5,
    positions: ['当前财务', '收入来源', '支出情况', '潜在机会', '建议']
  }
}

// 问题类型
const questionTypes = [
  { id: 'love', name: '爱情', icon: '❤️', prompts: ['我近期的感情运势如何？', '我和他/她的发展前景？', '如何改善我当前的感情状况？'] },
  { id: 'career', name: '事业', icon: '💼', prompts: ['我近期的工作运势如何？', '我是否应该换工作？', '如何提升我的事业发展？'] },
  { id: 'wealth', name: '财运', icon: '💰', prompts: ['我近期的财运如何？', '我是否适合投资？', '如何改善我的财务状况？'] },
  { id: 'health', name: '健康', icon: '🌟', prompts: ['我近期的健康状况如何？', '如何改善我的身体状态？', '需要注意哪些健康问题？'] },
  { id: 'study', name: '学业', icon: '📚', prompts: ['我近期的学习运势如何？', '考试能否顺利通过？', '如何提升学习效率？'] },
  { id: 'custom', name: '自定义', icon: '✨', prompts: ['我想了解...的问题', '关于...我想知道', '请帮我分析...'] }
]

module.exports = {
  tarotCards,
  spreads,
  questionTypes
}
