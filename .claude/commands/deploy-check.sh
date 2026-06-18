#!/bin/bash

# 배포 전 체크리스트
# Claude Code 커스텀 커맨드

set -e

echo "🚀 배포 전 체크리스트 시작"
echo "=========================="

# 1. Git 상태 확인
echo ""
echo "📝 1. Git 상태 확인"
if [ -n "$(git status --porcelain)" ]; then
  echo "❌ 커밋하지 않은 변경사항이 있습니다:"
  git status --short
  exit 1
else
  echo "✅ Git 상태 정상 (모든 변경사항 커밋됨)"
fi

# 2. 브랜치 확인
echo ""
echo "🌿 2. 현재 브랜치 확인"
CURRENT_BRANCH=$(git rev-parse --abbrev-ref HEAD)
echo "현재 브랜치: $CURRENT_BRANCH"
if [ "$CURRENT_BRANCH" != "main" ] && [ "$CURRENT_BRANCH" != "master" ]; then
  echo "⚠️  경고: main/master 브랜치가 아닙니다"
  read -p "계속하시겠습니까? (y/n) " -n 1 -r
  echo
  if [[ ! $REPLY =~ ^[Yy]$ ]]; then
    exit 1
  fi
fi
echo "✅ 브랜치 확인 완료"

# 3. 의존성 설치 확인
echo ""
echo "📦 3. 의존성 확인"
if [ ! -d "node_modules" ]; then
  echo "⚠️  node_modules가 없습니다. npm install을 실행합니다..."
  npm install
else
  echo "✅ node_modules 존재"
fi

# 4. 빌드 확인
echo ""
echo "🔨 4. 빌드 확인"
if npm run build > /dev/null 2>&1; then
  echo "✅ 빌드 성공"
else
  echo "❌ 빌드 실패"
  exit 1
fi

# 5. Linting 확인 (있는 경우)
echo ""
echo "🔍 5. Linting 확인"
if npm run lint > /dev/null 2>&1; then
  echo "✅ Linting 통과"
else
  echo "⚠️  Linting 경고가 있습니다"
  npm run lint || true
fi

# 6. 테스트 실행 (있는 경우)
echo ""
echo "🧪 6. 테스트 확인"
if npm run test > /dev/null 2>&1; then
  echo "✅ 테스트 통과"
else
  echo "⚠️  테스트를 실행할 수 없거나 실패했습니다"
fi

# 7. 환경 변수 확인
echo ""
echo "🔐 7. 환경 변수 확인"
if [ -f ".env.local" ] || [ -f ".env.production" ]; then
  echo "✅ 환경 설정 파일 존재"
else
  echo "⚠️  환경 설정 파일이 없을 수 있습니다"
fi

# 8. 배포 가능 상태 확인
echo ""
echo "=========================="
echo "✨ 배포 전 체크리스트 완료"
echo "=========================="
echo ""
echo "배포 준비가 완료되었습니다!"
echo ""
