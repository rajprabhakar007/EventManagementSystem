import { useState } from "react";
import API from "../api/axios";
import { TextField, Button, Card, CardContent } from "@mui/material";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../api/axios";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [data, setData] = useState({ email: "", password: "" });
  const navigate = useNavigate();
  const { fetchUser } = useAuth();

  const handleSubmit = async (e) => {
  e.preventDefault();

  if (!data.email || !data.password) {
    alert("Email and password are required");
    return;
  }

  try {
    const res = await axiosInstance.post("/auth/login", data);

    const user = res.data.user;

    
    await fetchUser();

    
    if (user.role === "organizer") {
      navigate("/organizer");
    } else {
      navigate("/dashboard");
    }

  } catch (error) {
    console.error("Login error:", error);

    const message =
      error.response?.data?.message ||
      "Login failed";

    alert(message);
  }
};

  return (
    <div className="flex items-center justify-center h-screen bg-gradient-to-r from-blue-500 to-purple-500">
      <Card className="w-96 rounded-2xl shadow-xl">
        <CardContent className="space-y-4">
          <h2 className="text-xl font-bold text-center">Login</h2>

          <TextField fullWidth label="Email" onChange={e => setData({...data, email: e.target.value})}/>
          <TextField fullWidth label="Password" type="password" onChange={e => setData({...data, password: e.target.value})}/>

          <Button fullWidth variant="contained" onClick={handleSubmit}>
            Login
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

