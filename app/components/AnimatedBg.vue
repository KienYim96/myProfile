<template>
  <div class="bg-orbs" aria-hidden="true">
    <div class="orb orb-1"></div>
    <div class="orb orb-2"></div>
    <div class="orb orb-3"></div>
    <div class="grid-overlay"></div>
  </div>
</template>

<style scoped>
.bg-orbs {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 0;
  overflow: hidden;
}

.orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(90px);
  will-change: transform;
}

.orb-1 {
  width: 620px;
  height: 620px;
  background: radial-gradient(circle, rgba(244,169,73,0.35) 0%, transparent 70%);
  top: -10%;
  left: 55%;
  animation: float1 18s ease-in-out infinite;
}

.orb-2 {
  width: 500px;
  height: 500px;
  background: radial-gradient(circle, rgba(154,225,123,0.18) 0%, transparent 70%);
  top: 45%;
  left: -5%;
  animation: float2 22s ease-in-out infinite;
}

.orb-3 {
  width: 720px;
  height: 720px;
  background: radial-gradient(circle, rgba(168,85,247,0.14) 0%, transparent 70%);
  top: 75%;
  left: 60%;
  animation: float3 26s ease-in-out infinite;
}

.grid-overlay {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px);
  background-size: 60px 60px;
  mask-image: radial-gradient(ellipse 80% 60% at 50% 30%, #000 30%, transparent 80%);
  -webkit-mask-image: radial-gradient(ellipse 80% 60% at 50% 30%, #000 30%, transparent 80%);
}

@keyframes float1 {
  0%, 100% { transform: translate(0, 0) scale(1); }
  50%       { transform: translate(-140px, 100px) scale(1.05); }
}
@keyframes float2 {
  0%, 100% { transform: translate(0, 0) scale(1); }
  50%       { transform: translate(160px, -80px) scale(0.95); }
}
@keyframes float3 {
  0%, 100% { transform: translate(0, 0) scale(1); }
  50%       { transform: translate(-100px, -140px) scale(1.08); }
}

@media (prefers-reduced-motion: reduce) {
  .orb { animation: none; }
}
</style>
