// app.js
import express from 'express'
import cors from 'cors'
import mysql from 'mysql2/promise'

const app = express()

app.use(cors())
app.use(express.json())

const db = mysql.createPool({
    host: 'localhost',
    user: 'root',
    port: '3306',
    password: '1234',
    database: 'shang-cheng'
})

// 用户登录
app.post('/login', async (req, res) => {
    const { username, password } = req.body
    const [rows] = await db.query(
        'SELECT * FROM user WHERE userName = ? AND passWord = ?',
        [username, password]
    )

    if (rows.length > 0) {
        res.send({ success: true, msg: '登录成功', sf: rows[0].identity, username: rows[0].username })
    } else {
        res.send({ success: false, msg: '账号或密码错误' })
    }
})

// 查询所有用户
app.get('/list', async (req, res) => {
    const [rows] = await db.query('SELECT * FROM user')
    res.send(rows)
})

// 新增用户
app.post('/add', async (req, res) => {
    const { userName, passWord } = req.body
    const identity = "user"
    console.log(userName, passWord)
    await db.query('INSERT INTO user (userName, passWord, identity) VALUES (?,?,?)', [userName, passWord, identity])
    res.send({ msg: '新增成功' })
})

// 修改用户
app.post('/update', async (req, res) => {
    const { id, userName, passWord } = req.body
    await db.query('UPDATE user SET userName=?, passWord=? WHERE id=?', [userName, passWord, id])
    res.send({ msg: '修改成功' })
})

// 删除用户
app.post('/delete', async (req, res) => {
    const { id } = req.body
    await db.query('DELETE FROM user WHERE id=?', [id])
    res.send({ msg: '删除成功' })
})

//获取商品
app.get('/goods', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT id, name, price, quantity, type FROM goods ORDER BY RAND() LIMIT 6')
        res.json(rows)
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

// 查询所有商品
app.get('/goods/list', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT id, name, price, quantity, type FROM goods')
        res.send(rows)
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

// 新增商品
app.post('/goods/add', async (req, res) => {
    try {
        const { name, price, quantity, type } = req.body
        await db.query(
            'INSERT INTO goods (name, price, quantity, type) VALUES (?,?,?,?)',
            [name, price, quantity, type]
        )
        res.send({ msg: '商品新增成功' })
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

// 修改商品
app.post('/goods/update', async (req, res) => {
    try {
        const { id, name, price, quantity, type } = req.body
        await db.query(
            'UPDATE goods SET name=?, price=?, quantity=?, type=? WHERE id=?',
            [name, price, quantity, type, id]
        )
        res.send({ msg: '商品修改成功' })
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

// 删除商品
app.post('/goods/delete', async (req, res) => {
    try {
        const { id } = req.body
        await db.query('DELETE FROM goods WHERE id=?', [id])
        res.send({ msg: '商品删除成功' })
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

// 根据分类查询商品
app.get('/goods/type', async (req, res) => {
  try {
    const { type } = req.query
    const [rows] = await db.query('SELECT id, name, price, quantity, type FROM goods WHERE type = ?', [type])
    res.json(rows)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

app.listen(1234, () => {
    console.log('服务器运行在本地1234端口')
})