remove-dependencies:
	rm -rf node_modules

install: remove-dependencies
	npm install

run:
	npm run dev

lint:
	npm run lint

test:
	npm run test

build:
	npm run build

fmt:
	npm run format

prepare: fmt lint
