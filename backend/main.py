from fastapi import FastAPI
import boto3
import psycopg2
import os

app = FastAPI()


@app.get("/")
def read_root():
    return {"message": "FastAPI with PostgreSQL and MinIO"}


@app.get("/s3-buckets")
def list_buckets():
    s3 = boto3.client(
        "s3",
        endpoint_url=os.getenv("MINIO_ENDPOINT"),
        aws_access_key_id=os.getenv("MINIO_ACCESS_KEY"),
        aws_secret_access_key=os.getenv("MINIO_SECRET_KEY"),
    )
    buckets = s3.list_buckets()
    return {"buckets": [bucket["Name"] for bucket in buckets]}


@app.get("/db-users")
def get_users():
    conn = psycopg2.connect(os.getenv("DATABASE_URL"))
    cur = conn.cursor()
    cur.execute("SELECT id, username, email FROM users;")
    users = cur.fetchall()
    cur.close()
    conn.close()
    return {"users": users}
