postMessage('worker run')

function add(a) {
  return ++a;
}

this.addEventListener('message', function(msg) {
  console.log(msg);
  if (msg.data.type ==='add') {
    postMessage(add(msg.data.count))
  }
})