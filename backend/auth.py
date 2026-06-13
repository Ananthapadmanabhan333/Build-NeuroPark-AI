from datetime import datetime, timedelta
from typing import Optional
from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
import jwt # PyJWT
from pydantic import BaseModel

# Security configurations for HIPAA/GDPR compliance (Simulated)
SECRET_KEY = "super-secret-aes-256-encryption-key-neuropark"
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 30

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="token")

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    username: Optional[str] = None

def create_access_token(data: dict, expires_delta: Optional[timedelta] = None):
    to_encode = data.copy()
    if expires_delta:
        expire = datetime.utcnow() + expires_delta
    else:
        expire = datetime.utcnow() + timedelta(minutes=15)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    # Audit log the generation of the token
    log_audit_event("Token Generated", data.get("sub", "unknown"))
    return encoded_jwt

def log_audit_event(action: str, user: str):
    """Simulate secure audit logging for compliance."""
    with open("audit.log", "a") as f:
        f.write(f"{datetime.utcnow().isoformat()} - {user} - {action}\n")

async def get_current_user(token: str = Depends(oauth2_scheme)):
    # Simulated validation
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        username: str = payload.get("sub")
        if username is None:
            raise credentials_exception
        token_data = TokenData(username=username)
    except jwt.PyJWTError:
        raise HTTPException(status_code=401, detail="Could not validate credentials")
    return token_data
