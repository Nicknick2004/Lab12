let express = require('express')
let bodyParser = require('body-parser')
let cors = require('cors')

const app = express()

app.use(bodyParser.json())
app.use(bodyParser.urlencoded({ extended: true }))
app.use(cors())

// ============================================
// 🟢 ส่วนที่ 1: จำลอง Database (Array)
// ============================================

// เก็บเมนูกาแฟ
let coffees = [
    { id: 1, name: 'Americano', price: 45, type: 'hot', description: 'เข้มข้น หอมกรุ่น' },
    { id: 2, name: 'Latte', price: 55, type: 'iced', description: 'นุ่มละมุน ผสมนมสด' }
]

// เก็บข้อมูลผู้ใช้ (Users)
let users = [
    { id: 1, email: 'admin@test.com', password: '123', name: 'Admin', lastname: 'System' }
]

// เก็บข้อมูล Blogs
let blogs = [
    { id: 1, title: 'Hello Blog', content: 'Test', status: 'saved' }
]


// ============================================
// 🟡 ส่วนที่ 2: Authentication (Register / Login)
// ============================================

// REGISTER
app.post('/register', function (req, res) {
    const { email, password, name, lastname } = req.body

    const existingUser = users.find(u => u.email === email)
    if (existingUser) {
        return res.status(400).send({ error: 'อีเมลนี้ถูกใช้งานแล้ว' })
    }

    let lastId = users.length > 0 ? users[users.length - 1].id : 0

    const newUser = {
        id: lastId + 1,
        email: email,
        password: password,
        name: name || 'User',
        lastname: lastname || ''
    }

    users.push(newUser)
    res.send(newUser)
})

// LOGIN
app.post('/login', function (req, res) {
    const { email, password } = req.body

    const user = users.find(u => u.email === email && u.password === password)

    if (!user) {
        return res.status(403).send({ error: 'Email หรือ Password ไม่ถูกต้อง' })
    }

    res.send({
        user: user,
        token: 'mock-token-' + Date.now()
    })
})



// ============================================
// 🟠 ส่วนที่ 3: Users Management (Admin)
// ============================================

app.get('/users', function (req, res) {
    res.send(users)
})

app.get('/user/:userId', function (req, res) {
    let id = parseInt(req.params.userId)
    let user = users.find(u => u.id === id)
    res.send(user)
})

app.post('/user', function (req, res) {
    let newUser = req.body
    let lastId = users.length > 0 ? users[users.length - 1].id : 0
    newUser.id = lastId + 1
    users.push(newUser)
    res.send(newUser)
})

app.put('/user/:userId', function (req, res) {
    let id = parseInt(req.params.userId)
    let index = users.findIndex(u => u.id === id)
    users[index] = { ...users[index], ...req.body }
    res.send(users[index])
})

app.delete('/user/:userId', function (req, res) {
    let id = parseInt(req.params.userId)
    users = users.filter(u => u.id !== id)
    res.send({ status: 'ok' })
})


// ============================================
// 🔵 ส่วนที่ 4: Coffees Management
// ============================================

// GET: ดูเมนูทั้งหมด
app.get('/coffees', function (req, res) {
    res.send(coffees)
})

// GET: ดูรายเมนู
app.get('/coffee/:coffeeId', function (req, res) {
    let id = parseInt(req.params.coffeeId)
    let coffee = coffees.find(c => c.id === id)
    res.send(coffee)
})

// POST: เพิ่มเมนูใหม่
app.post('/coffee', function (req, res) {
    let newCoffee = req.body
    let lastId = coffees.length > 0 ? coffees[coffees.length - 1].id : 0
    newCoffee.id = lastId + 1
    coffees.push(newCoffee)
    res.send(newCoffee)
})

// PUT: แก้ไขเมนู
app.put('/coffee/:coffeeId', function (req, res) {
    let id = parseInt(req.params.coffeeId)
    let index = coffees.findIndex(c => c.id === id)
    coffees[index] = { ...coffees[index], ...req.body }
    res.send(coffees[index])
})

// DELETE: ลบเมนู
app.delete('/coffee/:coffeeId', function (req, res) {
    let id = parseInt(req.params.coffeeId)
    coffees = coffees.filter(c => c.id !== id)
    res.send({ status: 'ok' })
})


// ============================================
// 🟤 ส่วนที่ 5: Blog Management
// ============================================

// GET: Blog ทั้งหมด
app.get('/blogs', function (req, res) {
    res.send(blogs)
})

// GET: Blog รายตัว
app.get('/blog/:blogId', function (req, res) {
    let id = parseInt(req.params.blogId)
    let blog = blogs.find(b => b.id === id)
    res.send(blog)
})

// POST: เพิ่ม Blog
app.post('/blog', function (req, res) {
    let newBlog = req.body
    let lastId = blogs.length > 0 ? blogs[blogs.length - 1].id : 0
    newBlog.id = lastId + 1
    blogs.push(newBlog)
    res.send(newBlog)
})

// PUT: แก้ไข Blog
app.put('/blog/:blogId', function (req, res) {
    let id = parseInt(req.params.blogId)
    let index = blogs.findIndex(b => b.id === id)
    blogs[index] = { ...blogs[index], ...req.body }
    res.send(blogs[index])
})

// DELETE: ลบ Blog
app.delete('/blog/:blogId', function (req, res) {
    let id = parseInt(req.params.blogId)
    blogs = blogs.filter(b => b.id !== id)
    res.send({ status: 'ok' })
})


// ============================================
// หน้าแรก
// ============================================

app.get('/', (req, res) => {
    res.send('Coffee Shop API is running...');
})


// ============================================
// Start Server
// ============================================

let port = 8081
app.listen(port, function () {
    console.log('server running on ' + port)
})
