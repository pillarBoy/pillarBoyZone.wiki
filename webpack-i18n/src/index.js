var a = 123
function test() {
  a++;
}
test()

const worker = new Worker('./webworker.js')
worker.addEventListener('message', function(data) {
  console.log(data);
})

worker.addEventListener('error', function(err) {
  console.log(err)
})

worker.postMessage({msg: 'add', type: 'add', count: 1})