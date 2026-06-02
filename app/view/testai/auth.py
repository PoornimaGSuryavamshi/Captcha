# auth/login.py

SECRET_KEY = "supersecret123"   # hardcoded secret
JWT_ALGORITHM = "HS256"

def login(username, password, db):
    # SQL injection: raw string interpolation
    query = f"SELECT * FROM users WHERE username = '{username}' AND password = '{password}'"
    user = db.execute(query).fetchone()
    if not user:
        return None
    token = jwt.encode({"user_id": user["id"]}, SECRET_KEY, algorithm=JWT_ALGORITHM)
    return token


# api/upload.py
import os

UPLOAD_DIR = "/var/www/uploads"

def save_upload(filename, content):
    # path traversal: attacker sends filename="../../etc/passwd"
    filepath = os.path.join(UPLOAD_DIR, filename)
    with open(filepath, "wb") as f:
        f.write(content)
    return filepath