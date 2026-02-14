<template>
  <div>
    <h1>เพิ่มเมนูกาแฟ</h1>

    <form @submit.prevent="save">
      <input v-model="coffee.name" placeholder="ชื่อเมนู" />
      <input v-model="coffee.price" placeholder="ราคา" type="number" />
      <input v-model="coffee.type" placeholder="ประเภท" />
      <input v-model="coffee.status" placeholder="สถานะ" />
      <button>บันทึก</button>
    </form>
  </div>
</template>

<script>
import CoffeeService from '@/services/CoffeeService'

export default {
  data() {
    return {
      coffee: {}
    }
  },
  methods: {
    async save() {
      await CoffeeService.create(this.coffee)
      this.$router.push('/coffees')
    }
  }
}
</script>
