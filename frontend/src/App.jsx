import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [items, setItems] = useState([]);
  const [error, setError] = useState("");

  async function loadItems() {
    try {
      const response = await fetch("/api/items");
      if (!response.ok) {
        throw new Error("取得失敗");
      }
      const data = await response.json();
      setItems(data);
      setError("");
    } catch {
      setError("調査項目を取得できませんでした。");
    }
  }

  useEffect(() => {
    loadItems();
  }, []);

  return (
    <main>
      <header>
        <h1>MINAMO 労務DD</h1>
        <p>労務デューデリジェンス管理システム</p>
      </header>

      <section>
        <h2>調査項目一覧</h2>
        <p>登録件数：{items.length}件</p>
        {error && <p>{error}</p>}

        {items.map((item) => (
          <article key={item.id}>
            <h3>{item.checkItem}</h3>
            <p>{item.companyName}</p>
            <p>
              {item.category} / {item.subCategory}
            </p>
          </article>
        ))}
      </section>
    </main>
  );
}

export default App;
