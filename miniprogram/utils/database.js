// 数据库操作工具
const db = wx.cloud.database()

// 获取用户集合
const getUserCollection = () => {
  return db.collection('users')
}

// 获取塔罗占卜记录集合
const getTarotRecordCollection = () => {
  return db.collection('tarot_records')
}

// 获取每日运势记录集合
const getDailyFortuneCollection = () => {
  return db.collection('daily_fortune')
}

// 获取人工咨询记录集合
const getManualRequestCollection = () => {
  return db.collection('manual_requests')
}

// 获取统计数据集合
const getStatisticsCollection = () => {
  return db.collection('statistics')
}

// 用户操作
const userOperations = {
  // 创建或更新用户
  async createOrUpdateUser(userInfo) {
    try {
      const { data } = await getUserCollection().where({
        _openid: '{openid}' // 云开发自动替换为用户的openid
      }).get()

      if (data.length === 0) {
        // 新用户
        return await getUserCollection().add({
          data: {
            createTime: db.serverDate(),
            updateTime: db.serverDate(),
            ...userInfo
          }
        })
      } else {
        // 更新用户
        return await getUserCollection().doc(data[0]._id).update({
          data: {
            updateTime: db.serverDate(),
            ...userInfo
          }
        })
      }
    } catch (error) {
      console.error('用户操作失败:', error)
      throw error
    }
  },

  // 获取用户信息
  async getUserInfo(openId) {
    try {
      const { data } = await getUserCollection().where({
        _openid: openId
      }).get()
      return data[0] || null
    } catch (error) {
      console.error('获取用户信息失败:', error)
      throw error
    }
  }
}

// 塔罗占卜记录操作
const tarotRecordOperations = {
  // 创建占卜记录
  async createRecord(recordData) {
    try {
      return await getTarotRecordCollection().add({
        data: {
          createTime: db.serverDate(),
          ...recordData
        }
      })
    } catch (error) {
      console.error('创建占卜记录失败:', error)
      throw error
    }
  },

  // 获取用户的占卜记录
  async getUserRecords(userId, limit = 20, skip = 0) {
    try {
      const { data } = await getTarotRecordCollection()
        .where({
          userId: userId
        })
        .orderBy('createTime', 'desc')
        .limit(limit)
        .skip(skip)
        .get()
      return data
    } catch (error) {
      console.error('获取占卜记录失败:', error)
      throw error
    }
  },

  // 获取所有占卜记录（管理员）
  async getAllRecords(limit = 100, skip = 0) {
    try {
      const { data } = await getTarotRecordCollection()
        .orderBy('createTime', 'desc')
        .limit(limit)
        .skip(skip)
        .get()
      return data
    } catch (error) {
      console.error('获取所有占卜记录失败:', error)
      throw error
    }
  }
}

// 每日运势记录操作
const dailyFortuneOperations = {
  // 创建或获取每日运势
  async createOrGetFortune(userId, date, fortuneData) {
    try {
      const { data } = await getDailyFortuneCollection()
        .where({
          userId: userId,
          date: date
        })
        .get()

      if (data.length === 0 && fortuneData) {
        // 创建新运势
        return await getDailyFortuneCollection().add({
          data: {
            createTime: db.serverDate(),
            userId: userId,
            date: date,
            ...fortuneData
          }
        })
      } else {
        // 返回已有运势
        return data[0]
      }
    } catch (error) {
      console.error('每日运势操作失败:', error)
      throw error
    }
  },

  // 获取用户运势历史
  async getUserFortuneHistory(userId, limit = 30, skip = 0) {
    try {
      const { data } = await getDailyFortuneCollection()
        .where({
          userId: userId
        })
        .orderBy('date', 'desc')
        .limit(limit)
        .skip(skip)
        .get()
      return data
    } catch (error) {
      console.error('获取运势历史失败:', error)
      throw error
    }
  }
}

// 人工咨询记录操作
const manualRequestOperations = {
  // 创建咨询请求
  async createRequest(requestData) {
    try {
      return await getManualRequestCollection().add({
        data: {
          createTime: db.serverDate(),
          status: 'pending', // pending, processing, completed
          ...requestData
        }
      })
    } catch (error) {
      console.error('创建咨询请求失败:', error)
      throw error
    }
  },

  // 获取用户的咨询请求
  async getUserRequests(userId, limit = 20, skip = 0) {
    try {
      const { data } = await getManualRequestCollection()
        .where({
          userId: userId
        })
        .orderBy('createTime', 'desc')
        .limit(limit)
        .skip(skip)
        .get()
      return data
    } catch (error) {
      console.error('获取咨询请求失败:', error)
      throw error
    }
  },

  // 获取所有咨询请求（管理员）
  async getAllRequests(status, limit = 50, skip = 0) {
    try {
      let query = getManualRequestCollection()
      if (status) {
        query = query.where({ status: status })
      }
      const { data } = await query
        .orderBy('createTime', 'desc')
        .limit(limit)
        .skip(skip)
        .get()
      return data
    } catch (error) {
      console.error('获取所有咨询请求失败:', error)
      throw error
    }
  },

  // 更新请求状态
  async updateStatus(requestId, status) {
    try {
      return await getManualRequestCollection().doc(requestId).update({
        data: {
          status: status,
          updateTime: db.serverDate()
        }
      })
    } catch (error) {
      console.error('更新请求状态失败:', error)
      throw error
    }
  }
}

// 统计数据操作
const statisticsOperations = {
  // 记录页面访问
  async recordPageView(pageName, userId) {
    try {
      const today = new Date().toISOString().split('T')[0]
      const { data } = await getStatisticsCollection()
        .where({
          date: today,
          pageName: pageName
        })
        .get()

      if (data.length === 0) {
        await getStatisticsCollection().add({
          data: {
            date: today,
            pageName: pageName,
            pv: 1,
            uv: userId ? 1 : 0,
            createTime: db.serverDate()
          }
        })
      } else {
        const record = data[0]
        await getStatisticsCollection().doc(record._id).update({
          data: {
            pv: record.pv + 1,
            uv: userId ? record.uv + 1 : record.uv
          }
        })
      }
    } catch (error) {
      console.error('记录页面访问失败:', error)
    }
  },

  // 获取统计数据（管理员）
  async getStatistics(startDate, endDate) {
    try {
      const { data } = await getStatisticsCollection()
        .where({
          date: db.command.gte(startDate).and(db.command.lte(endDate))
        })
        .orderBy('date', 'desc')
        .get()
      return data
    } catch (error) {
      console.error('获取统计数据失败:', error)
      throw error
    }
  }
}

module.exports = {
  userOperations,
  tarotRecordOperations,
  dailyFortuneOperations,
  manualRequestOperations,
  statisticsOperations
}
