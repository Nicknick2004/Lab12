<template>
  <div>
    <h1>รายละเอียดเมนู</h1>

    <p>ชื่อ: {{ coffee.name }}</p>
    <p>ราคา: {{ coffee.price }}</p>
    <p>ประเภท: {{ coffee.type }}</p>
    <p>สถานะ: {{ coffee.status }}</p>

    <button @click="$router.push('/coffees')">กลับ</button>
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
  }
}
</script>
