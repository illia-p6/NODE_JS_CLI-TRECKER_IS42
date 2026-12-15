.PHONY: setup lint format test report build version check

# Одноразове налаштування клону: залежності і git-hooks з .githooks/
setup:
	npm ci
	git config core.hooksPath .githooks
	chmod +x .githooks/*

lint:
	npm run -s lint
	npm run -s format:check

format:
	npm run -s format

test:
	npm test

# Звіт покриття тестами у reports/coverage.txt
report:
	mkdir -p reports
	npm run -s test:coverage | tee reports/coverage.txt

build:
	npm run -s build

# Версія застосунку і коміт, з якого зібрано (для рядка «/version: <sha>» у DEFENSE.md)
version:
	@echo "version: $$(node -p "require('./package.json').version")"
	@echo "sha: $$(git rev-parse --short HEAD)"

# Повний набір перевірок, той самий, що запускає pre-push
check:
	npm run -s check
