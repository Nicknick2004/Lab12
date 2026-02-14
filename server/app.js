const express = require('express')
const bodyParser = require('body-parser')
const cors = require('cors')

const app = express()

app.use(cors())
app.use(bodyParser.json())
app.use(bodyParser.urlencoded({ extended: true }))

require('./src/userPassport')      // ถ้ามี
require('./src/routes')(app)       // เรียก routes แค่ครั้งเดียวพอ

const config = require('./src/config/config')

app.listen(config.port, () => {
  console.log(`Server started on port ${config.port}`)
})
