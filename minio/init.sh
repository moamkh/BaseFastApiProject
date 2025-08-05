#!/bin/sh

# Start MinIO in background to allow mc commands
minio server /data --console-address ":9001" &

# Wait for MinIO to start
sleep 5

# Configure mc (MinIO Client)
mc alias set myminio http://localhost:9000 minioadmin minioadmin123

# Create a bucket named 'mybucket'
mc mb myminio/mybucket || true  # Ignore error if bucket exists

# Keep MinIO running in foreground
fg %1
