const nav = [
    { path: '/home', icon: 'HomeFilled', key: 'nav.home' },
    { path: '/common', icon: 'Star', key: 'nav.common' },
    { path: '/app', icon: 'Grid', key: 'nav.app' },
    { path: '/course', icon: 'Reading', key: 'nav.course' },
    { path: '/major', icon: 'Collection', key: 'nav.major' },
    { path: '/note', icon: 'Notebook', key: 'nav.note' },
    { path: '/message', icon: 'ChatDotRound', key: 'nav.message' },
    { path: '/group', icon: 'UserFilled', key: 'nav.group' },
    { path: '/cloud', icon: 'FolderOpened', key: 'nav.cloud' },
    { path: '/contact', icon: 'Phone', key: 'nav.contact' },
]

export default [{
    url: '/api/nav',
    method: 'get',
    response: () => ({
        code: '200',
        msg: '获取成功',
        data: nav
    })
}]