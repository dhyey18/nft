create-%:
	rm -rf .tmp.json
	./prep-json.sh $*.html
	aws ses create-template --cli-input-json file://.tmp.json
	# rm -rf .tmp.json

update-%:
	rm -rf .tmp.json
	./prep-json.sh $*.html
	aws ses update-template --cli-input-json file://.tmp.json
	rm -rf .tmp.json
