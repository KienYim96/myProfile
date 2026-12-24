<template>
  <!-- An automation canvas: a run of light passes from node to node -->
  <div class="wires" aria-hidden="true">
    <div class="wires-track">
      <div v-for="(w, i) in wires" :key="`w${i}`" class="wire" :class="{ up: w.up }" :style="w.box">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none">
          <path :d="w.up ? 'M0 100C50 100 50 0 100 0' : 'M0 0C50 0 50 100 100 100'" vector-effect="non-scaling-stroke" />
        </svg>
        <span class="run-x" :style="{ animationDelay: `${i * STEP}s` }"><span class="run-y" :style="{ animationDelay: `${i * STEP}s` }"><i /></span></span>
      </div>
      <span v-for="(n, i) in nodes" :key="`n${i}`" class="node" :class="{ 'node--ai': n.ai }" :style="{ left: `${n.x}%`, top: `${n.y}%` }">
        <svg viewBox="0 0 24 24"><path :d="n.ai ? SPARK : n.icon" /></svg>
      </span>
    </div>
  </div>
</template>

<script setup lang="ts">
const STEP = 2 // seconds a run spends on each wire; the CSS cycle is 5 wires long
const SPARK = 'M12 2c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z'
const CLOCK = 'M12 3a9 9 0 100 18 9 9 0 000-18zM12 7v5l3 2'
const BRANCH = 'M6 5v14M6 12h6a5 5 0 005-5V5'
const SEND = 'M4 12h15M13 6l6 6-6 6'

const nodes = [
  { x: 13, y: 72, icon: CLOCK },
  { x: 28, y: 30, ai: true },
  { x: 43, y: 66, icon: BRANCH },
  { x: 58, y: 26, ai: true },
  { x: 73, y: 70, icon: BRANCH },
  { x: 88, y: 34, icon: SEND }
]
const wires = nodes.slice(1).map((b, i) => {
  const a = nodes[i]!
  return {
    up: b.y < a.y,
    box: { left: `${a.x}%`, width: `${b.x - a.x}%`, top: `${Math.min(a.y, b.y)}%`, height: `${Math.abs(b.y - a.y)}%` }
  }
})
</script>

<style scoped>
.wires {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 14px;
  height: 130px;
  overflow: hidden;
  pointer-events: none;
  opacity: 0.6;
}
.wires-track { position: absolute; inset: 0; }
.wire { position: absolute; }
.wire svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
.wire path { fill: none; stroke: rgba(240, 248, 255, 0.22); stroke-width: 1.5; }

.node {
  position: absolute;
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  margin: -21px 0 0 -21px;
  border: 1px solid rgba(244, 169, 73, 0.7);
  border-radius: 11px;
  background: var(--c-bg);
}
.node svg { width: 20px; height: 20px; fill: none; stroke: var(--c-accent); stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.node--ai { background: var(--c-accent); }
.node--ai svg { fill: var(--c-bg); stroke: none; }

/* The dot follows the wire's curve with transforms only: a cubic Bézier curve is
   exactly these two timing functions, one for each axis */
.run-x, .run-y { position: absolute; inset: 0; animation: 10s linear infinite both; }
.run-x { animation-name: run-x; }
.run-y { animation-name: run-down; }
.up .run-y { animation-name: run-up; }
.run-y i {
  position: absolute;
  top: -4px;
  left: -4px;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #ffd08a;
  box-shadow: 0 0 12px 3px rgba(244, 169, 73, 0.75);
}
@keyframes run-x {
  0% { transform: translateX(0); opacity: 1; animation-timing-function: cubic-bezier(0.333, 0.5, 0.667, 0.5); }
  20% { transform: translateX(100%); opacity: 1; animation-timing-function: step-start; }
  20.1%, 100% { transform: translateX(100%); opacity: 0; }
}
@keyframes run-down {
  0% { transform: translateY(0); animation-timing-function: cubic-bezier(0.333, 0, 0.667, 1); }
  20%, 100% { transform: translateY(100%); }
}
@keyframes run-up {
  0% { transform: translateY(100%); animation-timing-function: cubic-bezier(0.333, 0, 0.667, 1); }
  20%, 100% { transform: translateY(0); }
}

/* No free space under the content on shorter windows; narrower ones wrap more, so they need extra height */
@media (min-width: 48em) and (max-height: 55.5625em), (min-width: 48em) and (max-width: 74.9375em) and (max-height: 62.4375em) {
  .wires { display: none; }
}
@media (max-width: 47.9375em) {
  .wires { height: 84px; }
  .wires-track { right: -110%; }
  .node { transform: scale(0.8); }
}
</style>
