<template>
  <div class="flag-uk">
    <svg
      width="20"
      height="13"
      viewBox="0 0 60 39"
      xmlns="http://www.w3.org/2000/svg"
    >
      <!-- Nền xanh -->
      <rect
        width="60"
        height="39"
        fill="#012169"
      />

      <!-- Chữ thập chéo trắng -->
      <polygon
        points="0,0 6.5,0 60,31 60,39 53.5,39 0,8"
        fill="white"
      />
      <polygon
        points="60,0 53.5,0 0,31 0,39 6.5,39 60,8"
        fill="white"
      />

      <!-- Chữ thập chéo đỏ -->
      <polygon
        points="0,0 3.5,0 60,33 60,39 56.5,39 0,6"
        fill="#C8102E"
      />
      <polygon
        points="60,0 56.5,0 0,33 0,39 3.5,39 60,6"
        fill="#C8102E"
      />

      <!-- Dọc trắng -->
      <rect
        x="25"
        width="10"
        height="39"
        fill="white"
      />
      <!-- Ngang trắng -->
      <rect
        y="14.5"
        width="60"
        height="10"
        fill="white"
      />

      <!-- Dọc đỏ -->
      <rect
        x="27.5"
        width="5"
        height="39"
        fill="#C8102E"
      />
      <!-- Ngang đỏ -->
      <rect
        y="17"
        width="60"
        height="5"
        fill="#C8102E"
      />
    </svg>
  </div>
</template>

<script setup>
// No logic needed
</script>

<style scoped>
.flag-uk {
  width: 20px;
  height: 13px;
  display: inline-block;
}
</style>
