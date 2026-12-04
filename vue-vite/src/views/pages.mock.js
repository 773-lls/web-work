const pages = {
    '/home': { color: '#f56c6c', title: '首页' },
    '/common': { color: '#000000', title: '常用' },
    '/app': { color: '#409eff', title: '应用中心' },
    '/course': { color: '#67c23a', title: '课程' },
    '/major': { color: '#adff2f', title: '微专业报名' },
    '/note': { color: '#696969', title: '笔记' },
    '/message': { color: '#bc8f8f', title: '消息' },
    '/group': { color: '#4169e1', title: '小组' },
    '/cloud': { color: '#8b4513', title: '云盘' },
    '/contact': { color: '#8b4513', title: '通讯录' },
}

export default [{
    url: '/api/pages',
    method: 'get',
    response: () => ({
        code: '200',
        msg: '获取成功',
        data: pages
    })
}]