<template>
  <div>
    <h1>รายการเมนูกาแฟ</h1>
    <button @click="$router.push('/coffee/create')">เพิ่มเมนู</button>

    <table>
      <tr>
        <th>ชื่อ</th>
        <th>ราคา</th>
        <th>ประเภท</th>
        <th>สถานะ</th>
        <th>การจัดการ</th>
      </tr>
      <tr v-for="c in coffees" :key="c.id">
        <td>{{ c.name }}</td>
        <td>{{ c.price }}</td>
        <td>{{ c.type }}</td>
        <td>{{ c.status }}</td>
        <td>
          <button @click="$router.push('/coffee/' + c.id)">ดู</button>
          <button @click="$router.push('/coffee/edit/' + c.id)">แก้ไข</button>
          <button @click="deleteCoffee(c.id)">ลบ</button>
        </td>
      </tr>
    </table>
  </div>
</template>

<script>
import CoffeeService from '@/services/CoffeeService'

export default {
  data() {
    return {
      coffees: []
    }
  },
  async created() {
    this.coffees = (await CoffeeService.index()).data
  },
  methods: {
    async deleteCoffee(id) {
      await CoffeeService.delete(id)
      this.$router.go()  // reload หน้า
    }
  }
}
</script>
