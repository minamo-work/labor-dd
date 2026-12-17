import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [items, setItems] = useState([]);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    companyName: "",
    category: "",
    subCategory: "",
    checkItem: "",
    documents: "",
    status: "未着手",
    judgment: "未判定",
    riskLevel: "中",
    findings: "",
    actionPlan: "",
    estimatedLiability: "",
  });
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

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    try {
      const response = await fetch("/api/items", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...form,
          estimatedLiability:
            form.estimatedLiability === ""
              ? null
              : Number(form.estimatedLiability),
        }),
      });

      if (!response.ok) {
        throw new Error("登録失敗");
      }

      await loadItems();
    } catch {
      setError("調査項目を登録できませんでした。");
    }
  }

  async function handleDelete(id) {
    if (!window.confirm("この調査項目を削除しますか？")) {
      return;
    }

    try {
      const response = await fetch(`/api/items/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("削除失敗");
      }

      await loadItems();
    } catch {
      setError("調査項目を削除できませんでした。");
    }
  }

  return (
    <main>
      <header>
        <h1>MINAMO 労務DD</h1>
        <p>労務デューデリジェンス管理システム</p>
      </header>

      <section className="registration">
        <h2>新規調査項目の登録</h2>

        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <label>
              対象企業（必須）
              <input
                name="companyName"
                value={form.companyName}
                onChange={handleChange}
                maxLength={255}
                required
              />
            </label>

            <label>
              大項目
              <input
                name="category"
                value={form.category}
                onChange={handleChange}
                maxLength={255}
              />
            </label>

            <label>
              中項目
              <input
                name="subCategory"
                value={form.subCategory}
                onChange={handleChange}
                maxLength={255}
              />
            </label>

            <label>
              確認事項（必須）
              <input
                name="checkItem"
                value={form.checkItem}
                onChange={handleChange}
                maxLength={255}
                required
              />
            </label>
            <label>
              確認資料
              <input
                name="documents"
                value={form.documents}
                onChange={handleChange}
                maxLength={255}
              />
            </label>

            <label>
              調査状況
              <select name="status" value={form.status} onChange={handleChange}>
                <option>未着手</option>
                <option>調査中</option>
                <option>調査済</option>
              </select>
            </label>

            <label>
              判定
              <select
                name="judgment"
                value={form.judgment}
                onChange={handleChange}
              >
                <option>未判定</option>
                <option>問題なし</option>
                <option>問題あり</option>
                <option>要精査</option>
                <option>対象外</option>
              </select>
            </label>

            <label>
              重要度
              <select
                name="riskLevel"
                value={form.riskLevel}
                onChange={handleChange}
              >
                <option>高</option>
                <option>中</option>
                <option>低</option>
              </select>
            </label>
          </div>

          <label className="full-width">
            調査結果
            <textarea
              name="findings"
              value={form.findings}
              onChange={handleChange}
              rows={6}
              maxLength={10000}
            />
          </label>

          <label className="full-width">
            対応方針
            <textarea
              name="actionPlan"
              value={form.actionPlan}
              onChange={handleChange}
              rows={6}
              maxLength={10000}
            />
          </label>

          <label className="full-width">
            潜在債務額（円）
            <input
              type="number"
              name="estimatedLiability"
              value={form.estimatedLiability}
              onChange={handleChange}
              min={0}
              max={9007199254740991}
              step={1}
              placeholder="未算定の場合は空欄"
            />
          </label>

          <button type="submit">調査項目を登録</button>
        </form>
      </section>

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
            <button
              type="button"
              className="delete-button"
              onClick={() => handleDelete(item.id)}
            >
              削除
            </button>
          </article>
        ))}
      </section>
    </main>
  );
}

export default App;
