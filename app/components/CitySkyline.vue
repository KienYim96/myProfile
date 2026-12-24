<template>
  <!-- Kuala Lumpur and Singapore at night, joined by a route -->
  <div class="skyline" aria-hidden="true">
    <div class="skyline-row container-fluid" data-reveal-group="top bottom">
      <div class="city" data-reveal-item>
        <img :src="asset('/graphics/city-kl.webp')" data-depth="8" width="960" height="563" alt="" loading="lazy" decoding="async" />
      </div>
      <div class="city" data-reveal-item>
        <img :src="asset('/graphics/city-sg.webp')" data-depth="8" width="960" height="448" alt="" loading="lazy" decoding="async" />
      </div>
      <div class="route" data-reveal-item>
        <div class="route-art" data-depth="8">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M0 100Q50 -100 100 100" vector-effect="non-scaling-stroke" /></svg>
          <span class="pin" /><span class="pin pin--end" />
          <span class="fly-x"><span class="fly-y"><i /></span></span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const asset = usePublicAsset()
</script>

<style scoped>
.skyline {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  overflow: hidden; /* the route's moving layers slide past its end */
  padding-top: 16px;
  pointer-events: none;
}
/* Ground: a warm haze along the bottom edge */
.skyline::before {
  content: '';
  position: absolute;
  inset: auto 0 0;
  height: 130px;
  background: linear-gradient(0deg, rgba(244, 169, 73, 0.1), transparent);
}
.skyline-row {
  position: relative;
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
}
.city { flex: none; width: var(--city-w); }
/* Narrow screens: the outskirts of the two cities overlap instead of shrinking */
.city + .city { margin-left: min(0px, calc(100% - var(--city-w) * 2)); }
.city img { display: block; width: 100%; height: auto; }

/* From the KL Tower to the roof of Marina Bay Sands, as shares of a city's width */
.route {
  position: absolute;
  left: calc(var(--edge) + var(--city-w) * 0.76);
  right: calc(var(--edge) + var(--city-w) * 0.44);
  bottom: calc(var(--city-w) * 0.3);
  height: calc(var(--city-w) * 0.2);
}
.route-art { position: absolute; inset: 0; }
.route svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
.route path { fill: none; stroke: rgba(244, 169, 73, 0.55); stroke-width: 1.5; stroke-dasharray: 2 7; stroke-linecap: round; }
.pin {
  position: absolute;
  left: -4px;
  bottom: -4px;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--c-accent);
  box-shadow: 0 0 0 5px rgba(244, 169, 73, 0.2);
}
.pin--end { left: auto; right: -4px; }
/* Both ends of the arc are level and this roof is lower, so a stem joins them */
.pin--end::after {
  content: '';
  position: absolute;
  top: 100%;
  left: 3.25px;
  width: 1.5px;
  height: calc(var(--city-w) * 0.055);
  background: linear-gradient(rgba(244, 169, 73, 0.9), rgba(244, 169, 73, 0.25));
}

/* Same idea as FlowWires: the arc is a parabola, so two quadratic eases follow it exactly */
.fly-x, .fly-y { position: absolute; inset: 0; animation: 6s linear infinite both; }
.fly-x { animation-name: fly-x; }
.fly-y { animation-name: fly-y; }
.fly-y i {
  position: absolute;
  top: -3.5px;
  left: -3.5px;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #fff3dc;
  box-shadow: 0 0 12px 4px rgba(244, 169, 73, 0.8);
}
@keyframes fly-x {
  0% { transform: translateX(0); opacity: 0; }
  6% { opacity: 1; }
  94% { opacity: 1; }
  100% { transform: translateX(100%); opacity: 0; }
}
@keyframes fly-y {
  0% { transform: translateY(100%); animation-timing-function: cubic-bezier(0.333, 0.667, 0.667, 1); }
  50% { transform: translateY(0); animation-timing-function: cubic-bezier(0.333, 0, 0.667, 0.333); }
  100% { transform: translateY(100%); }
}
</style>
