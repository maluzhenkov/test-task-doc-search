<template>
  <div class="default-layout">
    <header>
      <div>
        <h1>MyApp</h1>
      </div>
      <div>Username</div>
    </header>
    <main>
      <router-view />
    </main>
    <footer>
      <p>
        Created by
        <a
          href="https://t.me/Surr1337"
          target="_blank"
          rel="noopener noreferrer"
        >
          <strong>Maluzhenkov Nikolay</strong>
        </a>
      </p>
    </footer>
  </div>
</template>

<style scoped lang="scss">
.default-layout {
  display: flex;
  flex-direction: column;
  row-gap: 35px;
  width: 100%;
  height: 100dvh;
  padding: 40px 50px 58px;
  overflow: auto;
  scrollbar-gutter: stable;
  background-color: #fbfbfb;

  header {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  main {
    flex: 1;
  }

  footer {
    text-align: center;
  }
}
</style>
