const { Coffee } = require('../models')

module.exports = {
  
  // GET /coffees
  async index(req, res) {
    try {
      const coffees = await Coffee.findAll()
      res.send(coffees)
    } catch (err) {
      res.status(500).send({ error: 'ไม่สามารถดึงข้อมูลกาแฟได้' })
    }
  },

  // GET /coffee/:coffeeId
  async show(req, res) {
    try {
      const coffee = await Coffee.findByPk(req.params.coffeeId)
      res.send(coffee)
    } catch (err) {
      res.status(500).send({ error: 'ไม่พบข้อมูลกาแฟ' })
    }
  },

  // POST /coffee
  async create(req, res) {
    try {
      const coffee = await Coffee.create(req.body)
      res.send(coffee)
    } catch (err) {
      res.status(500).send({ error: 'สร้างกาแฟไม่สำเร็จ' })
    }
  },

  // PUT /coffee/:coffeeId
  async put(req, res) {
    try {
      await Coffee.update(req.body, { where: { id: req.params.coffeeId } })
      res.send(req.body)
    } catch (err) {
      res.status(500).send({ error: 'แก้ไขไม่สำเร็จ' })
    }
  },

  // DELETE /coffee/:coffeeId
  async remove(req, res) {
    try {
      await Coffee.destroy({ where: { id: req.params.coffeeId } })
      res.send({ status: 'deleted' })
    } catch (err) {
      res.status(500).send({ error: 'ลบไม่สำเร็จ' })
    }
  }

}
