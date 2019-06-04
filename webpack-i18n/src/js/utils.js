function addLang(url) {
  if (url.match(/\?/g)) {
    url += '&locale=' + location.pathname.replace(/\.html/, '').replace(/^\//, '');
  } else {
    url += '?locale=' + location.pathname.replace(/\.html/, '').replace(/^\//, '').replace(/\/$/, '');
  }
  return url;
}

function getFn(url, fn) { // URL:请求url, fn: 回调函数 
  url = addLang(url);
  var xhr1 = new XMLHttpRequest();
  xhr1.onreadystatechange = function () {
    if (xhr1.readyState === 4) {
      if (xhr1.status >= 200 && xhr1.status < 300 || xhr1.status === 304) {
        var res = null;
        try {
          res = JSON.parse(xhr1.responseText);
        } catch (error) {
          throw error;
        }
        res && fn(res);
      } else {
        throw '请求出错' + xhr1.status;
      }
    }
  };
  xhr1.open('GET', url, true);
  xhr1.withCredentials = true;
  xhr1.setRequestHeader('Content-type', 'application/x-www-form-urlencoded');
  xhr1.setRequestHeader('Bk-Device-Id', window.deviceid);
  // xhr1.setRequestHeader('Accept-Language',LOCALE );
  xhr1.send(null);
}

function postFn(url, fn, param) { // URL:请求url, fn: 回调函数 ,params: 格式 ‘param1=value;param2 = value1....’
  url = addLang(url);
  var xhr2 = new XMLHttpRequest();
  xhr2.onreadystatechange = function () {
    if (xhr2.readyState === XMLHttpRequest.DONE) {
      if (xhr2.status >= 200 && xhr2.status < 300 || xhr2.status === 304) {
        var res = null;
        try {
          res = JSON.parse(xhr2.responseText);
        } catch (error) {
          throw error;
        }
        res && fn(res);
      } else {
        throw '请求出错'+ xhr2.status;
      }
    }
  };
  xhr2.open('post', url, true);
  xhr2.withCredentials = true;
  xhr2.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
  xhr2.setRequestHeader('Bk-Device-Id', window.deviceid);
  // xhr2.setRequestHeader('Accept-Language',LOCALE );
  xhr2.send(param);
}

export {
  getFn, postFn
}