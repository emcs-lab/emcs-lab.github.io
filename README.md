# EMCS Lab 홈페이지

충남대학교 기계공학부 친환경 모빌리티 제어 및 시스템 연구실(EMCS Lab) 홈페이지입니다.
글과 목록은 `_data` 폴더의 파일만 고치면 되고, GitHub에 올리면 GitHub Pages가 자동으로 사이트를 만듭니다.

## 영어와 한국어 화면

처음 접속하면 한국어 화면이 나옵니다. 한국어 화면은 맨 위 폴더, 영어 화면은 `en` 폴더의 주소로 열립니다. 오른쪽 위의 한국어 / EN 버튼은 같은 페이지의 다른 언어 화면으로 이동합니다.
데이터 파일에서는 영어 값 바로 아래에 `_ko`를 붙여 한국어 값을 적습니다. 예: `title`과 `title_ko`. 한국어 값이 없으면 영어 값이 나옵니다.
페이지 본문은 `_includes/pages`에 두 언어가 함께 있고, `{% if ko %}한국어{% else %}영어{% endif %}` 모양으로 적혀 있습니다.

## 내용 고치기

| 고칠 내용 | 파일 |
| --- | --- |
| 논문, 학회, 특허 | `_data/publications.yml` |
| 구성원, 졸업생 | `_data/members.yml` |
| 첫 화면 소식 | `_data/news.yml` |
| 갤러리 (맨 위 3개는 첫 화면에도 나옴) | `_data/gallery.yml` |
| 과제 (수행 중/완료는 `status`, 맡은 역할은 `role`로 구분. 공개 저장소이므로 비공개 과제는 적지 않음) | `_data/projects.yml` |
| 연구 분야 | `_data/research.yml` |
| 강의 | `_data/lectures.yml` |
| 지원 안내 | `_includes/pages/home.html`의 `join` 부분 |
| 교수님 소개 | `_includes/pages/team.html` |
| 연락처 | `_layouts/default.html` |
| 소식, 갤러리 분류의 번역 | `_data/labels.yml` |
| 디자인 고르기 (블랙 또는 흰색과 파란색) | `_config.yml`의 `look` (`dark` 또는 `light`) |
| 로고 (대표 로고 `emcs-*`, 연구실 이름이 들어간 `emcs-name-*`, 중간에 쓰는 플러그 로고 `plug-*`, 탭 아이콘 `icon*`, 공유 미리보기 `share-*`) | `assets/img/logo` |
| 색, 글꼴, 간격 | `assets/css/style.css` |

GitHub 웹에서 파일을 열고 연필 아이콘을 눌러 고친 뒤 Commit 하면 1~2분 안에 반영됩니다.
사진은 `assets/img/team` 또는 `assets/img/gallery`에 올리고, 데이터 파일에 그 경로를 적습니다.
사진은 긴 변 1600px 이하의 JPG를 권장합니다.

**졸업생 사진**: 홈페이지에는 실제 얼굴 대신 그림(`assets/img/team/alumni-1.jpg` 등)이 나옵니다. 원래 사진은 연구실의 비공개 저장소 `emcs-lab/homepage-originals`에 있습니다. 되살리려면 사진을 `assets/img/team`에 올리고 `_data/members.yml`에서 그 사람의 `photo`를 새 경로로 바꾼 뒤 `illustrated` 줄을 지웁니다. 이 저장소는 공개라서 올린 사진은 누구나 볼 수 있습니다.

첫 화면의 논문, 특허, 졸업생 수는 데이터 파일에서 자동으로 셉니다.

**연구 분야 추가**: `_data/research.yml`에 항목을 추가하고, `research/torque.html`과 `en/research/torque.html`을 각각 `<slug>.html`로 복사해 맨 위의 title, slug, description을 고칩니다.

## 공개

`main` 브랜치에 반영하면 GitHub Pages가 https://emcs-lab.github.io/ 를 자동으로 다시 만듭니다.
설정은 저장소의 Settings > Pages에서 Source가 **Deploy from a branch**, Branch가 **main / (root)** 이면 됩니다.

## 내 컴퓨터에서 미리 보기

Ruby가 있으면 아래처럼 실행하고 http://localhost:4000 을 엽니다.

```
bundle install
bundle exec jekyll serve
```
