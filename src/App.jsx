import { useState, useEffect } from "react";

function App() {
  const [time, setTime] = useState(new Date().toLocaleTimeString());

  // useEffect akan dijalankan setiap 1 detik untuk update waktu
  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);

    // membersihkan interval saat komponen di-unmount
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>Program Penampil Waktu</h1>
      <h2>{time}</h2>
      <p>Contoh penggunaan useEffect sederhana</p>
    </div>
  );
}

export default App;
