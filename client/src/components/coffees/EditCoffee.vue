<template>
  <div>
    <h1>แก้ไขเมนู</h1>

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
  async created() {
    this.coffee = (await CoffeeService.show(this.$route.params.id)).data
  },
  methods: {
    async save() {
      await CoffeeService.update(this.$route.params.id, this.coffee)
      this.$router.push('/coffees')
    }
  }
}
</script>
