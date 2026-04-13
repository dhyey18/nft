BRANCH ?= $(shell git rev-parse --abbrev-ref HEAD)
HASH_TAG ?= $(if $(shell git rev-parse HEAD),$(shell git rev-parse HEAD),latest)
REGISTRY ?= arteqio
PROJECT ?= skeptic-services

BRANCH_TAG ?= ""
ifeq ($(BRANCH),main)
        BRANCH_TAG=latest
else
        BRANCH_TAG=$(BRANCH)
endif

.PHONY: test
test:
	npm test

.PHONY: build-node-image
build-node-image:
	docker buildx build --platform linux/amd64 -t $(REGISTRY)/node:latest -t $(REGISTRY)/node:latest -f Dockerfile-node .

.PHONY: push-node-image
push-node-image:
	docker push $(REGISTRY)/node:latest
	docker push $(REGISTRY)/node:latest

.PHONY: build
build:
	docker buildx build --platform linux/amd64 --no-cache -t $(REGISTRY)/$(PROJECT):$(HASH_TAG) -t $(REGISTRY)/$(PROJECT):$(BRANCH_TAG) .

.PHONY: push
push:
	docker push $(REGISTRY)/$(PROJECT):$(HASH_TAG)
	docker push $(REGISTRY)/$(PROJECT):$(BRANCH_TAG)

.PHONY: bp
bp: build push

# -------------------- dev -----------------

.PHONY: up-dev-fg
up-dev-fg:
	docker-compose -f deploy/compose/docker-compose.yaml up

.PHONY: up-dev
up-dev:
	docker-compose -f deploy/compose/docker-compose.yaml up -d

.PHONY: down-dev
down-dev:
	docker-compose -f deploy/compose/docker-compose.yaml down

.PHONY: logs
logs:
	docker-compose -f deploy/compose/docker-compose.yaml logs skeptic-services -f

.PHONY: all-logs
all-logs:
	docker-compose -f deploy/compose/docker-compose.yaml logs -f
