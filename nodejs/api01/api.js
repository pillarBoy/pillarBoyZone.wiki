var http = require('http')

var app = http.createServer((req, res) => {
  const {url, mothod, headers} = req;

  if(url =='/' && mothod =='get') {
    res.send('hello')
  } else {
    res.end('404')
  }
})

app.listen(3000)
