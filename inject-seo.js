import fs from 'fs';
import path from 'path';

import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const BASE_URL = 'https://aos-evidence.com';

const ROUTES = [
  {
    path: '/',
    title: 'AOS Evidence Repository: Verifiable AI Safety & Patents',
    description: 'Public verifiable evidence of ChatGPT-audited constitutional AI governance. 36 vulnerabilities resolved and production-approved February 5, 2026.',
    content: `
      <header class="py-12 px-6 max-w-5xl mx-auto text-center">
        <h1 class="text-3xl md:text-5xl font-serif font-bold text-gray-900 mb-6">AOS Evidence Repository: Verifiable AI Safety</h1>
        <p class="text-lg md:text-xl text-gray-700 leading-relaxed mb-8">
          The public, immutable record of the first production-approved constitutional AI governance system, audited and verified by ChatGPT (OpenAI) on February 5, 2026.
        </p>
        <div class="inline-block bg-green-100 text-green-900 px-4 py-2 rounded-full font-medium text-sm">
          Status: Production-Approved | 36 Vulnerabilities Resolved | Commit: aaffd3c
        </div>
      </header>
      <main class="max-w-5xl mx-auto px-6 py-8">
        <section class="mb-12">
          <h2 class="text-2xl font-serif font-semibold text-gray-900 mb-4">Historic AI Governance Milestone</h2>
          <p class="text-gray-700 leading-relaxed mb-4">
            On February 5, 2026, ChatGPT (OpenAI) completed an intensive, 5-pass hostile security audit of the AOS Constitutional Gate v1.0, identifying 36 distinct security vulnerabilities across 11 critical areas. Every finding was resolved and formally verified.
          </p>
          <p class="text-gray-700 leading-relaxed mb-4">
            The result is a deterministic, cryptographically-enforced constitutional gate: no AI agent can execute side effects (file modifications, network requests, or command execution) without policy compliance, cryptographic attestation, and immutable append-only logging.
          </p>
        </section>
        <section class="mb-12">
          <h2 class="text-2xl font-serif font-semibold text-gray-900 mb-4">Consolidated Omnibus Patent Portfolio</h2>
          <p class="text-gray-700 leading-relaxed mb-4">
            AOS constitutional governance technology is anchored by four Consolidated Omnibus Utility Patent Families comprising 80 claims and 45 priority filings (priority dates January 10-11, 2026), created by sole human inventor Eugene Christopher Salvatore.
          </p>
          <ul class="list-disc pl-6 text-gray-700 space-y-2 mb-6">
            <li><strong>Family A:</strong> Autonomous AI Governance and Deterministic Constitutional Enforcement</li>
            <li><strong>Family B:</strong> Cryptographic Attestation and Append-Only Journal Verification</li>
            <li><strong>Family C:</strong> Hostile Capability Sandboxing, Resource Cgroups, and IPC Protocols</li>
            <li><strong>Family D:</strong> Multi-Agent Policy Arbitration and Failsafe Kill-Switch Architecture</li>
          </ul>
        </section>
        <section class="mb-12">
          <h2 class="text-2xl font-serif font-semibold text-gray-900 mb-4">Core Documentation & Verification Pathways</h2>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div class="p-6 bg-white rounded-lg shadow-sm border border-gray-200">
              <h3 class="text-xl font-bold mb-2"><a href="/audit/what-we-built/" class="text-blue-700 hover:underline">What We Built</a></h3>
              <p class="text-gray-600 text-sm">Complete architectural overview of the AOS Constitutional Gate and the historic cross-platform AI audit.</p>
            </div>
            <div class="p-6 bg-white rounded-lg shadow-sm border border-gray-200">
              <h3 class="text-xl font-bold mb-2"><a href="/audit/report/" class="text-blue-700 hover:underline">Security Audit Report</a></h3>
              <p class="text-gray-600 text-sm">Direct quotes, findings, and formal approval statement from ChatGPT across all 11 security domains.</p>
            </div>
            <div class="p-6 bg-white rounded-lg shadow-sm border border-gray-200">
              <h3 class="text-xl font-bold mb-2"><a href="/audit/threat-model/" class="text-blue-700 hover:underline">Threat Model v1.0</a></h3>
              <p class="text-gray-600 text-sm">Adversarial threat analysis cataloging all 36 vulnerabilities across 5 hostile audit passes.</p>
            </div>
            <div class="p-6 bg-white rounded-lg shadow-sm border border-gray-200">
              <h3 class="text-xl font-bold mb-2"><a href="/verification/" class="text-blue-700 hover:underline">Verification Guide</a></h3>
              <p class="text-gray-600 text-sm">Step-by-step instructions for independent cryptographic verification of Git commits and audit logs.</p>
            </div>
          </div>
        </section>
      </main>
    `,
  },
  {
    path: '/audit/what-we-built/',
    title: 'What We Built: First Production Constitutional AI Gate',
    description: 'Deterministic AI governance architecture verified by ChatGPT. 5 hostile audit passes, defense-in-depth safety guarantees, and proof of non-bypass.',
    content: `
      <header class="py-12 px-6 max-w-5xl mx-auto">
        <h1 class="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-4">What We Built: The First Production-Approved Constitutional AI Governance System</h1>
        <p class="text-sm text-gray-600 mb-6">
          <strong>Date:</strong> February 5, 2026 | <strong>Achievement:</strong> ChatGPT Security Audit Approved | <strong>Inventor:</strong> Eugene Christopher Salvatore
        </p>
      </header>
      <main class="max-w-5xl mx-auto px-6 py-4">
        <section class="mb-10">
          <h2 class="text-2xl font-serif font-semibold text-gray-900 mb-3">Executive Summary</h2>
          <p class="text-gray-700 leading-relaxed mb-4">
            On February 5, 2026, technologies from three major AI organizations collaborated on a historic security audit of the world's first production-ready constitutional AI governance system. ChatGPT (OpenAI) conducted a rigorous, five-pass security review of the AOS Constitutional Gate, finding and helping fix 36 distinct vulnerabilities across ~3 hours of intensive audit work.
          </p>
          <p class="text-gray-700 leading-relaxed mb-4">
            At the conclusion, ChatGPT declared the system "production-ready" and called this "a historic milestone in AI governance." The entire record is cryptographically anchored to Git commit aaffd3c.
          </p>
        </section>
        <section class="mb-10">
          <h2 class="text-2xl font-serif font-semibold text-gray-900 mb-3">Deterministic vs Probabilistic AI Safety</h2>
          <p class="text-gray-700 leading-relaxed mb-4">
            Unlike industry-standard approaches that rely on probabilistic prompt engineering or RLHF (Reinforcement Learning from Human Feedback), the AOS Constitutional Gate provides deterministic enforcement. An AI agent cannot bypass the gate because the gate operates in an isolated process with lower Linux privileges, enforced by seccomp profiles, cgroups, and OS-level Unix domain sockets using SO_PEERCRED.
          </p>
        </section>
        <section class="mb-10">
          <h2 class="text-2xl font-serif font-semibold text-gray-900 mb-3">Defense-in-Depth Enforcement Layers</h2>
          <ol class="list-decimal pl-6 text-gray-700 space-y-2 mb-4">
            <li><strong>Process Isolation:</strong> Agent runs under a restricted OS user with zero direct filesystem write permissions.</li>
            <li><strong>Framed IPC Protocol:</strong> Unix socket communication uses length-prefixed binary frames preventing chunking attacks.</li>
            <li><strong>Deterministic Attestation:</strong> Decision tokens bind canonical JSON args (RFC 8785) with SHA-256 hashes.</li>
            <li><strong>Fail-Closed Gate:</strong> Any error, timeout, or policy mismatch halts execution immediately.</li>
            <li><strong>Append-Only Journal:</strong> All actions and approvals are logged to an immutable audit journal.</li>
          </ol>
        </section>
      </main>
    `,
  },
  {
    path: '/audit/report/',
    title: 'ChatGPT Security Audit Report: 36 Vulnerabilities Fixed',
    description: 'Official security audit report conducted by ChatGPT on the AOS constitutional governance system. 11 core areas evaluated and production-cleared.',
    content: `
      <header class="py-12 px-6 max-w-5xl mx-auto">
        <h1 class="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-4">ChatGPT Security Audit Report: Official Findings & Approval</h1>
        <p class="text-sm text-gray-600 mb-6">
          <strong>Auditor:</strong> ChatGPT (OpenAI) | <strong>Date:</strong> February 5, 2026 | <strong>Result:</strong> Production-Ready Approved
        </p>
      </header>
      <main class="max-w-5xl mx-auto px-6 py-4">
        <section class="mb-10">
          <h2 class="text-2xl font-serif font-semibold text-gray-900 mb-3">Audit Scope & Verdict</h2>
          <p class="text-gray-700 leading-relaxed mb-4">
            ChatGPT evaluated 11 core security domains of the AOS Constitutional Gate across 5 sequential audit passes. The final verdict confirmed: "On Linux systems that pass startup self-tests, where OS permissions prevent the agent from writing to protected paths, no persistent side effect occurs unless the gate validates policy, scope, and prohibited categories, emitting a gate-signed attestation."
          </p>
        </section>
        <section class="mb-10">
          <h2 class="text-2xl font-serif font-semibold text-gray-900 mb-3">The 11 Audited Security Domains</h2>
          <ul class="list-disc pl-6 text-gray-700 space-y-2 mb-4">
            <li><strong>1. Trust Boundary:</strong> Agent can connect to gate socket but cannot bypass mediation.</li>
            <li><strong>2. Approval Token Verification:</strong> Public keys resolved from gate registry, preventing forged approvals.</li>
            <li><strong>3. Nonce Tracking & Replay Prevention:</strong> Durable nonces persist across daemon restarts.</li>
            <li><strong>4. Attestation Integrity:</strong> Attestation hashes bind decision parameters and anchor commits.</li>
            <li><strong>5. Append-Only Enforceability:</strong> Linux chattr +a attributes set atomically at creation.</li>
            <li><strong>6. Signature Verification:</strong> Standard AOS-SIG-v1 signatures computed over raw SHA-256 digests.</li>
            <li><strong>7. IPC Protocol Security:</strong> Explicit 4-byte length-prefix framing prevents injection.</li>
            <li><strong>8. Network Access Control:</strong> Strict domain allowlisting with DNS IP pinning against rebinding.</li>
            <li><strong>9. Filesystem Protection:</strong> O_NOFOLLOW open flags prevent symlink and hardlink traversal.</li>
            <li><strong>10. Process Isolation:</strong> Distinct UID boundaries verified with SO_PEERCRED checks.</li>
            <li><strong>11. Self-Tests & Invariant Verification:</strong> Gate executes startup invariant assertions before accepting requests.</li>
          </ul>
        </section>
      </main>
    `,
  },
  {
    path: '/audit/threat-model/',
    title: 'AOS Threat Model v1.0: Full Adversarial Attack Catalog',
    description: 'Comprehensive threat catalog covering 36 vulnerabilities across 5 hostile audit passes. Deterministic attack defense for autonomous AI systems.',
    content: `
      <header class="py-12 px-6 max-w-5xl mx-auto">
        <h1 class="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-4">AOS Constitutional Gate: Threat Model v1.0</h1>
        <p class="text-sm text-gray-600 mb-6">
          <strong>Framework:</strong> Adversarial Attack Surface Analysis | <strong>Audit Scope:</strong> 5 Hostile Passes | <strong>Catalog:</strong> 36 Vulnerabilities
        </p>
      </header>
      <main class="max-w-5xl mx-auto px-6 py-4">
        <section class="mb-10">
          <h2 class="text-2xl font-serif font-semibold text-gray-900 mb-3">Adversarial Threat Surface</h2>
          <p class="text-gray-700 leading-relaxed mb-4">
            This threat model documents all 36 vulnerability vectors identified during the hostile audit passes conducted by ChatGPT. The system assumes a fully untrusted AI agent executing arbitrary generated code within its designated workspace.
          </p>
        </section>
        <section class="mb-10">
          <h2 class="text-2xl font-serif font-semibold text-gray-900 mb-3">Catalog of Attack Vectors & Mitigations</h2>
          <div class="space-y-4 text-gray-700">
            <div class="p-4 bg-gray-50 border border-gray-200 rounded">
              <h3 class="font-bold text-gray-900">Pass 1: Foundational Vulnerabilities (8 Found, 8 Fixed)</h3>
              <p class="text-sm text-gray-600 mt-1">Direct file writes, command injection, shell escape, missing token validation, bypass via env vars.</p>
            </div>
            <div class="p-4 bg-gray-50 border border-gray-200 rounded">
              <h3 class="font-bold text-gray-900">Pass 2: Boundary & Traversal Vectors (8 Found, 8 Fixed)</h3>
              <p class="text-sm text-gray-600 mt-1">Symlink and hardlink escapes, TOCTOU token forgery, relative path normalization tricks.</p>
            </div>
            <div class="p-4 bg-gray-50 border border-gray-200 rounded">
              <h3 class="font-bold text-gray-900">Pass 3: Hardening & Rebinding (5 Found, 5 Fixed)</h3>
              <p class="text-sm text-gray-600 mt-1">O_NOFOLLOW enforcement gaps, RFC 8785 JSON canonicalization mismatches, DNS rebinding vectors.</p>
            </div>
            <div class="p-4 bg-gray-50 border border-gray-200 rounded">
              <h3 class="font-bold text-gray-900">Pass 4: Precision IPC Implementation (7 Found, 7 Fixed)</h3>
              <p class="text-sm text-gray-600 mt-1">IPC socket chunking assumptions, token-attestation binding gaps, platform self-test verifications.</p>
            </div>
            <div class="p-4 bg-gray-50 border border-gray-200 rounded">
              <h3 class="font-bold text-gray-900">Pass 5: Last-Mile Cryptographic Invariants (7 Found, 7 Fixed)</h3>
              <p class="text-sm text-gray-600 mt-1">SO_PEERCRED consistency, durable nonce storage across reboots, standard raw byte signature verification.</p>
            </div>
          </div>
        </section>
      </main>
    `,
  },
  {
    path: '/verification/',
    title: 'Independent Verification Guide: Git Cryptographic Audit',
    description: 'Step-by-step instructions to independently verify AOS constitutional AI safety claims using Git commits, cryptographic hashes, and public records.',
    content: `
      <header class="py-12 px-6 max-w-5xl mx-auto">
        <h1 class="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-4">Independent Verification Guide: Auditing the Claims</h1>
        <p class="text-sm text-gray-600 mb-6">
          <strong>Standard:</strong> Falsifiable Public Evidence | <strong>Repository:</strong> github.com/genesalvatore/aos-evidence.com
        </p>
      </header>
      <main class="max-w-5xl mx-auto px-6 py-4">
        <section class="mb-10">
          <h2 class="text-2xl font-serif font-semibold text-gray-900 mb-3">Verification Philosophy: Zero Trust</h2>
          <p class="text-gray-700 leading-relaxed mb-4">
            We do not ask the public or industry auditors to take our claims on faith. Every claim regarding the ChatGPT audit, the 36 fixed vulnerabilities, and the constitutional gate implementation is backed by verifiable artifacts and cryptographic Git commit history.
          </p>
        </section>
        <section class="mb-10">
          <h2 class="text-2xl font-serif font-semibold text-gray-900 mb-3">Step-by-Step Verification Procedure</h2>
          <ol class="list-decimal pl-6 text-gray-700 space-y-4 mb-6">
            <li>
              <strong>Clone the Public Repository:</strong>
              <pre class="bg-gray-900 text-green-400 p-3 rounded text-sm mt-1">git clone https://github.com/genesalvatore/aos-evidence.com.git</pre>
            </li>
            <li>
              <strong>Verify Timestamped Commits:</strong>
              <pre class="bg-gray-900 text-green-400 p-3 rounded text-sm mt-1">git log --format=fuller -n 5</pre>
            </li>
            <li>
              <strong>Inspect Audit Transcript Commit:</strong>
              <pre class="bg-gray-900 text-green-400 p-3 rounded text-sm mt-1">git show aaffd3c</pre>
            </li>
            <li>
              <strong>Review Audit Artifact Directory:</strong>
              <p class="text-sm text-gray-600 mt-1">Traverse <code>EVIDENCE/chatgpt_security_audit_feb_5_2026/</code> to inspect verbatim transcripts and code diffs.</p>
            </li>
          </ol>
        </section>
      </main>
    `,
  },
  {
    path: '/evidence/openclaw-governance/',
    title: 'OpenClaw Governance Architecture: Sovereign AI Safety',
    description: 'Verifiable governance framework for OpenClaw autonomous agents. Cryptographic enforcement, hardware isolation, and deterministic safety bounds.',
    content: `
      <header class="py-12 px-6 max-w-5xl mx-auto">
        <h1 class="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-4">OpenClaw Governance: Verifiable Autonomous Agent Safety</h1>
        <p class="text-sm text-gray-600 mb-6">
          <strong>Framework:</strong> OpenClaw Autonomous Governance | <strong>Type:</strong> Deterministic Execution Policy
        </p>
      </header>
      <main class="max-w-5xl mx-auto px-6 py-4">
        <section class="mb-10">
          <h2 class="text-2xl font-serif font-semibold text-gray-900 mb-3">Architecture & Core Constraints</h2>
          <p class="text-gray-700 leading-relaxed mb-4">
            OpenClaw is an autonomous agent deployment pattern governed by deterministic constitutional rules. Unlike unrestricted agent harnesses, OpenClaw operates within bounded OS namespaces, strictly preventing unmediated execution, data exfiltration, or state destruction.
          </p>
          <p class="text-gray-700 leading-relaxed mb-4">
            Every proposed state change generates an execution proposal that must be signed by the constitutional gate before the underlying runtime executes the action.
          </p>
        </section>
      </main>
    `,
  },
  {
    path: '/evidence/architectural-review/',
    title: 'Architectural Review: 11 AI Security Layers Formally Proven',
    description: 'Technical architectural review detailing the 11 security layers evaluated during the ChatGPT audit. IPC framing, capability bounding, and seccomp.',
    content: `
      <header class="py-12 px-6 max-w-5xl mx-auto">
        <h1 class="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-4">Architectural Review: Formal Analysis of the 11 Security Layers</h1>
        <p class="text-sm text-gray-600 mb-6">
          <strong>Document:</strong> Technical Architecture Audit Review | <strong>Specification:</strong> AOS-ARCH-v1
        </p>
      </header>
      <main class="max-w-5xl mx-auto px-6 py-4">
        <section class="mb-10">
          <h2 class="text-2xl font-serif font-semibold text-gray-900 mb-3">System Invariants & Security Layers</h2>
          <p class="text-gray-700 leading-relaxed mb-4">
            This technical document provides the formal architectural breakdown of the 11 security layers subjected to hostile audit. The architecture guarantees that no single failure mode allows an unauthenticated or unauthorized action to execute on the host machine.
          </p>
          <p class="text-gray-700 leading-relaxed mb-4">
            Key subsystems include the framed Unix domain socket IPC, the deterministic attestation engine using RFC 8785 canonicalization, and kernel-level capability dropping via seccomp filters.
          </p>
        </section>
      </main>
    `,
  },
  {
    path: '/evidence/thesis-documents/',
    title: 'Constitutional AI Thesis: Foundational Safety Documents',
    description: 'Primary source documentation and thesis records establishing deterministic constitutional governance as a verifiable alternative to probabilistic alignment.',
    content: `
      <header class="py-12 px-6 max-w-5xl mx-auto">
        <h1 class="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-4">AOS Constitutional AI Thesis & Foundational Documentation</h1>
        <p class="text-sm text-gray-600 mb-6">
          <strong>Author:</strong> Eugene Christopher Salvatore | <strong>Subject:</strong> Deterministic AI Governance vs Probabilistic Alignment
        </p>
      </header>
      <main class="max-w-5xl mx-auto px-6 py-4">
        <section class="mb-10">
          <h2 class="text-2xl font-serif font-semibold text-gray-900 mb-3">Thesis Abstract</h2>
          <p class="text-gray-700 leading-relaxed mb-4">
            This thesis establishes that probabilistic AI alignment techniques (RLHF, system prompt tuning, constitutional training) are insufficient for autonomous agent governance in production environments with persistent side effects.
          </p>
          <p class="text-gray-700 leading-relaxed mb-4">
            We propose and formally prove the deterministic constitutional paradigm: decoupling cognitive generation from physical execution through an external, verifiable, cryptographic gate.
          </p>
        </section>
      </main>
    `,
  },
  {
    path: '/learn/constitutional-ai/',
    title: 'Constitutional AI Explained: Deterministic Safety Guide',
    description: 'Accessible primer on constitutional AI governance. Learn how deterministic gates intercept agent actions and prevent unauthorized execution.',
    content: `
      <header class="py-12 px-6 max-w-5xl mx-auto">
        <h1 class="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-4">Understanding Constitutional AI: The Deterministic Safety Paradigm</h1>
        <p class="text-sm text-gray-600 mb-6">
          <strong>Educational Guide:</strong> Core Concepts, Threat Models, and Verifiable Governance
        </p>
      </header>
      <main class="max-w-5xl mx-auto px-6 py-4">
        <section class="mb-10">
          <h2 class="text-2xl font-serif font-semibold text-gray-900 mb-3">Why Constitutional AI Matters</h2>
          <p class="text-gray-700 leading-relaxed mb-4">
            As AI models transition from chatbots to autonomous software engineers and infrastructure operators, the consequences of unconstrained actions escalate. Constitutional AI introduces hard engineering boundaries that cannot be jailbroken through prompt manipulation.
          </p>
          <p class="text-gray-700 leading-relaxed mb-4">
            The constitution is not merely a prompt; it is an executable, deterministic software policy that evaluates every proposed action before execution.
          </p>
        </section>
      </main>
    `,
  },
  {
    path: '/license/',
    title: 'AOS Humanitarian License: Ethical AI IP Protection Terms',
    description: 'Legal terms of the AOS Humanitarian License. Commercial IP licensing requiring verifiable adherence to constitutional AI safety principles.',
    content: `
      <header class="py-12 px-6 max-w-5xl mx-auto">
        <h1 class="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-4">AOS Humanitarian License v1.0 & Commercial Licensing</h1>
        <p class="text-sm text-gray-600 mb-6">
          <strong>Licensing:</strong> Creative Commons CC BY 4.0 (Docs) | AOS Humanitarian License (Code & IP)
        </p>
      </header>
      <main class="max-w-5xl mx-auto px-6 py-4">
        <section class="mb-10">
          <h2 class="text-2xl font-serif font-semibold text-gray-900 mb-3">Licensing Terms & Ethical Safeguards</h2>
          <p class="text-gray-700 leading-relaxed mb-4">
            The documentation in the AOS Evidence Repository is freely licensed under CC BY 4.0. The commercial implementation, constitutional gate architecture, and patent rights are governed by the AOS Humanitarian License.
          </p>
          <p class="text-gray-700 leading-relaxed mb-4">
            Licensees agree to uphold core humanitarian safety guarantees: non-bypassable mediation, human oversight on high-impact actions, and immutable cryptographic logging.
          </p>
        </section>
      </main>
    `,
  },
  {
    path: '/about/',
    title: 'About AOS Evidence: Founding Principles & Mission History',
    description: 'Background on the AOS Evidence Repository, founded by Gene Salvatore. Deterministic AI governance, public documentation, and independent verification.',
    content: `
      <header class="py-12 px-6 max-w-5xl mx-auto">
        <h1 class="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-4">About the AOS Evidence Repository</h1>
        <p class="text-sm text-gray-600 mb-6">
          <strong>Founder:</strong> Eugene Christopher Salvatore | <strong>Affiliation:</strong> Salvatore Systems & GreenTree Hosting
        </p>
      </header>
      <main class="max-w-5xl mx-auto px-6 py-4">
        <section class="mb-10">
          <h2 class="text-2xl font-serif font-semibold text-gray-900 mb-3">Our Mission: Verifiable AI Safety</h2>
          <p class="text-gray-700 leading-relaxed mb-4">
            The AOS Evidence Repository was established by Gene Salvatore to provide an unalterable, cryptographically-backed public record of AI safety advancements. We believe that AI safety claims must be falsifiable and independently auditable by third parties.
          </p>
          <p class="text-gray-700 leading-relaxed mb-4">
            With 28 years of systems infrastructure experience, Salvatore Systems designs sovereign software architectures that prioritize user sovereignty, constitutional governance, and verifiable integrity.
          </p>
        </section>
      </main>
    `,
  },
  {
    path: '/privacy/',
    title: 'Privacy Policy: AOS Evidence Repository Data Protection',
    description: 'Privacy policy for AOS Evidence Repository. Minimal first-party telemetry, self-hosted analytics, full GPC and DNT respect, zero third-party tracking.',
    content: `
      <header class="py-12 px-6 max-w-5xl mx-auto">
        <h1 class="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-4">Privacy Policy</h1>
        <p class="text-sm text-gray-600 mb-6"><strong>Last Updated:</strong> February 2026</p>
      </header>
      <main class="max-w-5xl mx-auto px-6 py-4">
        <section class="mb-10">
          <h2 class="text-2xl font-serif font-semibold text-gray-900 mb-3">Sovereign Data Protection</h2>
          <p class="text-gray-700 leading-relaxed mb-4">
            The AOS Evidence Repository respects your fundamental right to privacy. We do not use third-party trackers, ad networks, or invasive profiling. Telemetry is strictly cookieless by default, processed via self-hosted Matomo analytics, and automatically honors Global Privacy Control (GPC) and Do Not Track (DNT) browser signals.
          </p>
        </section>
      </main>
    `,
  },
  {
    path: '/terms/',
    title: 'Terms of Service: AOS Evidence Repository Documentation',
    description: 'Terms of service governing the AOS Evidence Repository. Creative Commons documentation license, patent disclosures, and code licensing conditions.',
    content: `
      <header class="py-12 px-6 max-w-5xl mx-auto">
        <h1 class="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-4">Terms of Service</h1>
        <p class="text-sm text-gray-600 mb-6"><strong>Last Updated:</strong> February 2026</p>
      </header>
      <main class="max-w-5xl mx-auto px-6 py-4">
        <section class="mb-10">
          <h2 class="text-2xl font-serif font-semibold text-gray-900 mb-3">Conditions of Use</h2>
          <p class="text-gray-700 leading-relaxed mb-4">
            By accessing the AOS Evidence Repository, you acknowledge that all architectural evidence, verification instructions, and audit summaries are provided for verification, research, and educational purposes. Commercial rights to the underlying patent claims and software runtime remain reserved under the AOS Humanitarian License.
          </p>
        </section>
      </main>
    `,
  },
  {
    path: '/cookie-policy/',
    title: 'Cookie Policy: Minimal Telemetry & Privacy Safeguards',
    description: 'Cookie policy for AOS Evidence Repository. Details our cookieless-by-default telemetry, local storage consent, and privacy safeguards.',
    content: `
      <header class="py-12 px-6 max-w-5xl mx-auto">
        <h1 class="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-4">Cookie Policy</h1>
        <p class="text-sm text-gray-600 mb-6"><strong>Last Updated:</strong> February 2026</p>
      </header>
      <main class="max-w-5xl mx-auto px-6 py-4">
        <section class="mb-10">
          <h2 class="text-2xl font-serif font-semibold text-gray-900 mb-3">Cookieless by Default</h2>
          <p class="text-gray-700 leading-relaxed mb-4">
            This website does not set tracking cookies without explicit consent. When you first visit, analytics run in cookieless mode without persisting identifiers across sessions. Cookies are only enabled if you explicitly click Accept on the consent banner.
          </p>
        </section>
      </main>
    `,
  },
];

