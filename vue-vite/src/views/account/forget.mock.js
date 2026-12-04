const CODE = '1234'   // 演示用的验证码

export default [
    {
        url: '/api/account/sms',
        method: 'post',
        response: ({ body }) => {
            if (!/^1\d{10}$/.test(body.phone || '')) {
                return {
                    code: '400',
                    msg: '手机号格式不对',
                    data: null }
            }
            return {
                code: '200',
                msg: '验证码已发送（演示码 1234）',
                data: { seconds: 60 } }
        },
    },
    {
        url: '/api/account/forget',
        method: 'post',
        response: ({ body }) => {
            if (!body.code) {
                return {
                    code: '400',
                    msg: '请填验证码',
                    data: null }
            }
            if (body.code !== CODE) {
                return {
                    code: '1101',
                    msg: '验证码不正确',
                    data: null }
            }
            if (!body.password || body.password.length < 6) {
                return {
                    code: '400',
                    msg: '新密码至少 6 位',
                    data: null }
            }
            return {
                code: '200',
                msg: '密码已重置',
                data: null }
        },
    },
]