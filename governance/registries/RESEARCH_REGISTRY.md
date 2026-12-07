---
artifact_id: registry-research-001
domain: shared
layer: governance
authority: canonical
status: active
version: "1.10"
owner: repository-governance
---

# Research Registry

## Scope

This registry indexes active research methods and durable research milestones.
Registration does not promote a research claim into architecture, ontology, or
principle.

| Artifact ID | Name | Domain | Layer | Authority | Status | Owner | Version | Canonical Location | Depends On |
|---|---|---|---|---|---|---|---|---|---|
| `research-pia-evidence-fidelity-001` | PIA Evidence Fidelity Index | `pia` | `research` | `working` | `active` | `pia-research` | `unversioned` | [Evidence Fidelity Index](../../active-research/methodology/PIA_EVIDENCE_FIDELITY_INDEX_WORKING.md) | `principle-pia-measurement-001`<br>`ontology-shared-meta-001` |
| `research-congruence-milestone-001` | Congruence Protocol Project Milestone | `shared` | `research` | `historical` | `active` | `knowledge-governance` | `2026-07-21` | [Congruence milestone](../../active-research/milestones/PROJECT_MILESTONE_2026-07-21_CONGRUENCE_PROTOCOL.md) | `architecture-knowledge-governance-001` |
| `milestone-osi-organizational-evidence-assurance-001` | OSI Synthetic Organizational-Evidence Assurance | `osi` | `research` | `working` | `proposed` | `osi-architecture` | `0.1` | [OSI assurance milestone](../../docs/history/MILESTONE_2026-08-01_OSI_SYNTHETIC_ORGANIZATIONAL_EVIDENCE_ASSURANCE.md) | `contract-osi-organizational-evidence-001`<br>`component-osi-organizational-evidence-assurance-001` |
| `milestone-osi-synthetic-sandbox-projection-001` | OSI Synthetic Sandbox Projection Assurance | `osi` | `research` | `working` | `proposed` | `osi-architecture` | `0.1` | [OSI sandbox milestone](../../docs/history/MILESTONE_2026-08-01_OSI_SYNTHETIC_SANDBOX_PROJECTION_ASSURANCE.md) | `contract-osi-synthetic-sandbox-projection-001`<br>`graph-osi-synthetic-sandbox-validation-001` |
| `milestone-osi-expanded-synthetic-projection-001` | OSI Expanded Synthetic Projection Package | `osi` | `research` | `working` | `proposed` | `osi-architecture` | `0.1` | [Expanded OSI projection milestone](../../docs/history/MILESTONE_2026-08-02_OSI_EXPANDED_SYNTHETIC_PROJECTION.md) | `milestone-osi-synthetic-sandbox-projection-001`<br>`component-osi-synthetic-sandbox-import-001` |
| `milestone-guided-repository-navigation-link-assurance-001` | Guided Repository Navigation and Link Assurance | `shared` | `history` | `supporting` | `active` | `repository-governance` | `1.0.0` | [Guided navigation milestone](../../docs/history/MILESTONE_2026-08_GUIDED_REPOSITORY_NAVIGATION_AND_LINK_ASSURANCE.md) | `repo-architecture-001` |
| `milestone-public-pages-documentation-assurance-001` | Public Pages and Documentation Assurance Integrity | `shared` | `history` | `supporting` | `active` | `repository-governance` | `1.0.0` | [Public Pages milestone](../../docs/history/MILESTONE_2026-08_PUBLIC_PAGES_AND_DOCUMENTATION_ASSURANCE.md) | `milestone-guided-repository-navigation-link-assurance-001`<br>`standard-publication-001` |
| `milestone-human-centered-knowledge-ecology-001` | Human-Centered Knowledge Ecology | `shared` | `research` | `working` | `proposed` | `knowledge-governance` | `0.1` | [Human-centered knowledge ecology milestone](../../active-research/milestones/MILESTONE_2026-08_HUMAN_CENTERED_KNOWLEDGE_ECOLOGY.md) | `architecture-osi-constitution-001`<br>`architecture-knowledge-lifecycle-001`<br>`architecture-knowledge-governance-001` |
| `milestone-metadata-contract-publication-templates-001` | Metadata Contract and Publication Templates | `shared` | `history` | `supporting` | `active` | `repository-governance` | `1.0.0` | [Metadata contract and publication templates](../../docs/history/MILESTONE_2026-09_METADATA_CONTRACT_AND_PUBLICATION_TEMPLATES.md) | `contract-shared-artifact-metadata-001`<br>`publication-template-guide-001` |
| `milestone-literature-bibliography-positioning-001` | Project Bibliography and PIA/OSI Literature Positioning | `shared` | `history` | `supporting` | `active` | `research-governance` | `1.0.0` | [Literature bibliography and positioning milestone](../../docs/history/MILESTONE_2026-09_LITERATURE_BIBLIOGRAPHY_POSITIONING.md) | `publication-project-bibliography-001`<br>`research-literature-positioning-matrix-001`<br>`research-pia-osi-literature-positioning-001` |
| `milestone-osi-pia-public-introduction-001` | OSI-PIA Public Introduction | `shared` | `history` | `supporting` | `active` | `publication-stewardship` | `1.0.0` | [OSI-PIA Public Introduction](../../docs/history/MILESTONE_2026-10-01_OSI_PIA_PUBLIC_INTRODUCTION.md) | `standard-publication-001`<br>`publication-article-capability-infrastructure-gap-001` |
| `research-machine-orientation-conformance-001` | Outside Machine Orientation and Conformance Test | `shared` | `active-research` | `working` | `proposed` | `research-governance` | `0.2.0` | [Machine orientation conformance test](../../active-research/experiments/MACHINE_ORIENTATION_CONFORMANCE_001.md) | `architecture-osi-constitution-001`<br>`architecture-knowledge-lifecycle-001`<br>`architecture-knowledge-governance-001` |
| `research-principle-enforcement-crosswalk-001` | Principle-to-Enforcement Crosswalk | `shared` | `active-research` | `working` | `proposed` | `research-governance` | `0.1` | [Principle-to-Enforcement Crosswalk](../../active-research/methodology/PRINCIPLE_TO_ENFORCEMENT_CROSSWALK.md) | `architecture-knowledge-governance-001`<br>`architecture-graph-platform-001`<br>`architecture-assurance-001`<br>`research-machine-orientation-conformance-001` |
| `research-literature-positioning-matrix-001` | OSI-PIA Literature-Positioning Matrix | `shared` | `active-research` | `working` | `proposed` | `research-governance` | `0.2` | [Literature-Positioning Matrix](../../active-research/methodology/LITERATURE_POSITIONING_MATRIX.md) | `publication-project-bibliography-001`<br>`architecture-knowledge-governance-001` |
| `research-pia-ler-open-skills-crosswalk-001` | PIA to Open Skills and Learning and Employment Record Crosswalk | `shared` | `active-research` | `working` | `proposed` | `research-governance` | `0.1` | [PIA ↔ Open Skills / LER Crosswalk](../../active-research/methodology/PIA_LER_OPEN_SKILLS_CROSSWALK.md) | `research-literature-positioning-matrix-001`<br>`publication-project-bibliography-001`<br>`architecture-knowledge-governance-001` |
| `research-pia-osi-literature-positioning-001` | PIA and OSI Literature Positioning Notes | `shared` | `active-research` | `working` | `proposed` | `research-governance` | `0.1` | [PIA and OSI Literature Positioning Notes](../../active-research/notes/PIA_OSI_LITERATURE_POSITIONING_NOTES.md) | `publication-project-bibliography-001`<br>`research-literature-positioning-matrix-001` |
| `research-question-governed-knowledge-development-010` | Governed Knowledge Architecture and Developmental Properties | `shared` | `research` | `supporting` | `proposed` | `knowledge-governance` | `0.1.0` | [RQ-010](../../active-research/questions/RQ-00X_GOVERNED_KNOWLEDGE_DEVELOPMENT.md) | `architecture-knowledge-governance-001`<br>`repo-architecture-001` |
| `research-constitutional-review-001` | Constitutional Review Working Package | `shared` | `research` | `working` | `active` | `knowledge-governance` | `0.2.0` | [Constitutional Review](../../active-research/constitutional-review/README.md) | `architecture-osi-constitution-001`<br>`governance-model-001`<br>`governance-model-ratification-review-001`<br>`principle-osi-foundational-001`<br>`architecture-knowledge-lifecycle-001`<br>`architecture-knowledge-governance-001`<br>`architecture-assurance-001`<br>`principle-osi-hippocratic-001`<br>`principle-pia-measurement-001` |
| `research-constitutional-review-process-001` | Constitutional Review Process Case Study | `shared` | `research` | `working` | `active` | `knowledge-governance` | `0.2.0` | [Process case study](../../active-research/constitutional-review/PROCESS_CASE_STUDY.md) | `research-constitutional-review-001`<br>`architecture-knowledge-lifecycle-001`<br>`architecture-knowledge-governance-001` |
| `research-constitutional-review-assessment-001` | Constitutional Review So Far: Findings and Discrepancy Plan | `shared` | `research` | `working` | `active` | `knowledge-governance` | `0.2.0` | [Review assessment and discrepancy plan](../../active-research/constitutional-review/REVIEW_SO_FAR_AND_DISCREPANCY_PLAN.md) | `research-constitutional-review-001`<br>`research-constitutional-review-process-001`<br>`architecture-knowledge-governance-001` |
| `research-constitutional-review-history-001` | Historical Source Reconstruction Progress Record | `shared` | `research` | `working` | `active` | `knowledge-governance` | `0.1.0` | [Historical source reconstruction progress](../../active-research/constitutional-review/HISTORICAL_SOURCE_RECONSTRUCTION_PROGRESS.md) | `research-constitutional-review-001`<br>`research-constitutional-review-process-001`<br>`architecture-knowledge-governance-001` |
| `history-research-foundation-crosswalk-001` | Research to Foundation Crosswalk | `shared` | `history` | `supporting` | `active` | `knowledge-governance` | `1.0.0` | [Research to Foundation Crosswalk](../../docs/history/RESEARCH_TO_FOUNDATION_CROSSWALK.md) | `architecture-knowledge-governance-001`<br>`repo-architecture-001` |
| `research-backlog-001` | Active Research Backlog | `shared` | `research` | `supporting` | `active` | `knowledge-governance` | `0.1.0` | [Active Research Backlog](../../active-research/RESEARCH_BACKLOG.md) | `architecture-knowledge-governance-001` |
| `research-note-machine-participation-epistemic-stewardship-001` | Machine Participation and Epistemic Stewardship Working Notes | `shared` | `active-research` | `working` | `proposed` | `research-governance` | `0.1.0` | [Machine participation notes](../../active-research/notes/MACHINE_PARTICIPATION_EPISTEMIC_STEWARDSHIP_NOTES.md) | `research-machine-orientation-conformance-001` |
| `finding-machine-orientation-claude-access-admission-001` | Claude Access, Discoverability, and Conservative Source Admission | `shared` | `evidence` | `working` | `active` | `research-governance` | `0.1.0` | [Claude access finding](../../evidence/machine-orientation/findings/claude-access-discoverability-and-admission-001.md) | `research-machine-orientation-conformance-001` |
| `finding-machine-orientation-claude-assisted-pages-002` | Claude Sonnet 5 Assisted Pages Orientation | `shared` | `evidence` | `working` | `active` | `research-governance` | `0.1.0` | [Claude assisted Pages orientation](../../evidence/machine-orientation/findings/claude-sonnet-5-assisted-pages-orientation-002.md) | `research-machine-orientation-conformance-001`<br>`finding-machine-orientation-claude-access-admission-001` |

## Promotion boundary

Research dependencies identify the governed concepts being examined. They do
not reverse the dependency and make a working method authoritative over its
governance or ontology.