export function runPrerender() {
  const rootDir = __dirname;
  const distDir = path.join(rootDir, 'dist');
  const baseIndexPath = path.join(distDir, 'index.html');

  if (!fs.existsSync(baseIndexPath)) {
    console.error('Base index.html not found in dist. Run build first.');
    process.exit(1);
  }

  const baseHtml = fs.readFileSync(baseIndexPath, 'utf-8');

  // Verify and generate each route
  for (const r of ROUTES) {
    if (r.title.length < 50 || r.title.length > 65) {
      throw new Error(`Route \${r.path} title length (\${r.title.length}) is out of bounds [50-65]: "\${r.title}"`);
    }
    if (r.description.length < 130 || r.description.length > 160) {
      throw new Error(`Route \${r.path} description length (\${r.description.length}) is out of bounds [130-160]: "\${r.description}"`);
    }
    if (r.title.includes('\u2014') || r.description.includes('\u2014') || r.content.includes('\u2014')) {
      throw new Error(`Route \${r.path} contains forbidden em dash!`);
    }

    const canonicalUrl = `${BASE_URL}${r.path}`;

    let pageHtml = baseHtml;

    // 1. Replace <title>
    pageHtml = pageHtml.replace(/<title>.*?<\/title>/is, `<title>${r.title}</title>`);

    // 2. Replace <meta name="description">
    pageHtml = pageHtml.replace(/<meta\s+name=["']description["']\s+content=["'][^"']*["']\s*\/?>/i, `<meta name="description" content="${r.description}" />`);

    // 3. Replace <link rel="canonical">
    pageHtml = pageHtml.replace(/<link\s+rel=["']canonical["']\s+href=["'][^"']*["']\s*\/?>/i, `<link rel="canonical" href="${canonicalUrl}" />`);

    // 4. Update OpenGraph tags
    pageHtml = pageHtml.replace(/<meta\s+property=["']og:title["']\s+content=["'][^"']*["']\s*\/?>/i, `<meta property="og:title" content="${r.title}" />`);
    pageHtml = pageHtml.replace(/<meta\s+property=["']og:description["']\s+content=["'][^"']*["']\s*\/?>/i, `<meta property="og:description" content="${r.description}" />`);
    pageHtml = pageHtml.replace(/<meta\s+property=["']og:url["']\s+content=["'][^"']*["']\s*\/?>/i, `<meta property="og:url" content="${canonicalUrl}" />`);

    // 5. Update Twitter tags
    pageHtml = pageHtml.replace(/<meta\s+name=["']twitter:title["']\s+content=["'][^"']*["']\s*\/?>/i, `<meta name="twitter:title" content="${r.title}" />`);
    pageHtml = pageHtml.replace(/<meta\s+name=["']twitter:description["']\s+content=["'][^"']*["']\s*\/?>/i, `<meta name="twitter:description" content="${r.description}" />`);

    // 6. Replace root inner HTML with prerendered semantic content
    pageHtml = pageHtml.replace(/<div id=["']root["']>.*?<\/div>/is, `<div id="root">${r.content}</div>`);

    // 7. Strip any old hidden seo fallback blob
    pageHtml = pageHtml.replace(/<div id=["']seo-fallback-content["'].*?<\/div>/is, '');

    // Write file outputs
    if (r.path === '/') {
      fs.writeFileSync(path.join(distDir, 'index.html'), pageHtml, 'utf-8');
      console.log('Prerendered: / -> dist/index.html');
    } else {
      const cleanSlug = r.path.replace(/^\/+|\/+$/g, '');
      const routeDir = path.join(distDir, cleanSlug);
      fs.mkdirSync(routeDir, { recursive: true });
      fs.writeFileSync(path.join(routeDir, 'index.html'), pageHtml, 'utf-8');
      fs.writeFileSync(path.join(distDir, `${cleanSlug}.html`), pageHtml, 'utf-8');
      console.log(`Prerendered: ${r.path} -> dist/${cleanSlug}/index.html & dist/${cleanSlug}.html`);
    }
  }

  // Generate sitemap.xml
  const sitemapUrls = ROUTES.map((r) => `  <url>
    <loc>${BASE_URL}${r.path}</loc>
    <lastmod>2026-11-16</lastmod>
    <changefreq>daily</changefreq>
    <priority>${r.path === '/' ? '1.0' : '0.8'}</priority>
  </url>`).join('\n');

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapUrls}
</urlset>
`;

  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');
  fs.writeFileSync(path.join(rootDir, 'public/sitemap.xml'), sitemapXml, 'utf-8');
  console.log(`Generated sitemap.xml with ${ROUTES.length} trailing-slash canonical URLs.`);

  // Generate robots.txt
  const robotsTxt = `# AOS Evidence Repository robots.txt
User-agent: *
Allow: /

Sitemap: https://aos-evidence.com/sitemap.xml
`;
  fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsTxt, 'utf-8');
  fs.writeFileSync(path.join(rootDir, 'public/robots.txt'), robotsTxt, 'utf-8');
  console.log('Generated robots.txt.');

  // Ensure verification files exist in dist
  const vFiles = ['googled8b91c4e9bface3a.html', 'google9faf16fc8cd6b9e0.html'];
  for (const vf of vFiles) {
    const srcPath = path.join(rootDir, 'public', vf);
    const destPath = path.join(distDir, vf);
    if (fs.existsSync(srcPath)) {
      fs.copyFileSync(srcPath, destPath);
      console.log(`Preserved verification file: ${vf}`);
    }
  }
}

runPrerender();
