Component({
  options: {
    addGlobalClass: true
  },

  properties: {
    spot: {
      type: Object,
      value: {}
    },
    mode: {
      type: String,
      value: 'vertical'
    }
  },

  methods: {
    goDetail() {
      const { id } = this.data.spot;
      if (!id) return;
      wx.navigateTo({
        url: `/pages/detail/detail?id=${id}`
      });
    }
  }
});
