import axios from "axios";
import { useEffect, useState } from "react";
import "./App.css";

function App() {
  let [allData, setAllData] = useState([]);
  useEffect(() => {
    async function alldatas() {
      let data = await axios.get("https://dummyjson.com/products");
      setAllData(data.data.products);
    }
    alldatas();
  }, []);
  return (
    <>
        {allData.map((item) => (
      <div className="box">
          <>
            <li>{item.title}</li>
            <li>{item.price}</li>
            <li>{item.description}</li>
            <img src={item.thumbnail} alt="" />
          </>
        </div>
        ))}
    </>
  );
}

export default App;
