# NestJS 데코레이터 & CLI 가이드

---

## `@Get()` — 조회

| 메서드 데코레이터 | 파라미터 데코레이터 | 역할 |
|---|---|---|
| `@Get()` | `@Query('page')` | 목록 조회 + 페이지네이션 |
| `@Get(':id')` | `@Param('id')` | 단건 조회 |
| `@Get('search')` | `@Query('q')` | 검색 |
| `@Get('me')` | 없음 (토큰에서 유저 추출) | 내 정보 조회 |

```ts
@Get()
findAll(@Query('page') page?: number, @Query('limit') limit?: number) {}

@Get(':id')
findOne(@Param('id') id: string) {}

@Get('search')
search(@Query('q') q: string) {}
```

---

## `@Post()` — 생성

| 메서드 데코레이터 | 파라미터 데코레이터 | 역할 |
|---|---|---|
| `@Post()` | `@Body()` | 리소스 생성 |
| `@Post('login')` | `@Body()` | 로그인 |
| `@Post('upload')` | `@Body()` | 파일 업로드 |

```ts
@Post()
create(@Body() body: { email: string; name: string }) {}

@Post('login')
login(@Body() body: { email: string; password: string }) {}
```

---

## `@Put()` — 전체 수정

| 메서드 데코레이터 | 파라미터 데코레이터 | 역할 |
|---|---|---|
| `@Put(':id')` | `@Param('id')` + `@Body()` | 리소스 전체 교체 |

```ts
@Put(':id')
update(@Param('id') id: string, @Body() body: { name: string }) {}
```

---

## `@Patch()` — 부분 수정

| 메서드 데코레이터 | 파라미터 데코레이터 | 역할 |
|---|---|---|
| `@Patch(':id')` | `@Param('id')` + `@Body()` | 일부 필드만 수정 |
| `@Patch(':id/activate')` | `@Param('id')` | 활성화 |
| `@Patch(':id/ban')` | `@Param('id')` | 차단 |
| `@Patch(':id/restore')` | `@Param('id')` | 복구 |

```ts
@Patch(':id')
update(@Param('id') id: string, @Body() body: { name?: string }) {}

@Patch(':id/activate')
activate(@Param('id') id: string) {}
```

---

## `@Delete()` — 삭제

| 메서드 데코레이터 | 파라미터 데코레이터 | 역할 |
|---|---|---|
| `@Delete(':id')` | `@Param('id')` | 단건 삭제 |
| `@Delete()` | `@Query('ids')` | 다건 삭제 |

```ts
@Delete(':id')
remove(@Param('id') id: string) {}

@Delete()
removeMany(@Query('ids') ids: string) {}
```

---

## 파라미터 데코레이터 요약

| 데코레이터 | 어디서 꺼냄 | 주로 쓰는 메서드 |
|---|---|---|
| `@Body()` | 요청 본문 JSON | `@Post`, `@Put`, `@Patch` |
| `@Param('id')` | URL 경로 `/users/:id` | `@Get`, `@Put`, `@Patch`, `@Delete` |
| `@Query('page')` | URL 쿼리스트링 `?page=1` | `@Get` |

---

# NestJS CLI — `nest generate` 명령어

> `nest g <alias> <name>` 형태로 사용

## 자주 쓰는 것 (핵심 3종)

| 명령어 | alias | 생성 파일 | 설명 |
|---|---|---|---|
| `nest g mo board` | `mo` | `board.module.ts` | 모듈 — 기능 단위 묶음 |
| `nest g co board` | `co` | `board.controller.ts` | 컨트롤러 — HTTP 요청 라우팅 |
| `nest g s board` | `s` | `board.service.ts` | 서비스 — 비즈니스 로직 |

> `g co`, `g s` 실행 시 `board.module.ts`에 **자동 등록**까지 해줌

```bash
nest g mo board   # module 생성
nest g co board   # controller 생성 + module에 자동 등록
nest g s  board   # service 생성 + module에 자동 등록
```

---

## 전체 명령어 목록

| name | alias | 설명 |
|---|---|---|
| `application` | `application` | 새 애플리케이션 워크스페이스 생성 |
| `class` | `cl` | 클래스 생성 |
| `configuration` | `config` | CLI 설정 파일 생성 |
| `controller` | `co` | 컨트롤러 생성 |
| `decorator` | `d` | 커스텀 데코레이터 생성 |
| `filter` | `f` | 필터 생성 (예외 처리) |
| `gateway` | `ga` | 게이트웨이 생성 (WebSocket) |
| `guard` | `gu` | 가드 생성 (인증/인가) |
| `interceptor` | `itc` | 인터셉터 생성 (요청/응답 가공) |
| `interface` | `itf` | 인터페이스 생성 |
| `library` | `lib` | 모노레포 내 라이브러리 생성 |
| `middleware` | `mi` | 미들웨어 생성 |
| `module` | `mo` | 모듈 생성 |
| `pipe` | `pi` | 파이프 생성 (유효성 검사/변환) |
| `provider` | `pr` | 프로바이더 생성 |
| `resolver` | `r` | GraphQL 리졸버 생성 |
| `resource` | `res` | CRUD 리소스 한 번에 생성 (mo+co+s 통합) |
| `service` | `s` | 서비스 생성 |
| `sub-app` | `app` | 모노레포 내 서브 앱 생성 |

---

## `nest g res` — CRUD 한 방에 생성

`mo` + `co` + `s` 를 따로 치는 대신 `res` 하나로 전부 생성 가능

```bash
nest g res board
# → board.module.ts
# → board.controller.ts  (CRUD 메서드 전부 포함)
# → board.service.ts     (CRUD 메서드 전부 포함)
# → board.entity.ts
# → dto/create-board.dto.ts
# → dto/update-board.dto.ts
```
