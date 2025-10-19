// Simple i18n helper for EN/ZH switching across static pages
;(function () {
  const dict = {
    en: {
      common: {
        home: 'Home',
        memories: 'Memories',
        settings: 'Settings',
        help: 'Help',
        safety: 'Safety',
        family: 'Family',
        health: 'Health'
      },
      home: {
        welcome_back: 'Welcome back, John',
        pendant_status: 'Pendant Status',
        battery_80: 'Battery: 80%',
        connected: 'Connected',
        gentle_glow: 'Gentle Glow',
        quick_actions: 'Quick Actions',
        record_memory: 'Record Memory',
        guide_light: 'Guide Light',
        locate_senior: 'Locate Senior',
        sos_help: 'SOS Help',
        next_reminder: 'Next Reminder',
        take_med_time: 'Take medication at 10:00 AM',
        activity_feed: 'Activity Feed',
        voice_message_sent: 'Voice message sent',
        location_updated: 'Location updated',
        sos_alert_triggered: 'SOS alert triggered'
      },
      memories: {
        pendant: 'Merlance',
        nav_home: 'Home',
        nav_memories: 'Memories',
        nav_family: 'Family',
        nav_settings: 'Settings',
        title: 'Memories',
        subtitle: 'Reconnect with your cherished moments.',
        upload_memory: 'Upload Memory',
        tab_family_voices: 'Family Voices',
        tab_ai: 'AI-Reconstructed',
        tab_photos: 'Photos & Videos',
        play_voice: 'Play Voice'
      },
      assistant: {
        title: 'Assistant',
        offline_mode: 'Offline Mode',
        set_reminder: 'Set Reminder',
        routines_title: 'Your Routines',
        templates_title: 'Get Started with Templates'
      },
      settings: {
        title: 'Settings',
        save_changes: 'Save Changes',
        edit_photo: 'Edit Photo',
        preferred_name: 'Preferred Name',
        sensitivities: 'Sensitivities',
        voice_library: 'Voice Library',
        ai_voice_recon: "AI Voice Reconstruction",
        uploaded_recordings: 'Uploaded Recordings',
        upload: 'Upload',
        font_size: 'Font Size',
        high_contrast: 'High Contrast Mode',
        haptic_feedback: 'Haptic Feedback',
        sidebar: {
          senior_profile: 'Senior Profile',
          family_members: 'Family Members',
          voice_library: 'Voice Library',
          emergency_sos: 'Emergency & SOS',
          device_info: 'Device Information',
          accessibility: 'Accessibility'
        }
      },
      safety: {
        app: 'Companion App',
        nav_home: 'Home',
        nav_safety: 'Safety',
        nav_memories: 'Memories',
        nav_health: 'Health',
        alerts: 'Alerts',
        learn_more: 'Learn More'
      },
      placeholders: {
        search: 'Search',
        reminder_example: "e.g., Remind Mom to drink water at 10am"
      }
    },
    zh: {
      common: {
        home: '擐?',
        memories: '?',
        settings: '閮剖?',
        help: '撟怠',
        safety: '摰',
        family: '摰嗡犖',
        health: '?亙熒'
      },
      home: {
        welcome_back: '甇∟???嚗ohn',
        pendant_status: '?????,
        battery_80: '?駁?嚗?0%',
        connected: '撌脤??',
        gentle_glow: '????,
        quick_actions: '敹恍?雿?,
        record_memory: '?ˊ?',
        guide_light: '撘???,
        locate_senior: '摰??瑁?,
        sos_help: '蝺交???,
        next_reminder: '銝?????,
        take_med_time: '銝?10:00 ?',
        activity_feed: '瘣餃???',
        voice_message_sent: '撌脩???唾???,
        location_updated: '雿蔭撌脫??,
        sos_alert_triggered: '撌脰孛?嘯OS霅血'
      },
      memories: {
        pendant: '??',
        nav_home: '擐?',
        nav_memories: '?',
        nav_family: '摰嗡犖',
        nav_settings: '閮剖?',
        title: '?',
        subtitle: '?澈?眼???,
        upload_memory: '銝?',
        tab_family_voices: '摰嗡犖隤',
        tab_ai: 'AI ?遣',
        tab_photos: '?抒??蔣??,
        play_voice: '?剜隤'
      },
      assistant: {
        title: '?拍?',
        offline_mode: '?Ｙ?璅∪?',
        set_reminder: '閮剖???',
        routines_title: '雿?撣貉?',
        templates_title: '敺??祇?憪?
      },
      settings: {
        title: '閮剖?',
        save_changes: '?脣?霈',
        edit_photo: '?湔??抒?',
        preferred_name: '撣貊蝔勗',
        sensitivities: '??鈭?',
        voice_library: '隤摨?,
        ai_voice_recon: 'AI 隤?遣',
        uploaded_recordings: '撌脖??喲???,
        upload: '銝',
        font_size: '摮?憭批?',
        high_contrast: '擃?瘥芋撘?,
        haptic_feedback: '閫貉死??',
        sidebar: {
          senior_profile: '?瑁???,
          family_members: '摰嗅滬?',
          voice_library: '隤摨?,
          emergency_sos: '蝺亥?SOS',
          device_info: '鋆蔭鞈?',
          accessibility: '?⊿?蝷?
        }
      },
      safety: {
        app: '憭乩撈?',
        nav_home: '擐?',
        nav_safety: '摰',
        nav_memories: '?',
        nav_health: '?亙熒',
        alerts: '??',
        learn_more: '鈭圾?游?'
      },
      placeholders: {
        search: '??',
        reminder_example: '靘???慦賢直10暺?瘞?
      }
    }
  }

  const supported = ['en', 'zh']

  function get(obj, path) {
    return path.split('.').reduce((o, k) => (o && o[k] != null ? o[k] : undefined), obj)
  }

  function applyTranslations() {
    const lang = window.currentLang || 'en'
    document.documentElement.setAttribute('lang', lang)
    document.body && document.body.setAttribute('data-lang', lang)
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n')
      const val = get(dict[lang], key)
      if (val != null) {
        if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
          el.setAttribute('placeholder', val)
        } else {
          el.textContent = val
        }
      }
    })
  }

  function updateToggleLabel() {
    const btn = document.getElementById('lang-toggle')
    if (btn) {
      if ((window.currentLang || 'en') === 'zh') {
        btn.textContent = 'EN'
        btn.setAttribute('aria-label', 'Switch to English')
        btn.title = 'Switch to English'
      } else {
        btn.textContent = '銝?
        btn.setAttribute('aria-label', '??銝剜?')
        btn.title = '??銝剜?'
      }
    }
  }

  function setLanguage(lang) {
    if (!supported.includes(lang)) return
    window.currentLang = lang
    try { localStorage.setItem('lang', lang) } catch {}
    applyTranslations()
    updateToggleLabel()
  }

  function initI18n() {
    const saved = (function () { try { return localStorage.getItem('lang') } catch { return null } })()
    const auto = (navigator.language || navigator.userLanguage || 'en').toLowerCase().startsWith('zh') ? 'zh' : 'en'
    window.currentLang = supported.includes(saved) ? saved : auto
    applyTranslations()
    updateToggleLabel()
    document.addEventListener('click', (e) => {
      const btn = e.target && (e.target.closest ? e.target.closest('#lang-toggle') : null)
      if (btn) {
        const next = (window.currentLang || 'en') === 'zh' ? 'en' : 'zh'
        setLanguage(next)
      }
    })
  }

  window.__i18n__ = { setLanguage, applyTranslations, dict }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initI18n)
  } else {
    initI18n()
  }
})()

