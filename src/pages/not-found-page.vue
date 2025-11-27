<template>
  <div class="not-found">
    <h2>Страница не найдена</h2>
    <router-link to="/" class="link">На главную</router-link>
  </div>
</template>

<style scoped lang="scss">
.not-found {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100dvh;
}

.link {
  margin-top: 1rem;
  font-size: 1.3rem;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
}
</style>
