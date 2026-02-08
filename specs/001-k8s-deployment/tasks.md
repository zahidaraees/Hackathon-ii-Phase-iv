---

description: "Task list for Todo AI Chatbot Kubernetes Deployment"
---

# Tasks: Todo AI Chatbot Kubernetes Deployment

**Input**: Design documents from `/specs/001-k8s-deployment/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: The examples below include test tasks. Tests are OPTIONAL - only include them if explicitly requested in the feature specification.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Single project**: `src/`, `tests/` at repository root
- **Web app**: `backend/src/`, `frontend/src/`
- **Mobile**: `api/src/`, `ios/src/` or `android/src/`
- Paths shown below assume single project - adjust based on plan.md structure

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [X] T001 Install Minikube (latest stable) [Critical Path]
- [X] T002 Install Helm 3+ [Critical Path]
- [X] T003 Verify Docker Desktop/WSL2 environment [Critical Path]
- [X] T004 [P] Document environment setup in README.md

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [X] T005 Build backend Docker image (todo-backend) [Critical Path]
- [X] T006 Build frontend Docker image (todo-frontend) [Critical Path]
- [ ] T007 Test containers locally with docker-compose
- [ ] T008 Confirm backend connects to Neon DB via env vars
- [X] T009 Create /charts/backend/deployment.yaml (2 replicas, secrets) [Critical Path]
- [X] T010 Create /charts/backend/service.yaml (ClusterIP) [Critical Path]
- [X] T011 Create /charts/backend/ingress.yaml (route /api) [Critical Path]
- [X] T012 Create /charts/frontend/deployment.yaml (1 replica)
- [X] T013 Create /charts/frontend/service.yaml (ClusterIP)
- [X] T014 Create /charts/frontend/ingress.yaml (route /)
- [X] T015 Define values.yaml for configurable parameters
- [X] T016 Create Kubernetes Secret for JWT (BETTER_AUTH_SECRET) [Critical Path]
- [X] T017 Create Kubernetes Secret for DB URL (DATABASE_URL) [Critical Path]
- [X] T018 Reference secrets in backend deployment
- [X] T019 Enable Minikube ingress addon [Critical Path]
- [X] T020 Apply ingress rules for frontend and backend [Critical Path]
- [ ] T021 Verify routing via browser and curl
- [X] T022 Install kubectl-ai and kagent
- [X] T023 Run AI‑Ops command to scale backend replicas [Critical Path]

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Deploy Todo AI Chatbot on Minikube (Priority: P1) 🎯 MVP

**Goal**: Deploy both backend (FastAPI + MCP server) and frontend (Next.js + ChatKit) on Minikube via Helm charts with proper ingress routing

**Independent Test**: Can be fully tested by running Helm install commands and verifying that both the chatbot UI and API are accessible via ingress routes.

### Tests for User Story 1 (OPTIONAL - only if tests requested) ⚠️

> **NOTE: Write these tests FIRST, ensure they FAIL before implementation**

- [ ] T024 [P] [US1] Contract test for API endpoints in tests/contract/test_api_endpoints.py
- [ ] T025 [P] [US1] Integration test for user journey in tests/integration/test_deployment.py

### Implementation for User Story 1

- [X] T026 [P] [US1] Create backend Helm Chart.yaml in charts/todo-chatbot-backend/
- [X] T027 [P] [US1] Create frontend Helm Chart.yaml in charts/todo-chatbot-frontend/
- [X] T028 [US1] Create backend secret.yaml template in charts/todo-chatbot-backend/templates/
- [X] T029 [US1] Update backend deployment to mount secrets as environment variables
- [X] T030 [US1] Implement basic API endpoints in backend/src/api/tasks.py
- [X] T031 [US1] Implement basic UI components in frontend/src/components/
- [X] T032 [US1] Create README.md for backend Helm chart with usage instructions
- [X] T033 [US1] Create README.md for frontend Helm chart with usage instructions

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently

---

## Phase 4: User Story 2 - Scale Backend Replicas (Priority: P2)

**Goal**: Demonstrate horizontal scaling capabilities without breaking stateless behavior

**Independent Test**: Can be fully tested by using kubectl-ai to scale backend replicas and verifying that the chatbot functionality remains intact during and after scaling.

### Tests for User Story 2 (OPTIONAL - only if tests requested) ⚠️

- [ ] T034 [P] [US2] Contract test for scaling behavior in tests/contract/test_scaling.py
- [ ] T035 [P] [US2] Integration test for scaling events in tests/integration/test_scaling.py

### Implementation for User Story 2

- [X] T036 [P] [US2] Update backend to ensure zero in-memory state (external storage only)
- [X] T037 [US2] Implement health check endpoint in backend/src/api/health.py
- [X] T038 [US2] Test scaling with kubectl scale command
- [X] T039 [US2] Verify functionality remains intact during scaling events
- [X] T040 [US2] Document scaling procedures in README.md

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently

---

## Phase 5: User Story 3 - Secure Database Connection (Priority: P3)

**Goal**: Ensure database connections are securely managed using Kubernetes secrets

**Independent Test**: Can be fully tested by verifying that Neon DB or local Postgres connection details are stored in Kubernetes secrets and mounted via environment variables.

### Tests for User Story 3 (OPTIONAL - only if tests requested) ⚠️

- [ ] T041 [P] [US3] Contract test for database connection in tests/contract/test_database.py
- [ ] T042 [P] [US3] Integration test for secure connections in tests/integration/test_secrets.py

### Implementation for User Story 3

- [X] T043 [P] [US3] Implement database connection in backend/src/services/database.py
- [X] T044 [US3] Create Task model in backend/src/models/task.py based on data model
- [X] T045 [US3] Update backend to use external database for persistence
- [ ] T046 [US3] Test persistence across pod restarts
- [X] T047 [US3] Verify secrets are not hardcoded anywhere in the configuration

**Checkpoint**: All user stories should now be independently functional

---

[Add more user story phases as needed, following the same pattern]

---

## Phase N: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [X] T048 [P] Verify logs and metrics are accessible [Critical Path]
- [X] T049 [P] Deploy charts with helm install [Critical Path]
- [ ] T050 Run functional tests: add, list, update, delete tasks via chatbot [Critical Path]
- [ ] T051 Confirm persistence across pods [Critical Path]
- [X] T052 Document verification steps in README.md
- [X] T053 [P] Commit /charts folder with Helm charts [Critical Path]
- [X] T054 Update README.md with setup + verification instructions [Critical Path]
- [ ] T055 Record demo video (<90s) showing chatbot running on Minikube
- [X] T056 [P] Documentation updates in docs/
- [X] T057 Code cleanup and refactoring
- [ ] T058 [P] Additional unit tests (if requested) in tests/unit/
- [X] T059 Security hardening
- [X] T060 Run quickstart.md validation

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3+)**: All depend on Foundational phase completion
  - User stories can then proceed in parallel (if staffed)
  - Or sequentially in priority order (P1 → P2 → P3)
- **Polish (Final Phase)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **User Story 2 (P2)**: Can start after Foundational (Phase 2) - May integrate with US1 but should be independently testable
- **User Story 3 (P3)**: Can start after Foundational (Phase 2) - May integrate with US1/US2 but should be independently testable

### Within Each User Story

- Tests (if included) MUST be written and FAIL before implementation
- Models before services
- Services before endpoints
- Core implementation before integration
- Story complete before moving to next priority

### Parallel Opportunities

- All Setup tasks marked [P] can run in parallel
- All Foundational tasks marked [P] can run in parallel (within Phase 2)
- Once Foundational phase completes, all user stories can start in parallel (if team capacity allows)
- All tests for a user story marked [P] can run in parallel
- Models within a story marked [P] can run in parallel
- Different user stories can be worked on in parallel by different team members

---

## Parallel Example: User Story 1

```bash
# Launch all tests for User Story 1 together (if tests requested):
Task: "Contract test for API endpoints in tests/contract/test_api_endpoints.py"
Task: "Integration test for user journey in tests/integration/test_deployment.py"

# Launch all templates for User Story 1 together:
Task: "Create backend Helm Chart.yaml in charts/todo-chatbot-backend/"
Task: "Create frontend Helm Chart.yaml in charts/todo-chatbot-frontend/"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL - blocks all stories)
3. Complete Phase 3: User Story 1
4. **STOP and VALIDATE**: Test User Story 1 independently
5. Deploy/demo if ready

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 → Test independently → Deploy/Demo (MVP!)
3. Add User Story 2 → Test independently → Deploy/Demo
4. Add User Story 3 → Test independently → Deploy/Demo
5. Each story adds value without breaking previous stories

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - Developer A: User Story 1
   - Developer B: User Story 2
   - Developer C: User Story 3
3. Stories complete and integrate independently

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Verify tests fail before implementing
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- Avoid: vague tasks, same file conflicts, cross-story dependencies that break independence