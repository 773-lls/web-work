let profile = {
    id: '301692714',
    name: '覃青山',
    gender: 'male',
    phone: '177****0053',
    company: '重庆理工大学',
    orgs: [
        { name: '重庆理工大学', no: '12323020301' },
        { name: '重庆理工大学图书馆', no: '12323020301' },
    ],
}

export default [
    {
        url: '/api/user/profile',
        method: 'get',
        response: () => ({
            code: '200',
            msg: '获取成功',
            data: profile
        })
    },
    {
        url: '/api/user/profile',
        method: 'post',
        response: ({ body }) => {            // body 就是前端发来的对象
            if (!body.name)
                return {
                    code: '400',
                    msg: '姓名不能为空',
                    data: null }
            if (!/^\d{3}\*{4}\d{4}$|^1\d{10}$/.test(body.phone || '')) {
                return {
                    code: '400',
                    msg: '手机号格式不正确',
                    data: null }
            }

            profile = {
                ...profile, name: body.name, gender: body.gender, phone: body.phone, company: body.company }
            return {
                code: '200',
                msg: '保存成功',
                data: profile
            }
        },
    },
]