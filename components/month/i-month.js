const util = require("../../utils/util");

// components/month/i-month.js
Component({

  /**
   * 组件的属性列表
   */
  properties: {
    month: {
      type: Object,
      default:''
    },
    activeDateMapping: {
      type: Object,
      default: {}
    },
  },

  /**
   * 组件的初始数据
   */
  data: {
    weeks:[]
  },

  pageLifetimes: {
    show(){
      const date = new Date(this.properties.month.$y, this.properties.month.$M, this.properties.month.$D);
      const _weeks = util.generatorMonth(date);
      console.log('show weeks', _weeks)
      this.setData({weeks: _weeks})
    }
  },

  /**
   * 组件的方法列表
   */
  methods: {

  }
})