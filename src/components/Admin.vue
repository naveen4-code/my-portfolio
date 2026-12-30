<template>
  <main class="wrap admin">
    <a href="#top">Back to portfolio</a>
    <h1>Edit portfolio</h1>
    <p v-if="!ready">Firebase is not set up yet. Follow SETUP.md, then reload.</p>
    <button v-else-if="!user" class="btn" @click="login">Sign in with Google</button>
    <template v-else-if="form">
      <Fields :model="form" />
      <div class="bar"><button class="btn" @click="save">Save changes</button>
        <button class="btn ghost" @click="signOut(auth)">Sign out</button><span role="status">{{ msg }}</span></div>
    </template>
    <p v-else role="status">{{ msg || 'Loading…' }}</p>
  </main>
</template>
<script setup>
import { ref } from 'vue'
import { getAuth, GoogleAuthProvider, signInWithPopup, onAuthStateChanged, signOut } from 'firebase/auth'
import { getDoc, setDoc } from 'firebase/firestore'
import { app, ready, contentDoc } from '../firebase.js'
import defaults from '../data.js'
import Fields from './Fields.vue'
const auth = ready ? getAuth(app) : null
const user = ref(null), form = ref(null), msg = ref('')
const login = () => signInWithPopup(auth, new GoogleAuthProvider()).catch(e => alert(e.message))
if (ready) onAuthStateChanged(auth, async u => {
  user.value = u; form.value = null; msg.value = ''
  if (!u) return
  try {
    const snap = await getDoc(contentDoc)
    form.value = structuredClone({ ...defaults, ...snap.data() })
  } catch (e) { msg.value = 'Could not load: ' + e.message }
})
async function save() {
  const data = JSON.parse(JSON.stringify(form.value))
  if (new Blob([JSON.stringify(data)]).size > 900000) return (msg.value = 'Too large. Use fewer or smaller uploaded images.')
  msg.value = 'Saving…'
  try { await setDoc(contentDoc, data); msg.value = 'Changes saved' }
  catch (e) { msg.value = e.code === 'permission-denied' ? 'This account is not allowed to edit.' : 'Not saved: ' + e.message }
}
</script>
