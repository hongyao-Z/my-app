export default function App() {
  return (
    <div style={{ padding: 24, fontFamily: "system-ui" }}>
      <h1>我自己的第一个页面</h1>
      <p>时间：{new Date().toLocaleString()}</p>
      <button onClick={() => alert("clicked!")}>点我</button>
    </div>
  );
}
