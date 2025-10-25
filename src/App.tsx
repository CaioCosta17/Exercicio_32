import Post from "./components/Post";

import styles from './App.module.css';

function App() {
  return (
    <div className={styles.app}>
      <Post imageUrl="https://acdn-us.mitiendanube.com/stores/001/003/911/products/ark01-fa1aa835979c777e6717201145800018-640-0.jpg">
        Olha só que legal minha miniatura do Batmóvel.
      </Post>
    </div>
  );
}

export default App;
