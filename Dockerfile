FROM rust:1-slim AS build
WORKDIR /src
COPY . .
RUN cargo build --release --locked --bin switchback-server

FROM gcr.io/distroless/cc-debian13:nonroot
COPY --from=build /src/target/release/switchback-server /switchback-server
ENV BIND=0.0.0.0:8080
EXPOSE 8080
ENTRYPOINT ["/switchback-server"]
