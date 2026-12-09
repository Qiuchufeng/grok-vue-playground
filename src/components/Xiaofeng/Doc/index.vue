<template>
  <div>
    <svg-icon icon-class="question" @click="goto" />
  </div>
</template>

<script>
export default {
  name: 'XiaofengDoc',
  data() {
    return {
      url: 'http://doc.xiaofeng.vip/xiaofeng-vue'
    }
  },
  methods: {
    goto() {
      window.open(this.url)
    }
  }
}
</script>