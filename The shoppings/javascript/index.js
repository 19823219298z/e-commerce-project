//商品渲染函数
function renderGoods(data, container) {
    data.forEach(item => {
        //创建商品卡片元素
        const goodsCard = document.createElement('div');
        goodsCard.className = 'goods-card';
        goodsCard.dataset.id = item.id;
        const keys = ['img', 'name', 'price', 'sales'];
        keys.forEach(key => {
            const element = document.createElement(key === 'img' ? 'img' : 'p');
            if (key === 'img') {
                //处理图片字段
                element.src = item[key];
                element.alt = item.name;
                element.className = 'goods-img';
            } else {
                //处理文本字段
                element.textContent = key === 'price' ? `￥${item[key]}` : (key === 'sales' ? `销量：${item[key]}+` : item[key]);
                element.className = `goods-${key}`;
            }
            goodsCard.appendChild(element);
        });

        //点击商品跳转函数
        goodsCard.onclick = function(){
            const goodsId = this.dataset.id;
            //跳转页面
            window.open(`goods-detail.html?id=${goodsId}`, '_blank');
        };
        container.appendChild(goodsCard);
    });
}

// 登录状态管理函数
function checkLoginStatus() {
    // 从localStorage获取登录状态
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const loginRegister = document.querySelector('.login-register');
    const userCenter = document.querySelector('.user-center');
    
    if (isLoggedIn) {
        // 已登录，显示个人中心，隐藏登录/注册
        loginRegister.style.display = 'none';
        userCenter.style.display = 'block';
    } else {
        // 未登录，显示登录/注册，隐藏个人中心
        loginRegister.style.display = 'block';
        userCenter.style.display = 'none';
    }
}

window.addEventListener('load', () => {
    // 检查登录状态
    checkLoginStatus();
    
    fetch('./jsondata/goods.json')
        .then(response => response.json())
        .then(data => {
            console.log(data);
            const goodsList = data.flatMap(category => category.goodsList);
            const goodsContainer = document.querySelector('#goodsContainer');
            renderGoods(goodsList, goodsContainer);
        })
        .catch(error => console.error('Error fetching data:', error));
})

/*图片轮播实现*/
const imgList = [
    'imgs/banner1.jpg',
    'imgs/banner2.jpg',
    'imgs/banner3.jpg',
    'imgs/banner4.jpg',
    'imgs/banner5.jpg'
];
let index = 0;
const bannerImg = document.getElementById('banner');
//计时器切换图片
setInterval(() => {
    bannerImg.style.opacity = 0;
    setTimeout(() => {
        index = (index + 1) % imgList.length;
        bannerImg.src = imgList[index];
        bannerImg.style.opacity = 1;
    }, 500)
}, 3000);

