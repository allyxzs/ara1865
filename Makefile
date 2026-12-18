.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1865 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1865 demo
grafico:
	./bin/ara1865 grafico assets/grafico.svg
serve:
	./bin/ara1865 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1865 grafico /tmp/ara1865-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1865-grafico-check.svg
	./bin/ara1865 demo > /dev/null
	./bin/ara1865 rank exemplo/dados.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
