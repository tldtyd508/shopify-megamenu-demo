# Shopify Megamenu Demo

Shopify Liquid 테마 커스터마이징을 가정한 헤더/메가메뉴 프론트엔드 데모입니다. PC 메가메뉴, 모바일 햄버거 메뉴, 스크롤 상태별 헤더 스타일 변경을 정적 HTML/CSS/JavaScript로 구현했습니다.

![Shopify Megamenu Demo screenshot](./docs/screenshot.png)

## Portfolio Summary

- 업무 범위: Shopify 테마 커스터마이징, 헤더 UI, 메가메뉴, 모바일 메뉴, JavaScript 인터랙션
- 적용 분야: 자사몰, 커머스 운영, Shopify, 쇼핑몰 UI 개선
- 포트폴리오 상세: [PORTFOLIO.md](./PORTFOLIO.md)

## 문제 상황

운영 중인 쇼핑몰의 카테고리 수가 늘어나면 기존 단순 메뉴로는 탐색성이 떨어집니다. 이 데모는 SHOP 메뉴를 상단 메가메뉴로 재구성하고, 모바일에서도 같은 메뉴 구조를 자연스럽게 사용할 수 있도록 개편하는 상황을 가정했습니다.

## 주요 기능

- SHOP 하위 카테고리 메가메뉴
- hover/click 기반 메뉴 열림과 닫힘
- 모바일 햄버거 메뉴와 하위 메뉴 노출
- sticky header와 스크롤 상태별 스타일 변경
- Shopify Liquid로 이식 가능한 HTML 구조

## 기술 스택

- HTML
- CSS
- JavaScript
- Shopify Liquid 적용 가능 구조

## 실행 방법

```bash
python3 -m http.server 5177
```

브라우저에서 `http://localhost:5177`로 접속합니다.

## 실서비스 확장 방향

- `sections/header.liquid` 내 navigation object 연결
- 기존 검색, 장바구니, 회원, 다국어/통화 UI와 충돌 검수
- theme CSS/JS 구조에 맞춘 인터랙션 이식
- 개발 테마 검수 후 운영 테마 반영
