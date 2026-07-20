# WORKFLOW.md: Vague Prompting vs. Spec-Driven Engineering

## Overview
This document evaluates the operational difference between vague, single-sentence prompting and rigorous, spec-driven engineering when building a user settings form component.

## Round 1: Vague Prompting
- **Prompt:** "Build a settings form component with validation."
- **Flaws Identified:** Omitted async error handling, lacked ARIA accessibility attributes, hardcoded inline state logic without TypeScript typing, and failed to handle network failure boundaries.

## Round 2: Spec-Driven Engineering
- **Prompt:** "Build a production-grade settings form component in TypeScript and React. Constraints: 1. Use explicit interface definitions for form payload and validation errors. 2. Implement robust error handling for API latency and failure states. 3. Ensure full accessibility compliance (proper labels, ARIA attributes, keyboard navigation). Execute a plan-code-test loop."
- **Improvements:** Delivered complete type safety, full accessibility mappings (ria-invalid, ria-describedby), explicit error state boundaries, and resilient asynchronous execution handling.
