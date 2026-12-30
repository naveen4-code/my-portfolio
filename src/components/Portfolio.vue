<template>
  <nav><a href="#top" class="brand">{{ d.name }}</a>
    <div><a v-for="s in ['projects','experience','certifications','contact']" :key="s" :href="'#'+s">{{ s }}</a></div>
  </nav>
  <header id="top" class="wrap hero">
    <div>
      <p class="role">{{ d.name }}, {{ d.role }}</p>
      <h1>{{ d.headline }}</h1>
      <a class="btn" href="#projects">See projects</a>
      <a class="btn ghost" :href="d.resume" target="_blank" rel="noopener">Open résumé</a>
    </div>
    <pre class="term" aria-label="Profile summary"><span>$ curl /api/developer</span>
{{ typed }}<i></i></pre>
  </header>
  <main class="wrap">
    <section v-reveal><h2>About</h2><p class="lead">{{ d.about }}</p>
      <dl><template v-for="s in d.skills" :key="s.group"><dt>{{ s.group }}</dt><dd><b v-for="t in s.items.split(',')" :key="t">{{ t.trim() }}</b></dd></template></dl>
    </section>
    <section id="projects"><h2>Projects</h2>
      <article v-for="p in d.projects" :key="p.title" v-reveal class="project">
        <img v-if="p.image" :src="p.image" :alt="p.title" loading="lazy">
        <div><h3>{{ p.title }}</h3><small>{{ p.tech }}</small><p>{{ p.description }}</p>
          <a v-if="p.link" :href="p.link" target="_blank" rel="noopener">Visit live app</a></div>
      </article>
    </section>
    <section id="experience"><h2>Experience</h2>
      <ol><li v-for="x in d.experience" :key="x.company" v-reveal>
        <h3>{{ x.role }}, {{ x.company }}</h3><small>{{ x.period }}</small><p>{{ x.details }}</p></li></ol>
    </section>
    <section id="certifications"><h2>Certifications</h2>
      <div class="certs"><button v-for="c in d.certifications" :key="c.title" v-reveal @click="open(c)">
        <img :src="c.image" alt="" loading="lazy"><strong>{{ c.title }}</strong><small>{{ c.issuer }}</small></button></div>
    </section>
    <section id="contact" v-reveal><h2>Get in touch</h2><p class="lead">Open to internships and collaboration.</p>
      <a class="btn" :href="'mailto:'+d.email">Email me</a>
      <a class="btn ghost" :href="d.github" target="_blank" rel="noopener">GitHub</a>
      <a class="btn ghost" :href="d.linkedin" target="_blank" rel="noopener">LinkedIn</a>
    </section>
  </main>
  <dialog ref="box" @click="box.close()">
    <img :src="cert.image" :alt="cert.title"><p>{{ cert.title }}</p>
    <a v-if="cert.link" :href="cert.link" target="_blank" rel="noopener" @click.stop>Verify certificate</a>
    <button class="btn ghost">Close</button>
  </dialog>
</template>
<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import defaults from '../data.js'
const d = ref(defaults), typed = ref(''), box = ref(), cert = ref({})
const open = c => { cert.value = c; box.value.showModal() }
const vReveal = { mounted(el) {
  el.classList.add('hide')
  const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.remove('hide'); o.disconnect() } })
  o.observe(el)
} }
let timer
onMounted(async () => {
  let i = 0
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches
  timer = setInterval(() => {
    const s = JSON.stringify({ name: d.value.name, role: d.value.role, stack: d.value.skills.slice(0, 2).map(x => x.items.split(',')[0]), status: 'open to work' }, null, 2)
    i = still ? s.length : i + 1
    typed.value = s.slice(0, i)
  }, 28)
  try {
    const { ready, contentDoc } = await import('../firebase.js')
    if (!ready) return
    const { getDoc } = await import('firebase/firestore')
    const snap = await getDoc(contentDoc)
    if (snap.exists()) d.value = { ...defaults, ...snap.data() }
  } catch (e) { console.warn('Showing built-in content', e) }
})
onUnmounted(() => clearInterval(timer))
</script>
