import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const handleLogin = () => {
    // 假裝登入成功
    localStorage.setItem("token", "mock-token");

    navigate("/dashboard");
  };

  return (
    <>
      <h1>後台登入</h1>
      <div className=" w-full bg-panel rounded-md flex-col-center  
                      p-6 gap-4 " >
        <div>                
          <label>帳號</label>
          <input type="text" placeholder="帳號" />
        </div>
        <div>
          <label>密碼</label>
          <input type="password" placeholder="密碼" />
        </div>

        <button className="" onClick={handleLogin}> 登入 </button>
      </div>
    </>
  );
}
