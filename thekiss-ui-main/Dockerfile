FROM 2bteam/node:latest as builder

RUN mkdir -p /src
COPY . /src

WORKDIR /src

RUN npm install
RUN npm run build

# -----------------------------------------------

FROM nginx

ARG version_branch
ARG version_hash

RUN rm -rf /usr/share/nginx/html/*

ENV VERSION_BRANCH=$version_branch
ENV VERSION_HASH=$version_hash

COPY --from=builder /src/build /usr/share/nginx/html/

RUN echo "{\"branch\": \"$version_branch\", \"hash\": \"$version_hash\"}" > /usr/share/nginx/html/version.json

COPY ./nginx.conf /etc/nginx/conf.d/default.conf
