select2.full.js 3136行修改 //20170509 wangshibao 阻止冒泡，否则ajax子表会到grid上
select2.full.js 1647行修改 //20180131 wangbin 防止选择事件改变title
select2.full.js 4017行修改 //20180131 wangbin 点击搜索框，阻止冒泡，防止grid推出编辑状态
select2.full.js 5355行修改 //20180210 wangbin 修复ajax子表里面，编辑搜索框内容会影响删除按钮位置
select2.full.js 增加列表高度配置  201805101020 by wzw
select2.full.js 20180807 wangbin 注释掉滚动到列表顶部
select2.full.js 20181019 wangbin 多选列表选择数据后，清空搜索框
select2.full.js 20181105 wangbin 防止单选可编辑，仅输入1字符（或者复制）时，无法回填
select2.full.js 20181219 wangbin 多语言适配
select2.full.js 增加cache方法 by wzw 201903191440
select2.full.js 增加查看配置方法 by wzw 201903191502
select2.full.js this.$container 在选中时对象可能已经销毁，导致无法正常注销$watchers的scroll导致的父节点滚动条失灵  201904291115 by wzw （场景在流程设计图，线的条件选中select2的数据可复现）
select2.full.js 解决数据title需求，201905201838 by wzw
select2.full.js 切换tab页签时body隐藏状态，不做处理  by wzw 201906221545
select2.full.js 自定义写入的选项点击时默认放在列表前位 by wzw 202003062018
select2.full.js Select2.prototype.open修改该方法，处于禁用状态时，不响应空格事件 by zhanghf 202007041438
