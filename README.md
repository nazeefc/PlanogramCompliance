# Planogram Compliance

## 1. Project Overview
Planogram Compliance is an AI-powered retail execution and shelf auditing Android application designed to help store associates and auditors verify that retail shelf product displays match approved corporate planograms.

---

## 2. Approved Business Requirements
- Demo login authentication.
- Multiple assigned stores per user.
- Store-specific assigned Planograms.
- One Planogram per details API response.
- Flat product-wise JSON structure.
- Expected Planogram reference image and individual SKU reference images.
- Aisle position mapping (Position represents Aisle Position).
- Actual shelf image capture via device camera.
- AI-based image comparison between actual shelf captures and SKU metadata / reference images.
- Compliance results display and audit submission.
- **No barcode scanning** (visual and metadata-driven auditing only).

---

## 3. Technology Stack
- **Android App (Stashed)**: Kotlin, Jetpack Compose, Material 3, Welcome Screen (**Implemented – Stashed, Review Pending**).
- **Android App (Planned / Unverified)**: MVVM architecture, Retrofit, Coroutines, StateFlow, Coil, CameraX.
- **Mock Server (Implemented)**: Node.js v22.23.2, npm v10.9.8, Express.js.
- **Data Layer**: JSON-based mock data (no database currently required).

---

## 4. Architecture and Application Flow

### Application Navigation & Architecture Overview (Planned vs. Implemented)

```mermaid
graph TD
    subgraph Android App (Stashed & Planned)
        A[Login] --> B[Assigned Stores Dashboard]
        B --> C[Store-specific Planogram List]
        C --> D[Planogram Details and SKU Metadata]
        D --> E[Actual Shelf Image Capture]
        E --> F[Image Preview and Retake]
        F --> G[AI Image Analysis]
        G --> H[Compliance Engine]
        H --> I[Compliance Results]
        I --> J[Audit Submission]
    end

    subgraph Mock Server (Implemented on current branch)
        K[GET /api/v1/health - Implemented & Tested]
        L[POST /api/v1/login - Planned]
        M[GET /api/v1/stores - Planned]
        N[GET /api/v1/stores/{storeId}/planograms - Planned]
        O[GET /api/v1/planograms/{id} - Planned]
        P[POST /api/v1/analyze - Planned]
        Q[POST /api/v1/audits - Planned]
    end
```

---

## 5. Mock Server Setup
- **Directory**: `mock-server/`
- **Installation**: `npm ci`
- **Start Command**: `npm start`
- **Host**: `127.0.0.1`
- **Port**: `8080`
- **API Base Path**: `/api/v1/`

---

## 6. API Documentation & Mapping

| Screen / Flow | API Endpoint | Method | Status | Description |
| :--- | :--- | :--- | :--- | :--- |
| Server Health | `/api/v1/health` | `GET` | Implemented & Tested | Returns server status and timestamp (HTTP 200). |
| Login Screen | `/api/v1/login` | `POST` | Planned | Authenticates demo user credentials. |
| Stores Dashboard | `/api/v1/stores` | `GET` | Planned | Retrieves assigned stores for logged-in user. |
| Planogram List | `/api/v1/stores/{storeId}/planograms` | `GET` | Planned | Retrieves planograms assigned to a specific store. |
| Planogram Details | `/api/v1/planograms/{id}` | `GET` | Planned | Retrieves detailed planogram and flat product/SKU metadata. |
| Image Analysis | `/api/v1/analyze` | `POST` | Planned | Submits shelf photo and planogram ID for AI compliance comparison. |
| Audit Submission | `/api/v1/audits` | `POST` | Planned | Submits final compliance audit results. |

---

## 7. Verified Testing Results

| Test Item | Status | Notes |
| :--- | :--- | :--- |
| Server startup | **PASS** | `npm start` binds successfully to `127.0.0.1:8080`. |
| Health endpoint HTTP 200 | **PASS** | Returns HTTP 200 status code. |
| JSON response | **PASS** | Returns valid JSON payload (`status`, `message`, `timestamp`). |
| Localhost binding | **PASS** | Bound to `127.0.0.1`. |
| Invalid endpoint HTTP 404 | **PASS** | Unmatched routes return 404. |
| `npm ci` installation | **PASS** | 68 packages installed successfully. |
| npm audit | **PASS** | 69 packages audited, 0 vulnerabilities reported. |
| `node_modules` Git exclusion | **PASS** | Excluded via `mock-server/.gitignore`. |
| JSON request parsing test | **Pending** | Awaiting POST API implementation. |
| Automated unit/UI tests | **Pending** | Awaiting feature implementation. |

---

## 8. Code Review
- **Independent Codex Verdict**: `PASS WITH MINOR ISSUES`
- **Identified Issue**: Missing documented verification and runtime testing.
- **Resolution**: Subsequent successful manual verification, HTTP checks, and `npm ci` results have been recorded above.
- **Note**: Automated tests have not yet been completed.

---

## 9. Technical Decisions and Limitations
- Initial Android UI setup and MainActivity are implemented and stashed separately (**Review Pending**); these changes are saved in Git stash and are not merged or available on the current branch.
- Actual backend data is not yet available; synthetic mock data will be used until backend integration.
- Simulated analysis results must not be represented as genuine AI results during early development phases.
- AI provider selection and strict accuracy criteria are currently pending.

---

## 10. Development Status and Roadmap

| Phase | Component / Feature | Status |
| :--- | :--- | :--- |
| **Phase 1** | Android initial setup (MainActivity, Compose, Material 3) | **Implemented – Stashed, Review Pending** |
| **Phase 1** | Mock Server foundation & `/health` API | **Completed** |
| **Phase 2** | Mock data generation and image preparation | **Pending** |
| **Phase 2** | Core API endpoints (`/login`, `/stores`, `/planograms`, `/analyze`, `/audits`) | **Pending** |
| **Phase 3** | Android MVVM Architecture & Network layer (Retrofit, StateFlow) | **Planned** |
| **Phase 3** | Login & Assigned Stores Dashboard screens | **Planned** |
| **Phase 4** | Store-specific Planogram list & Planogram details (SKU metadata) | **Planned** |
| **Phase 4** | Actual shelf image capture, image preview and retake (CameraX, Coil) | **Planned** |
| **Phase 5** | AI Proof of Concept & AI image analysis (`/analyze`) | **Planned** |
| **Phase 5** | Compliance Engine & Compliance results processing | **Planned** |
| **Phase 6** | Audit submission (`/audits`) & real backend integration | **Planned** |
| **Phase 6** | End-to-end testing and QA | **Planned** |
