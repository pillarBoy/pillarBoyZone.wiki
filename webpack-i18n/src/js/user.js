import { getFn, postFn } from './utils.js'

var isSafari = !!window.safari || (window.safari && window.safari.pushNotification || '').toString() === '[object SafariRemoteNotification]';
var baseUrl = isSafari ? 'https://wapi.bitkan.pro' : 'https://wapi.bitkan.info';
// var baseUrl = 'http://159.138.38.208:80';

function getUserInfo() {
  var url = baseUrl + '/v2/user/account/m_profile';
  getFn(url, function (res) {
    if (res.code === 0) { // 登录状态;
      document.querySelector('.accountSelect').style.display = 'block';
      document.querySelector('#userInfoList > li:nth-child(1)').innerText = res.data.name;
      document.querySelector('#userInfoList > li:nth-child(2)').innerText = res.data.id;
      document.querySelector('.login').style.display = 'none';
      document.querySelector('.register').style.display = 'none';
      document.querySelector('.isLoginNotice').style.display = 'none';
      document.querySelector('.noLoginNotice').style.display = 'block';
      document.getElementById('registerForm').style.display = 'none';
      document.getElementById('loginBtn').style.display = 'block';
    } else { //不是登录状态
      document.querySelector('.login').style.display = 'block';
      document.querySelector('.register').style.display = 'block';
      document.querySelector('.isLoginNotice').style.display = 'block';
      document.querySelector('.noLoginNotice').style.display = 'none';
      document.getElementById('registerForm').style.display = 'flex';
      document.getElementById('loginBtn').style.display = 'none';
    }
  })
}
getUserInfo();


function logout() {
  var url = baseUrl + '/account/m_logout';
  postFn(url, function (res) {
    if (res.result === 'success') {
      document.querySelector('.accountSelect').style.display = 'none'; // 账号隐藏
      // 登录注册按钮显示
      document.querySelector('.login').style.display = 'block';
      document.querySelector('.register').style.display = 'block';
      document.querySelector('.isLoginNotice').style.display = 'block';
      document.querySelector('.noLoginNotice').style.display = 'none';
      localStorage.setItem('user', null);
    }
  });
}

var accountShow = false;
function accountToggle() {
  accountShow = !accountShow;
  var accountDisplay = accountShow ? 'block' : 'none';
  document.querySelector('.accountSelect .selectOption').style.display = accountDisplay;
}

var langShow = false;
function langToggle() {
  langShow = !langShow;
  var langDisplay = langShow ? 'block' : 'none';
  document.querySelector('.languageSelect .selectOption').style.display = langDisplay;
}

function showNavBg() {
  var pcNav = document.querySelector('.pc-nav');
  if (window.scrollY > 120) {
    pcNav.style.backgroundColor = '#12141e';
    pcNav.style.borderBottom = '2px solid #000';
    document.querySelector('#pcNavRight').className = 'pc-nav-right has-vertical-line';
  } else {
    pcNav.style.backgroundColor = 'transparent';
    pcNav.style.borderBottom = '2px solid transparent';
    document.querySelector('#pcNavRight').className = 'pc-nav-right';
  }
}
window.onload = function () {
  setTradeHref();
  setDownloadHref();
  // 刷新的时候
  if (window.screenY > 0) {
    showNavBg()
  }

  window.onscroll = function () {
    showNavBg()
  }
}
function setTradeHref() { // 给所有跳转到trade的链接添加语言
  // var curLang = location.href.indexOf('/zh/')>=0?'zh':'en'; // 当前语言
  // var tradeHrefArr = document.getElementsByClassName('tradeLink');
  // for(var i1= 0;i1<tradeHrefArr.length;i1++){
  //    tradeHrefArr[i1].href = tradeHrefArr[i1].href.replace(location.origin,location.origin+'/'+curLang);
  // }
}
function setDownloadHref() { // 配置下载链接
  getFn(baseUrl + '/wapi/app/w_app_url', function (res) {
    if (res.code === 0) {
      document.getElementById('appleDownload').href = res.data.app_ios_us_url;
      document.getElementById('androidDownload').href = res.data.app_android_url;
    }
  });
}
