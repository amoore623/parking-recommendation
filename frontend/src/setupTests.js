// Runs before every test file: adds matchers like toBeInTheDocument()
// and cleans up rendered components between tests.
import "@testing-library/jest-dom/vitest";
import { afterEach } from "vitest";
import { cleanup } from "@testing-library/react";

afterEach(() => cleanup());