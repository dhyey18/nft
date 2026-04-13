DOMAIN=arteq.auction
ROOT_CA=arteq-root-ca
TEST_1=arteq-test-1
DEV=arteq-dev
DEV2=arteq-dev2

.PHONY: gen-root-ca-keypair
gen-root-ca-keypair:
	openssl genrsa -out ${ROOT_CA}.key 4096

.PHONY: gen-root-ca-cert
gen-root-ca-cert: gen-root-ca-keypair
	openssl req -x509 -new -nodes -key ${ROOT_CA}.key -subj "/C=AT/ST=Vienna/L=Vienna/O=arteQ/OU=IT/CN=arteQ Root CA" -sha384 -days 3650 -out ${ROOT_CA}.crt

#################################################################################

.PHONY: gen-test1-keypair
gen-test1-keypair:
	openssl genrsa -out ${TEST_1}.key 2048

.PHONY: gen-test1-csr
gen-test1-csr: gen-test1-keypair
	openssl req -new -sha256 -key ${TEST_1}.key -subj "/C=AT/ST=Vienna/L=Vienna/O=arteQ/OU=IT/CN=*.test1.${DOMAIN}" -out ${TEST_1}.csr

.PHONY: gen-test1-cert
gen-test1-cert: gen-test1-csr
	openssl x509 -req -in ${TEST_1}.csr -CA ${ROOT_CA}.crt -CAkey ${ROOT_CA}.key -CAcreateserial -out ${TEST_1}.crt -days 3650 -sha256

.PHONY: gen-test1-pfx
gen-test1-pfx: gen-test1-cert
	openssl pkcs12 -export -out ${TEST_1}.pfx -inkey ${TEST_1}.key -in ${TEST_1}.crt -passout pass:

#################################################################################

.PHONY: gen-dev-keypair
gen-dev-keypair:
	openssl genrsa -out ${DEV}.key 2048

.PHONY: gen-dev-csr
gen-dev-csr: gen-dev-keypair
	openssl req -new -sha256 -key ${DEV}.key -subj "/C=AT/ST=Vienna/L=Vienna/O=arteQ/OU=IT/CN=*.dev.${DOMAIN}" -out ${DEV}.csr

.PHONY: gen-dev-cert
gen-dev-cert: gen-dev-csr
	openssl x509 -req -in ${DEV}.csr -CA ${ROOT_CA}.crt -CAkey ${ROOT_CA}.key -CAcreateserial -out ${DEV}.crt -days 3650 -sha256

.PHONY: gen-dev-pfx
gen-dev-pfx: gen-dev-cert
	openssl pkcs12 -export -out ${DEV}.pfx -inkey ${DEV}.key -in ${DEV}.crt -passout pass:

#################################################################################

.PHONY: gen-dev2-keypair
gen-dev2-keypair:
	openssl genrsa -out ${DEV2}.key 2048

.PHONY: gen-dev2-csr
gen-dev2-csr: gen-dev2-keypair
	openssl req -new -sha256 -key ${DEV2}.key -subj "/C=AT/ST=Vienna/L=Vienna/O=arteQ/OU=IT/CN=*.dev2.${DOMAIN}" -out ${DEV2}.csr

.PHONY: gen-dev2-cert
gen-dev2-cert: gen-dev2-csr
	openssl x509 -req -in ${DEV2}.csr -CA ${ROOT_CA}.crt -CAkey ${ROOT_CA}.key -CAcreateserial -out ${DEV2}.crt -days 3650 -sha256

.PHONY: gen-dev2-pfx
gen-dev2-pfx: gen-dev2-cert
	openssl pkcs12 -export -out ${DEV2}.pfx -inkey ${DEV2}.key -in ${DEV2}.crt -passout pass:
