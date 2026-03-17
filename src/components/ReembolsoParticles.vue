<template>
  <div
    id="reembolso-particles-js"
    class="reembolso-particles"
    aria-hidden="true"
  />
</template>

<script>
import particlesJsUrl from 'particles.js/particles.js?url'

export default {
  name: 'ReembolsoParticles',
  data() {
    return {
      pjsId: 'reembolso-particles-js',
      scriptId: 'reembolso-particles-script'
    }
  },
  mounted() {
    this.loadParticlesScript()
  },
  beforeDestroy() {
    this.destroyParticles()
  },
  methods: {
    loadParticlesScript() {
      if (typeof window.particlesJS === 'function') {
        this.$nextTick(() => this.initParticles())
        return
      }

      const existingScript = document.getElementById(this.scriptId)
      if (existingScript) {
        existingScript.addEventListener('load', () => this.initParticles(), { once: true })
        return
      }

      const script = document.createElement('script')
      script.id = this.scriptId
      script.src = particlesJsUrl
      script.async = true
      script.onload = () => this.initParticles()
      document.head.appendChild(script)
    },
    getPrimaryColor() {
      const hex = getComputedStyle(document.documentElement)
        .getPropertyValue('--primary-color')
        .trim()
      if (hex && hex.charAt(0) === '#') return hex
      return '#2563eb'
    },
    destroyParticles() {
      const instance = Array.isArray(window.pJSDom)
        ? window.pJSDom.find((item) => item && item.pJS && item.pJS.canvas && item.pJS.canvas.el && item.pJS.canvas.el.parentElement && item.pJS.canvas.el.parentElement.id === this.pjsId)
        : null

      if (instance && instance.pJS && instance.pJS.fn && instance.pJS.fn.vendors && typeof instance.pJS.fn.vendors.destroypJS === 'function') {
        instance.pJS.fn.vendors.destroypJS()
      }

      const el = document.getElementById(this.pjsId)
      if (el) {
        const canvas = el.querySelector('.particles-js-canvas-el')
        if (canvas) el.removeChild(canvas)
      }

      window.pJSDom = []
    },
    getParticlesConfig() {
      const color = this.getPrimaryColor()
      return {
        particles: {
          number: {
            value: 60,
            density: { enable: true, value_area: 800 }
          },
          color: { value: color },
          shape: { type: 'circle' },
          opacity: {
            value: 0.35,
            random: true,
            anim: { enable: false }
          },
          size: {
            value: 4,
            random: true,
            anim: { enable: false }
          },
          line_linked: {
            enable: true,
            distance: 120,
            color: color,
            opacity: 0.25,
            width: 1
          },
          move: {
            enable: true,
            speed: 1.5,
            direction: 'none',
            random: true,
            straight: false,
            out_mode: 'out'
          }
        },
        interactivity: {
          detect_on: 'canvas',
          events: {
            onhover: { enable: true, mode: 'grab' },
            onclick: { enable: false },
            resize: true
          },
          modes: {
            grab: { distance: 140, line_linked: { opacity: 0.5 } }
          }
        },
        retina_detect: true
      }
    },
    initParticles() {
      if (typeof window.particlesJS !== 'function') return
      this.destroyParticles()
      if (!Array.isArray(window.pJSDom)) {
        window.pJSDom = []
      }
      const config = this.getParticlesConfig()
      window.particlesJS(this.pjsId, config)
    }
  }
}
</script>

<style scoped>
.reembolso-particles {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
  pointer-events: none;
}

.reembolso-particles >>> canvas {
  pointer-events: none;
}
</style>
