// 组合两个函数

function add(a, b) {
  return a + b
}

function eq(c) {
  return c*c 
}

function compose(...[first, ...others]) {
  return function(...args) {
    let res = first(...args)
    others.forEach(fn => {
      res = fn(res)
    })
    return res
  }
}

// function
const composeFn = (...[first, ...others]) => (...args) => {
  let res = first(...args)
  others.forEach(fn => (res = fn(res)))
  return res;
}

// let s = composeFn(add, eq)(2,3)
// console.log(s);


class info {
  constructor() {
    this._name = '1'
  }
  set name(val) {
    console.log(val);
    if (val !== this._name) this._name = val
  }
  get name () {
    console.log('get');
    return this._name
  }
}

let n = new info()

n.name = 2;
n.name