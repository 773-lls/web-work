export default [
    {
        url: '/api/account/delete',
        method: 'post',
        response: ({ body }) => {
            if (!body.reason || body.reason.trim().length < 5) {
                return {
                    code: '1201',
                    msg: '注销原因请至少写 5 个字',
                    data: null }
            }
            return {
                code: '200',
                msg: '账号已注销',
                data: null }
        },
    },
]