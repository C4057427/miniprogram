// 咖啡店首页逻辑
Page({
  /**
   * 页面的初始数据
   */
  data: {
    // 轮播图数据
    banners: [
      {
        id: 1,
        imageUrl: 'https://via.placeholder.com/750x640/8B4513/FFFFFF?text=Banner+1'
      },
      {
        id: 2,
        imageUrl: 'https://via.placeholder.com/750x640/A0522D/FFFFFF?text=Banner+2'
      },
      {
        id: 3,
        imageUrl: 'https://via.placeholder.com/750x640/D2691E/FFFFFF?text=Banner+3'
      }
    ],
    
    // 分类数据
    categories: [
      {
        id: 1,
        name: '美式',
        icon: 'https://via.placeholder.com/120/8B4513/FFFFFF?text=Coffee'
      },
      {
        id: 2,
        name: '拿铁',
        icon: 'https://via.placeholder.com/120/A0522D/FFFFFF?text=Latte'
      },
      {
        id: 3,
        name: '卡布',
        icon: 'https://via.placeholder.com/120/D2691E/FFFFFF?text=Cappuccino'
      },
      {
        id: 4,
        name: '甜品',
        icon: 'https://via.placeholder.com/120/CD853F/FFFFFF?text=Dessert'
      }
    ],
    
    // 优惠活动
    promotion: {
      title: '新用户专享',
      description: '首单立减15元',
      imageUrl: 'https://via.placeholder.com/360/FFD700/8B4513?text=Promo'
    },
    
    // 今日推荐
    recommendList: [
      {
        id: 1,
        name: '焦糖玛奇朵',
        imageUrl: 'https://via.placeholder.com/560/8B4513/FFFFFF?text=Caramel+Macchiato',
        price: '32.00',
        originalPrice: '38.00',
        tags: ['热销', '推荐']
      },
      {
        id: 2,
        name: '摩卡咖啡',
        imageUrl: 'https://via.placeholder.com/560/A0522D/FFFFFF?text=Mocha',
        price: '28.00',
        tags: ['新品']
      },
      {
        id: 3,
        name: '冰美式',
        imageUrl: 'https://via.placeholder.com/560/D2691E/FFFFFF?text=Iced+Americano',
        price: '24.00',
        tags: ['经典']
      }
    ],
    
    // 热门商品
    productList: [
      {
        id: 1,
        name: '经典拿铁',
        description: '香浓顺滑',
        imageUrl: 'https://via.placeholder.com/640/8B4513/FFFFFF?text=Latte',
        price: '28.00',
        rating: 4.8,
        salesCount: 999,
        isHot: true,
        isNew: false
      },
      {
        id: 2,
        name: '美式咖啡',
        description: '浓郁醇香',
        imageUrl: 'https://via.placeholder.com/640/A0522D/FFFFFF?text=Americano',
        price: '22.00',
        rating: 4.7,
        salesCount: 888,
        isHot: true,
        isNew: false
      },
      {
        id: 3,
        name: '卡布奇诺',
        description: '绵密奶泡',
        imageUrl: 'https://via.placeholder.com/640/D2691E/FFFFFF?text=Cappuccino',
        price: '30.00',
        rating: 4.9,
        salesCount: 777,
        isHot: false,
        isNew: true
      },
      {
        id: 4,
        name: '焦糖拿铁',
        description: '甜蜜时光',
        imageUrl: 'https://via.placeholder.com/640/CD853F/FFFFFF?text=Caramel+Latte',
        price: '32.00',
        rating: 4.8,
        salesCount: 666,
        isHot: false,
        isNew: false
      }
    ]
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    console.log('页面加载');
    // 可以在这里调用接口获取数据
  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {
    console.log('页面渲染完成');
  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {
    console.log('页面显示');
  },

  /**
   * 分类点击事件
   */
  onCategoryTap(e) {
    const categoryId = e.currentTarget.dataset.id;
    console.log('点击分类:', categoryId);
    // 跳转到分类页面
    // wx.navigateTo({
    //   url: `/pages/category/category?id=${categoryId}`
    // });
  },

  /**
   * 优惠活动点击事件
   */
  onPromotionTap() {
    console.log('点击优惠活动');
    // 跳转到活动详情页
    // wx.navigateTo({
    //   url: '/pages/promotion/promotion'
    // });
  },

  /**
   * 商品点击事件
   */
  onProductTap(e) {
    const productId = e.currentTarget.dataset.id;
    console.log('点击商品:', productId);
    // 跳转到商品详情页
    // wx.navigateTo({
    //   url: `/pages/product/product?id=${productId}`
    // });
  },

  /**
   * 查看更多
   */
  onViewMore(e) {
    const type = e.currentTarget.dataset.type;
    console.log('查看更多:', type);
    // 跳转到列表页
    // wx.navigateTo({
    //   url: `/pages/list/list?type=${type}`
    // });
  },

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh() {
    console.log('下拉刷新');
    // 刷新数据
    setTimeout(() => {
      wx.stopPullDownRefresh();
    }, 1000);
  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom() {
    console.log('上拉加载更多');
    // 加载更多数据
  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage() {
    return {
      title: '发现一家超棒的咖啡店！',
      path: '/pages/index/index',
      imageUrl: 'https://via.placeholder.com/750x640/8B4513/FFFFFF?text=Share'
    };
  }
});
