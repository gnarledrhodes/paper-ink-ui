# paper-ink-ui

[English](README.md) | [简体中文](README.zh-CN.md) | [日本語](README.ja.md) | 한국어 | [Español](README.es.md) | [Français](README.fr.md) | [Deutsch](README.de.md) | [Português (Brasil)](README.pt-BR.md)

웹 페이지 템플릿 5종과 AI 어시스턴트에게 바로 건넬 수 있는 디자인 스킬입니다.

Google Material 3, Apple Human Interface Guidelines, Microsoft Fluent 2, IBM Carbon, Ant Design의 공통된 원칙을 직접 풀어 다시 정리했습니다. 디자인 테마는 "종이와 먹"(纸墨)입니다. 따뜻한 종이색 배경, 명조체 제목, 가는 선이 특징이며 라이트와 다크 테마를 모두 지원합니다.

> 데모 페이지와 `SKILL.md`는 현재 중국어로만 제공됩니다. 글자 크기도 중국어 텍스트에 맞춰져 있습니다.

## 살펴보기

저장소를 내려받아 `index.html`을 더블클릭하면 됩니다. 설치할 것은 없으며 GitHub Pages에서도 그대로 동작합니다.

## 다섯 가지 템플릿

| 파일 | 페이지를 여는 목적 | 주요 참고 |
|---|---|---|
| `templates/a-today.html` | 지금 해야 할 일 확인하기 | Apple |
| `templates/b-split.html` | 여러 항목 중 하나를 골라 자세히 보기 | Google |
| `templates/c-desk.html` | 오랜 시간 직접 작업하기 | Microsoft |
| `templates/d-report.html` | 숫자의 의미 이해하기 | IBM |
| `templates/e-ledger.html` | 많은 기록을 찾고 확인하고 수정하기 | Ant Design |

## 사용 방법

- **직접 페이지를 만들 때:** `paper.css`를 연결하고 필요한 템플릿에서 `<main>` 안의 내용을 복사한 뒤 실제 데이터로 바꾸세요. 디자인을 바꾸려면 `:root`의 변수만 수정하면 됩니다.
- **AI 어시스턴트와 작업할 때:** 폴더 전체를 스킬로 사용하거나, 먼저 `SKILL.md`를 읽게 한 다음 "템플릿 A로 홈페이지를 만들어 줘"라고 요청하세요.

## 다섯 가이드라인의 공통 원칙

1. 한 영역에서는 주요 동작을 하나만 강조합니다.
2. 테두리보다 간격으로 묶음을 표현합니다.
3. 강조색은 아껴 쓰고, 색상만으로 의미를 전달하지 않습니다.
4. 모든 크기는 하나의 공통 기준에서 고릅니다.
5. 문구는 짧고 구체적으로 쓰고, 오류가 나면 다음에 할 일을 알려 줍니다.

가이드라인마다 다른 부분은 중국어 가독성과 장시간 사용을 기준으로 정했습니다. 인터페이스 글자는 15 px, 긴 글은 17 px, 간격은 4 px부터, 클릭 영역은 44 px(터치 화면은 48 px)입니다.

## 출처 및 고지

원문은 각 공식 사이트에서 확인하세요.

- [Material Design 3](https://m3.material.io)
- [Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines)
- [Fluent 2](https://fluent2.microsoft.design)
- [Carbon Design System](https://www.carbondesignsystem.com)
- [Ant Design](https://ant.design/docs/spec/introduce)

이 저장소에는 위 다섯 가이드라인의 원문, 이미지, 글꼴, 아이콘, 로고가 포함되어 있지 않습니다. 모든 명칭과 상표는 해당 소유자의 것입니다. 이 프로젝트는 각 회사와 관련이 없으며 승인을 받지도 않았습니다.

## 라이선스

[MIT](LICENSE)
