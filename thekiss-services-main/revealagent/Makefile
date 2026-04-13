BRANCH ?= $(shell git rev-parse --abbrev-ref HEAD)
HASH_TAG ?= $(if $(shell git rev-parse HEAD),$(shell git rev-parse HEAD),latest)
GOLANG_BUILDER_TAG ?= latest
REGISTRY ?= arteqio
PROJECT ?= thekiss
COMPONENT ?= revealagent
BASE_IMAGE_NAME ?= ${PROJECT}-${COMPONENT}2

BRANCH_TAG ?= ""
ifeq ($(BRANCH),main)
	BRANCH_TAG=latest
else
	BRANCH_TAG=$(BRANCH)
endif

DOCKER_BUILD_ARGS = --platform linux/amd64 \
					--build-arg version_branch=$(BRANCH) \
					--build-arg version_hash=$(HASH_TAG) \
					--rm
DOCKER_RUN_ARGS = --platform linux/amd64 -it

# --------------------------------- build targets -------------------------

.PHONY: clean
clean:
	rm -rf .gopkg .gobuild .gobuild-test bin

.PHONY: gen-proto
gen-proto:
	echo "no proto file to process!"

.PHONY: docs
docs:
	echo "no doc to generate!"

.PHONY: build
build: docs
	mkdir -p ${PWD}/.gobuild
	mkdir -p ${PWD}/.gopkg
	docker run \
		${DOCKER_RUN_ARGS} \
		-v ${PWD}/.gopkg:/root/go/pkg/mod \
		-v ${PWD}:/go/src/arteq.io/${PROJECT}/${COMPONENT} \
		--entrypoint /go/src/arteq.io/${PROJECT}/${COMPONENT}/build.sh \
		qomet/golang-builder:$(GOLANG_BUILDER_TAG)

.PHONY: bi
bi: gen-proto build image

.PHONY: bip
bip: gen-proto build image push-image

.PHONY: bid
bid: gen-proto build image daemon

# --------------------------------- dev targets -------------------------

.PHONY: daemon
daemon:
	docker run \
		${DOCKER_RUN_ARGS} \
		-p 9000:9000 \
		$(REGISTRY)/$(BASE_IMAGE_NAME):$(BRANCH_TAG)

.PHONY: build-shell
build-shell:
	mkdir -p ${PWD}/.gobuild
	mkdir -p ${PWD}/.gopkg
	docker run \
		${DOCKER_RUN_ARGS} \
		-v ${PWD}/.gopkg:/root/go/pkg/mod \
		-v ${PWD}:/go/src/arteq.io/${PROJECT}/${COMPONENT} \
		--entrypoint /bin/bash \
		qomet/golang-builder:$(GOLANG_BUILDER_TAG)

.PHONY: shell
shell:
	docker run \
		${DOCKER_RUN_ARGS} \
		--entrypoint /bin/bash \
		-p 9000:9000 \
		$(REGISTRY)/$(BASE_IMAGE_NAME):$(BRANCH_TAG)

# --------------------------------- image targets -------------------------

.PHONY: image
image:
ifdef CI
	sudo chown ${USER}:${USER} ${PWD}/.gobuild -R
endif
	docker buildx build \
		$(DOCKER_BUILD_ARGS) \
		-t $(REGISTRY)/$(BASE_IMAGE_NAME):$(HASH_TAG) \
		-t $(REGISTRY)/$(BASE_IMAGE_NAME):$(BRANCH_TAG) \
		-f Dockerfile \
		.

.PHONY: push-image
push-image:
	docker push $(REGISTRY)/$(BASE_IMAGE_NAME):$(BRANCH_TAG)
	docker push $(REGISTRY)/$(BASE_IMAGE_NAME):$(HASH_TAG)
