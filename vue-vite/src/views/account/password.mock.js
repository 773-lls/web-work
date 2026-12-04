const OLD = '123456'   // 演示用的「数据库里的旧密码」

export default [
    {
        url: '/api/account/password',
        method: 'post',
        response: ({ body }) => {
            if (!body.used || !body.next || !body.assure)
                return {
                    code: '400',
                    msg: '三个密码框都要填',
                    data: null }
            if (body.next.length < 6)
                return {
                    code: '400',
                    msg: '新密码至少 6 位',
                    data: null }
            if (body.next === body.used)
                return {
                    code: '1003',
                    msg: '新密码不能和旧密码相同',
                    data: null }
            if (body.next !== body.assure)
                return {
                    code: '1002',
                    msg: '两次输入的新密码不一致',
                    data: null }
            if (body.used !== OLD)
                return {
                    code: '1001',
                    msg: '旧密码不正确',
                    data: null }
                return {
                    code: '200',
                    msg: '密码修改成功',
                    data: null }
        },
    },
]