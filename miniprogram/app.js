// app.js
App({
  globalData: {
    userInfo: null,
    birthday: null,
    isLoggedIn: false,
    userId: null,
    adminList: ['o6_bmjrPTlm6_2sgVt7hMZOPfL2M'], // 管理员openId列表，实际使用时替换
    deepseekApiKey: '' // 需要在云函数中配置
  },

  onLaunch() {
    // 检查登录状态
    this.checkLoginStatus()
    // 检查生日信息
    this.checkBirthday()
    // 初始化云开发
    if (wx.cloud) {
      wx.cloud.init({
        env: 'your-env-id', // 需要替换为实际环境ID
        traceUser: true
      })
    }
  },

  // 检查登录状态
  checkLoginStatus() {
    const userInfo = wx.getStorageSync('userInfo')
    if (userInfo) {
      this.globalData.userInfo = userInfo
      this.globalData.isLoggedIn = true
      this.globalData.userId = userInfo.openId
    }
  },

  // 检查生日信息
  checkBirthday() {
    const birthday = wx.getStorageSync('birthday')
    if (birthday) {
      this.globalData.birthday = birthday
    }
  },

  // 保存生日
  saveBirthday(birthday) {
    this.globalData.birthday = birthday
    wx.setStorageSync('birthday', birthday)
  },

  // 保存用户信息
  saveUserInfo(userInfo) {
    this.globalData.userInfo = userInfo
    this.globalData.isLoggedIn = true
    this.globalData.userId = userInfo.openId
    wx.setStorageSync('userInfo', userInfo)
  },

  // 检查是否是管理员
  isAdmin() {
    return this.globalData.adminList.includes(this.globalData.userId)
  }
})
