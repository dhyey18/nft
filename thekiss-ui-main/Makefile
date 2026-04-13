BRANCH ?= $(shell git rev-parse --abbrev-ref HEAD)
HASH_TAG ?= $(if $(shell git rev-parse HEAD),$(shell git rev-parse HEAD),latest)
REGISTRY ?= arteqio
PROJECT ?= thekiss-ui

BRANCH_TAG ?= ""
ifeq ($(BRANCH),main)
        BRANCH_TAG="latest"
else
        BRANCH_TAG=$(BRANCH)
endif

.PHONY: install
install:
	npm install

.PHONY: build
build:
	rm -rf .tmp
	git clone git@github.com:arteq-io/thekiss-static-ui.git ${PWD}/.tmp
	git --git-dir ${PWD}/.tmp/.git reset --hard 95679bdff3564863feffc509c116f9bf617f55cf
	mkdir -p public/s
	rm -rvf .tmp/EMAIL_TEMPLATES
	cp -rvf .tmp/* public/s/
	rm -rf .tmp
	docker buildx build --platform linux/amd64 --build-arg version_branch=$(BRANCH) --build-arg version_hash=$(HASH_TAG) -t $(REGISTRY)/$(PROJECT):$(HASH_TAG) -t $(REGISTRY)/$(PROJECT):$(BRANCH_TAG) .

.PHONY: push
push:
	docker push $(REGISTRY)/$(PROJECT):$(HASH_TAG)
	docker push $(REGISTRY)/$(PROJECT):$(BRANCH_TAG)

.PHONY: build-maintenance
build-maintenance:
	docker buildx build --platform linux/amd64 -t $(REGISTRY)/$(PROJECT)-maintenance:$(HASH_TAG) -t $(REGISTRY)/$(PROJECT)-maintenance:$(BRANCH_TAG) -f Dockerfile.maintenance .

.PHONY: push-maintenance
push-maintenance:
	docker push $(REGISTRY)/$(PROJECT)-maintenance:$(HASH_TAG)
	docker push $(REGISTRY)/$(PROJECT)-maintenance:$(BRANCH_TAG)

.PHONY: bp
bp: build push

.PHONY: run-dev
run-dev:
	npm run dev

.PHONY: run-dev2
run-dev2:
	npm run dev2
