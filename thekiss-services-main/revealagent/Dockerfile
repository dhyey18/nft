FROM qomet/base:latest

ARG version_branch
ARG version_hash

ENV VERSION_BRANCH=$version_branch
ENV VERSION_HASH=$version_hash

RUN apt update
RUN apt install -y libssl-dev # build-essential

COPY ./bin/thekiss-revealagent /usr/bin
WORKDIR /usr/bin

EXPOSE 8080

ENTRYPOINT [ "thekiss-revealagent", "daemon" ]
