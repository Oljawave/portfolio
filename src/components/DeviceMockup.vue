<script setup>
// Sized in container units: the parent must be a size container (`container-type: size`)
defineProps({
  img: { type: Object, required: true }, // { src, w, h }
  type: { type: String, default: 'laptop' }, // laptop | phone
  alt: { type: String, default: '' },
  eager: { type: Boolean, default: false },
})
</script>

<template>
  <span class="device" :class="`device--${type}`" :style="{ '--ratio': img.w / img.h }">
    <span class="device__screen">
      <span v-if="type === 'phone'" class="device__island" aria-hidden="true"></span>
      <img :src="img.src" :width="img.w" :height="img.h" :alt="alt" :loading="eager ? 'eager' : 'lazy'" decoding="async" />
    </span>
    <span v-if="type === 'laptop'" class="device__base" aria-hidden="true"></span>
  </span>
</template>

<style scoped>
.device {
  display: block;
  flex-shrink: 0;
}

.device__screen {
  position: relative;
  display: block;
  overflow: hidden;
  background: #0d0d0d;
}

.device__screen img {
  display: block;
  width: 100%;
  height: auto;
}

/* Fits the stage by width or by height, whichever is tighter */
.device--laptop {
  width: min(84cqw, 78cqh * var(--ratio));
}

.device--laptop .device__screen {
  padding: 1cqw;
  border-radius: 1.8cqw 1.8cqw 0 0;
}

.device--laptop .device__screen img {
  border-radius: 0.8cqw;
}

.device__base {
  position: relative;
  display: block;
  height: 1.9cqw;
  margin: 0 -5.5%;
  border-radius: 0.3cqw 0.3cqw 1.6cqw 1.6cqw;
  background: linear-gradient(#d9d9d7, #b9b9b6 55%, #8f8f8c);
  box-shadow: 0 2.4cqw 3cqw -1.4cqw rgba(0, 0, 0, 0.35);
}

.device__base::before {
  content: '';
  position: absolute;
  left: 43%;
  right: 43%;
  top: 0;
  height: 38%;
  border-radius: 0 0 1cqw 1cqw;
  background: #a3a3a0;
}

.device--phone {
  width: calc(82cqh * var(--ratio));
}

.device--phone .device__screen {
  padding: 1.1cqh;
  border-radius: 5.6cqh;
  box-shadow:
    0 0 0 1px #565656,
    0 3cqh 5cqh -2cqh rgba(0, 0, 0, 0.4);
}

.device__island {
  position: absolute;
  top: 2.7cqh;
  left: 50%;
  width: 11cqh;
  height: 3.2cqh;
  margin-left: -5.5cqh;
  border-radius: 1.6cqh;
  background: #000;
}

.device--phone .device__screen img {
  border-radius: 4.5cqh;
}
</style>
