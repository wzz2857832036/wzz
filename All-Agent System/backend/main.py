# 导入 FastAPI 核心类、HTTP 异常处理类和请求体定义工具
from fastapi import FastAPI, HTTPException, Body
# 导入 CORS 中间件，用于处理跨域资源共享问题
from fastapi.middleware.cors import CORSMiddleware
# 导入 Pydantic 的 BaseModel，用于定义数据模型（Schema）和进行数据验证
from pydantic import BaseModel
# 导入 Uvicorn，这是一个高性能的 ASGI 服务器，用于运行 FastAPI 应用
import uvicorn
# 导入 uuid 库，用于生成唯一的标识符（这里用于生成 token）
import uuid
# 实例化 FastAPI 类，创建 app 对象，这是整个后端服务的核心
app = FastAPI()

# 配置 CORS，允许前端跨域请求
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # 生产环境请修改为具体的域名
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 模拟数据库用户数据
# 初始密码统一为 123
USERS_DB = {
    "魏子政": {"password": "1234", "role": "admin"},
    "何来利": {"password": "123", "role": "user"},
    "张春波": {"password": "123", "role": "user"},
}

class LoginRequest(BaseModel):
    username: str
    password: str

class UserResponse(BaseModel):
    username: str
    token: str

@app.post("/login", response_model=UserResponse)
async def login(login_data: LoginRequest):
    print(f"Received login attempt: username='{login_data.username}', password='{login_data.password}'")
    print(f"Available users: {list(USERS_DB.keys())}")
    
    user = USERS_DB.get(login_data.username)
    
    if not user:
        print("User not found")
    elif user["password"] != login_data.password:
        print(f"Password mismatch. Expected '{user['password']}', got '{login_data.password}'")

    if not user or user["password"] != login_data.password:
        raise HTTPException(status_code=401, detail="用户名或密码错误")
    
    # 生成一个模拟的 token
    token = f"token-{uuid.uuid4()}"
    
    return {
        "username": login_data.username,
        "token": token
    }

if __name__ == "__main__":
    uvicorn.run("main:app", host="127.0.0.1", port=8000, reload=True)
