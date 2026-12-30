<template>
  <div v-for="(v, k) in model" :key="k" class="field">
    <template v-if="Array.isArray(v)">
      <h2>{{ k }}</h2>
      <details v-for="(item, i) in v" :key="i"><summary>{{ item.title || item.role || item.group || 'New item' }}</summary>
        <Fields :model="item" />
        <button :disabled="!i" @click="v.splice(i - 1, 0, ...v.splice(i, 1))">Move up</button>
        <button @click="remove(v, i)">Delete</button>
      </details>
      <button @click="add(k, v)">Add to {{ k }}</button>
    </template>
    <label v-else>{{ k }}
      <textarea v-model="model[k]" :rows="String(v).length > 70 ? 3 : 1"></textarea>
      <input v-if="k === 'image'" type="file" accept="image/*" @change="upload">
    </label>
  </div>
</template>
<script setup>
import defaults from '../data.js'
const props = defineProps(['model'])
const add = (k, v) => v.push(Object.fromEntries(Object.keys(defaults[k][0]).map(f => [f, ''])))
const remove = (v, i) => confirm('Delete this item?') && v.splice(i, 1)
async function upload(e) {
  const img = await createImageBitmap(e.target.files[0])
  const s = Math.min(1, 800 / img.width)
  const c = Object.assign(document.createElement('canvas'), { width: img.width * s, height: img.height * s })
  c.getContext('2d').drawImage(img, 0, 0, c.width, c.height)
  props.model.image = c.toDataURL('image/webp', 0.7)
}
</script>
