<template>
  <!-- Out-of-focus lines of code -->
  <div class="code-blur" aria-hidden="true">
    <p v-for="(row, i) in rows" :key="i" :style="{ paddingLeft: `${row[0]}em` }">
      <i v-for="(bar, j) in row[1]" :key="j" :class="bar[0]" :style="{ width: `${bar[1]}em` }" />
    </p>
  </div>
</template>

<script setup lang="ts">
type Bar = ['a' | 'b' | 'c' | 'd', number]
// [indent, bars]: the shape of a small function, in darker versions of the hero code window's colours
const rows: [number, Bar[]][] = [
  [0, [['c', 3], ['b', 7], ['a', 4]]],
  [2, [['c', 4], ['b', 5], ['d', 6]]],
  [2, [['b', 9], ['a', 3]]],
  [4, [['d', 5], ['b', 4], ['c', 3], ['a', 5]]],
  [4, [['a', 6], ['b', 6]]],
  [2, [['c', 4], ['d', 8]]],
  [0, [['b', 2]]]
]
</script>

<style scoped>
.code-blur {
  position: absolute;
  font-size: 14px;
  filter: blur(6px);
  opacity: 0.42;
  pointer-events: none;
}
p { display: flex; gap: 0.9em; margin: 0 0 1em; }
i { flex: none; height: 0.95em; border-radius: 0.3em; }
.a { background: var(--c-accent); }
.b { background: #4b74c4; }
.c { background: #a45ccf; }
.d { background: #7fae5c; }
</style>
