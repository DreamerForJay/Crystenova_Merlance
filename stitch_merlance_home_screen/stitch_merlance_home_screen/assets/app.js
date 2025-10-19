// Shared front-end behaviors: local persistence and UI actions
;(function () {
  const LS_KEYS = {
    profile: 'merlance_profile', // {name, photo, sensitivities}
    recordings: 'merlance_recordings', // [{name, ts}]
    memories: 'merlance_memories' // [{title, img}]
  }

  function load(key, fallback) {
    try {
      const v = localStorage.getItem(key)
      return v ? JSON.parse(v) : fallback
    } catch {
      return fallback
    }
  }
  function save(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)) } catch {}
  }

  function initSettingsPage() {
    const nameInput = document.getElementById('in-name')
    const sensitivities = document.getElementById('in-sens')
    const photoDiv = document.getElementById('profile-photo')
    const photoBtn = document.getElementById('btn-edit-photo')
    const photoInput = document.getElementById('in-photo')
    const saveBtn = document.getElementById('btn-save-settings')
    const displayName = document.getElementById('profile-display-name')

    const profile = load(LS_KEYS.profile, { name: 'Maria', photo: null, sensitivities: '' })
    if (nameInput) nameInput.value = profile.name || ''
    if (sensitivities) sensitivities.value = profile.sensitivities || ''
    if (displayName) displayName.textContent = profile.name || 'Maria'
    if (photoDiv && profile.photo) {
      photoDiv.style.backgroundImage = `url('${profile.photo}')`
    }

    photoBtn && photoBtn.addEventListener('click', () => photoInput && photoInput.click())
    photoInput && photoInput.addEventListener('change', async (e) => {
      const file = e.target.files && e.target.files[0]
      if (!file) return
      const reader = new FileReader()
      reader.onload = () => {
        const url = reader.result
        if (photoDiv) photoDiv.style.backgroundImage = `url('${url}')`
        const p = load(LS_KEYS.profile, {})
        p.photo = url
        save(LS_KEYS.profile, p)
      }
      reader.readAsDataURL(file)
    })

    saveBtn && saveBtn.addEventListener('click', () => {
      const p = load(LS_KEYS.profile, {})
      p.name = nameInput ? nameInput.value.trim() : p.name
      p.sensitivities = sensitivities ? sensitivities.value : p.sensitivities
      save(LS_KEYS.profile, p)
      if (displayName && p.name) displayName.textContent = p.name
      // simple feedback
      saveBtn.classList.add('ring-2', 'ring-primary')
      setTimeout(() => saveBtn.classList.remove('ring-2', 'ring-primary'), 600)
    })

    // Recordings list
    const recordingsList = document.getElementById('recordings-list')
    const uploadRecBtn = document.getElementById('btn-upload-recording')
    const uploadRecInput = document.getElementById('in-recording')

    function renderRecordings() {
      if (!recordingsList) return
      const recs = load(LS_KEYS.recordings, [])
      recordingsList.innerHTML = ''
      recs.forEach((r, idx) => {
        const li = document.createElement('li')
        li.className = 'flex items-center justify-between p-2 rounded-md hover:bg-primary/10 dark:hover:bg-primary/20'
        li.innerHTML = `<span class="text-[#1b140d] dark:text-[#f8f7f6]">${r.name}</span>
          <div>
            <button class="p-1" data-action="edit" data-idx="${idx}"><span class="material-symbols-outlined text-lg">edit</span></button>
            <button class="p-1" data-action="del" data-idx="${idx}"><span class="material-symbols-outlined text-lg text-red-500">delete</span></button>
          </div>`
        recordingsList.appendChild(li)
      })
    }
    renderRecordings()

    recordingsList && recordingsList.addEventListener('click', (e) => {
      const btn = e.target.closest('button')
      if (!btn) return
      const idx = parseInt(btn.getAttribute('data-idx'), 10)
      const action = btn.getAttribute('data-action')
      const recs = load(LS_KEYS.recordings, [])
      if (Number.isNaN(idx) || !recs[idx]) return
      if (action === 'del') {
        recs.splice(idx, 1)
        save(LS_KEYS.recordings, recs)
        renderRecordings()
      } else if (action === 'edit') {
        const newName = prompt('Rename recording', recs[idx].name)
        if (newName) {
          recs[idx].name = newName
          save(LS_KEYS.recordings, recs)
          renderRecordings()
        }
      }
    })

    uploadRecBtn && uploadRecBtn.addEventListener('click', () => uploadRecInput && uploadRecInput.click())
    uploadRecInput && uploadRecInput.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0]
      if (!file) return
      const recs = load(LS_KEYS.recordings, [])
      recs.unshift({ name: file.name, ts: Date.now() })
      save(LS_KEYS.recordings, recs)
      renderRecordings()
      // reset input to allow re-uploading same file name
      e.target.value = ''
    })
  }

  function initMemoriesPage() {
    const search = document.getElementById('memories-search')
    const grid = document.getElementById('memories-grid')
    const uploadBtn = document.getElementById('btn-upload-memory')
    const uploadInput = document.getElementById('in-memory-file')
    function filter() {
      if (!grid) return
      const q = (search && search.value || '').toLowerCase()
      grid.querySelectorAll('[data-title]').forEach((card) => {
        const t = (card.getAttribute('data-title') || '').toLowerCase()
        card.style.display = t.includes(q) ? '' : 'none'
      })
    }
    search && search.addEventListener('input', filter)
    filter()
    uploadBtn && uploadBtn.addEventListener('click', () => uploadInput && uploadInput.click())
    uploadInput && uploadInput.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0]
      if (!file || !grid) return
      const reader = new FileReader()
      reader.onload = () => {
        const url = reader.result
        const title = file.name.replace(/\.[^.]+$/, '')
        const card = document.createElement('div')
        card.className = 'flex flex-col gap-3 pb-3 bg-white/30 dark:bg-black/10 backdrop-blur-lg border border-white/50 dark:border-black/20 rounded-xl p-4 shadow-sm'
        card.setAttribute('data-title', title)
        card.innerHTML = `<div class="w-full bg-center bg-no-repeat aspect-video bg-cover rounded-lg" style="background-image:url('${url}')"></div>
          <div><p class="text-[#1b140d] dark:text-[#f8f7f6] text-base font-medium leading-normal">${title}</p>
          <button class="text-primary text-sm font-medium leading-normal flex items-center gap-1"><span class="material-symbols-outlined text-base">play_circle</span>Play Voice</button></div>`
        grid.prepend(card)
        e.target.value = ''
      }
      reader.readAsDataURL(file)
    })
  }

  function initGuideLightPage() {
    const enabledEl = document.getElementById('gl-enabled')
    const colorEl = document.getElementById('gl-color')
    const preview = document.getElementById('gl-preview')
    const state = load('guide_light_state', { enabled: false, color: '#ec7f13' })
    if (enabledEl) enabledEl.checked = !!state.enabled
    if (colorEl) colorEl.value = state.color || '#ec7f13'
    document.documentElement.style.setProperty('--guide-light-color', state.color || '#ec7f13')
    if (preview) preview.style.background = `var(--guide-light-color, ${state.color})`
    enabledEl && enabledEl.addEventListener('change', () => {
      const s = load('guide_light_state', {})
      s.enabled = enabledEl.checked
      save('guide_light_state', s)
    })
    colorEl && colorEl.addEventListener('input', () => {
      const s = load('guide_light_state', {})
      s.color = colorEl.value
      save('guide_light_state', s)
      document.documentElement.style.setProperty('--guide-light-color', s.color)
      if (preview) preview.style.background = `var(--guide-light-color, ${s.color})`
    })
  }

  function initAssistantPage() {
    const input = document.getElementById('reminder-input')
    const setBtn = document.getElementById('btn-set-reminder')
    const micBtn = document.getElementById('btn-mic')
    const routines = document.getElementById('routines')
    function list() { return load('assistant_routines', []) }
    function render() {
      if (!routines) return
      const items = list()
      routines.innerHTML = ''
      items.forEach((it, idx) => {
        const row = document.createElement('div')
        row.className = 'flex items-center gap-4 bg-white/30 dark:bg-black/20 glassmorphism rounded-xl p-4 min-h-[80px] justify-between shadow-md'
        row.innerHTML = `<div class="flex items-center gap-4"><div class="text-accent flex items-center justify-center rounded-lg bg-accent/20 shrink-0 size-12"><span class="material-symbols-outlined text-3xl">schedule</span></div><div class="flex flex-col"><p class="font-medium line-clamp-1">${it.title}</p><p class="text-sm text-text-light/80 dark:text-text-dark/80 line-clamp-2">${it.detail}</p></div></div><div class="shrink-0"><button class="text-sm font-medium hover:text-primary transition-colors" data-action="edit" data-idx="${idx}">Edit</button></div>`
        routines.appendChild(row)
      })
    }
    render()
    setBtn && setBtn.addEventListener('click', () => {
      const v = (input && input.value.trim()) || ''
      if (!v) return
      const items = list()
      items.unshift({ title: 'Reminder', detail: v })
      save('assistant_routines', items)
      render()
      input.value = ''
    })
    routines && routines.addEventListener('click', (e) => {
      const btn = e.target.closest('button')
      if (!btn) return
      const idx = parseInt(btn.getAttribute('data-idx'), 10)
      const items = list()
      if (btn.getAttribute('data-action') === 'edit' && items[idx]) {
        const nv = prompt('Edit reminder', items[idx].detail)
        if (nv) { items[idx].detail = nv; save('assistant_routines', items); render() }
      }
    })
    micBtn && micBtn.addEventListener('click', () => {
      const Speech = window.SpeechRecognition || window.webkitSpeechRecognition
      if (!Speech) { alert('Speech recognition not supported'); return }
      const rec = new Speech()
      rec.lang = (window.currentLang || 'en') === 'zh' ? 'zh-TW' : 'en-US'
      rec.onresult = (ev) => { const txt = ev.results[0][0].transcript; if (input) input.value = txt }
      rec.start()
    })
  }

  function initSafetyPage() {
    // Basic fake geocode without network (network restricted)
    const input = document.getElementById('safe-search')
    const banner = document.querySelector('[data-location]')
    const preset = {
      'san francisco': 'San Francisco',
      'taipei': 'Taipei',
      'tokyo': 'Tokyo',
      'london': 'London'
    }
    if (input && banner) {
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          const q = input.value.trim().toLowerCase()
          banner.setAttribute('data-location', preset[q] || input.value.trim() || 'Unknown')
        }
      })
    }
  }

  function init() {
    const path = location.pathname
    if (path.includes('merlance_settings_screen')) initSettingsPage()
    if (path.includes('merlance_memories_screen')) initMemoriesPage()
    if (path.includes('merlance_safety_screen')) initSafetyPage()
    if (path.includes('merlance_guide_light_screen')) initGuideLightPage()
    if (path.includes('merlance_assistant_screen')) initAssistantPage()
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init)
  } else {
    init()
  }
})()
