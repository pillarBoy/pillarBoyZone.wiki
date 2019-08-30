function rand(min, max) {
  return Math.random() * (max - min + 1) + min
}

var i = 0;
let arr = []
var sum = 200;
var num =  20;
/**
 * 红包每个人最小值 0.01
 * 最大值 200 -（红包数量 -1）* 0.01
 * @{ 
 *  200，5个红包
 *  最大值：200 - （5 - 1） * 0.01
 * }
 */

while(i < num) {
  i++;
  let ramdNum = rand(0.01, sum - (num - i) * 0.01);
  sum -= ramdNum
  console.log(sum);
  arr.push([ramdNum, i])
}

console.log(arr);


// 基于准备好的dom，初始化echarts实例
var myChart = echarts.init(document.getElementById('main'));

// 指定图表的配置项和数据
var option = {
  xAxis: {},
  yAxis: {},
  series: [{
      symbolSize: 20,
      data: arr,
      type: 'scatter'
  }]
};

// 使用刚指定的配置项和数据显示图表。
myChart.setOption(option);
