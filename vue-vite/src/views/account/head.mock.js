let avatar = ''   // 假装这是服务端存着的头像

export default [
    {
        url: '/api/user/avatar',
        method: 'post',
        response: ({ body }) => {
            if (!body.avatar) {
                return {
                    code: '400',
                    msg: '没有收到图片',
                    data: null }
            }
            if (body.avatar.length > 3 * 1024 * 1024) {
                return {
                    code: '1301',
                    msg: '图片太大，请换一张小一点的',
                    data: null }
            }
            avatar = body.avatar
            return {
                code: '200',
                msg: '头像已更新',
                data: { avatar } }
        },
    },
    {
        url: '/api/user/avatar',
        method: 'get',
        response: () => ({
            code: '200',
            msg: '获取成功',
            data: { avatar },
        }),
    }
]