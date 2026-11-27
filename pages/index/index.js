//index.js
//获取应用实例
const app = getApp()
/**
 * 计算加仓后的亏损比例
 * A: 当前持仓金额（市值）
 * B: 当前亏损比例（小数，如 -0.2 表示亏 20%）
 * C: 加仓金额
 */
function calcLossRatioAfterAdd(A, B, C) {
  if (A <= 0) {
    throw new Error("当前持仓金额 A 必须大于 0");
  }
  if (B <= -1) {
    throw new Error("当前亏损比例 B 不能小于等于 -100%");
  }
  if (C < 0) {
    throw new Error("加仓金额 C 不能为负数");
  }

  const costBefore = A / (1 + B); // 加仓前总成本
  const costAfter = costBefore + C; // 加仓后总成本
  const marketValueAfter = A + C; // 加仓后总市值

  return marketValueAfter / costAfter - 1;
}
Page({
  data: {
    A: "",
    B: "",
    C: "",
    hasResult: false,
    resultText: "",
  },
  //事件处理函数
  bindViewTap: function () {
    wx.navigateTo({
      url: '../stats/stats'
    })
  },
  onLoad: function () {
    if (app.globalData.userInfo) {
      this.setData({
        userInfo: app.globalData.userInfo,
        hasUserInfo: true
      })
    } else if (this.data.canIUse) {
      // 由于 getUserInfo 是网络请求，可能会在 Page.onLoad 之后才返回
      // 所以此处加入 callback 以防止这种情况
      app.userInfoReadyCallback = res => {
        this.setData({
          userInfo: res.userInfo,
          hasUserInfo: true
        })
      }
    } else {
      // 在没有 open-type=getUserInfo 版本的兼容处理
      wx.getUserInfo({
        success: res => {
          app.globalData.userInfo = res.userInfo
          this.setData({
            userInfo: res.userInfo,
            hasUserInfo: true
          })
        }
      })
    }
  },
  onShow() {
    if (typeof this.getTabBar === 'function' &&
      this.getTabBar()) {
      this.getTabBar().setData({
        selected: 2
      })
    }
  },

  onInputA(e) {
    this.setData({ A: e.detail.value });
  },

  onInputB(e) {
    this.setData({ B: e.detail.value });
  },

  onInputC(e) {
    this.setData({ C: e.detail.value });
  },
  onCalculate() {
    const { A, B, C } = this.data;

    const a = Number(A);
    const bPercent = Number(-B);
    const c = Number(C);

    // 基础校验
    if (!A || isNaN(a) || a <= 0) {
      wx.showToast({ title: "请输入有效的持仓金额", icon: "none" });
      return;
    }
    if (!B || isNaN(bPercent)) {
      wx.showToast({ title: "请输入有效的亏损比例", icon: "none" });
      return;
    }
    if (C === "" || isNaN(c) || c < 0) {
      wx.showToast({ title: "请输入有效的加仓金额", icon: "none" });
      return;
    }

    // 页面输入的是百分数（如 -20 表示亏 20%），转换为小数
    const b = bPercent / 100;

    try {
      const ratio = calcLossRatioAfterAdd(a, b, c);
      const percent = (ratio * 100).toFixed(2);
      this.setData({
        hasResult: true,
        resultText: `${percent}%`,
      });
    } catch (err) {
      wx.showToast({ title: err.message || "计算失败", icon: "none" });
    }
  },
})