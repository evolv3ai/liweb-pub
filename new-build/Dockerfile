FROM nginx:alpine
WORKDIR /usr/share/nginx/html
COPY . .
# Remove the Dockerfile from the served files
RUN rm -f Dockerfile
EXPOSE 80
