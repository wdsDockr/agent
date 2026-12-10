FROM rust:1-bookworm AS builder
WORKDIR /build
COPY . .
RUN cargo build --release
FROM debian:bookworm-slim
COPY --from=builder /build/target/release/monitor-agent /usr/local/bin/monitor-agent
CMD ["sh", "-c", "exec /usr/local/bin/monitor-agent --server \"$MONITOR_SERVER\" --token \"$MONITOR_TOKEN\""]
