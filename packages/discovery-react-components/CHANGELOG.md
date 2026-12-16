# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [7.0.2](https://github.com/watson-developer-cloud/discovery-components/compare/v7.0.1...v7.0.2) (2026-12-16)

### Bug Fixes

* upgrade 'htmlparser2' to latest; use vitest for testing ([#588](https://github.com/watson-developer-cloud/discovery-components/issues/588)) ([4648b1d](https://github.com/watson-developer-cloud/discovery-components/commit/4648b1dacbe3220d0df68304ae1a32b8ca806b12))


## [7.0.1](https://github.com/watson-developer-cloud/discovery-components/compare/v7.0.0...v7.0.1) (2026-12-10)

### Bug Fixes

* add null check if `html` field isn't defined ([#586](https://github.com/watson-developer-cloud/discovery-components/issues/586)) ([c5b4a6a](https://github.com/watson-developer-cloud/discovery-components/commit/c5b4a6a33ae425c1f0a116629346c7d482a4e4e2))


# [7.0.0](https://github.com/watson-developer-cloud/discovery-components/compare/v6.0.2...v7.0.0) (2026-12-10)


### Bug Fixes

* harden CSS sanitization ([#583](https://github.com/watson-developer-cloud/discovery-components/issues/583)) ([91d7a85](https://github.com/watson-developer-cloud/discovery-components/commit/91d7a854a7891f7100dfba3438894ecfff719883))
* upgrade to htmlparser2 v10 ([#584](https://github.com/watson-developer-cloud/discovery-components/issues/584)) ([cdbf6e7](https://github.com/watson-developer-cloud/discovery-components/commit/cdbf6e7d373aa7ddd4e42a52f2570cd39ebc9c97))


### BREAKING CHANGES

* Changes rendering of HTML files, removing some/all styling.

* build: fix GH build

* chore: ignore yarn releases

* chore: upgrade yarn

* ci: update Node.js in GH action

* fix: use dedicate DOMPurify instance instead of mutating global one

* fix: forbid add'l tags which can load external resources

* fix: upgrade DOMPurify

* ci: update GH action

* refactor: remove duplication

* test: update story





## [6.0.2](https://github.com/watson-developer-cloud/discovery-components/compare/v6.0.1...v6.0.2) (2024-08-13)


### Bug Fixes

* update peerDep version ([#580](https://github.com/watson-developer-cloud/discovery-components/issues/580)) ([61ddaf9](https://github.com/watson-developer-cloud/discovery-components/commit/61ddaf9b7931f66254a68b8609a6aa567ccd22a5))





## [6.0.1](https://github.com/watson-developer-cloud/discovery-components/compare/v6.0.0...v6.0.1) (2024-08-13)


### Bug Fixes

* return normalized text divs/content values ([#581](https://github.com/watson-developer-cloud/discovery-components/issues/581)) ([a357da2](https://github.com/watson-developer-cloud/discovery-components/commit/a357da2bf166fe6ec125dfbd89a67b51b365a4f2))





# [6.0.0](https://github.com/watson-developer-cloud/discovery-components/compare/v5.0.4...v6.0.0) (2024-08-08)


### Bug Fixes

* upgrade to pdfjs v4 ([#577](https://github.com/watson-developer-cloud/discovery-components/issues/577)) ([3e42362](https://github.com/watson-developer-cloud/discovery-components/commit/3e423625cdff51182963e86d2757983c2d6f202c))


### BREAKING CHANGES

* The worker file has been renamed from having extension `.js` to `.mjs`.





## [5.0.4](https://github.com/watson-developer-cloud/discovery-components/compare/v5.0.3...v5.0.4) (2024-07-12)

**Note:** Version bump only for package @ibm-watson/discovery-react-components





## [5.0.3](https://github.com/watson-developer-cloud/discovery-components/compare/v5.0.2...v5.0.3) (2024-03-22)

**Note:** Version bump only for package @ibm-watson/discovery-react-components





## [5.0.2](https://github.com/watson-developer-cloud/discovery-components/compare/v5.0.1...v5.0.2) (2024-02-14)


### Bug Fixes

* fixed error in search results due to document title ([#550](https://github.com/watson-developer-cloud/discovery-components/issues/550)) ([220798d](https://github.com/watson-developer-cloud/discovery-components/commit/220798d8d51ea380b16dab4c8330c6e93ea7de65))





## [5.0.1](https://github.com/watson-developer-cloud/discovery-components/compare/v5.0.0...v5.0.1) (2024-01-26)

**Note:** Version bump only for package @ibm-watson/discovery-react-components





# [5.0.0](https://github.com/watson-developer-cloud/discovery-components/compare/v4.9.0...v5.0.0) (2024-01-23)


### chore

* upgrade `ibm-watson` and other deps ([#536](https://github.com/watson-developer-cloud/discovery-components/issues/536)) ([97c366f](https://github.com/watson-developer-cloud/discovery-components/commit/97c366fed24194d1511a16d2a5aa93e61934ea3f))


### BREAKING CHANGES

* Upgrade of ibm-watson changes some types

* fix: use `collectionIds` instead of `collection_ids` for fn param

* fix: show document fetch error

* chore: upgrade deps

* chore: remove unneeded core-js deps

* test: japanese PDF is only a single page

* chore: upgrade cypress

* chore: upgrade http-proxy-middleware

* build: generate types file

* build: don't rollup types, to keep breaking changes to a minimum

* build: revert baseUrl removal





# [4.9.0](https://github.com/watson-developer-cloud/discovery-components/compare/v4.8.0...v4.9.0) (2023-11-08)


### Features

* tooltip overlap pdf/text view ([#533](https://github.com/watson-developer-cloud/discovery-components/issues/533)) ([0e6d6c5](https://github.com/watson-developer-cloud/discovery-components/commit/0e6d6c5c215990d4814155519eb3aad307f4a9c9))





# [4.8.0](https://github.com/watson-developer-cloud/discovery-components/compare/v4.7.1...v4.8.0) (2023-09-19)


### Bug Fixes

* tooltip unit test ([#532](https://github.com/watson-developer-cloud/discovery-components/issues/532)) ([288e429](https://github.com/watson-developer-cloud/discovery-components/commit/288e429db030f4af0fe11d890b0a7cd8538a737a))


### Features

* Text view, tooltip for enrichments ([#530](https://github.com/watson-developer-cloud/discovery-components/issues/530)) ([8033a29](https://github.com/watson-developer-cloud/discovery-components/commit/8033a29452028abba2bf65d543dc1edce18b8e93))





## [4.7.1](https://github.com/watson-developer-cloud/discovery-components/compare/v4.7.0...v4.7.1) (2023-08-30)


### Bug Fixes

* tooltip when facet available and border pdf active element ([#531](https://github.com/watson-developer-cloud/discovery-components/issues/531)) ([a152389](https://github.com/watson-developer-cloud/discovery-components/commit/a152389de97a44b4a9463b5885cdb9dc62c95fb7))





# [4.7.0](https://github.com/watson-developer-cloud/discovery-components/compare/v4.6.0...v4.7.0) (2023-08-23)


### Features

* PDF view, single tooltip, show when hovering/selecting an enrichment ([#529](https://github.com/watson-developer-cloud/discovery-components/issues/529)) ([74702a7](https://github.com/watson-developer-cloud/discovery-components/commit/74702a7e2d5da9969dc8d6174d97b64eba2ad89c))





# [4.6.0](https://github.com/watson-developer-cloud/discovery-components/compare/v4.5.0...v4.6.0) (2023-07-26)


### Features

* text active color and PDF highlight/active colors ([#520](https://github.com/watson-developer-cloud/discovery-components/issues/520)) ([760bed3](https://github.com/watson-developer-cloud/discovery-components/commit/760bed35419fadf4036fc12200388d0653f1393a))





# [4.5.0](https://github.com/watson-developer-cloud/discovery-components/compare/v4.4.0...v4.5.0) (2023-07-07)


### Features

* add styling for overlapping highlights in text view ([#521](https://github.com/watson-developer-cloud/discovery-components/issues/521)) ([6ddd76c](https://github.com/watson-developer-cloud/discovery-components/commit/6ddd76c9e82e0b39fc21b6cd2dc54c90f2c824ed))





# [4.4.0](https://github.com/watson-developer-cloud/discovery-components/compare/v4.3.0...v4.4.0) (2023-05-30)


### Features

* add unique highlighting colors to document preview text view ([#517](https://github.com/watson-developer-cloud/discovery-components/issues/517)) ([79b5fcd](https://github.com/watson-developer-cloud/discovery-components/commit/79b5fcdab13c3da452d96ac31b541cf7f126b02b))





# [4.3.0](https://github.com/watson-developer-cloud/discovery-components/compare/v4.2.3...v4.3.0) (2023-05-01)


### Features

* update facet filtering logic ([#495](https://github.com/watson-developer-cloud/discovery-components/issues/495)) ([32d81e2](https://github.com/watson-developer-cloud/discovery-components/commit/32d81e2025bf0c19c4f56f90a89d5c8fcb8060d1))





## [4.2.3](https://github.com/watson-developer-cloud/discovery-components/compare/v4.2.2...v4.2.3) (2023-04-26)

**Note:** Version bump only for package @ibm-watson/discovery-react-components





## [4.2.2](https://github.com/watson-developer-cloud/discovery-components/compare/v4.2.1...v4.2.2) (2023-04-20)

**Note:** Version bump only for package @ibm-watson/discovery-react-components





## [4.2.1](https://github.com/watson-developer-cloud/discovery-components/compare/v4.2.0...v4.2.1) (2023-04-19)

**Note:** Version bump only for package @ibm-watson/discovery-react-components





# [4.2.0](https://github.com/watson-developer-cloud/discovery-components/compare/v4.1.4...v4.2.0) (2023-02-21)


### Features

* add refs to PreviewDocument ([#477](https://github.com/watson-developer-cloud/discovery-components/issues/477)) ([4438ae8](https://github.com/watson-developer-cloud/discovery-components/commit/4438ae84eb132a80fc6bd821ae21ca5690815949))





## [4.1.4](https://github.com/watson-developer-cloud/discovery-components/compare/v4.1.3...v4.1.4) (2023-02-06)


### Bug Fixes

* callback pdf render error ([#467](https://github.com/watson-developer-cloud/discovery-components/issues/467)) ([6a7b8d4](https://github.com/watson-developer-cloud/discovery-components/commit/6a7b8d47c4f7f6c6c212e2ca569380f2d2f67255))
* notify pdf error, fix storybook ([#474](https://github.com/watson-developer-cloud/discovery-components/issues/474)) ([07fa783](https://github.com/watson-developer-cloud/discovery-components/commit/07fa7835d1e0236855bbb60cfee552958c453d10))





## [4.1.3](https://github.com/watson-developer-cloud/discovery-components/compare/v4.1.2...v4.1.3) (2022-11-02)


### Bug Fixes

* keep styles from leaking in html view when highlight present ([#441](https://github.com/watson-developer-cloud/discovery-components/issues/441)) ([2383dc4](https://github.com/watson-developer-cloud/discovery-components/commit/2383dc42b73c0460bb132efb7701a3fbd4bfe95d))





## [4.1.2](https://github.com/watson-developer-cloud/discovery-components/compare/v4.1.1...v4.1.2) (2022-10-27)


### Bug Fixes

* make loading prop optional in HtmlView and fix style leaks ([#439](https://github.com/watson-developer-cloud/discovery-components/issues/439)) ([e4f5bc7](https://github.com/watson-developer-cloud/discovery-components/commit/e4f5bc754eb77b5ab08d0477f0eb03f9acbab58f))





## [4.1.1](https://github.com/watson-developer-cloud/discovery-components/compare/v4.1.0...v4.1.1) (2022-10-18)


### Bug Fixes

* escape all search filter double quote characters ([#433](https://github.com/watson-developer-cloud/discovery-components/issues/433)) ([cc133a4](https://github.com/watson-developer-cloud/discovery-components/commit/cc133a4b9c58c9340bdd3dcb8a378d2d93a5e5d6))





# [4.1.0](https://github.com/watson-developer-cloud/discovery-components/compare/v4.0.2...v4.1.0) (2022-10-12)


### Bug Fixes

* allow passage highlight on non-text fields ([#430](https://github.com/watson-developer-cloud/discovery-components/issues/430)) ([f5e5468](https://github.com/watson-developer-cloud/discovery-components/commit/f5e54686e680babadd3ddc646614122480581152))


### Features

* allow displaying multiple passages from each document ([#397](https://github.com/watson-developer-cloud/discovery-components/issues/397)) ([71cb02a](https://github.com/watson-developer-cloud/discovery-components/commit/71cb02afa43fae219982a9c893c400054eda3559))





## [4.0.2](https://github.com/watson-developer-cloud/discovery-components/compare/v4.0.1...v4.0.2) (2022-10-06)


### Bug Fixes

* expose utility function for adjusting GlobalWorkerOptions ([#426](https://github.com/watson-developer-cloud/discovery-components/issues/426)) ([a0c4876](https://github.com/watson-developer-cloud/discovery-components/commit/a0c48761af8c3e0dd67579567a36f89bec06985a))





## [4.0.1](https://github.com/watson-developer-cloud/discovery-components/compare/v4.0.0...v4.0.1) (2022-10-06)


### Bug Fixes

* use Worker guard to fix unit tests ([#423](https://github.com/watson-developer-cloud/discovery-components/issues/423)) ([125878b](https://github.com/watson-developer-cloud/discovery-components/commit/125878bd3af222ae3ce797e01210e2f32aa9d193))





# [4.0.0](https://github.com/watson-developer-cloud/discovery-components/compare/v3.1.1...v4.0.0) (2022-10-05)


### Bug Fixes

* finish updating pdfjs ([#420](https://github.com/watson-developer-cloud/discovery-components/issues/420)) ([4222710](https://github.com/watson-developer-cloud/discovery-components/commit/42227103654f77e46d555d9f5d3f8acad9e84c0a))


### BREAKING CHANGES

* - PDF worker now required to be set up in order to use PdfViewer component
- Make pdfWorkerUrl prop optional (can use GlobalWorkerOptions.workerSrc instead)
- Make suggested README changes
- Update example app to use hosted worker
- Fix DocumentPreview story





# [3.1.0](https://github.com/watson-developer-cloud/discovery-components/compare/v3.0.7...v3.1.0) (2022-09-26)


### Features

* strip out inputs, forms, buttons, and scripts from HTML doc view ([#415](https://github.com/watson-developer-cloud/discovery-components/issues/415)) ([e7a6d0b](https://github.com/watson-developer-cloud/discovery-components/commit/e7a6d0b0251c5044ec1bbe7648f769ed00a17178))





## [3.0.7](https://github.com/watson-developer-cloud/discovery-components/compare/v3.0.6...v3.0.7) (2022-09-21)

**Note:** Version bump only for package @ibm-watson/discovery-react-components





## [3.0.6](https://github.com/watson-developer-cloud/discovery-components/compare/v3.0.5...v3.0.6) (2022-08-30)


### Bug Fixes

* upgrade pdfjs to 2.6.347 ([#393](https://github.com/watson-developer-cloud/discovery-components/issues/393)) ([db3d254](https://github.com/watson-developer-cloud/discovery-components/commit/db3d254cb66ff3c03784cf0ce6277128a29e4e7e))





## [3.0.5](https://github.com/watson-developer-cloud/discovery-components/compare/v3.0.4...v3.0.5) (2022-08-29)


### Bug Fixes

* prevent unnecessary horizontal scrollbar ([#394](https://github.com/watson-developer-cloud/discovery-components/issues/394)) ([7fa44bc](https://github.com/watson-developer-cloud/discovery-components/commit/7fa44bc2cd4b215e7753e30bc2602ad5d04d8b0f))





## [3.0.4](https://github.com/watson-developer-cloud/discovery-components/compare/v3.0.3...v3.0.4) (2022-08-18)


### Bug Fixes

* adjust how canvas dimensions are computed ([#385](https://github.com/watson-developer-cloud/discovery-components/issues/385)) ([3a86582](https://github.com/watson-developer-cloud/discovery-components/commit/3a865825b6bf23b1c8da0ccfc5ae0d660e394a76))





## [3.0.3](https://github.com/watson-developer-cloud/discovery-components/compare/v3.0.2...v3.0.3) (2022-07-25)


### Bug Fixes

* revert previous facet changes and make new changes ([#384](https://github.com/watson-developer-cloud/discovery-components/issues/384)) ([d95eb25](https://github.com/watson-developer-cloud/discovery-components/commit/d95eb2500e6b966de826462ec33d1406b81d2132)), closes [#383](https://github.com/watson-developer-cloud/discovery-components/issues/383)





## [3.0.2](https://github.com/watson-developer-cloud/discovery-components/compare/v3.0.1...v3.0.2) (2022-07-22)


### Bug Fixes

* change facet query method to exact match ([#381](https://github.com/watson-developer-cloud/discovery-components/issues/381)) ([972d1b7](https://github.com/watson-developer-cloud/discovery-components/commit/972d1b76be4d05661599e5f7d22ec629ba8cc7ef))
* update tests from phrase query removal ([#383](https://github.com/watson-developer-cloud/discovery-components/issues/383)) ([f6f2bee](https://github.com/watson-developer-cloud/discovery-components/commit/f6f2bee54f90d2b21f984ef6b840609eb7fa566e))





## [3.0.1](https://github.com/watson-developer-cloud/discovery-components/compare/v3.0.0...v3.0.1) (2022-07-18)


### Bug Fixes

* revert to renaming ref prop with forwardRef and HOC ([#379](https://github.com/watson-developer-cloud/discovery-components/issues/379)) ([c118d65](https://github.com/watson-developer-cloud/discovery-components/commit/c118d65c11385287306cc7b3fda14ecc79609cca))





# [3.0.0](https://github.com/watson-developer-cloud/discovery-components/compare/v2.1.0...v3.0.0) (2022-07-16)


### Bug Fixes

* Mitigate some pagination issues in search results ([#340](https://github.com/watson-developer-cloud/discovery-components/issues/340)) ([2e5e00f](https://github.com/watson-developer-cloud/discovery-components/commit/2e5e00f0bc557c2e6b86d0d77f1effef4885aac8))


### BREAKING CHANGES

* - No longer display table-only results with passage results
* - No longer add page size to pagination options (if it wasn't already included)
* - Use count values exclusively (ignore results_per_page)
- Only include each document once in filter string
- Allow pagination to be reset externally
- Test updates
- Review fixes
- Fix tests





# [2.1.0](https://github.com/watson-developer-cloud/discovery-components/compare/v2.0.4...v2.1.0) (2022-06-20)


### Features

* render textLayer optionally ([#366](https://github.com/watson-developer-cloud/discovery-components/issues/366)) ([71d26c7](https://github.com/watson-developer-cloud/discovery-components/commit/71d26c71b32106a5a6706fbd6d1fa330c01f6ba2))





## [2.0.4](https://github.com/watson-developer-cloud/discovery-components/compare/v2.0.3...v2.0.4) (2022-06-14)


### Bug Fixes

* when nodes aren't found, warn in console rather than erroring ([#365](https://github.com/watson-developer-cloud/discovery-components/issues/365)) ([6ae446c](https://github.com/watson-developer-cloud/discovery-components/commit/6ae446c6aa9ff2e74fc34b440f8dcc6a7fc1dd23))





## [2.0.3](https://github.com/watson-developer-cloud/discovery-components/compare/v2.0.2...v2.0.3) (2022-05-17)


### Bug Fixes

* display DocumentPreview properly for documents with tables ([#343](https://github.com/watson-developer-cloud/discovery-components/issues/343)) ([f8f01d7](https://github.com/watson-developer-cloud/discovery-components/commit/f8f01d756de0cab4722690d7fd60bf7cf9b20b47))





## [2.0.2](https://github.com/watson-developer-cloud/discovery-components/compare/v2.0.1...v2.0.2) (2022-05-05)


### Bug Fixes

* render correct doc to show passage highlights ([#344](https://github.com/watson-developer-cloud/discovery-components/issues/344)) ([8123fd6](https://github.com/watson-developer-cloud/discovery-components/commit/8123fd6d6e2b1c570371351391fe59ed8d1f5f8f))





## [2.0.1](https://github.com/watson-developer-cloud/discovery-components/compare/v2.0.0...v2.0.1) (2022-04-29)


### Bug Fixes

* add document id to virtual scroll key ([#341](https://github.com/watson-developer-cloud/discovery-components/issues/341)) ([a351d4e](https://github.com/watson-developer-cloud/discovery-components/commit/a351d4e018aaf11aa664bf1be9db1b19bff9e98f))





# [2.0.0](https://github.com/watson-developer-cloud/discovery-components/compare/v2.0.0-beta.0...v2.0.0) (2022-04-27)

### Features

* limit response size ([#332](https://github.com/watson-developer-cloud/discovery-components/issues/332)) ([0e1f8c3](https://github.com/watson-developer-cloud/discovery-components/commit/0e1f8c351b4760e824596914fb98d7537c1179d6))


### BREAKING CHANGES

* API: `fetchDocuments()` signature has changed. It can now take an array of collection IDs. When fetching a document or set of documents, specify collection ID(s), since document IDs are only unique within a collection, not a project.
* COMPONENT: `SearchResults` now updates the default search parameters of the enclosing `DiscoverySearch` context. This limits the size of the response data; it only requests the document fields that are needed to render that component.





# [2.0.0-beta.0](https://github.com/watson-developer-cloud/discovery-components/compare/v1.5.0-beta.30...v2.0.0-beta.0) (2022-04-25)


### Features

* limit response size ([#332](https://github.com/watson-developer-cloud/discovery-components/issues/332)) ([0e1f8c3](https://github.com/watson-developer-cloud/discovery-components/commit/0e1f8c351b4760e824596914fb98d7537c1179d6))


### BREAKING CHANGES

* API: `fetchDocuments()` signature has changed. It can now take an array of collection IDs. When fetching a document or set of documents, specify collection ID(s), since document IDs are only unique within a collection, not a project.
* COMPONENT: `SearchResults` now updates the default search parameters of the enclosing `DiscoverySearch` context. This limits the size of the response data; it only requests the document fields that are needed to render that component.





# [1.5.0-beta.30](https://github.com/watson-developer-cloud/discovery-components/compare/v1.5.0-beta.29...v1.5.0-beta.30) (2022-03-14)


### Bug Fixes

* show text view if there is no text_mappings ([#322](https://github.com/watson-developer-cloud/discovery-components/issues/322)) ([c579cfd](https://github.com/watson-developer-cloud/discovery-components/commit/c579cfdef0823c700a4261e0c682b493b5c55e6e))





# [1.5.0-beta.29](https://github.com/watson-developer-cloud/discovery-components/compare/v1.5.0-beta.28...v1.5.0-beta.29) (2022-03-12)


### Bug Fixes

* fix page switching issue with PdfViewerWithHighlight ([#323](https://github.com/watson-developer-cloud/discovery-components/issues/323)) ([bd3b7c7](https://github.com/watson-developer-cloud/discovery-components/commit/bd3b7c7a5e47415739799a2afccb476a4db5818e))





# [1.5.0-beta.28](https://github.com/watson-developer-cloud/discovery-components/compare/v1.5.0-beta.27...v1.5.0-beta.28) (2022-03-11)


### Features

* add state change event to DocumentPreview component ([#320](https://github.com/watson-developer-cloud/discovery-components/issues/320)) ([08b2c1a](https://github.com/watson-developer-cloud/discovery-components/commit/08b2c1a3a4b5733bc42397f73320ee7a1dbaf096))





# [1.5.0-beta.27](https://github.com/watson-developer-cloud/discovery-components/compare/v1.5.0-beta.26...v1.5.0-beta.27) (2022-03-10)


### Bug Fixes

* fix PDF highlighting ([#319](https://github.com/watson-developer-cloud/discovery-components/issues/319)) ([e3279b7](https://github.com/watson-developer-cloud/discovery-components/commit/e3279b745653e3521cee84e7181883cb564c7f82))





# [1.5.0-beta.26](https://github.com/watson-developer-cloud/discovery-components/compare/v1.5.0-beta.25...v1.5.0-beta.26) (2022-03-04)


### Bug Fixes

* fix and improve PDF highlighting ([#313](https://github.com/watson-developer-cloud/discovery-components/issues/313)) ([cc53e51](https://github.com/watson-developer-cloud/discovery-components/commit/cc53e51042adb8d9ce28a38c65ea95175706a7e7))





# [1.5.0-beta.25](https://github.com/watson-developer-cloud/discovery-components/compare/v1.5.0-beta.24...v1.5.0-beta.25) (2022-03-02)


### Bug Fixes

* fix broken pdf rendering ([#315](https://github.com/watson-developer-cloud/discovery-components/issues/315)) ([bfbff2a](https://github.com/watson-developer-cloud/discovery-components/commit/bfbff2a55fe7218bb339ff3e704f9d4f22bfc3a0))





# [1.5.0-beta.24](https://github.com/watson-developer-cloud/discovery-components/compare/v1.5.0-beta.23...v1.5.0-beta.24) (2022-02-28)


### Features

* loading pdf view ([#310](https://github.com/watson-developer-cloud/discovery-components/issues/310)) ([0c3b7d0](https://github.com/watson-developer-cloud/discovery-components/commit/0c3b7d0f194097988714c3abe327d481b12b651d))





# [1.5.0-beta.23](https://github.com/watson-developer-cloud/discovery-components/compare/v1.5.0-beta.22...v1.5.0-beta.23) (2022-02-25)


### Bug Fixes

* fix console error on showing DocumentPreview component ([#312](https://github.com/watson-developer-cloud/discovery-components/issues/312)) ([b39c011](https://github.com/watson-developer-cloud/discovery-components/commit/b39c011ada5dda5de1536a1688a18cba2c3074b8))





# [1.5.0-beta.22](https://github.com/watson-developer-cloud/discovery-components/compare/v1.5.0-beta.21...v1.5.0-beta.22) (2022-02-22)


### Features

* add PDFSource support to PDFViewer and DocumentProvider ([#306](https://github.com/watson-developer-cloud/discovery-components/issues/306)) ([b8caee9](https://github.com/watson-developer-cloud/discovery-components/commit/b8caee9e550d75dbc4455fe52e1ab9782c29a0ce))





# [1.5.0-beta.21](https://github.com/watson-developer-cloud/discovery-components/compare/v1.5.0-beta.20...v1.5.0-beta.21) (2022-02-22)


### Features

* update toolbar style ([#307](https://github.com/watson-developer-cloud/discovery-components/issues/307)) ([62b69e1](https://github.com/watson-developer-cloud/discovery-components/commit/62b69e149b7a316c59c1591f9ae4e00bb517d14a))





# [1.5.0-beta.20](https://github.com/watson-developer-cloud/discovery-components/compare/v1.5.0-beta.19...v1.5.0-beta.20) (2022-02-10)


### Bug Fixes

* fix preview type displayed in DocumentPreview ([#294](https://github.com/watson-developer-cloud/discovery-components/issues/294)) ([5ffda28](https://github.com/watson-developer-cloud/discovery-components/commit/5ffda28b8de1261dd7516437f11be11a96849deb))





# [1.5.0-beta.19](https://github.com/watson-developer-cloud/discovery-components/compare/v1.5.0-beta.18...v1.5.0-beta.19) (2022-02-08)


### Features

* highlight passages and tables on PDF in DocumentPreview ([#287](https://github.com/watson-developer-cloud/discovery-components/issues/287)) ([60becca](https://github.com/watson-developer-cloud/discovery-components/commit/60becca54001b74a4f878f82f18c93991be66e14))





# [1.5.0-beta.18](https://github.com/watson-developer-cloud/discovery-components/compare/v1.5.0-beta.17...v1.5.0-beta.18) (2022-02-03)


### Features

* allow fallbackComponent props to DocumentPreview component ([#286](https://github.com/watson-developer-cloud/discovery-components/issues/286)) ([0082600](https://github.com/watson-developer-cloud/discovery-components/commit/008260090201c8376eae8e19f7246e1a76cf0b82))





# [1.5.0-beta.17](https://github.com/watson-developer-cloud/discovery-components/compare/v1.5.0-beta.16...v1.5.0-beta.17) (2022-02-02)


### Features

* support react 17 ([#282](https://github.com/watson-developer-cloud/discovery-components/issues/282)) ([6052f1b](https://github.com/watson-developer-cloud/discovery-components/commit/6052f1bbbbcdfc09a14d8d9d7960ee46401a76e0))





# [1.5.0-beta.16](https://github.com/watson-developer-cloud/discovery-components/compare/v1.5.0-beta.15...v1.5.0-beta.16) (2022-01-31)


### Bug Fixes

* add missing prop to doc provider interface ([#283](https://github.com/watson-developer-cloud/discovery-components/issues/283)) ([e6d6480](https://github.com/watson-developer-cloud/discovery-components/commit/e6d6480dd16f701ca0cd009ecc5c1101f8fdcab4))





# [1.5.0-beta.15](https://github.com/watson-developer-cloud/discovery-components/compare/v1.5.0-beta.14...v1.5.0-beta.15) (2022-01-21)


### Bug Fixes

* fix PDFViewer rendering issue ([#267](https://github.com/watson-developer-cloud/discovery-components/issues/267)) ([c86cb92](https://github.com/watson-developer-cloud/discovery-components/commit/c86cb929437c5aaab6555ed2baa1674dad49c374))





# [1.5.0-beta.14](https://github.com/watson-developer-cloud/discovery-components/compare/v1.5.0-beta.13...v1.5.0-beta.14) (2022-01-21)


### Features

* update preview toolbar design for PDF viewer ([#251](https://github.com/watson-developer-cloud/discovery-components/issues/251)) ([8f8af90](https://github.com/watson-developer-cloud/discovery-components/commit/8f8af9084eb811366a5faa1337f4566d7a6fad9d))





# [1.5.0-beta.13](https://github.com/watson-developer-cloud/discovery-components/compare/v1.5.0-beta.12...v1.5.0-beta.13) (2022-01-21)


### Bug Fixes

* Fix PdfView alignment in DocumentPreview ([#256](https://github.com/watson-developer-cloud/discovery-components/issues/256)) ([4e3631b](https://github.com/watson-developer-cloud/discovery-components/commit/4e3631b47d16805a4d24ea04b0e6a9173318ecf7))





# [1.5.0-beta.12](https://github.com/watson-developer-cloud/discovery-components/compare/v1.5.0-beta.11...v1.5.0-beta.12) (2022-01-21)

**Note:** Version bump only for package @ibm-watson/discovery-react-components





# [1.5.0-beta.11](https://github.com/watson-developer-cloud/discovery-components/compare/v1.5.0-beta.10...v1.5.0-beta.11) (2022-01-21)


### Features

* add "active" state to highlight on PdfViewer ([#259](https://github.com/watson-developer-cloud/discovery-components/issues/259)) ([35c473a](https://github.com/watson-developer-cloud/discovery-components/commit/35c473a0fdef68f928239095fe761e9ac29f2831))





# [1.5.0-beta.10](https://github.com/watson-developer-cloud/discovery-components/compare/v1.5.0-beta.9...v1.5.0-beta.10) (2022-01-19)

**Note:** Version bump only for package @ibm-watson/discovery-react-components





# [1.5.0-beta.9](https://github.com/watson-developer-cloud/discovery-components/compare/v1.5.0-beta.8...v1.5.0-beta.9) (2022-01-14)

**Note:** Version bump only for package @ibm-watson/discovery-react-components





# [1.5.0-beta.8](https://github.com/watson-developer-cloud/discovery-components/compare/v1.5.0-beta.7...v1.5.0-beta.8) (2022-01-06)


### Bug Fixes

* mitigate overlapped or segmented highlight on PDF ([#252](https://github.com/watson-developer-cloud/discovery-components/issues/252)) ([6442420](https://github.com/watson-developer-cloud/discovery-components/commit/6442420e03cba2190cd8a0e730e3987faf26307f))


### Features

* document provider interface ([#249](https://github.com/watson-developer-cloud/discovery-components/issues/249)) ([d24cade](https://github.com/watson-developer-cloud/discovery-components/commit/d24cade2711854832eba3b5b41f0a6192a60b415))





# [1.5.0-beta.7](https://github.com/watson-developer-cloud/discovery-components/compare/v1.5.0-beta.6...v1.5.0-beta.7) (2021-12-13)


### Bug Fixes

* fix PDF highlight misalignment issue ([#253](https://github.com/watson-developer-cloud/discovery-components/issues/253)) ([1dc939b](https://github.com/watson-developer-cloud/discovery-components/commit/1dc939bc9d9dd56cb8005333e1ae073f379af9d9))





# [1.5.0-beta.6](https://github.com/watson-developer-cloud/discovery-components/compare/v1.5.0-beta.5...v1.5.0-beta.6) (2021-12-10)

**Note:** Version bump only for package @ibm-watson/discovery-react-components





# [1.5.0-beta.5](https://github.com/watson-developer-cloud/discovery-components/compare/v1.5.0-beta.4...v1.5.0-beta.5) (2021-12-09)


### Features

* add PDF viewer with highlighting ([#238](https://github.com/watson-developer-cloud/discovery-components/issues/238)) ([5e06d62](https://github.com/watson-developer-cloud/discovery-components/commit/5e06d62ac146e202c4a7c2a1af5bca6258d746c8))





# [1.5.0-beta.4](https://github.com/watson-developer-cloud/discovery-components/compare/v1.5.0-beta.3...v1.5.0-beta.4) (2021-12-06)


### Features

* add text layer support to PDF viewer ([#237](https://github.com/watson-developer-cloud/discovery-components/issues/237)) ([b9dc342](https://github.com/watson-developer-cloud/discovery-components/commit/b9dc34242644828e5c785ac8adda60963d07e92f))





# [1.5.0-beta.3](https://github.com/watson-developer-cloud/discovery-components/compare/v1.5.0-beta.2...v1.5.0-beta.3) (2021-12-02)

**Note:** Version bump only for package @ibm-watson/discovery-react-components





# [1.5.0-beta.2](https://github.com/watson-developer-cloud/discovery-components/compare/v1.5.0-beta.0...v1.5.0-beta.2) (2021-11-20)

**Note:** Version bump only for package @ibm-watson/discovery-react-components





# [1.5.0-beta.1](https://github.com/watson-developer-cloud/discovery-components/compare/v1.5.0-beta.0...v1.5.0-beta.1) (2021-11-19)

**Note:** Version bump only for package @ibm-watson/discovery-react-components





# [1.5.0-beta.0](https://github.com/watson-developer-cloud/discovery-components/compare/v1.4.1-beta.2...v1.5.0-beta.0) (2021-11-09)


### Features

* use device pixel ratio to render PDF ([#233](https://github.com/watson-developer-cloud/discovery-components/issues/233)) ([43e0870](https://github.com/watson-developer-cloud/discovery-components/commit/43e087048ccec2c4560344b6881af44c6d84cb1e))





## [1.4.1-beta.2](https://github.com/watson-developer-cloud/discovery-components/compare/v1.4.1-beta.1...v1.4.1-beta.2) (2021-11-09)


### Bug Fixes

* PdfViewer scale parameter issue ([#232](https://github.com/watson-developer-cloud/discovery-components/issues/232)) ([d42ccbf](https://github.com/watson-developer-cloud/discovery-components/commit/d42ccbf8977a3c515153f4eccfc7da96c82b5708))





## [1.4.1-beta.1](https://github.com/watson-developer-cloud/discovery-components/compare/v1.4.0-beta.10...v1.4.1-beta.1) (2021-11-02)


### Bug Fixes

* correct query filter string generation ([#231](https://github.com/watson-developer-cloud/discovery-components/issues/231)) ([a7d9a9f](https://github.com/watson-developer-cloud/discovery-components/commit/a7d9a9f8175fe0fdef92210774d8504d837abc40))





# [1.4.0-beta.10](https://github.com/watson-developer-cloud/discovery-components/compare/v1.4.0-beta.9...v1.4.0-beta.10) (2021-09-27)


### Bug Fixes

* how CJS output handles ListBox import ([#218](https://github.com/watson-developer-cloud/discovery-components/issues/218)) ([b6edd4f](https://github.com/watson-developer-cloud/discovery-components/commit/b6edd4f1bd750e0fea25b6d88ce1072f43f56cdc))





# [1.4.0-beta.9](https://github.com/watson-developer-cloud/discovery-components/compare/v1.4.0-beta.8...v1.4.0-beta.9) (2021-09-27)

**Note:** Version bump only for package @ibm-watson/discovery-react-components





# [1.4.0-beta.8](https://github.com/watson-developer-cloud/discovery-components/compare/v1.4.0-beta.7...v1.4.0-beta.8) (2021-09-23)


### Bug Fixes

* better tree shaking with @carbon/icons-react and carbon-react-components ([#209](https://github.com/watson-developer-cloud/discovery-components/issues/209)) ([0c3d14e](https://github.com/watson-developer-cloud/discovery-components/commit/0c3d14e3aa3ee6b8afa38e99bd57140b66ac6b6a))





# [1.4.0-beta.7](https://github.com/watson-developer-cloud/discovery-components/compare/v1.4.0-beta.6...v1.4.0-beta.7) (2021-09-17)


### Bug Fixes

* escape/unescape field name in search filters ([#212](https://github.com/watson-developer-cloud/discovery-components/issues/212)) ([c7d5318](https://github.com/watson-developer-cloud/discovery-components/commit/c7d53188926adaa367b3a3166d6e47f7e841f9f7))





# [1.4.0-beta.6](https://github.com/watson-developer-cloud/discovery-components/compare/v1.4.0-beta.5...v1.4.0-beta.6) (2021-09-16)


### Bug Fixes

* safari regex lookbehind ([#211](https://github.com/watson-developer-cloud/discovery-components/issues/211)) ([c9dd8fc](https://github.com/watson-developer-cloud/discovery-components/commit/c9dd8fc04c9c8a5cdfc285607e8e50388b58a60d))





# [1.4.0-beta.5](https://github.com/watson-developer-cloud/discovery-components/compare/v1.4.0-beta.4...v1.4.0-beta.5) (2021-09-03)


### Bug Fixes

* escape field names before building aggregation string ([#207](https://github.com/watson-developer-cloud/discovery-components/issues/207)) ([078e753](https://github.com/watson-developer-cloud/discovery-components/commit/078e7530cb8cd391afa9c08776bd0793cb1c0f60))





# [1.4.0-beta.4](https://github.com/watson-developer-cloud/discovery-components/compare/v1.4.0-beta.3...v1.4.0-beta.4) (2021-08-05)


### Bug Fixes

* use carbon's built-in label for MultiSelect ([#196](https://github.com/watson-developer-cloud/discovery-components/issues/196)) ([a17e2c6](https://github.com/watson-developer-cloud/discovery-components/commit/a17e2c68901d0f4983707919f33c20742597834d))





# [1.4.0-beta.3](https://github.com/watson-developer-cloud/discovery-components/compare/v1.4.0-beta.2...v1.4.0-beta.3) (2021-07-22)


### Bug Fixes

* use "unstable" Carbon Pagination to avoid performance hang ([#195](https://github.com/watson-developer-cloud/discovery-components/issues/195)) ([c40c824](https://github.com/watson-developer-cloud/discovery-components/commit/c40c824d185924fac3c3a096be0750cea1154f3d))





# [1.3.0](https://github.com/watson-developer-cloud/discovery-components/compare/v1.3.0-beta.6...v1.3.0) (2020-12-22)

**Note:** Version bump only for package @ibm-watson/discovery-react-components





# [1.2.0](https://github.com/watson-developer-cloud/discovery-components/compare/v1.2.0-rc.0...v1.2.0) (2020-06-24)

**Note:** Version bump only for package @ibm-watson/discovery-react-components





# [1.1.0](https://github.com/watson-developer-cloud/discovery-components/compare/@ibm-watson/discovery-react-components@1.1.0-beta.47...@ibm-watson/discovery-react-components@1.1.0) (2020-03-26)

**Note:** Version bump only for package @ibm-watson/discovery-react-components





# [1.1.0-beta.46](https://github.com/watson-developer-cloud/discovery-components/compare/@ibm-watson/discovery-react-components@1.1.0-beta.45...@ibm-watson/discovery-react-components@1.1.0-beta.46) (2020-03-05)


### Features

* add DocumentPreview error message ([#104](https://github.com/watson-developer-cloud/discovery-components/issues/104)) ([e1a7442](https://github.com/watson-developer-cloud/discovery-components/commit/e1a7442))





# [1.1.0-beta.45](https://github.com/watson-developer-cloud/discovery-components/compare/@ibm-watson/discovery-react-components@1.1.0-beta.44...@ibm-watson/discovery-react-components@1.1.0-beta.45) (2020-03-04)


### Bug Fixes

* inconsistent document naming ([#102](https://github.com/watson-developer-cloud/discovery-components/issues/102)) ([f0ee33c](https://github.com/watson-developer-cloud/discovery-components/commit/f0ee33c))





# [1.1.0-beta.44](https://github.com/watson-developer-cloud/discovery-components/compare/@ibm-watson/discovery-react-components@1.1.0-beta.43...@ibm-watson/discovery-react-components@1.1.0-beta.44) (2020-03-02)


### Bug Fixes

* better JSON doc handling for DocumentPreview ([#100](https://github.com/watson-developer-cloud/discovery-components/issues/100)) ([a7971c9](https://github.com/watson-developer-cloud/discovery-components/commit/a7971c9))





# [1.1.0-beta.43](https://github.com/watson-developer-cloud/discovery-components/compare/@ibm-watson/discovery-react-components@1.1.0-beta.42...@ibm-watson/discovery-react-components@1.1.0-beta.43) (2020-02-20)

**Note:** Version bump only for package @ibm-watson/discovery-react-components





# [1.1.0-beta.42](https://github.com/watson-developer-cloud/discovery-components/compare/@ibm-watson/discovery-react-components@1.1.0-beta.41...@ibm-watson/discovery-react-components@1.1.0-beta.42) (2020-02-20)


### Bug Fixes

* recreate section fields (highlights) on component resizing ([#99](https://github.com/watson-developer-cloud/discovery-components/issues/99)) ([987e51b](https://github.com/watson-developer-cloud/discovery-components/commit/987e51b))





# [1.1.0-beta.41](https://github.com/watson-developer-cloud/discovery-components/compare/@ibm-watson/discovery-react-components@1.1.0-beta.40...@ibm-watson/discovery-react-components@1.1.0-beta.41) (2020-02-19)

**Note:** Version bump only for package @ibm-watson/discovery-react-components





# [1.1.0-beta.40](https://github.com/watson-developer-cloud/discovery-components/compare/@ibm-watson/discovery-react-components@1.1.0-beta.39...@ibm-watson/discovery-react-components@1.1.0-beta.40) (2020-02-14)


### Bug Fixes

* broken html view ([#95](https://github.com/watson-developer-cloud/discovery-components/issues/95)) ([7c55006](https://github.com/watson-developer-cloud/discovery-components/commit/7c55006))





# [1.1.0-beta.39](https://github.com/watson-developer-cloud/discovery-components/compare/@ibm-watson/discovery-react-components@1.1.0-beta.38...@ibm-watson/discovery-react-components@1.1.0-beta.39) (2020-02-14)


### Bug Fixes

* revert node tilde fix ([#96](https://github.com/watson-developer-cloud/discovery-components/issues/96)) ([3ea97f2](https://github.com/watson-developer-cloud/discovery-components/commit/3ea97f2))





# [1.1.0-beta.38](https://github.com/watson-developer-cloud/discovery-components/compare/@ibm-watson/discovery-react-components@1.1.0-beta.37...@ibm-watson/discovery-react-components@1.1.0-beta.38) (2020-02-14)

**Note:** Version bump only for package @ibm-watson/discovery-react-components





# [1.1.0-beta.37](https://github.com/watson-developer-cloud/discovery-components/compare/@ibm-watson/discovery-react-components@1.1.0-beta.36...@ibm-watson/discovery-react-components@1.1.0-beta.37) (2020-02-13)


### Bug Fixes

* reset pagination when new query is submitted ([#89](https://github.com/watson-developer-cloud/discovery-components/issues/89)) ([7cb99af](https://github.com/watson-developer-cloud/discovery-components/commit/7cb99af))





# [1.1.0-beta.36](https://github.com/watson-developer-cloud/discovery-components/compare/@ibm-watson/discovery-react-components@1.1.0-beta.35...@ibm-watson/discovery-react-components@1.1.0-beta.36) (2020-02-12)


### Bug Fixes

* import individual react-virtualized components ([#94](https://github.com/watson-developer-cloud/discovery-components/issues/94)) ([dc17d85](https://github.com/watson-developer-cloud/discovery-components/commit/dc17d85))





# [1.1.0-beta.35](https://github.com/watson-developer-cloud/discovery-components/compare/@ibm-watson/discovery-react-components@1.1.0-beta.34...@ibm-watson/discovery-react-components@1.1.0-beta.35) (2020-02-12)


### Bug Fixes

* better handling of tables in processDoc ([#87](https://github.com/watson-developer-cloud/discovery-components/issues/87)) ([556b646](https://github.com/watson-developer-cloud/discovery-components/commit/556b646))





# [1.1.0-beta.34](https://github.com/watson-developer-cloud/discovery-components/compare/@ibm-watson/discovery-react-components@1.1.0-beta.33...@ibm-watson/discovery-react-components@1.1.0-beta.34) (2020-02-12)

**Note:** Version bump only for package @ibm-watson/discovery-react-components





# [1.1.0-beta.33](https://github.com/watson-developer-cloud/discovery-components/compare/@ibm-watson/discovery-react-components@1.1.0-beta.32...@ibm-watson/discovery-react-components@1.1.0-beta.33) (2020-02-11)

**Note:** Version bump only for package @ibm-watson/discovery-react-components





# [1.1.0-beta.32](https://github.com/watson-developer-cloud/discovery-components/compare/@ibm-watson/discovery-react-components@1.1.0-beta.31...@ibm-watson/discovery-react-components@1.1.0-beta.32) (2020-02-11)


### Features

* add passage highlighting to html view ([#84](https://github.com/watson-developer-cloud/discovery-components/issues/84)) ([7d583cb](https://github.com/watson-developer-cloud/discovery-components/commit/7d583cb))





# [1.1.0-beta.31](https://github.com/watson-developer-cloud/discovery-components/compare/@ibm-watson/discovery-react-components@1.1.0-beta.30...@ibm-watson/discovery-react-components@1.1.0-beta.31) (2020-02-10)


### Bug Fixes

* transformEnrichments takes an array and returns an array ([#69](https://github.com/watson-developer-cloud/discovery-components/issues/69)) ([276f2eb](https://github.com/watson-developer-cloud/discovery-components/commit/276f2eb))





# [1.1.0-beta.30](https://github.com/watson-developer-cloud/discovery-components/compare/@ibm-watson/discovery-react-components@1.1.0-beta.29...@ibm-watson/discovery-react-components@1.1.0-beta.30) (2020-02-08)

**Note:** Version bump only for package @ibm-watson/discovery-react-components





# [1.1.0-beta.29](https://github.com/watson-developer-cloud/discovery-components/compare/@ibm-watson/discovery-react-components@1.1.0-beta.28...@ibm-watson/discovery-react-components@1.1.0-beta.29) (2020-02-06)


### Features

* structured query convert inputs ([#83](https://github.com/watson-developer-cloud/discovery-components/issues/83)) ([6c0b19d](https://github.com/watson-developer-cloud/discovery-components/commit/6c0b19d))





# [1.1.0-beta.28](https://github.com/watson-developer-cloud/discovery-components/compare/@ibm-watson/discovery-react-components@1.1.0-beta.27...@ibm-watson/discovery-react-components@1.1.0-beta.28) (2020-01-31)

**Note:** Version bump only for package @ibm-watson/discovery-react-components





# [1.1.0-beta.27](https://github.com/watson-developer-cloud/discovery-components/compare/@ibm-watson/discovery-react-components@1.1.0-beta.26...@ibm-watson/discovery-react-components@1.1.0-beta.27) (2020-01-30)

**Note:** Version bump only for package @ibm-watson/discovery-react-components





# [1.1.0-beta.26](https://github.com/watson-developer-cloud/discovery-components/compare/@ibm-watson/discovery-react-components@1.1.0-beta.25...@ibm-watson/discovery-react-components@1.1.0-beta.26) (2020-01-30)

**Note:** Version bump only for package @ibm-watson/discovery-react-components





# [1.1.0-beta.25](https://github.com/watson-developer-cloud/discovery-components/compare/@ibm-watson/discovery-react-components@1.1.0-beta.24...@ibm-watson/discovery-react-components@1.1.0-beta.25) (2020-01-30)

**Note:** Version bump only for package @ibm-watson/discovery-react-components





# [1.1.0-beta.24](https://github.com/watson-developer-cloud/discovery-components/compare/@ibm-watson/discovery-react-components@1.1.0-beta.23...@ibm-watson/discovery-react-components@1.1.0-beta.24) (2020-01-29)


### Bug Fixes

* added tests for idUtils to improve test coverage ([#77](https://github.com/watson-developer-cloud/discovery-components/issues/77)) ([3bf5e6c](https://github.com/watson-developer-cloud/discovery-components/commit/3bf5e6c))





# [1.1.0-beta.23](https://github.com/watson-developer-cloud/discovery-components/compare/@ibm-watson/discovery-react-components@1.1.0-beta.22...@ibm-watson/discovery-react-components@1.1.0-beta.23) (2020-01-28)


### Bug Fixes

* endless fetch loop caused by eslint ([#79](https://github.com/watson-developer-cloud/discovery-components/issues/79)) ([0c5349d](https://github.com/watson-developer-cloud/discovery-components/commit/0c5349d))





# [1.1.0-beta.22](https://github.com/watson-developer-cloud/discovery-components/compare/@ibm-watson/discovery-react-components@1.1.0-beta.21...@ibm-watson/discovery-react-components@1.1.0-beta.22) (2020-01-28)


### Features

* implement fields API and use it in StructuredQuery ([#59](https://github.com/watson-developer-cloud/discovery-components/issues/59)) ([2a51e80](https://github.com/watson-developer-cloud/discovery-components/commit/2a51e80))





# [1.1.0-beta.21](https://github.com/watson-developer-cloud/discovery-components/compare/@ibm-watson/discovery-react-components@1.1.0-beta.19...@ibm-watson/discovery-react-components@1.1.0-beta.21) (2020-01-23)


### Bug Fixes

* calculate DOM offset first, followed by TextNode ([#57](https://github.com/watson-developer-cloud/discovery-components/issues/57)) ([4215c2d](https://github.com/watson-developer-cloud/discovery-components/commit/4215c2d))
* public storybook build ([#67](https://github.com/watson-developer-cloud/discovery-components/issues/67)) ([03a98e9](https://github.com/watson-developer-cloud/discovery-components/commit/03a98e9))
* udpate CI Document documentation ([#70](https://github.com/watson-developer-cloud/discovery-components/issues/70)) ([0b2072b](https://github.com/watson-developer-cloud/discovery-components/commit/0b2072b))


### Features

* remove pdfFallback component ([#66](https://github.com/watson-developer-cloud/discovery-components/issues/66)) ([2d56124](https://github.com/watson-developer-cloud/discovery-components/commit/2d56124))





# [1.1.0-beta.20](https://github.com/watson-developer-cloud/discovery-components/compare/@ibm-watson/discovery-react-components@1.1.0-beta.19...@ibm-watson/discovery-react-components@1.1.0-beta.20) (2020-01-22)


### Bug Fixes

* calculate DOM offset first, followed by TextNode ([#57](https://github.com/watson-developer-cloud/discovery-components/issues/57)) ([4215c2d](https://github.com/watson-developer-cloud/discovery-components/commit/4215c2d))


### Features

* remove pdfFallback component ([#66](https://github.com/watson-developer-cloud/discovery-components/issues/66)) ([2d56124](https://github.com/watson-developer-cloud/discovery-components/commit/2d56124))





# [1.1.0-beta.19](https://github.com/watson-developer-cloud/discovery-components/compare/@ibm-watson/discovery-react-components@1.1.0-beta.18...@ibm-watson/discovery-react-components@1.1.0-beta.19) (2020-01-22)

**Note:** Version bump only for package @ibm-watson/discovery-react-components





# [1.1.0-beta.18](https://github.com/watson-developer-cloud/discovery-components/compare/@ibm-watson/discovery-react-components@1.1.0-beta.17...@ibm-watson/discovery-react-components@1.1.0-beta.18) (2020-01-22)

**Note:** Version bump only for package @ibm-watson/discovery-react-components





# [1.1.0-beta.17](https://github.com/watson-developer-cloud/discovery-components/compare/@ibm-watson/discovery-react-components@1.1.0-beta.16...@ibm-watson/discovery-react-components@1.1.0-beta.17) (2020-01-21)

**Note:** Version bump only for package @ibm-watson/discovery-react-components





# [1.1.0-beta.16](https://github.com/watson-developer-cloud/discovery-components/compare/@ibm-watson/discovery-react-components@1.0.7...@ibm-watson/discovery-react-components@1.1.0-beta.16) (2020-01-21)


### Bug Fixes

* cidocument test issue ([#21](https://github.com/watson-developer-cloud/discovery-components/issues/21)) ([257b2e8](https://github.com/watson-developer-cloud/discovery-components/commit/257b2e8))
* cidocument test quickfix ([#20](https://github.com/watson-developer-cloud/discovery-components/issues/20)) ([3586fc7](https://github.com/watson-developer-cloud/discovery-components/commit/3586fc7))
* error in document preview with split docs ([#29](https://github.com/watson-developer-cloud/discovery-components/issues/29)) ([ed47956](https://github.com/watson-developer-cloud/discovery-components/commit/ed47956))
* Remove node tilde ([#40](https://github.com/watson-developer-cloud/discovery-components/issues/40)) ([303ccb1](https://github.com/watson-developer-cloud/discovery-components/commit/303ccb1))
* use react-scripts to run with code-coverage ([#61](https://github.com/watson-developer-cloud/discovery-components/issues/61)) ([1f78203](https://github.com/watson-developer-cloud/discovery-components/commit/1f78203))


### Features

* add i18n for ResultsPagination component ([#58](https://github.com/watson-developer-cloud/discovery-components/issues/58)) ([1bacb7b](https://github.com/watson-developer-cloud/discovery-components/commit/1bacb7b))
* structured query add and remove group rules ([#42](https://github.com/watson-developer-cloud/discovery-components/issues/42)) ([8f9ebb1](https://github.com/watson-developer-cloud/discovery-components/commit/8f9ebb1))
* structured query add and remove rules ([#27](https://github.com/watson-developer-cloud/discovery-components/issues/27)) ([eab1d3b](https://github.com/watson-developer-cloud/discovery-components/commit/eab1d3b))
* structured query basic ([#22](https://github.com/watson-developer-cloud/discovery-components/issues/22)) ([b992f63](https://github.com/watson-developer-cloud/discovery-components/commit/b992f63))
* upgrade storybook to 5.3 ([#25](https://github.com/watson-developer-cloud/discovery-components/issues/25)) ([93db599](https://github.com/watson-developer-cloud/discovery-components/commit/93db599))





## [1.0.7](https://github.com/watson-developer-cloud/discovery-components/compare/@ibm-watson/discovery-react-components@1.0.7-rc.1...@ibm-watson/discovery-react-components@1.0.7) (2020-01-21)

**Note:** Version bump only for package @ibm-watson/discovery-react-components




# [1.1.0-beta.15](https://github.com/watson-developer-cloud/discovery-components/compare/@ibm-watson/discovery-react-components@1.1.0-beta.14...@ibm-watson/discovery-react-components@1.1.0-beta.15) (2020-01-20)


### Bug Fixes

* use react-scripts to run with code-coverage ([#61](https://github.com/watson-developer-cloud/discovery-components/issues/61)) ([1f78203](https://github.com/watson-developer-cloud/discovery-components/commit/1f78203))





# [1.1.0-beta.14](https://github.com/watson-developer-cloud/discovery-components/compare/@ibm-watson/discovery-react-components@1.1.0-beta.13...@ibm-watson/discovery-react-components@1.1.0-beta.14) (2020-01-16)

### Features

* add i18n for ResultsPagination component ([#58](https://github.com/watson-developer-cloud/discovery-components/issues/58)) ([1bacb7b](https://github.com/watson-developer-cloud/discovery-components/commit/1bacb7b))




## [1.0.7-rc.1](https://github.com/watson-developer-cloud/discovery-components/compare/@ibm-watson/discovery-react-components@1.0.7-rc.0...@ibm-watson/discovery-react-components@1.0.7-rc.1) (2020-01-15)

### Features

* standalone HTML view with table highlighting ([#48](https://github.com/watson-developer-cloud/discovery-components/issues/48)) ([d8b1207](https://github.com/watson-developer-cloud/discovery-components/commit/d8b1207))
* allow custom document text field name ([#55](https://github.com/watson-developer-cloud/discovery-components/issues/55)) ([c24363f](https://github.com/watson-developer-cloud/discovery-components/commit/c24363f))




## [1.0.7-rc.0](https://github.com/watson-developer-cloud/discovery-components/compare/@ibm-watson/discovery-react-components@1.0.6...@ibm-watson/discovery-react-components@1.0.7-rc.0) (2020-01-14)


### Bug Fixes

* issue with document highlighting offset ([#46](https://github.com/watson-developer-cloud/discovery-components/issues/46)) ([9eab866](https://github.com/watson-developer-cloud/discovery-components/commit/9eab866))
* make DocPrev only display passage text with highlighting ([#50](https://github.com/watson-developer-cloud/discovery-components/issues/50)) ([51fb55a](https://github.com/watson-developer-cloud/discovery-components/commit/51fb55a))
* pr to add PR13 into janFixpack branch ([#47](https://github.com/watson-developer-cloud/discovery-components/issues/47)) ([bbdb883](https://github.com/watson-developer-cloud/discovery-components/commit/bbdb883))




# [1.1.0-beta.13](https://github.com/watson-developer-cloud/discovery-components/compare/@ibm-watson/discovery-react-components@1.1.0-beta.12...@ibm-watson/discovery-react-components@1.1.0-beta.13) (2020-01-10)

**Note:** Version bump only for package @ibm-watson/discovery-react-components





# [1.1.0-beta.12](https://github.com/watson-developer-cloud/discovery-components/compare/@ibm-watson/discovery-react-components@1.1.0-beta.11...@ibm-watson/discovery-react-components@1.1.0-beta.12) (2020-01-10)

**Note:** Version bump only for package @ibm-watson/discovery-react-components





# [1.1.0-beta.11](https://github.com/watson-developer-cloud/discovery-components/compare/@ibm-watson/discovery-react-components@1.1.0-beta.10...@ibm-watson/discovery-react-components@1.1.0-beta.11) (2020-01-09)


### Features

* structured query add and remove group rules ([#42](https://github.com/watson-developer-cloud/discovery-components/issues/42)) ([8f9ebb1](https://github.com/watson-developer-cloud/discovery-components/commit/8f9ebb1))





# [1.1.0-beta.10](https://github.com/watson-developer-cloud/discovery-components/compare/@ibm-watson/discovery-react-components@1.1.0-beta.9...@ibm-watson/discovery-react-components@1.1.0-beta.10) (2020-01-03)

**Note:** Version bump only for package @ibm-watson/discovery-react-components





# [1.1.0-beta.9](https://github.com/watson-developer-cloud/discovery-components/compare/@ibm-watson/discovery-react-components@1.1.0-beta.8...@ibm-watson/discovery-react-components@1.1.0-beta.9) (2020-01-02)


### Bug Fixes

* Remove node tilde ([#40](https://github.com/watson-developer-cloud/discovery-components/issues/40)) ([303ccb1](https://github.com/watson-developer-cloud/discovery-components/commit/303ccb1))





# [1.1.0-beta.8](https://github.com/watson-developer-cloud/discovery-components/compare/@ibm-watson/discovery-react-components@1.1.0-beta.7...@ibm-watson/discovery-react-components@1.1.0-beta.8) (2019-12-27)

**Note:** Version bump only for package @ibm-watson/discovery-react-components





# [1.1.0-beta.7](https://github.com/watson-developer-cloud/discovery-components/compare/@ibm-watson/discovery-react-components@1.1.0-beta.6...@ibm-watson/discovery-react-components@1.1.0-beta.7) (2019-12-26)

**Note:** Version bump only for package @ibm-watson/discovery-react-components





# [1.1.0-beta.6](https://github.com/watson-developer-cloud/discovery-components/compare/@ibm-watson/discovery-react-components@1.1.0-beta.5...@ibm-watson/discovery-react-components@1.1.0-beta.6) (2019-12-26)

**Note:** Version bump only for package @ibm-watson/discovery-react-components





# [1.1.0-beta.5](https://github.com/watson-developer-cloud/discovery-components/compare/@ibm-watson/discovery-react-components@1.1.0-beta.4...@ibm-watson/discovery-react-components@1.1.0-beta.5) (2019-12-23)

**Note:** Version bump only for package @ibm-watson/discovery-react-components





# [1.1.0-beta.4](https://github.com/watson-developer-cloud/discovery-components/compare/@ibm-watson/discovery-react-components@1.0.7-beta.5...@ibm-watson/discovery-react-components@1.1.0-beta.4) (2019-12-23)


### Bug Fixes

* error in document preview with split docs ([#29](https://github.com/watson-developer-cloud/discovery-components/issues/29)) ([ed47956](https://github.com/watson-developer-cloud/discovery-components/commit/ed47956))


### Features

* structured query add and remove rules ([#27](https://github.com/watson-developer-cloud/discovery-components/issues/27)) ([eab1d3b](https://github.com/watson-developer-cloud/discovery-components/commit/eab1d3b))
* structured query basic ([#22](https://github.com/watson-developer-cloud/discovery-components/issues/22)) ([b992f63](https://github.com/watson-developer-cloud/discovery-components/commit/b992f63))
* upgrade storybook to 5.3 ([#25](https://github.com/watson-developer-cloud/discovery-components/issues/25)) ([93db599](https://github.com/watson-developer-cloud/discovery-components/commit/93db599))




# [1.1.0-beta.3](https://github.com/watson-developer-cloud/discovery-components/compare/@ibm-watson/discovery-react-components@1.0.7-beta.5...@ibm-watson/discovery-react-components@1.1.0-beta.3) (2019-12-23)


### Bug Fixes

* error in document preview with split docs ([#29](https://github.com/watson-developer-cloud/discovery-components/issues/29)) ([ed47956](https://github.com/watson-developer-cloud/discovery-components/commit/ed47956))


### Features

* structured query add and remove rules ([#27](https://github.com/watson-developer-cloud/discovery-components/issues/27)) ([eab1d3b](https://github.com/watson-developer-cloud/discovery-components/commit/eab1d3b))
* structured query basic ([#22](https://github.com/watson-developer-cloud/discovery-components/issues/22)) ([b992f63](https://github.com/watson-developer-cloud/discovery-components/commit/b992f63))
* upgrade storybook to 5.3 ([#25](https://github.com/watson-developer-cloud/discovery-components/issues/25)) ([93db599](https://github.com/watson-developer-cloud/discovery-components/commit/93db599))





# [1.1.0-beta.2](https://github.com/watson-developer-cloud/discovery-components/compare/@ibm-watson/discovery-react-components@1.0.7-beta.5...@ibm-watson/discovery-react-components@1.1.0-beta.2) (2019-12-20)


### Features

* structured query basic ([#22](https://github.com/watson-developer-cloud/discovery-components/issues/22)) ([b992f63](https://github.com/watson-developer-cloud/discovery-components/commit/b992f63))
* upgrade storybook to 5.3 ([#25](https://github.com/watson-developer-cloud/discovery-components/issues/25)) ([93db599](https://github.com/watson-developer-cloud/discovery-components/commit/93db599))





# [1.1.0-beta.1](https://github.com/watson-developer-cloud/discovery-components/compare/@ibm-watson/discovery-react-components@1.0.7-beta.5...@ibm-watson/discovery-react-components@1.1.0-beta.1) (2019-12-19)


### Features

* structured query basic ([#22](https://github.com/watson-developer-cloud/discovery-components/issues/22)) ([b992f63](https://github.com/watson-developer-cloud/discovery-components/commit/b992f63))
* upgrade storybook to 5.3 ([#25](https://github.com/watson-developer-cloud/discovery-components/issues/25)) ([93db599](https://github.com/watson-developer-cloud/discovery-components/commit/93db599))





# [1.1.0-beta.0](https://github.com/watson-developer-cloud/discovery-components/compare/@ibm-watson/discovery-react-components@1.0.7-beta.5...@ibm-watson/discovery-react-components@1.1.0-beta.0) (2019-12-19)


### Features

* structured query basic ([#22](https://github.com/watson-developer-cloud/discovery-components/issues/22)) ([b992f63](https://github.com/watson-developer-cloud/discovery-components/commit/b992f63))





## [1.0.7-beta.5](https://github.com/watson-developer-cloud/discovery-components/compare/@ibm-watson/discovery-react-components@1.0.7-beta.3...@ibm-watson/discovery-react-components@1.0.7-beta.5) (2019-12-19)


### Bug Fixes

* cidocument test issue ([#21](https://github.com/watson-developer-cloud/discovery-components/issues/21)) ([257b2e8](https://github.com/watson-developer-cloud/discovery-components/commit/257b2e8))





## [1.0.7-beta.4](https://github.com/watson-developer-cloud/discovery-components/compare/@ibm-watson/discovery-react-components@1.0.7-beta.3...@ibm-watson/discovery-react-components@1.0.7-beta.4) (2019-12-11)

**Note:** Version bump only for package @ibm-watson/discovery-react-components





## [1.0.7-beta.3](https://github.com/watson-developer-cloud/discovery-components/compare/@ibm-watson/discovery-react-components@1.0.6...@ibm-watson/discovery-react-components@1.0.7-beta.3) (2019-12-11)


### Bug Fixes

* cidocument test quickfix ([#20](https://github.com/watson-developer-cloud/discovery-components/issues/20)) ([3586fc7](https://github.com/watson-developer-cloud/discovery-components/commit/3586fc7))





## [1.0.7-beta.2](https://github.com/watson-developer-cloud/discovery-components/compare/@ibm-watson/discovery-react-components@1.0.6...@ibm-watson/discovery-react-components@1.0.7-beta.2) (2019-12-10)

**Note:** Version bump only for package @ibm-watson/discovery-react-components





## [1.0.7-beta.1](https://github.com/watson-developer-cloud/discovery-components/compare/@ibm-watson/discovery-react-components@1.0.6...@ibm-watson/discovery-react-components@1.0.7-beta.1) (2019-12-10)

**Note:** Version bump only for package @ibm-watson/discovery-react-components





## [1.0.7-beta.0](https://github.com/watson-developer-cloud/discovery-components/compare/@ibm-watson/discovery-react-components@1.0.4...@ibm-watson/discovery-react-components@1.0.7-beta.0) (2019-12-09)


### Bug Fixes

* **SearchResults:** title fallback and footerbar value max length ([#9](https://github.com/watson-developer-cloud/discovery-components/issues/9)) ([7ea3ff1](https://github.com/watson-developer-cloud/discovery-components/commit/7ea3ff1))





## [1.0.6](https://github.com/watson-developer-cloud/discovery-components/compare/@ibm-watson/discovery-react-components@1.0.4...@ibm-watson/discovery-react-components@1.0.6) (2019-12-06)


### Bug Fixes

* **SearchResults:** title fallback and footerbar value max length ([#9](https://github.com/watson-developer-cloud/discovery-components/issues/9)) ([7ea3ff1](https://github.com/watson-developer-cloud/discovery-components/commit/7ea3ff1))





## [1.0.6-beta.0](https://github.com/watson-developer-cloud/discovery-components/compare/@ibm-watson/discovery-react-components@1.0.4...@ibm-watson/discovery-react-components@1.0.6-beta.0) (2019-12-06)


### Bug Fixes

* **SearchResults:** title fallback and footerbar value max length ([#9](https://github.com/watson-developer-cloud/discovery-components/issues/9)) ([7ea3ff1](https://github.com/watson-developer-cloud/discovery-components/commit/7ea3ff1))
