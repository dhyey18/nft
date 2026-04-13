BRANCH ?= $(shell git rev-parse --abbrev-ref HEAD)
HASH_TAG ?= $(if $(shell git rev-parse HEAD),$(shell git rev-parse HEAD),latest)
REGISTRY ?= arteqio
PROJECT ?= thekiss-ui2

BRANCH_TAG ?= ""
ifeq ($(BRANCH),main)
        BRANCH_TAG=latest
else
        BRANCH_TAG=$(BRANCH)
endif

.PHONY: install
install:
	npm install

.PHONY: build
build:
	docker buildx build --platform linux/amd64 --build-arg version_branch=$(BRANCH) --build-arg version_hash=$(HASH_TAG) -t $(REGISTRY)/$(PROJECT):$(HASH_TAG) -t $(REGISTRY)/$(PROJECT):$(BRANCH_TAG) .

.PHONY: push
push:
	docker push $(REGISTRY)/$(PROJECT):$(HASH_TAG)
	docker push $(REGISTRY)/$(PROJECT):$(BRANCH_TAG)

.PHONY: bp
bp: build push

.PHONY: run-dev
run-dev:
	npm run dev

.PHONY: run-dev2
run-dev2:
	npm run dev2
