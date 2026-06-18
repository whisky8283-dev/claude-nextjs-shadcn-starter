# Claude Code 커스텀 커맨드

## deploy-check

배포 전 필수 체크리스트를 자동으로 실행합니다.

### 사용법

```bash
# Claude Code에서
/deploy-check

# 또는 직접 실행
bash .claude/commands/deploy-check.sh
```

### 체크 항목

1. **Git 상태** - 모든 변경사항이 커밋되어 있는지 확인
2. **브랜치** - main/master 브랜치 확인
3. **의존성** - node_modules 존재 여부 및 설치
4. **빌드** - 프로젝트 빌드 성공 여부
5. **Linting** - 코드 스타일 검사
6. **테스트** - 단위 테스트 실행 (선택)
7. **환경 변수** - .env 파일 존재 여부
8. **배포 준비 완료** - 최종 확인

### 반환값

- ✅ 모든 체크 통과: 배포 준비 완료
- ❌ 실패: 해당 항목 수정 후 재실행
