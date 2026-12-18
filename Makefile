.PHONY: lint test build-web build-py build clean

lint:
	npx eslint src tests web/src
	.venv/bin/ruff check .

test:
	npm test
	.venv/bin/pytest

build-web:
	npm --prefix web run build

build-py:
	.venv/bin/python -m build

build: build-web build-py

clean:
	rm -rf web/dist dist build *.egg-info coverage htmlcov .pytest_cache reports
