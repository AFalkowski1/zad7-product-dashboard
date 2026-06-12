FROM alpine:3.19 AS builder
WORKDIR /src
COPY frontend/ ./

FROM nginx:alpine
COPY frontend/nginx.conf /etc/nginx/nginx.conf
COPY --from=builder /src /usr/share/nginx/html

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
