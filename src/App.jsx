import { use, useState } from "react";
import { QrReader } from "react-qr-reader";

function App() {
  const [data1, setData] = useState("No result");
  const handleScan = async (result) => {
    if (result?.text) {
      try {
        const parsed = JSON.parse(result.text);
        const res = await fetch("https://backen-databace.onrender.com/api/product");
        const responseData = await res.json();
        const data = responseData.data;

        const user = data.find(
          (item) => item.email === parsed.email 
        );

        if (user) {
          // Update user: decrease day by 1
          setData(user.day);
          if(user.day==0){
              await fetch(`https://backen-databace.onrender.com/api/product/${user._id}`, {
            method: "PUT", // ✅ use PUT/PATCH instead of POST
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              ...user,
              payment_status: false,
              payment_id:user.payment_id,
              payment_amount:0,
              day: 0
            }),
          });
            alert("❌ not  available to use pay  first " );
          }else{
            await fetch(`https://backen-databace.onrender.com/api/product/${user._id}`, {
            method: "PUT", // ✅ use PUT/PATCH instead of POST
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              ...user,
              day: user.day - 1
            }),
          });

          alert(`✅ Day updated successfully for ${user.email} wellcome `);
          }
          
        } else {
          alert("❌ Invalid QR Data - No matching user");
        }
      } catch (err) {
        console.error(err);
        alert("⚠️ Invalid QR Code format");
      }
    }
  };

  return (
    <div style={{maxWidth:"80%",margin:"auto",maxHeight:"80%"}}>
      <h1>QR Code Scanner</h1>
      <QrReader
        onResult={(result, error) => {
          if (!!result) {
            setData(result?.text);
            handleScan(result);
          }
        }}
        style={{ width: "300px", height: "300px" , marginTop:"100px",marginLeft:"500px",marginRight:"500px",boxshadow:"0 4px 8px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19)"}}
      />
      <p style={{ marginTop: "20px" ,color:"red",fontSize:"30px"}}>Day left : {data1}</p>
    </div>
  );
}

export default App;
