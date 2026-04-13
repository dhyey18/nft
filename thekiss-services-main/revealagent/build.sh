#!/bin/bash -x

cd /go/src/arteq.io/thekiss/revealagent

export GO111MODULE=on
export GO_ENABLED=1
export GOCACHE=${PWD}/.gobuild

go build -ldflags "-s -w" -o bin/thekiss-revealagent ./cmd/thekiss/revealagent
