from fastapi import FastAPI
from minio import Minio
import psycopg2
import os

app = FastAPI()


@app.get("/")
def read_root():
    return {"message": "FastAPI with PostgreSQL and MinIO"}


@app.get("/s3-buckets")
def list_buckets():
    client = Minio(
        os.getenv("MINIO_ENDPOINT"),
        access_key=os.getenv("MINIO_ACCESS_KEY"),
        secret_key=os.getenv("MINIO_SECRET_KEY"),
        secure=False,  # Set to True if using HTTPS
    )
    buckets = client.list_buckets()
    return {"buckets": [bucket.name for bucket in buckets]}


@app.get("/db-users")
def get_users():
    conn = psycopg2.connect(os.getenv("DATABASE_URL"))
    cur = conn.cursor()
    cur.execute("SELECT id, username, email FROM users;")
    users = cur.fetchall()
    cur.close()
    conn.close()
    return {"users": users}
