var http = require('http')
var url = require('url')

let routers = {}
class express {
  get(path, cb) {
    routers[`$${path}`] = {
      path,
      handle: cb,
      method: 'get'
    }
  }
  listen(port=3000) {
    const server = http.createServer((req, res) => {
      let {pathname, method} = url.parse(req.url, true)
      let route = routers[`$${pathname}`];
      if (route && route.method === method.toLowerCase() && route.path === pathname) {
        routers[`$${pathname}`].handle(req,res)
      }
    })
    server.listen(port)
  }
}


var app = new express()

app.get('/home', (req, res) => {
  res.end('home')
})
app.listen()