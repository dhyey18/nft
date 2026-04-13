create-%:
	rm -rf .tmp.json
	./prep-json.sh $*.html
	aws \
		--region eu-central-1 \
		--profile 212924773603_arteq \
		ses \
		create-template \
		--cli-input-json file://.tmp.json
	rm -rf .tmp.json

update-%:
	rm -rf .tmp.json
	./prep-json.sh $*.html
	aws \
		--region eu-central-1 \
		--profile 212924773603_arteq \
		ses \
		update-template \
		--cli-input-json file://.tmp.json
	rm -rf .tmp.json
