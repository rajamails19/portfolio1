import type { Section } from "./types";

export const qansChaatSection: Section = {
  slug: "qans",
  title: "Chaat Q & Answers",
  tagline: "Street-food fundamentals — every question is a tasting note.",
  emoji: "◈",
  gradient: "from-[oklch(0.92_0.13_60)] via-[oklch(0.9_0.14_35)] to-[oklch(0.9_0.13_20)]",
  items: [
    {
      id: "playwright-vs-selenium-cypress",
      category: "Playwright",
      question: "What is Playwright and how is it different from Selenium and Cypress?",
      tags: ["Playwright", "Comparison"],
      difficulty: "Easy",
      answer: [
        {
          type: "list",
          items: [
            "**Auto-wait mechanism:** Built-in waits for elements to be actionable",
            "**Multi-tab/window:** Native support for multiple contexts",
            "**Modern architecture:** Direct browser protocol communication (CDP, WebKit protocol)",
            "**Rich Debugging Tools:** Includes Playwright Inspector, VSCode Debugger, and Trace Viewer",
          ],
        },
        { type: "link", href: "https://www.browserstack.com/guide/cypress-vs-selenium-vs-playwright-vs-puppeteer#:~:text=Puppeteer%3A%20Key%20Differences", label: "📖 BrowserStack — Key differences" },
      ],
    },
    {
      id: "playwright-architecture",
      category: "Playwright",
      question: "Explain Playwright architecture",
      tags: ["Playwright", "Architecture"],
      difficulty: "Easy",
      answer: [
        {
          type: "list",
          items: [
            "**Browser Context:** Isolated incognito-like sessions",
            "**No Web Driver Needed:** Direct browser automation via native protocols",
            "**Client & Server Architecture:** the test sends commands over one open connection, and Playwright drives Chromium, Firefox or WebKit.",
            "**Uses WebSocket - replaced HttpProtocol:** Playwright uses a persistent WebSocket connection to send JSON commands thus replacing traditional HTTP protocols.",
            "**Fixture & POM Modal - for Large Test Suites & Sequential-parallel Runs:** Playwright Fixtures and Page Object Model modernize test architecture with native dependency injection to directly run sequential tests",
          ],
        },
        { type: "link", href: "https://www.browserstack.com/guide/playwright-architecture#:~:text=Key%20Architectural%20Principles%20of%20Playwright", label: "📖 BrowserStack — Architectural principles" },
      ],
    },
    {
      id: "page-vs-browser-context",
      category: "Playwright",
      question:
        "What is the primary difference between a Page object and a BrowserContext object in Playwright?",
      tags: ["Playwright", "Browser Context"],
      difficulty: "Medium",
      answer: [
        {
          type: "list",
          items: [
            "**BrowserContext:** An isolated incognito-like session with its own cookies, storage, and cache.",
            "**Page:** A single tab inside a context where you interact with the web app.",
            "**Sharing:** Multiple pages in one context share the same login/session; separate contexts don't.",
            "**Speed:** Each test gets a fresh context instead of launching a whole new browser.",
          ],
        },
        { type: "text", indent: true, content: "**Analogy:** `BrowserContext` is an incognito window; `Page` is a tab inside it." },
        { type: "text", indent: true, content: "**One-liner:** `BrowserContext` owns the session; `Page` owns the tab." },
        {
          type: "text",
          indent: true,
          content:
            "**Why interviewers ask:** To check if you know how to keep tests isolated (no shared cookies/flakiness) and fast.",
        },
        { type: "link", href: "https://playwright.dev/docs/pages#pages", label: "📖 Playwright docs — Pages in a context" },
      ],
    },
    {
      id: "five-pillars-of-playwright",
      category: "Playwright",
      question: "What are the 5 Pillars of Playwright?",
      tags: ["Playwright", "Core Concepts"],
      difficulty: "Easy",
      answer: [
        {
          type: "list",
          items: [
            "🔹 **Locators** — The Foundation of Stable Tests",
            "🔹 **Actions** — Simulating Real User Behavior",
            "🔹 **Assertions** — Verifying Expected Outcomes",
            "🔹 **Navigation** — Managing Page Lifecycle",
            "🔹 **Contexts** — Isolated Testing Environments",
          ],
        },
        { type: "link", href: "https://learn.microsoft.com/en-us/training/modules/build-with-playwright/2-introduction-to-playwright#playwright-core-concepts", label: "📖 Microsoft Learn — Playwright core concepts" },
      ],
    },
    {
      id: "brief-playwright-concepts",
      category: "Playwright",
      question: "Brief Playwright Concepts",
      tags: ["Playwright", "Quick Reference"],
      difficulty: "Easy",
      answer: [
        {
          type: "list",
          items: [
            "One browser can hold many contexts, and each context can hold many pages.",
            "Locators find elements when you use them, and actions wait until the element is ready.",
            "Assertions with `expect` keep retrying, so I rarely need manual waits.",
          ],
        },
        {
          type: "image",
          src: "/images/playwright-concepts-reference.png",
          alt: "Brief Playwright Concepts reference table covering browsers, contexts, pages, locators, actions, assertions, and waiting",
        },
        { type: "link", href: "https://www.browserstack.com/guide/playwright-architecture#:~:text=Process%20Isolation%20in%20Playwright%20Architecture", label: "📖 BrowserStack — Browsers vs Contexts vs Pages" },
      ],
    },
    {
      id: "playwright-interactions-and-assertions",
      category: "Playwright",
      question: "Interactions and Assertions",
      tags: ["Playwright", "Interactions"],
      difficulty: "Easy",
      answer: [
        {
          type: "list",
          items: [
            "A test is simple: go to a page, do something, then check the result.",
            "Actions like `click` and `fill` wait for the element on their own.",
            "I always finish with an assertion, otherwise the test proves nothing.",
          ],
        },
        {
          type: "image",
          src: "/images/playwright-interactions.png",
          alt: "Basic Playwright interactions showing clicking, typing, and navigation examples",
        },
        { type: "link", href: "https://playwright.dev/docs/writing-tests#interactions", label: "📖 Playwright docs — Interactions" },
      ],
    },
    {
      id: "playwright-configuration-file",
      category: "Playwright",
      question: "Explain Playwright configuration file",
      tags: ["Playwright", "Configuration"],
      difficulty: "Medium",
      answer: [
        {
          type: "list",
          items: [
            "`playwright.config.ts` is one place for settings shared by all tests.",
            "There I set the base URL, timeouts, retries, workers and reporters.",
            "Projects let the same tests run on different browsers or devices.",
          ],
        },
        {
          type: "image",
          src: "/images/playwright-configuration.png",
          alt: "Playwright configuration file example with test settings, reporters, use options, and projects",
        },
        { type: "link", href: "https://playwright.dev/docs/test-configuration#basic-configuration", label: "📖 Playwright docs — Basic configuration" },
      ],
    },
    {
      id: "playwright-api-assertions",
      category: "Playwright",
      question: "API Assertions how to check?",
      tags: ["Playwright", "API Assertions"],
      difficulty: "Medium",
      answer: [
        { type: "heading", content: "Common Assertions" },
        {
          type: "list",
          items: [
            "First I check the status code, because it tells me if the call worked at all.",
            "Then I check the body: the important fields and their values, not just that something came back.",
            "For negative cases I send bad input and expect the right error.",
          ],
        },
        {
          type: "image",
          src: "/images/playwright-api-assertions.png",
          alt: "Common Playwright API assertions for status code, response body, headers, and response time",
        },
        { type: "link", href: "https://playwright.dev/docs/api-testing#writing-tests", label: "📖 Playwright docs — Writing API tests" },
      ],
    },
    {
      id: "playwright-locator-strategies",
      category: "Playwright",
      question: "What are different locator strategies in Playwright?",
      tags: ["Playwright", "Locators"],
      difficulty: "Medium",
      answer: [
        {
          type: "list",
          items: [
            "I start with role and name, because that's how a user sees the page.",
            "Next come label, placeholder and text; test id is my backup.",
            "CSS and XPath are the last choice, because they break when the layout changes.",
          ],
        },
        {
          type: "image",
          src: "/images/playwright-locator-strategies.png",
          alt: "Playwright locator strategies showing recommended user-facing locators, CSS and XPath locators, and combined locators",
        },
        { type: "link", href: "https://playwright.dev/docs/locators#quick-guide", label: "📖 Playwright docs — Locators quick guide" },
      ],
    },
    {
      id: "playwright-common-actions",
      category: "Playwright",
      question: "What are common actions in Playwright?",
      tags: ["Playwright", "Actions"],
      difficulty: "Medium",
      answer: [
        {
          type: "list",
          items: [
            "The everyday ones are `click`, `fill`, `check`, `selectOption` and `press`.",
            "I use `fill` for most typing, and key-by-key typing only when the page needs it.",
            "Each action waits for the element to be ready before doing anything.",
          ],
        },
        {
          type: "image",
          src: "/images/playwright-common-actions-1.png",
          alt: "Common Playwright click, input, keyboard, and select actions",
        },
        {
          type: "image",
          src: "/images/playwright-common-actions-2.png",
          alt: "Common Playwright checkbox, radio, hover, and file upload actions",
        },
        { type: "link", href: "https://playwright.dev/docs/writing-tests#basic-actions", label: "📖 Playwright docs — Basic actions" },
      ],
    },
    {
      id: "playwright-assertion-types",
      category: "Playwright",
      question: "What are different assertion types in Playwright?",
      tags: ["Playwright", "Assertions"],
      difficulty: "Medium",
      answer: [
        {
          type: "list",
          items: [
            "Web assertions like `toBeVisible` and `toHaveText` wait and retry.",
            "Plain ones like `toBe` or `toEqual` check once, so I use them for values I already have.",
            "Soft assertions note a failure and let the test continue.",
          ],
        },
        {
          type: "image",
          src: "/images/playwright-assertion-types.png",
          alt: "Playwright web-first, text, and attribute assertion examples",
        },
        { type: "link", href: "https://playwright.dev/docs/test-assertions#auto-retrying-assertions", label: "📖 Playwright docs — Auto-retrying assertions" },
      ],
    },
    {
      id: "playwright-fixtures",
      category: "Playwright",
      question: "Explain what is Fixtures in PW?",
      tags: ["Playwright", "Fixtures"],
      difficulty: "Medium",
      answer: [
        {
          type: "text",
          content:
            "Playwright fixtures are a core, powerful concept in the Playwright Test runner. They are reusable components that **set up the necessary environment or state** for your tests and automatically handle the **teardown** (cleanup) afterward.",
        },
        {
          type: "text",
          content:
            "They are the primary mechanism for dependency injection, promoting code reuse, test isolation, and cleaner test code by abstracting common setup logic.",
        },
        { type: "heading", content: "✨ Why Use Fixtures?" },
        {
          type: "text",
          content:
            "Fixtures are a significant step up from traditional `beforeEach/afterEach` hooks in several key ways:",
        },
        {
          type: "image",
          src: "/images/playwright-fixtures-vs-hooks.png",
          alt: "Comparison of Playwright fixtures and beforeEach hooks across on-demand execution, setup and teardown, reusability, and isolation",
        },
        { type: "link", href: "https://playwright.dev/docs/test-fixtures#with-fixtures", label: "📖 Playwright docs — Fixtures vs hooks" },
      ],
    },
    {
      id: "playwright-parallel-execution",
      category: "Playwright",
      question: "How does Playwright support parallel execution?",
      tags: ["Playwright", "Parallel Execution"],
      difficulty: "Medium",
      answer: [
        {
          type: "list",
          items: [
            "Playwright uses worker processes for parallel execution.",
            "Configured via `playwright.config.ts` using workers.",
            "Each worker runs in an isolated browser context.",
          ],
        },
        { type: "link", href: "https://playwright.dev/docs/test-parallel#worker-processes", label: "📖 Playwright docs — Worker processes" },
      ],
    },
    {
      id: "playwright-authentication",
      category: "Playwright",
      question: "How do you handle authentication in Playwright?",
      tags: ["Playwright", "Authentication"],
      difficulty: "Medium",
      answer: [
        { type: "text", content: "Authentication can be handled using:" },
        {
          type: "list",
          items: [
            "Storage State (`storageState.json`)",
            "API-based login using `request.newContext()`",
            "Log in once, save the state, and let the tests reuse it, so they don't repeat the login screen.",
          ],
        },
        { type: "link", href: "https://playwright.dev/docs/auth#basic-shared-account-in-all-tests", label: "📖 Playwright docs — Reuse login state" },
      ],
    },
    {
      id: "pw-flaky-tests-ci",
      category: "Playwright",
      question: "A test passes locally but fails randomly in CI. How do you find and fix the flakiness in Playwright?",
      tags: ["Playwright", "Flaky Tests"],
      difficulty: "Hard",
      answer: [
        {
          type: "text",
          content:
            "Don't just add retries — find the cause. Record a ==trace== for failed runs, then look for the usual suspects: fixed sleeps (`waitForTimeout`), one-shot checks instead of web-first assertions, tests sharing data, and a slower CI machine.",
        },
        {
          type: "list",
          items: [
            "I treat a flaky test as a real bug, because it makes the team stop trusting the suite.",
            "Often it's timing: CI is slower, so weak waits fail there first.",
          ],
        },
        {
          type: "code",
          language: "typescript",
          content: `// playwright.config.ts
export default defineConfig({
  retries: process.env.CI ? 2 : 0,
  use: {
    trace: 'on-first-retry',          // full timeline of the failed retry
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
});`,
        },
        {
          type: "code",
          language: "bash",
          content: `npx playwright test checkout.spec.ts --repeat-each=20 --workers=4   # reproduce the flake
npx playwright show-trace trace.zip                                  # replay what happened`,
        },
        {
          type: "text",
          content:
            "A test that only passes after a retry is reported as ==flaky== — track those and fix them; never hide them.",
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** An attendant can wave you through when self-checkout refuses a scan — but the real fix is the scale or the barcode, not the attendant.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** A method — reproduce with `--repeat-each`, read the trace, fix the root cause — instead of \"increase the timeout\".",
        },
        { type: "link", href: "https://playwright.dev/docs/trace-viewer-intro#recording-a-trace", label: "📖 Playwright docs — Recording a trace" },
      ],
    },
    {
      id: "pw-web-first-assertions",
      category: "Playwright",
      question: "Why does Playwright recommend web-first assertions instead of checking values yourself?",
      tags: ["Playwright", "Assertions"],
      difficulty: "Medium",
      answer: [
        {
          type: "text",
          content:
            "A web-first assertion like `expect(locator).toBeVisible()` ==retries until it is true== or the timeout hits. A manual check such as `await locator.isVisible()` reads the page once and returns immediately, so a slow render fails the test.",
        },
        {
          type: "list",
          items: [
            "In simple words: it keeps looking for a few seconds before giving up.",
            "The common mistake is forgetting `await`, so I let the linter catch that.",
          ],
        },
        {
          type: "code",
          language: "typescript",
          content: `// Flaky: reads once, never waits
expect(await page.getByText('Order placed').isVisible()).toBe(true);

// Reliable: retries until visible (default 5s)
await expect(page.getByText('Order placed')).toBeVisible();

// Same for counts, text and URL
await expect(page.getByRole('row')).toHaveCount(5);
await expect(page).toHaveURL(/orders/);`,
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** Glancing once at the pickup board and leaving, versus standing there until your order number appears.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** Actions auto-wait, assertions retry — and `waitForTimeout` is a last resort.",
        },
        { type: "link", href: "https://playwright.dev/docs/best-practices#use-web-first-assertions", label: "📖 Playwright docs — Web-first assertions" },
      ],
    },
    {
      id: "pw-timeouts-explained",
      category: "Playwright",
      question: "Explain the different timeouts in Playwright: test, expect, action and navigation.",
      tags: ["Playwright", "Timeouts"],
      difficulty: "Medium",
      answer: [
        {
          type: "table",
          headers: ["Timeout", "Default", "Covers"],
          rows: [
            ["**Test**", "30 s", "The whole test, including fixtures and `beforeEach`"],
            ["**Expect**", "5 s", "One `expect(...)` while it retries"],
            ["**Action**", "none", "One click, fill or check (capped by the test timeout)"],
            ["**Navigation**", "none", "`goto`, `waitForURL`, `reload`"],
          ],
        },
        {
          type: "code",
          language: "typescript",
          content: `export default defineConfig({
  timeout: 30_000,                // whole test
  expect: { timeout: 5_000 },     // each assertion
  use: {
    actionTimeout: 10_000,        // each click / fill
    navigationTimeout: 15_000,    // goto / waitForURL
  },
});

test('slow report export', async ({ page }) => {
  test.slow();                    // triples the timeout for this test only
});`,
        },
        {
          type: "text",
          content: "Find out why a step is slow first; raise a timeout only for a genuinely slow step.",
        },
        {
          type: "list",
          items: [
            "The test timeout covers the whole test; the expect timeout covers just one check.",
            "A very long timeout only makes a real failure slower to show up.",
          ],
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** Three timers at a deli — the whole visit (test), waiting for your number to flash (expect), and the clerk slicing one item (action).",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** Name all four, know the defaults, and explain why you don't simply raise the global timeout.",
        },
        { type: "link", href: "https://playwright.dev/docs/test-timeouts#test-timeout", label: "📖 Playwright docs — Test timeout" },
      ],
    },
    {
      id: "pw-network-mocking",
      category: "Playwright",
      question: "How do you mock or intercept network calls in Playwright, and when should you?",
      tags: ["Playwright", "Network"],
      difficulty: "Medium",
      answer: [
        {
          type: "text",
          content:
            "`page.route()` intercepts a request so you can ==fulfil it with fake data, change it, or fail it==. Use it for hard-to-reach states (500 error, empty list, slow response) and to keep UI tests independent of an unstable backend. Keep a few true end-to-end tests with no mocks.",
        },
        {
          type: "list",
          items: [
            "For example, I can't ask the real server to fail on demand, but a mock can.",
            "The risk is that the mock drifts from the real API, so I keep its shape up to date.",
          ],
        },
        {
          type: "code",
          language: "typescript",
          content: `test('shows an error banner when the orders API fails', async ({ page }) => {
  await page.route('**/api/orders', route =>
    route.fulfill({ status: 500, json: { message: 'Server error' } })
  );

  await page.goto('/orders');
  await expect(page.getByRole('alert')).toContainText('Something went wrong');
});

// Wait for a real call instead of sleeping
const responsePromise = page.waitForResponse('**/api/cart');
await page.getByRole('button', { name: 'Add to cart' }).click();
expect((await responsePromise).status()).toBe(200);`,
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** A flight simulator — you practise the engine failure without waiting for a real one.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** `fulfill` / `continue` / `abort`, `waitForResponse`, and the trade-off — mocks are fast but can hide real integration bugs.",
        },
        { type: "link", href: "https://playwright.dev/docs/mock#mock-api-requests", label: "📖 Playwright docs — Mock API requests" },
      ],
    },
    {
      id: "pw-pom-with-fixtures",
      category: "Playwright",
      question: "How do you structure a Playwright framework? How do Page Objects and fixtures work together?",
      tags: ["Playwright", "Framework Design"],
      difficulty: "Medium",
      answer: [
        {
          type: "text",
          content:
            "Put page logic in ==Page Object classes==, then hand them to tests through ==custom fixtures==, so tests never write `new CartPage(page)` themselves. Setup and teardown come for free.",
        },
        {
          type: "list",
          items: [
            "When a button changes, I fix it in one page class, not in fifty tests.",
            "I keep page objects small, one per page or big component.",
          ],
        },
        {
          type: "code",
          language: "typescript",
          content: `// pages/cart.page.ts
export class CartPage {
  constructor(private page: Page) {}
  async add(item: string) {
    await this.page.getByRole('button', { name: 'Add ' + item }).click();
  }
  total() { return this.page.getByTestId('cart-total'); }
}

// fixtures.ts
export const test = base.extend<{ cartPage: CartPage }>({
  cartPage: async ({ page }, use) => {
    await page.goto('/cart');
    await use(new CartPage(page));
  },
});

// cart.spec.ts
test('adds milk', async ({ cartPage }) => {
  await cartPage.add('Milk');
  await expect(cartPage.total()).toHaveText('$3.49');
});`,
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** Trained cashiers are the page objects; the fixture is the manager who opens the register and hands you a ready cashier every shift.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** Locators and actions inside page objects, assertions in tests, and why fixtures beat `beforeEach` for reuse.",
        },
        { type: "link", href: "https://playwright.dev/docs/test-fixtures#without-fixtures", label: "📖 Playwright docs — Page object + fixture" },
      ],
    },
    {
      id: "pw-api-seeding-test-isolation",
      category: "Playwright",
      question: "How do you keep UI tests fast and independent? (API setup, UI verification)",
      tags: ["Playwright", "Test Data"],
      difficulty: "Medium",
      answer: [
        {
          type: "text",
          content:
            "Create the test data through the ==API== (fast and reliable) and use the UI only for the behaviour under test. Every test makes its own data with a unique value, so tests never depend on each other or on run order. Cleanup goes in fixture teardown so it runs even when the test fails.",
        },
        {
          type: "list",
          items: [
            "Logging in and filling a cart by clicking is slow and breaks easily.",
            "If the cart test fails, I want it to mean the cart is broken, not the signup form.",
          ],
        },
        {
          type: "code",
          language: "typescript",
          content: `const test = base.extend<{ order: string }>({
  order: async ({ request }, use) => {
    const id = 'ORD-' + Date.now();
    await request.post('/api/orders', { data: { id, status: 'REFUNDED' } });
    await use(id);                                  // the test runs here
    await request.delete('/api/orders/' + id);      // runs even if the test failed
  },
});

test('customer sees a refunded order', async ({ page, order }) => {
  await page.goto('/orders/' + order);
  await expect(page.getByText('Refunded')).toBeVisible();
});`,
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** To test the returns desk you don't buy and use a product first — you hand the clerk a prepared receipt.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** Unique data per test, no shared state, and teardown that survives failures.",
        },
        { type: "link", href: "https://playwright.dev/docs/api-testing#establishing-preconditions", label: "📖 Playwright docs — API setup for UI tests" },
      ],
    },
    {
      id: "pw-frames-popups-shadow-dom",
      category: "Playwright",
      question: "How do you handle iframes, popups / new tabs and Shadow DOM in Playwright?",
      tags: ["Playwright", "Locators"],
      difficulty: "Medium",
      answer: [
        {
          type: "text",
          content:
            "All three work through locators — no manual `switchTo()` like Selenium. Shadow DOM is pierced automatically, iframes need `frameLocator`, and for popups you ==start listening before the click==.",
        },
        {
          type: "list",
          items: [
            "A payment box is a typical iframe; a “Print receipt” link is a typical new tab.",
            "For a popup, I wait for the `popup` event and then work with it like any other page.",
          ],
        },
        {
          type: "code",
          language: "typescript",
          content: `// iframe
const payment = page.frameLocator('#payment-iframe');
await payment.getByLabel('Name on card').fill('Test User');

// popup / new tab: wait for the event BEFORE clicking
const popupPromise = page.waitForEvent('popup');
await page.getByRole('link', { name: 'Terms' }).click();
const popup = await popupPromise;
await expect(popup).toHaveURL(/terms/);

// Shadow DOM: normal locators just work
await page.getByRole('button', { name: 'Confirm' }).click();`,
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** A pharmacy window inside the store — same building, but you walk to the right counter with `frameLocator`.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** Contrast with Selenium's `switchTo`, and know the promise-before-click pattern for popups.",
        },
        { type: "link", href: "https://playwright.dev/docs/frames#introduction", label: "📖 Playwright docs — Frames" },
      ],
    },
    {
      id: "pw-visual-regression",
      category: "Playwright",
      question: "How does visual regression testing work in Playwright?",
      tags: ["Playwright", "Visual Testing"],
      difficulty: "Medium",
      answer: [
        {
          type: "text",
          content:
            "`toHaveScreenshot()` saves a screenshot on the first run as the ==baseline==; later runs compare against it and fail on pixel differences. Mask or freeze anything that changes (dates, ads, animations).",
        },
        {
          type: "list",
          items: [
            "It catches things normal assertions miss, like overlapping buttons or a broken layout.",
            "When a change is intended, I review the difference and then update the baseline.",
          ],
        },
        {
          type: "code",
          language: "typescript",
          content: `test('home page looks right', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveScreenshot('home.png', {
    mask: [page.getByTestId('promo-banner'), page.getByTestId('clock')],
    maxDiffPixelRatio: 0.01,
    animations: 'disabled',
  });
});`,
        },
        {
          type: "code",
          language: "bash",
          content: `npx playwright test --update-snapshots    # accept an intentional UI change`,
        },
        {
          type: "text",
          content:
            "Generate and compare baselines on the same OS and browser (a Docker image in CI) — fonts render differently across machines.",
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** A spot-the-difference puzzle — same picture before and after, with every change circled for you.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** Baselines, masking, thresholds, and the cross-OS font problem.",
        },
        { type: "link", href: "https://playwright.dev/docs/test-snapshots#generating-screenshots", label: "📖 Playwright docs — Screenshot comparisons" },
      ],
    },
    {
      id: "pw-sharding-ci",
      category: "Playwright",
      question: "How do you run a 500-test Playwright suite quickly in CI?",
      tags: ["Playwright", "CI/CD"],
      difficulty: "Hard",
      answer: [
        {
          type: "text",
          content:
            "Three levers: ==workers== (parallel on one machine), ==sharding== (split across machines) and running only what is needed (tags, changed areas). Keep tests independent so they can run in any order.",
        },
        {
          type: "list",
          items: [
            "Workers are more hands on one machine; shards are more machines.",
            "On every pull request I'd run smoke tests, and the full suite at night or before release.",
          ],
        },
        {
          type: "code",
          language: "typescript",
          content: `export default defineConfig({
  fullyParallel: true,
  workers: process.env.CI ? 4 : undefined,
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile-safari', use: { ...devices['iPhone 13'] } },
  ],
});`,
        },
        {
          type: "code",
          language: "bash",
          content: `npx playwright test --shard=1/4        # machine 1 of 4 (one CI matrix job each)
npx playwright test --grep @smoke       # only tests tagged @smoke
npx playwright merge-reports ./blobs    # combine the shard reports into one`,
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** Opening four checkout lanes instead of one — each lane (shard) serves a quarter of the queue.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** Workers vs shards, `fullyParallel`, merging reports, and why dependent tests break parallelism.",
        },
        { type: "link", href: "https://playwright.dev/docs/test-sharding#sharding-tests-between-multiple-machines", label: "📖 Playwright docs — Sharding" },
      ],
    },
    {
      id: "pw-migrate-from-selenium",
      category: "Playwright",
      question: "How would you migrate a 2,000-test Selenium suite to Playwright?",
      tags: ["Playwright", "Migration"],
      difficulty: "Hard",
      answer: [
        {
          type: "text",
          content: "Don't rewrite everything at once. Run both side by side and move in slices:",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "**Pilot** the 20–30 most flaky or most valuable tests — prove the gain in speed and stability.",
            "Keep the same **Page Object interfaces** so test intent doesn't change; only the driver layer is rewritten.",
            "Write all **new tests** in Playwright; migrate old ones when they are touched or when they flake.",
            "Run both suites in CI until the Selenium coverage is retired; track pass rate and runtime.",
            "Agree conventions (locators, fixtures, naming) and train the team before scaling.",
          ],
        },
        {
          type: "code",
          language: "java",
          content: `// Selenium (Java): explicit wait, then click
wait.until(ExpectedConditions.elementToBeClickable(By.id("pay"))).click();`,
        },
        {
          type: "code",
          language: "typescript",
          content: `// Playwright: the click waits for the button by itself
await page.getByRole('button', { name: 'Pay' }).click();`,
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** Renovating a store while it stays open — one aisle at a time, never closing the whole store.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** A phased plan with measurable outcomes and controlled risk — not \"rewrite everything\".",
        },
        { type: "link", href: "https://www.browserstack.com/guide/selenium-to-playwright-migration#:~:text=Big%20Bang%20vs%20Gradual%20Transition", label: "📖 BrowserStack — Migration strategy" },
      ],
    },
    {
      id: "pw-strict-mode-locators",
      category: "Playwright",
      question: "What is a strict mode violation in Playwright, and how do you write locators that don't break?",
      tags: ["Playwright", "Locators"],
      difficulty: "Medium",
      answer: [
        {
          type: "text",
          content:
            "A locator that matches ==more than one element== throws a strict mode violation when you act on it — Playwright refuses to guess. Make the locator specific: by role and name, by test id, scoped inside a container, or filtered.",
        },
        {
          type: "list",
          items: [
            "It's actually helpful: it stops the test from clicking the wrong “Add” button.",
            "Adding `first()` just to silence the error is a shortcut I avoid.",
          ],
        },
        {
          type: "code",
          language: "typescript",
          content: `// Error: strict mode violation — 3 'Add' buttons match
await page.getByRole('button', { name: 'Add' }).click();

// Scope it to the right row
const row = page.getByRole('listitem').filter({ hasText: 'Milk' });
await row.getByRole('button', { name: 'Add' }).click();

// Last resort: pick by position
await page.getByRole('button', { name: 'Add' }).first().click();`,
        },
        {
          type: "text",
          content:
            "Preferred order: `getByRole` → `getByLabel` / `getByText` → `getByTestId` → CSS. Avoid long XPath and `nth` chains — they break when the layout changes.",
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** Asking for \"the milk\" in a store with ten milks — Playwright asks which one instead of grabbing any.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** Role-based locators first, scoping with `filter`, and why `first()` / `nth()` is a smell.",
        },
        { type: "link", href: "https://playwright.dev/docs/locators#strictness", label: "📖 Playwright docs — Strictness" },
      ],
    },
    {
      id: "pw-multi-role-auth-setup",
      category: "Playwright",
      question: "How do you test as different user roles (customer, associate, admin) without logging in for every test?",
      tags: ["Playwright", "Authentication"],
      difficulty: "Hard",
      answer: [
        {
          type: "text",
          content:
            "Log in once per role in a ==setup project==, save each session to a `storageState` file, and let the test projects reuse it. Tests start already signed in.",
        },
        {
          type: "list",
          items: [
            "It saves a lot of time: hundreds of tests don't each repeat the login screen.",
            "I still keep one or two tests that log in through the screen, so login itself is covered.",
          ],
        },
        {
          type: "code",
          language: "typescript",
          content: `// auth.setup.ts
import { test as setup } from '@playwright/test';

setup('log in as associate', async ({ page }) => {
  await page.goto('/login');
  await page.getByLabel('Email').fill(process.env.ASSOCIATE_EMAIL!);
  await page.getByLabel('Password').fill(process.env.ASSOCIATE_PASSWORD!);
  await page.getByRole('button', { name: 'Sign in' }).click();
  await page.context().storageState({ path: '.auth/associate.json' });
});

// playwright.config.ts
projects: [
  { name: 'setup', testMatch: /.*\\.setup\\.ts/ },
  {
    name: 'associate-tests',
    dependencies: ['setup'],
    use: { storageState: '.auth/associate.json' },
  },
],

// one test as a different role
test.use({ storageState: '.auth/admin.json' });`,
        },
        {
          type: "text",
          content:
            "Credentials come from environment variables, and `.auth/` goes in `.gitignore` — the saved file is a live session.",
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** A staff badge swiped once at the door — you don't swipe it again at every aisle.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** Setup project with `dependencies`, one state file per role, secrets in env vars, and API login as a faster alternative.",
        },
        { type: "link", href: "https://playwright.dev/docs/auth#multiple-signed-in-roles", label: "📖 Playwright docs — Multiple roles" },
      ],
    },
    {
      id: "pw-debug-failing-test",
      category: "Playwright",
      question: "How do you debug a failing Playwright test locally?",
      tags: ["Playwright", "Debugging"],
      difficulty: "Medium",
      answer: [
        {
          type: "list",
          items: [
            "**UI Mode** — `npx playwright test --ui`: watch, time-travel and re-run tests with a live DOM.",
            "**Inspector** — `npx playwright test --debug`: step through one action at a time.",
            "**Pause** — `await page.pause()`: stop on a chosen line and try locators.",
            "**Codegen** — `npx playwright codegen <url>`: record actions and get locator ideas.",
            "**Trace Viewer** — `npx playwright show-trace trace.zip`: replay a CI failure with DOM, network and console.",
          ],
        },
        {
          type: "code",
          language: "typescript",
          content: `test('checkout', async ({ page }) => {
  await page.goto('/cart');
  await page.pause();     // opens the Inspector here; try locators in the picker
});`,
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** Replaying the security-camera footage (trace) instead of guessing what happened.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** A real toolkit — UI mode and trace viewer first — not just `console.log` and screenshots.",
        },
        { type: "link", href: "https://playwright.dev/docs/debug#playwright-inspector", label: "📖 Playwright docs — Debugger & Inspector" },
      ],
    },
    {
      id: "pw-annotations-tags-steps",
      category: "Playwright",
      question: "How do you organise tests with tags, `fixme` / `skip` and `test.step`?",
      tags: ["Playwright", "Test Organisation"],
      difficulty: "Medium",
      answer: [
        {
          type: "text",
          content:
            "Tag tests so you can run subsets (`@smoke`, `@regression`), mark known problems instead of deleting tests, and use `test.step` so the report reads like a story.",
        },
        {
          type: "list",
          items: [
            "I use `skip` when a test doesn't apply, and `fixme` when it's broken and needs work.",
            "A skipped test should carry a reason and a ticket number, or it gets forgotten.",
          ],
        },
        {
          type: "code",
          language: "typescript",
          content: `test('guest can check out', { tag: '@smoke' }, async ({ page }) => {
  await test.step('Add item to cart', async () => {
    await page.goto('/milk');
    await page.getByRole('button', { name: 'Add to cart' }).click();
  });

  await test.step('Pay as guest', async () => {
    await page.getByRole('link', { name: 'Checkout' }).click();
    await expect(page.getByText('Order confirmed')).toBeVisible();
  });
});

test.fixme('coupon stacking', async () => { /* bug JIRA-123 */ });

test('wallet pay', async ({ browserName }) => {
  test.skip(browserName === 'webkit', 'Known WebKit bug');
});`,
        },
        {
          type: "code",
          language: "bash",
          content: `npx playwright test --grep @smoke            # only smoke tests
npx playwright test --grep-invert @slow       # everything except slow ones`,
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** Labelled shelves — you can send someone to just the frozen aisle instead of the whole store.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** Tags for smoke / regression runs, `fixme` with a ticket number, and readable reports.",
        },
        { type: "link", href: "https://playwright.dev/docs/test-annotations#tag-tests", label: "📖 Playwright docs — Tag tests" },
      ],
    },
    {
      id: "pw-serial-vs-parallel-hooks",
      category: "Playwright",
      question: "How do hooks and test isolation work in Playwright? When is `serial` mode acceptable?",
      tags: ["Playwright", "Test Isolation"],
      difficulty: "Hard",
      answer: [
        {
          type: "text",
          content:
            "Every test gets a fresh browser context, so tests are ==isolated by default== and can run in parallel. `beforeEach` runs before every test; `beforeAll` runs once per worker, not once overall. Tests that depend on each other are a smell — the better fix is for each test to create its own data.",
        },
        {
          type: "list",
          items: [
            "In simple words, every test should be able to run alone and in any order.",
            "I use `beforeEach` for steps like opening the page, and keep shared data out of it.",
          ],
        },
        {
          type: "code",
          language: "typescript",
          content: `test.describe('order lifecycle', () => {
  test.describe.configure({ mode: 'serial' });   // run in order, stop on first failure

  let orderId: string;

  test('place order', async ({ request }) => {
    const res = await request.post('/api/orders', { data: { sku: 'MILK-1' } });
    orderId = (await res.json()).id;
  });

  test('cancel order', async ({ request }) => {
    const res = await request.post('/api/orders/' + orderId + '/cancel');
    expect(res.ok()).toBeTruthy();
  });
});`,
        },
        {
          type: "text",
          content:
            "Use `serial` only for a genuine multi-step flow — one failure skips the rest, and the group can't be spread across workers.",
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** Parallel tests are separate cashiers with separate drawers; serial tests are an assembly line — if one station stops, everything after it waits.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** Isolation per test, `beforeAll` per worker, and a reason for every `serial` block.",
        },
        { type: "link", href: "https://playwright.dev/docs/test-retries#serial-mode", label: "📖 Playwright docs — Serial mode" },
      ],
    },
    {
      id: "pw-file-upload-download",
      category: "Playwright",
      question: "How do you test file upload and download in Playwright?",
      tags: ["Playwright", "Files"],
      difficulty: "Medium",
      answer: [
        {
          type: "text",
          content:
            "Upload by ==setting the files directly== on the input — no operating-system dialog. For a download, start waiting for the event before the click, then check the file's content, not just that it arrived.",
        },
        {
          type: "list",
          items: [
            "For upload I can point to a small sample file kept with the tests.",
            "I also try the bad cases, like a wrong file type or a file that's too big.",
          ],
        },
        {
          type: "code",
          language: "typescript",
          content: `// Upload
await page.getByLabel('Upload receipt').setInputFiles('fixtures/receipt.pdf');
await expect(page.getByText('receipt.pdf')).toBeVisible();

// Download: wait for the event BEFORE the click
const downloadPromise = page.waitForEvent('download');
await page.getByRole('button', { name: 'Export CSV' }).click();
const download = await downloadPromise;

expect(download.suggestedFilename()).toBe('orders.csv');
await download.saveAs('downloads/orders.csv');

// Check the content
const csv = fs.readFileSync('downloads/orders.csv', 'utf8');
expect(csv).toContain('order_id,status');`,
        },
        {
          type: "text",
          content:
            "If a button opens a file chooser, use `page.waitForEvent('filechooser')` the same way.",
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** Handing a document across the counter instead of walking through the whole \"Open file\" dialog.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** `setInputFiles`, promise-before-click for downloads, and validating the file content.",
        },
        { type: "link", href: "https://playwright.dev/docs/input#upload-files", label: "📖 Playwright docs — Upload files" },
      ],
    },
    {
      id: "pw-emulation-geolocation-locale",
      category: "Playwright",
      question: "How do you test location, language, time zone, device and time-based features (a store locator, a session timeout)?",
      tags: ["Playwright", "Emulation"],
      difficulty: "Medium",
      answer: [
        {
          type: "text",
          content:
            "Set them as ==context options== — Playwright fakes the browser's environment, so one machine can pretend to be a phone in another city. For time-based features, `page.clock` fast-forwards instead of waiting.",
        },
        {
          type: "list",
          items: [
            "For a store locator, I set a city and check that the nearest store shows first.",
            "Emulation is great for daily runs, but I still check key flows on a real phone.",
          ],
        },
        {
          type: "code",
          language: "typescript",
          content: `test.use({
  ...devices['iPhone 13'],
  geolocation: { latitude: 39.1031, longitude: -84.512 },   // Cincinnati
  permissions: ['geolocation'],
  locale: 'es-US',
  timezoneId: 'America/New_York',
  colorScheme: 'dark',
});

test('shows the nearest store', async ({ page }) => {
  await page.goto('/store-locator');
  await expect(page.getByTestId('nearest-store')).toContainText('Cincinnati');
});`,
        },
        {
          type: "code",
          language: "typescript",
          content: `await page.clock.install();
await page.goto('/cart');
await page.clock.fastForward('30:00');                       // skip 30 minutes
await expect(page.getByText('Session expired')).toBeVisible();`,
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** A film set — you change the backdrop and the clock on the wall while the actors (your test) stay the same.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** Context options for geolocation and permissions, device profiles, and `page.clock` instead of real waiting.",
        },
        { type: "link", href: "https://playwright.dev/docs/emulation#geolocation", label: "📖 Playwright docs — Geolocation" },
      ],
    },
    {
      id: "pw-accessibility-axe",
      category: "Playwright",
      question: "How do you add accessibility testing to Playwright?",
      tags: ["Playwright", "Accessibility"],
      difficulty: "Medium",
      answer: [
        {
          type: "text",
          content:
            "Use `@axe-core/playwright` to scan a page for WCAG violations inside the normal test run. Automated scans catch common issues (contrast, missing labels, bad ARIA) but ==not everything== — pair them with keyboard checks and manual review.",
        },
        {
          type: "list",
          items: [
            "I start with the important pages: home, search, cart and checkout.",
            "If there are many old issues, I record them and stop any new ones getting in.",
          ],
        },
        {
          type: "code",
          language: "typescript",
          content: `import AxeBuilder from '@axe-core/playwright';

test('home page has no accessibility violations', async ({ page }) => {
  await page.goto('/');

  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa'])
    .exclude('#third-party-chat')            // not our code
    .analyze();

  expect(results.violations).toEqual([]);
});

// Keyboard check: first Tab lands on the skip link
await page.keyboard.press('Tab');
await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();`,
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** A store inspector with a checklist (axe) catches a missing ramp or sign — but can't tell whether the staff are actually helpful.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** axe scans in CI, scoped to WCAG levels, plus keyboard navigation tests.",
        },
        { type: "link", href: "https://playwright.dev/docs/accessibility-testing#scanning-an-entire-page", label: "📖 Playwright docs — Scan a page with axe" },
      ],
    },
    {
      id: "pw-github-actions-ci",
      category: "Playwright",
      question: "How do you run Playwright in CI (GitHub Actions) and keep the reports?",
      tags: ["Playwright", "CI/CD"],
      difficulty: "Medium",
      answer: [
        {
          type: "text",
          content:
            "Use the official Playwright Docker image (browsers and system libraries preinstalled), run the tests, and ==upload the report as an artifact even when tests fail==. Keep traces and screenshots of failures.",
        },
        {
          type: "list",
          items: [
            "Tests run on every pull request, so problems show up before merging.",
            "When something fails, the report and trace mean nobody has to guess.",
          ],
        },
        {
          type: "code",
          language: "yaml",
          content: `jobs:
  e2e:
    runs-on: ubuntu-latest
    container: mcr.microsoft.com/playwright:v1.50.0-noble   # match your @playwright/test version
    steps:
      - uses: actions/checkout@v4
      - run: npm ci
      - run: npx playwright test
      - uses: actions/upload-artifact@v4
        if: always()                    # keep the report when tests fail
        with:
          name: playwright-report
          path: playwright-report/`,
        },
        {
          type: "code",
          language: "typescript",
          content: `reporter: process.env.CI
  ? [['github'], ['html', { open: 'never' }], ['junit', { outputFile: 'results.xml' }]]
  : 'list',`,
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** The security desk's logbook — saved every night, whether or not something went wrong.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** Docker image or `npx playwright install --with-deps`, reporters (HTML, JUnit, blob for shards), `if: always()` on the upload, and secrets from CI settings.",
        },
        { type: "link", href: "https://playwright.dev/docs/ci#github-actions", label: "📖 Playwright docs — GitHub Actions" },
      ],
    },
    {
      id: "pw-expect-poll-topass",
      category: "Playwright",
      question: "How do you wait for something that happens in the background, like an order status that changes after a few seconds?",
      tags: ["Playwright", "Async"],
      difficulty: "Hard",
      answer: [
        {
          type: "text",
          content:
            "`expect.poll()` repeatedly runs your function — often an API call — until the value matches or the timeout hits. `expect(async () => {...}).toPass()` retries a whole block, UI steps included. Both replace fixed sleeps.",
        },
        {
          type: "list",
          items: [
            "An order moving from “received” to “packed” is a good example.",
            "A fixed sleep is either too short and flaky, or too long and slow.",
          ],
        },
        {
          type: "code",
          language: "typescript",
          content: `// Poll the API until the order is packed
await expect
  .poll(
    async () => {
      const res = await request.get('/api/orders/' + orderId);
      return (await res.json()).status;
    },
    { timeout: 30_000, intervals: [1_000, 2_000, 5_000] }
  )
  .toBe('PACKED');

// Retry a whole block (reload + check) until it passes
await expect(async () => {
  await page.reload();
  await expect(page.getByText('Packed')).toBeVisible({ timeout: 2_000 });
}).toPass({ timeout: 30_000 });`,
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** Checking the pickup board every few seconds until your order number shows — not standing there for exactly two minutes.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** Polling instead of fixed waits, sensible intervals, and a timeout so a stuck job fails with a clear message.",
        },
        { type: "link", href: "https://playwright.dev/docs/test-assertions#expectpoll", label: "📖 Playwright docs — expect.poll" },
      ],
    },
    {
      id: "pw-click-does-nothing",
      category: "Playwright",
      question: "Scenario: your test clicks “Place Order”, no error is thrown, but sometimes nothing happens. What do you do?",
      tags: ["Playwright", "Flaky Tests", "Scenario"],
      difficulty: "Hard",
      answer: [
        {
          type: "text",
          content:
            "Playwright already waits for the button to be visible, stable, enabled and not covered. So the usual cause is that the page ==isn't ready to react yet== — the button is drawn before its JavaScript is attached. Don't add `force: true` or a sleep; wait for the effect of the click.",
        },
        {
          type: "list",
          items: [
            "First I'd run it many times to see how often it really happens.",
            "What I care about is that the order was created, not that the click happened.",
          ],
        },
        {
          type: "code",
          language: "typescript",
          content: `// Wrong: force skips the checks and hides the real problem
// await page.getByRole('button', { name: 'Place order' }).click({ force: true });

// Right: start listening, click, then prove it worked
const orderResponse = page.waitForResponse(
  r => r.url().includes('/api/orders') && r.request().method() === 'POST',
);
await page.getByRole('button', { name: 'Place order' }).click();
expect((await orderResponse).ok()).toBeTruthy();
await expect(page.getByRole('heading', { name: 'Order confirmed' })).toBeVisible();`,
        },
        {
          type: "text",
          content:
            "Check the ==trace==: was the request ever sent? If not, report it — a real shopper clicking fast hits the same bug. The app should keep the button disabled until it is ready.",
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** Pressing a self-checkout button while the screen is still loading — the button is drawn, but nothing is listening.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** Know the actionability checks, avoid `force: true`, verify the outcome. **Likely follow-up:** “Why not retry the click?” A retry can place two orders.",
        },
        { type: "link", href: "https://playwright.dev/docs/navigations#hydration", label: "📖 Playwright docs — Hydration" },
      ],
    },
    {
      id: "pw-random-promo-popup",
      category: "Playwright",
      question: "Scenario: a “Join our rewards” popup appears at random and breaks a different test each run. How do you handle it?",
      tags: ["Playwright", "Popups", "Scenario"],
      difficulty: "Medium",
      answer: [
        {
          type: "text",
          content:
            "Don't sprinkle `if (await popup.isVisible())` everywhere — it can appear at any moment. Register a ==locator handler== once: Playwright runs it whenever the popup is in the way of an action or assertion.",
        },
        {
          type: "list",
          items: [
            "These popups often come from marketing tools, so I'd ask who controls them.",
            "I close it the way a user would, and don't hide it with CSS tricks.",
          ],
        },
        {
          type: "code",
          language: "typescript",
          content: `// In a fixture or beforeEach
await page.addLocatorHandler(
  page.getByRole('dialog', { name: 'Join our rewards' }),
  async dialog => {
    await dialog.getByRole('button', { name: 'No thanks' }).click();
  },
);

// The test itself stays clean
await page.getByRole('link', { name: 'Checkout' }).click();`,
        },
        {
          type: "text",
          content:
            "Even better, ask the team for a ==flag or cookie== that turns the popup off in test environments.",
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** A greeter who moves the free-sample cart out of the aisle whenever it rolls in, so shoppers never stop.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** `addLocatorHandler` for unpredictable overlays, a flag for predictable ones. **Likely follow-up:** “Then who tests the popup?” One dedicated test without the handler.",
        },
        { type: "link", href: "https://playwright.dev/docs/api/class-page#page-add-locator-handler", label: "📖 Playwright docs — addLocatorHandler" },
      ],
    },
    {
      id: "pw-dynamic-order-table",
      category: "Playwright",
      question: "Scenario: verify order #10452 shows “Shipped” in a table where the rows move around on every load.",
      tags: ["Playwright", "Locators", "Scenario"],
      difficulty: "Medium",
      answer: [
        {
          type: "text",
          content:
            "Never use the row number such as `nth(3)`. ==Find the row by its content==, then look only inside that row. Sorting and new orders can no longer break the test.",
        },
        {
          type: "list",
          items: [
            "I think like a user: find my order number, then read its status.",
            "It's best when the test creates that order itself, so the data is always there.",
          ],
        },
        {
          type: "code",
          language: "typescript",
          content: `const row = page.getByRole('row').filter({
  has: page.getByRole('cell', { name: '10452', exact: true }),
});

await expect(row).toHaveCount(1);
await expect(row.getByRole('cell', { name: 'Shipped' })).toBeVisible();
await row.getByRole('button', { name: 'Track' }).click();`,
        },
        {
          type: "text",
          content:
            "If the order may be on page 2, use the UI's search or filter first, or create the order by API so you control what is there.",
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** Finding a parcel by the tracking number on its label, not by “third box from the left”.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** Role and filter locators, no positions, controlled data. **Likely follow-up:** “Is the whole column sorted?” Assert the row count, then compare the cell texts with a sorted copy.",
        },
        { type: "link", href: "https://playwright.dev/docs/locators#filter-by-childdescendant", label: "📖 Playwright docs — Filter by child" },
      ],
    },
    {
      id: "pw-autocomplete-typeahead",
      category: "Playwright",
      question: "Scenario: the search box suggests products as you type, and your test sometimes picks the wrong one. Why?",
      tags: ["Playwright", "Interactions", "Scenario"],
      difficulty: "Medium",
      answer: [
        {
          type: "text",
          content:
            "The test clicks ==before the new suggestions arrive==. Wait for the exact suggestion by name, not the first item. If the box only reacts to real key presses, use `pressSequentially` instead of `fill`.",
        },
        {
          type: "list",
          items: [
            "It passes on my fast laptop and fails in CI because the suggestions come back slower there.",
            "I'd check the trace to see which list was on screen at the moment of the click.",
          ],
        },
        {
          type: "code",
          language: "typescript",
          content: `const search = page.getByRole('combobox', { name: 'Search products' });
await search.pressSequentially('oat mil', { delay: 100 });

// Wrong: may click a stale suggestion from earlier letters
// await page.getByRole('option').first().click();

// Right: wait for the exact suggestion
await page.getByRole('option', { name: 'Oat milk 1L' }).click();
await expect(page).toHaveURL(/oat-milk/);`,
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** Grabbing the first bag on the pickup shelf instead of checking your name on it.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** Assert on the specific option; key-by-key typing only when key events matter. **Likely follow-up:** “Test ‘no results’ or a slow API?” Mock the suggestion request.",
        },
        { type: "link", href: "https://playwright.dev/docs/input#type-characters", label: "📖 Playwright docs — Type characters" },
      ],
    },
    {
      id: "pw-double-submit-order",
      category: "Playwright",
      question: "Scenario: a shopper double-clicks “Pay” and is charged twice. How would you write a test that catches this?",
      tags: ["Playwright", "Network", "Scenario"],
      difficulty: "Hard",
      answer: [
        {
          type: "text",
          content:
            "Test the ==effect, not the button==: count the payment requests the browser sends, and make the first response slow so a second click has a chance to get through.",
        },
        {
          type: "list",
          items: [
            "This is a high-priority test, because it's real money and customer trust.",
            "I'd also try the back button and a page refresh during payment.",
          ],
        },
        {
          type: "code",
          language: "typescript",
          content: `let payments = 0;
await page.route('**/api/payments', async route => {
  payments++;
  await new Promise(done => setTimeout(done, 1000));   // slow on purpose
  await route.fulfill({ status: 201, json: { id: 'A1' } });
});

await page.getByRole('button', { name: 'Pay' }).dblclick();
await expect(page.getByRole('heading', { name: 'Order confirmed' })).toBeVisible();
expect(payments).toBe(1);`,
        },
        {
          type: "text",
          content:
            "A disabled button is only half the fix. The server must reject duplicates with an ==idempotency key== — add an API test that sends the same key twice.",
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** A card swiped twice: the terminal must refuse the second charge, not hope the cashier notices.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** Count requests, simulate slowness, test both UI and API. **Likely follow-up:** “Which layer owns the fix?” Both, but the server is the real guard.",
        },
        { type: "link", href: "https://playwright.dev/docs/network#handle-requests", label: "📖 Playwright docs — Handle requests" },
      ],
    },
    {
      id: "pw-session-timeout-clock",
      category: "Playwright",
      question: "Scenario: the app warns at 14 minutes idle and logs you out at 15. How do you test it without waiting?",
      tags: ["Playwright", "Clock", "Scenario"],
      difficulty: "Medium",
      answer: [
        {
          type: "text",
          content:
            "Use the ==Clock API==: install a fake clock before the page loads, then jump forward in time. The test runs in seconds.",
        },
        {
          type: "list",
          items: [
            "Nobody wants a test that sits for 15 minutes, so controlling time is the answer.",
            "I'd also check that activity, like a click, resets the idle timer.",
          ],
        },
        {
          type: "code",
          language: "typescript",
          content: `await page.clock.install();
await page.goto('/account');

await page.clock.fastForward('14:00');
await expect(page.getByText('You will be signed out soon')).toBeVisible();

await page.clock.fastForward('01:00');
await expect(page).toHaveURL(/login/);`,
        },
        {
          type: "text",
          content:
            "`fastForward` jumps, like reopening a closed laptop; use `runFor` when every timer tick matters. The fake clock does ==not move the server's time== — test server expiry with a short-timeout setting or an expired token.",
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** Turning the store clock forward to check the closing-time announcement, instead of waiting for closing.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** `page.clock`, installed before load, client vs server timeout. **Likely follow-up:** “A ‘Stay signed in’ button?” Click it at the warning, jump again, assert you are still in.",
        },
        { type: "link", href: "https://playwright.dev/docs/clock#test-inactivity-monitoring", label: "📖 Playwright docs — Inactivity testing" },
      ],
    },
    {
      id: "pw-third-party-payment",
      category: "Playwright",
      question: "Scenario: checkout uses a third-party payment form in an iframe. How do you test it without real cards or flaky runs?",
      tags: ["Playwright", "Third Party", "Scenario"],
      difficulty: "Hard",
      answer: [
        {
          type: "text",
          content:
            "Split it in two. Most tests ==mock the payment call your app controls==, so they are fast and can force declines and timeouts. A few smoke tests use the provider's ==sandbox with its test cards==.",
        },
        {
          type: "list",
          items: [
            "We test our handling of the provider, not the provider itself.",
            "The cases I care about are success, decline, timeout and the user closing the window.",
          ],
        },
        {
          type: "code",
          language: "typescript",
          content: `// 1. Most tests: force a decline at your own API
await page.route('**/api/payments', route =>
  route.fulfill({ status: 402, json: { error: 'card_declined' } }),
);
await page.getByRole('button', { name: 'Pay' }).click();
await expect(page.getByRole('alert')).toContainText('declined');

// 2. A few smoke tests: the real sandbox iframe + test card
const frame = page.frameLocator('iframe[title="Secure payment"]');
await frame.getByLabel('Card number').fill('4242 4242 4242 4242');`,
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** A fire drill uses the real exits, but no real fire.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** No third-party dependency in the main suite; sandbox only, never live cards or keys. **Likely follow-up:** “Is your mock still true?” Contract tests or a nightly sandbox run.",
        },
        { type: "link", href: "https://playwright.dev/docs/best-practices#avoid-testing-third-party-dependencies", label: "📖 Playwright docs — Third parties" },
      ],
    },
    {
      id: "pw-data-driven-parameterize",
      category: "Playwright",
      question: "Scenario: checkout must pass for card, gift card and cash. How do you avoid three copy-pasted tests?",
      tags: ["Playwright", "Data Driven", "Scenario"],
      difficulty: "Easy",
      answer: [
        {
          type: "text",
          content:
            "Keep one test body and ==loop over a data table==. Each row becomes its own test with its own name, so a failure says which payment type broke.",
        },
        {
          type: "list",
          items: [
            "Adding a new payment type then means adding one line of data.",
            "I keep the data readable, so a non-developer can follow what is covered.",
          ],
        },
        {
          type: "code",
          language: "typescript",
          content: `const payments = [
  { type: 'Card',      message: 'Paid by card' },
  { type: 'Gift card', message: 'Gift card applied' },
  { type: 'Cash',      message: 'Pay at pickup' },
];

for (const pay of payments) {
  test('checkout with ' + pay.type, async ({ page }) => {
    await page.goto('/checkout');
    await page.getByLabel(pay.type, { exact: true }).check();
    await page.getByRole('button', { name: 'Place order' }).click();
    await expect(page.getByText(pay.message)).toBeVisible();
  });
}`,
        },
        {
          type: "text",
          content:
            "Loop ==outside== `test()`, not inside it: one test with a loop stops at the first failure and hides the rest. Bigger data can come from a JSON or CSV file.",
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** One checklist used at three registers, not three checklists copied by hand.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** Unique titles, data separate from steps, independent runs. **Likely follow-up:** “One type needs extra steps?” If the flow really differs, write its own test instead of adding `if`s.",
        },
        { type: "link", href: "https://playwright.dev/docs/test-parameterize#parameterized-tests", label: "📖 Playwright docs — Parameterized tests" },
      ],
    },
    {
      id: "pw-release-day-failures",
      category: "Playwright",
      question: "Scenario: release is in one hour and 30 tests just failed in CI. Walk me through what you do.",
      tags: ["Playwright", "CI", "Scenario"],
      difficulty: "Hard",
      answer: [
        {
          type: "text",
          content:
            "==Triage before fixing==. 30 failures usually have 2–3 causes. For each group decide: product bug, test problem, or environment.",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "**Find the common factor** — same page, API or error? Open one trace per group.",
            "**Check the environment** — new deployment, a service down, expired test data?",
            "**Rerun only what failed** to separate real failures from flaky ones.",
            "**Report real bugs now**, with the trace, so the release owner can decide.",
            "**Quarantine known test problems** with a tag and a ticket — never delete or silently skip.",
          ],
        },
        {
          type: "code",
          language: "bash",
          content: `npx playwright test --last-failed               # rerun only the failures
npx playwright show-report                      # group by error, open traces
npx playwright test --grep-invert @quarantine   # run without known bad tests`,
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** All the registers go down at once: you check the network cable before repairing each register.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** A calm order of steps, clear communication, and a release decision based on your evidence. **Likely follow-up:** “Afterwards?” Fix the root cause and empty the quarantine list.",
        },
        { type: "link", href: "https://playwright.dev/docs/trace-viewer#tracing-on-ci", label: "📖 Playwright docs — Tracing on CI" },
      ],
    },
    {
      id: "pw-test-environments-secrets",
      category: "Playwright",
      question: "Scenario: one suite must run on dev, QA and staging with different URLs and logins. How, with no secrets in git?",
      tags: ["Playwright", "Configuration", "Scenario"],
      difficulty: "Medium",
      answer: [
        {
          type: "text",
          content:
            "Keep the ==tests environment-free==. The URL and logins come from environment variables, the config reads them, and CI injects the secrets.",
        },
        {
          type: "list",
          items: [
            "The same test code runs everywhere; only the settings change.",
            "If a password ever lands in git, I'd change it, not just delete the line.",
          ],
        },
        {
          type: "code",
          language: "typescript",
          content: `// playwright.config.ts
export default defineConfig({
  use: { baseURL: process.env.BASE_URL ?? 'http://localhost:3000' },
});

// test: relative paths only
await page.goto('/login');
await page.getByLabel('Email').fill(process.env.E2E_USER!);
await page.getByLabel('Password').fill(process.env.E2E_PASSWORD!);`,
        },
        {
          type: "code",
          language: "bash",
          content: `BASE_URL=https://qa.example.com npx playwright test
BASE_URL=https://staging.example.com npx playwright test --grep @smoke`,
        },
        {
          type: "text",
          content:
            "Local values go in a `.env` file that is ==git-ignored==; commit a `.env.example` with names only. Remember that traces record what was typed, so limit who can open them.",
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** One training script for every store; only the address and the door code change.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** `baseURL`, env variables or projects, a CI secret store. **Likely follow-up:** “What runs on production?” Only safe, read-only smoke tests.",
        },
        { type: "link", href: "https://playwright.dev/docs/test-parameterize#env-files", label: "📖 Playwright docs — Env files" },
      ],
    },
    {
      id: "what-is-selenium",
      category: "Selenium",
      question: "What is Selenium?",
      tags: ["Selenium", "Fundamentals"],
      difficulty: "Easy",
      answer: [
        {
          type: "callout",
          variant: "info",
          content:
            "**Selenium** is an open-source automation tool used to automate web browsers.",
        },
        {
          type: "text",
          content:
            "It supports multiple browsers (==Chrome, Firefox, Edge, Safari==) and multiple programming languages such as **Java, Python, C#, and JavaScript**.",
        },
        { type: "heading", content: "It is mainly used for" },
        {
          type: "flow",
          title: "Core testing uses",
          nodes: [
            { label: "Functional Testing", sub: "Validate application behavior", tone: "ember" },
            { label: "Regression Testing", sub: "Protect existing functionality", tone: "mint" },
            { label: "Cross-Browser Testing", sub: "Check browser compatibility", tone: "sky" },
          ],
        },
      ],
    },
    {
      id: "selenium-components",
      category: "Selenium",
      question: "What are the components of Selenium?",
      tags: ["Selenium", "Components"],
      difficulty: "Easy",
      answer: [
        {
          type: "table",
          headers: ["Component", "Purpose"],
          rows: [
            ["**Selenium IDE**", "Record and playback."],
            ["**Selenium WebDriver**", "Browser automation API."],
            ["**Selenium Grid**", "Parallel and distributed execution."],
          ],
        },
        {
          type: "callout",
          variant: "warn",
          content: "**Selenium RC is obsolete.**",
        },
      ],
    },
    {
      id: "selenium-page-object-model",
      category: "Selenium",
      question: "What is Page Object Model (POM)?",
      tags: ["Selenium", "Design Pattern", "POM"],
      difficulty: "Medium",
      answer: [
        {
          type: "text",
          content: "**POM** is a design pattern where:",
        },
        {
          type: "flow",
          title: "Separation of responsibilities",
          nodes: [
            {
              label: "Page Locators",
              sub: "Page Locators are stored separately.",
              tone: "sky",
            },
            {
              label: "Page Classes",
              sub: "Business methods are written inside page classes.",
              tone: "mint",
            },
            {
              label: "Test Scripts",
              sub: "Test scripts only call those methods.",
              tone: "ember",
            },
          ],
        },
      ],
    },
    {
      id: "selenium-dynamic-elements",
      category: "Selenium",
      question: "How do you handle dynamic elements?",
      tags: ["Selenium", "Dynamic Elements"],
      difficulty: "Medium",
      answer: [
        { type: "heading", content: "Common approaches" },
        {
          type: "flow",
          title: "A reliable dynamic-element strategy",
          nodes: [
            { label: "Relative XPath", sub: "Locate by stable relationships", tone: "ember" },
            { label: "CSS Selectors", sub: "Target stable attributes", tone: "sky" },
            { label: "Explicit Waits", sub: "Synchronize before interaction", tone: "mint" },
          ],
        },
      ],
    },
    {
      id: "selenium-alerts-frames-windows",
      category: "Selenium",
      question: "How do you handle alerts, frames, and windows?",
      tags: ["Selenium", "Browser Context"],
      difficulty: "Medium",
      answer: [
        { type: "heading", content: "Alert" },
        {
          type: "code",
          language: "java",
          content: "driver.switchTo().alert().accept();",
        },
        { type: "heading", content: "Frame" },
        {
          type: "code",
          language: "java",
          content: 'driver.switchTo().frame("frameName");',
        },
        { type: "heading", content: "Window" },
        {
          type: "code",
          language: "java",
          content: "driver.getWindowHandles();\ndriver.switchTo().window(windowID);",
        },
        { type: "heading", content: "Easy way to remember" },
        {
          type: "table",
          headers: ["Target", "Meaning"],
          rows: [
            ["**Alert**", "Pop-up"],
            ["**Frame**", "Inside the page"],
            ["**Window**", "New browser tab/window"],
          ],
        },
      ],
    },
    {
      id: "what-is-selenium-grid",
      category: "Selenium",
      question: "What is Selenium Grid?",
      tags: ["Selenium", "Grid", "Parallel Testing"],
      difficulty: "Easy",
      answer: [
        {
          type: "callout",
          variant: "info",
          content: "**Selenium Grid** allows tests to run:",
        },
        {
          type: "flow",
          title: "Distributed execution",
          nodes: [
            { label: "Multiple browsers", tone: "sky" },
            { label: "Multiple operating systems", tone: "mint" },
            { label: "Multiple machines", tone: "ember" },
            { label: "In parallel", tone: "gold" },
          ],
        },
      ],
    },
    {
      id: "selenium-locator-strategies",
      category: "Selenium",
      question: "What locator strategies does Selenium support?",
      tags: ["Selenium", "Locators"],
      difficulty: "Easy",
      answer: [
        { type: "text", content: "Selenium supports:" },
        {
          type: "table",
          headers: ["Locator strategy", "Note"],
          rows: [
            ["**id**", "==Fastest & preferred=="],
            ["**className**", "Locate using the element class name"],
            ["**linkText**", "Locate using visible link text"],
            ["**CSS Selector**", "Flexible CSS-based selection"],
            ["**XPath**", "Flexible path-based selection"],
          ],
        },
      ],
    },
    {
      id: "xpath-vs-css-selector",
      category: "Selenium",
      question: "XPath vs CSS Selector",
      tags: ["Selenium", "Locators", "Comparison"],
      difficulty: "Medium",
      answer: [
        {
          type: "table",
          headers: ["XPath", "CSS Selector"],
          rows: [
            ["More flexible", "Faster"],
            ["Can move both up & down DOM", "Moves downward only"],
            ["Supports text matching", "No direct text matching"],
            ["Slightly slower", "Slightly faster"],
          ],
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**When to use:** CSS for simple locators. XPath for complex or dynamic elements.",
        },
      ],
    },
    {
      id: "selenium-actions",
      category: "Selenium",
      question: "What are Actions in Selenium?",
      tags: ["Selenium", "Actions", "Interactions"],
      difficulty: "Easy",
      answer: [
        {
          type: "callout",
          variant: "info",
          content: "The **Actions class** is used for advanced user interactions.",
        },
        { type: "heading", content: "Examples" },
        {
          type: "flow",
          title: "Advanced user interactions",
          nodes: [
            { label: "Mouse Hover", tone: "sky" },
            { label: "Right Click", tone: "ember" },
            { label: "Double Click", tone: "mint" },
            { label: "Drag and Drop", tone: "gold" },
            { label: "Click and Hold", tone: "sky" },
          ],
        },
      ],
    },
    {
      id: "selenium-dropdowns",
      category: "Selenium",
      question: "How do you handle dropdowns?",
      tags: ["Selenium", "Select", "Dropdowns"],
      difficulty: "Medium",
      answer: [
        { type: "text", content: "Using the **Select class**." },
        {
          type: "code",
          language: "java",
          content:
            'Select select = new Select(dropdown);\n\nselect.selectByVisibleText("India");',
        },
        { type: "heading", content: "Methods" },
        {
          type: "list",
          items: ["`selectByVisibleText()`", "`selectByValue()`", "`selectByIndex()`"],
        },
      ],
    },
    {
      id: "selenium-scroll-webpage",
      category: "Selenium",
      question: "How do you scroll a webpage?",
      tags: ["Selenium", "JavaScriptExecutor", "Scrolling"],
      difficulty: "Medium",
      answer: [
        { type: "text", content: "Using **JavaScriptExecutor**." },
        {
          type: "code",
          language: "java",
          content:
            'JavascriptExecutor js =\n(JavascriptExecutor)driver;\n\njs.executeScript(\n  "window.scrollBy(0,500)"\n);',
        },
        { type: "heading", content: "Useful for" },
        {
          type: "table",
          headers: ["Scenario", "Why scrolling helps"],
          rows: [
            ["**Infinite scrolling**", "Loads the next section of content"],
            ["**Lazy loading**", "Triggers deferred content or images"],
            ["**Hidden elements**", "Brings off-screen elements into view"],
          ],
        },
      ],
    },
    {
      id: "selenium-exceptions-handled",
      category: "Selenium",
      question: "What exceptions have you handled in Selenium?",
      tags: ["Selenium", "Exceptions"],
      difficulty: "Medium",
      answer: [
        { type: "heading", content: "Common exceptions" },
        {
          type: "list",
          items: [
            "**NoSuchElementException**",
            "**StaleElementReferenceException**",
            "**TimeoutException**",
            "**NoSuchWindowException**",
          ],
        },
      ],
    },
    {
      id: "maintainable-selenium-framework",
      category: "Selenium",
      question: "How do you make your Selenium framework maintainable?",
      tags: ["Selenium", "Framework Design", "Maintainability"],
      difficulty: "Medium",
      answer: [
        { type: "heading", content: "Best practices" },
        {
          type: "flow",
          title: "Maintainable framework foundations",
          nodes: [
            { label: "Page Object Model (POM)", tone: "sky" },
            { label: "Reusable utility classes", tone: "mint" },
            { label: "Data-driven testing", tone: "ember" },
            { label: "Modular design", tone: "gold" },
          ],
        },
      ],
    },
    {
      id: "reduce-automation-execution-time",
      category: "Selenium",
      question: "How do you reduce automation execution time?",
      tags: ["Selenium", "Performance", "Execution"],
      difficulty: "Medium",
      answer: [
        { type: "heading", content: "Methods" },
        {
          type: "table",
          headers: ["Method", "Focus"],
          rows: [
            ["**Parallel execution**", "Run more tests at the same time"],
            ["**Selenium Grid**", "Distribute execution across environments"],
            ["**Execute only impacted tests**", "Avoid unnecessary test runs"],
            ["**Independent test cases**", "Remove ordering and shared-state bottlenecks"],
          ],
        },
      ],
    },
    {
      id: "sel-mixing-implicit-explicit-waits",
      category: "Selenium",
      question: "Why is mixing implicit and explicit waits a bad idea?",
      tags: ["Selenium", "Waits"],
      difficulty: "Medium",
      answer: [
        {
          type: "text",
          content:
            "When both are set, the timeouts can ==add up or behave unpredictably== — a test you expect to fail in 10 seconds may hang much longer. Pick one. **Explicit waits** (wait for a specific condition) are the recommended choice. Never use `Thread.sleep`.",
        },
        {
          type: "code",
          language: "java",
          content: `// Pick ONE style: an explicit wait on a specific condition
WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(10));
WebElement pay = wait.until(ExpectedConditions.elementToBeClickable(By.id("pay")));
pay.click();

// ...and do NOT also set this
driver.manage().timeouts().implicitlyWait(Duration.ofSeconds(10));`,
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** Two cashiers each told to wait 10 seconds for you — nobody knows whose wait the line is on, so it can take 20.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** Explicit waits with `ExpectedConditions`, why `Thread.sleep` slows and flakes tests, and fluent wait for custom polling.",
        },
      ],
    },
    {
      id: "sel-stale-element-reference",
      category: "Selenium",
      question: "What causes `StaleElementReferenceException` and how do you fix it properly?",
      tags: ["Selenium", "Exceptions"],
      difficulty: "Hard",
      answer: [
        {
          type: "text",
          content:
            "The element you found was ==removed or re-rendered== (page refresh, AJAX update, re-sorted list), so the stored `WebElement` points at something that no longer exists. Fix it by locating the element again right before use — not by catching and ignoring the error.",
        },
        {
          type: "code",
          language: "java",
          content: `// Bug: element stored, page re-renders, reference goes stale
WebElement row = driver.findElement(By.id("order-row"));
refreshButton.click();
row.getText();                    // StaleElementReferenceException

// Fix: keep the locator, find it again at the moment of use
By rowLocator = By.id("order-row");
refreshButton.click();
String text = wait.until(ExpectedConditions.visibilityOfElementLocated(rowLocator)).getText();`,
        },
        {
          type: "text",
          content:
            "Store `By` locators in page objects, not `WebElement`s, or wrap the call in `ExpectedConditions.refreshed(...)`.",
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** A photo of a shelf label taken before the staff restocked — the photo still shows the old product.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** The root cause (the DOM changed) and a durable fix (re-locate / `refreshed`), not a blind retry loop.",
        },
      ],
    },
    {
      id: "sel-threadlocal-parallel",
      category: "Selenium",
      question: "How do you run Selenium tests in parallel safely with TestNG?",
      tags: ["Selenium", "Parallel Execution"],
      difficulty: "Hard",
      answer: [
        {
          type: "text",
          content:
            "`WebDriver` is ==not thread-safe==. If parallel tests share one static driver they click in each other's browsers. Give every thread its own driver with `ThreadLocal`, and keep tests independent.",
        },
        {
          type: "code",
          language: "java",
          content: `public class DriverFactory {
    private static final ThreadLocal<WebDriver> DRIVER = new ThreadLocal<>();

    public static void start() { DRIVER.set(new ChromeDriver()); }
    public static WebDriver get() { return DRIVER.get(); }
    public static void quit() { DRIVER.get().quit(); DRIVER.remove(); }
}`,
        },
        {
          type: "code",
          language: "xml",
          content: `<suite name="Regression" parallel="methods" thread-count="4">`,
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** Four cashiers can't share one cash drawer — each gets their own.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** `ThreadLocal`, calling `remove()` after `quit()` to avoid leaks, and independent test data.",
        },
      ],
    },
    {
      id: "sel-retry-analyzer-flaky",
      category: "Selenium",
      question: "How do you handle flaky tests in a Selenium + TestNG framework?",
      tags: ["Selenium", "Flaky Tests"],
      difficulty: "Hard",
      answer: [
        {
          type: "text",
          content:
            "Find the cause first (waits, shared data, environment). Use `IRetryAnalyzer` as a ==safety net, not the fix==: retry once, and report retried tests as flaky so they get repaired.",
        },
        {
          type: "code",
          language: "java",
          content: `public class RetryOnce implements IRetryAnalyzer {
    private int attempt = 0;

    @Override
    public boolean retry(ITestResult result) {
        return attempt++ < 1;          // one retry only
    }
}

@Test(retryAnalyzer = RetryOnce.class)
public void placeOrder() { /* ... */ }`,
        },
        {
          type: "text",
          content: "Retrying everything hides real bugs and doubles the run time.",
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** Swiping a card again after a reader glitch is fine once — a reader that fails every third swipe needs replacing.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** Root-cause thinking, a limited retry policy, and a way to track flaky tests over time.",
        },
      ],
    },
    {
      id: "sel-selenium-4-features",
      category: "Selenium",
      question: "What's new in Selenium 4 that you actually use?",
      tags: ["Selenium", "Selenium 4"],
      difficulty: "Medium",
      answer: [
        {
          type: "table",
          headers: ["Feature", "What it gives you"],
          rows: [
            ["**Relative locators**", "Find elements by position — `above`, `below`, `toLeftOf`"],
            ["**`newWindow`**", "Open a new tab or window and switch to it in one line"],
            ["**Element screenshots**", "Capture one element, not the whole page"],
            ["**Selenium Manager**", "Downloads the matching browser driver automatically (4.6+)"],
            ["**Grid 4 + CDP / BiDi**", "Docker-friendly Grid; network and console access through DevTools"],
          ],
        },
        {
          type: "code",
          language: "java",
          content: `// Relative locator: the price label below the product name
WebElement price = driver.findElement(
    RelativeLocator.with(By.tagName("span")).below(By.id("product-name")));

// New tab in one line
driver.switchTo().newWindow(WindowType.TAB);

// Screenshot of a single element
File cart = driver.findElement(By.id("cart")).getScreenshotAs(OutputType.FILE);`,
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** Finding a price tag as \"the one under the milk\" instead of by aisle-and-shelf coordinates.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** Features you have really used, not a memorised list — relative locators and Selenium Manager are the usual ones.",
        },
      ],
    },
    {
      id: "sel-headless-ci-options",
      category: "Selenium",
      question: "How do you run Selenium tests headless in CI, and how are browser drivers managed?",
      tags: ["Selenium", "CI/CD"],
      difficulty: "Medium",
      answer: [
        {
          type: "text",
          content:
            "Since Selenium 4.6, ==Selenium Manager== finds or downloads the matching browser driver for you — no manual `chromedriver` or WebDriverManager. A CI machine has no screen, so run headless with a fixed window size.",
        },
        {
          type: "code",
          language: "java",
          content: `ChromeOptions options = new ChromeOptions();
options.addArguments("--headless=new");
options.addArguments("--window-size=1920,1080");                   // headless default is small
options.addArguments("--no-sandbox", "--disable-dev-shm-usage");   // Docker / Linux CI

WebDriver driver = new ChromeDriver(options);                      // no driver setup needed`,
        },
        {
          type: "text",
          content:
            "A fixed window size stops tests that pass locally from failing headless because the layout collapsed to its mobile version.",
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** Counting stock after closing time — the same count, with no customers on the floor.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** Headless flags, window size, Docker-specific flags, and that driver management is automatic now.",
        },
      ],
    },
    {
      id: "sel-grid-docker-ci",
      category: "Selenium",
      question: "How does Selenium Grid 4 work, and how do you run it in Docker for CI?",
      tags: ["Selenium", "Grid"],
      difficulty: "Hard",
      answer: [
        {
          type: "text",
          content:
            "Grid 4 has four parts: the **Router** (receives requests), the **Distributor** (picks a Node), the **Session Map** (tracks sessions) and the **Nodes** (run the browsers). Tests connect with `RemoteWebDriver`. Docker lets the pipeline ==spin the grid up on demand==.",
        },
        {
          type: "code",
          language: "yaml",
          content: `services:
  selenium-hub:
    image: selenium/hub:4
    ports: ["4444:4444"]
  chrome:
    image: selenium/node-chrome:4
    shm_size: 2gb
    depends_on: [selenium-hub]
    environment:
      - SE_EVENT_BUS_HOST=selenium-hub
      - SE_EVENT_BUS_PUBLISH_PORT=4442
      - SE_EVENT_BUS_SUBSCRIBE_PORT=4443`,
        },
        {
          type: "code",
          language: "java",
          content: `WebDriver driver = new RemoteWebDriver(
    new URL("http://localhost:4444"), new ChromeOptions());`,
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** A call centre — the router answers, the distributor hands the call to a free agent, and the agents (nodes) do the work.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** The four components, `RemoteWebDriver`, scaling nodes, and why `shm_size` matters for Chrome in Docker.",
        },
      ],
    },
    {
      id: "sel-data-driven-dataprovider",
      category: "Selenium",
      question: "How do you do data-driven testing in Selenium with TestNG?",
      tags: ["Selenium", "Data Driven"],
      difficulty: "Medium",
      answer: [
        {
          type: "text",
          content:
            "Separate the test logic from the data. A TestNG `@DataProvider` feeds the same test many rows — read from Excel, CSV, JSON or a database — so a new case is ==a new row, not a new method==.",
        },
        {
          type: "code",
          language: "java",
          content: `@DataProvider(name = "logins")
public Object[][] logins() {
    return new Object[][] {
        { "valid@shop.com", "Pass@123", true  },
        { "valid@shop.com", "wrong",    false },
        { "",               "Pass@123", false },
    };
}

@Test(dataProvider = "logins")
public void loginTest(String email, String password, boolean ok) {
    loginPage.login(email, password);
    Assert.assertEquals(homePage.isLoggedIn(), ok);
}`,
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** One cashier-training script, run again with a different shopper's basket each time.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** Externalised data, `parallel = true` on a provider, and keeping real credentials out of data files.",
        },
      ],
    },
    {
      id: "sel-click-intercepted-fix",
      category: "Selenium",
      question: "`ElementClickInterceptedException` — why does it happen and how do you fix it?",
      tags: ["Selenium", "Exceptions"],
      difficulty: "Medium",
      answer: [
        {
          type: "text",
          content:
            "Another element (cookie banner, loading overlay, sticky header) is ==covering the target== at the click point. Wait for the blocker to disappear, scroll the element into view, then click. A JavaScript click is the last resort — it skips what a real user could do and can hide real bugs.",
        },
        {
          type: "code",
          language: "java",
          content: `// 1) wait for the blocker to go away
wait.until(ExpectedConditions.invisibilityOfElementLocated(By.cssSelector(".loading-overlay")));

// 2) bring the target into view, then click
WebElement pay = wait.until(ExpectedConditions.elementToBeClickable(By.id("pay")));
((JavascriptExecutor) driver).executeScript(
    "arguments[0].scrollIntoView({block: 'center'});", pay);
pay.click();

// Last resort only
((JavascriptExecutor) driver).executeScript("arguments[0].click();", pay);`,
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** A shopper's cart blocking the shelf — you wait for it to move; you don't reach through it.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** Diagnose what is covering the element, and explain why a JS click can hide a genuine usability bug.",
        },
      ],
    },
    {
      id: "sel-testng-listener-screenshot",
      category: "Selenium",
      question: "How do you capture a screenshot automatically when a test fails?",
      tags: ["Selenium", "Reporting"],
      difficulty: "Medium",
      answer: [
        {
          type: "text",
          content:
            "Use a TestNG ==listener== so the logic lives in one place instead of every test. `onTestFailure` takes the screenshot and attaches it to the report (Allure or Extent).",
        },
        {
          type: "code",
          language: "java",
          content: `public class FailureListener implements ITestListener {
    @Override
    public void onTestFailure(ITestResult result) {
        WebDriver driver = DriverFactory.get();
        byte[] png = ((TakesScreenshot) driver).getScreenshotAs(OutputType.BYTES);
        Allure.addAttachment("Failure - " + result.getName(),
                new ByteArrayInputStream(png));
    }
}

@Listeners(FailureListener.class)
public class CheckoutTests { /* ... */ }`,
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** The store's security camera records by itself — you don't need a person watching every aisle.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** Listeners instead of copy-pasted try/catch, and adding the page URL and browser logs next to the screenshot.",
        },
      ],
    },
    {
      id: "selenium-locators",
      category: "Basics",
      question:
        "What is meant by a locator and name a few different types of locators present in Selenium.",
      tags: ["Selenium", "Locators"],
      difficulty: "Easy",
      answer: [
        {
          type: "callout",
          variant: "info",
          content:
            "A locator is an **address** for ==uniquely identifying web elements== within a web page.",
        },
        { type: "heading", content: "Selenium locator families" },
        {
          type: "text",
          content:
            "There are different types of locators present in Selenium to identify web elements **uniquely and accurately** like:",
        },
        {
          type: "table",
          headers: ["Locator family", "Types"],
          rows: [
            ["Attribute-based", "**ID**, **Name**, **ClassName**"],
            ["Element & link text", "**TagName**, **LinkText**, **PartialLinkText**"],
            ["Structure & query", "**Xpath**, **CSS Selector**, **DOM**"],
          ],
        },
      ],
    },
    {
      id: "automated-vs-manual-testing",
      category: "Basics",
      question:
        "What are the cases when you’ll consider to choose automated testing over manual testing?",
      tags: ["Automation", "Testing Basics"],
      difficulty: "Easy",
      answer: [
        {
          type: "callout",
          variant: "tip",
          content:
            "**Automated testing** can be considered over ==manual testing== during the following situations:",
        },
        { type: "heading", content: "When automation is the better fit" },
        {
          type: "table",
          headers: ["Execution needs", "Delivery needs"],
          rows: [
            [
              "When tests require **periodic execution**",
              "When you have **less time** to complete the testing phase",
            ],
            [
              "Tests include **repetitive steps**",
              "When there is a lot of code that needs to be **repeatedly tested**",
            ],
            [
              "Tests need to be executed in a **standard runtime environment**",
              "Reports are required for **every execution**",
            ],
          ],
        },
      ],
    },
    {
      id: "software-testing-types",
      category: "Basics",
      question: "What are the different types of testing?",
      tags: ["Testing Basics", "Classification"],
      difficulty: "Medium",
      answer: [
        { type: "heading", content: "Classification of Software testing types" },
        {
          type: "link",
          href: "https://www.geeksforgeeks.org/types-software-testing/",
          label: "Reference: Types of Software Testing",
        },
        { type: "heading", content: "By purpose" },
        {
          type: "flow",
          title: "Testing can broadly be defined into two types",
          nodes: [
            {
              label: "Functional testing",
              sub: "Validates what the system should do",
              tone: "ember",
            },
            {
              label: "Non Functional testing",
              sub: "Validates how well the system operates",
              tone: "mint",
            },
          ],
        },
        {
          type: "text",
          content:
            "**Functional testing** – Functional testing involves validating the functional specifications of the system.",
        },
        {
          type: "text",
          content:
            "**Non Functional testing** – Non-functional testing is a type of testing that involves testing of non-functional requirements of the system such as ==performance, scalability, security, endurance, portability==, etc.",
        },
        { type: "heading", content: "By visibility into the system" },
        {
          type: "flow",
          title: "Going by the way the testing is done",
          nodes: [
            { label: "Black box", sub: "No internal knowledge", tone: "gold" },
            { label: "White box", sub: "Full internal analysis", tone: "sky" },
            { label: "Gray box", sub: "Partial internal access", tone: "mint" },
          ],
        },
        {
          type: "text",
          content:
            "**Black box testing** – In black-box testing, the tester need not have any knowledge of the internal architecture or implementation of the system. The tester interacts with the system through the interface providing input and validating the received output.",
        },
        {
          type: "text",
          content:
            "**White box testing** – In white box testing, the tester analyses the internal architecture of the system as well as the quality of source code on different parameters like ==code optimization, code coverage, reusability==, etc.",
        },
        {
          type: "text",
          content:
            "**Gray box testing** – In gray box testing, the tester has partial access to the internal architecture of the system e.g. the tester may have access to the design documents or database structure. This information helps the tester to test the application better.",
        },
      ],
    },
    {
      id: "test-case-attributes",
      category: "Basics",
      question: "What are some attributes of a test case?",
      tags: ["Testing Basics", "Test Cases"],
      difficulty: "Easy",
      answer: [
        {
          type: "callout",
          variant: "tip",
          content: "A **test case** can have the following attributes:",
        },
        {
          type: "table",
          headers: ["Attribute", "What it captures"],
          rows: [
            ["**1. TestCaseId**", "A unique identifier of the test case."],
            ["**2. Test Summary**", "One-liner summary of the test case."],
            ["**3. Description**", "Detailed description of the test case."],
            [
              "**4. Prerequisite or pre-condition**",
              "A set of prerequisites that must be followed before executing the test steps.",
            ],
            ["**5. Test Steps**", "Detailed steps for performing the test case."],
            ["**6. Expected result**", "The expected result in order to pass the test."],
            ["**7. Actual result**", "The actual result after executing the test steps."],
            ["**8. Test Result**", "Pass/Fail status of the test execution."],
          ],
        },
      ],
    },
    {
      id: "automation-framework-types",
      category: "Basics",
      question: "Types Of Automation Framework",
      tags: ["Automation", "Frameworks"],
      difficulty: "Medium",
      answer: [
        {
          type: "callout",
          variant: "warn",
          content:
            "It is very important to **choose the type of framework** while chalking out the test plan.",
        },
        {
          type: "text",
          content: "Enlisted below are the most common types of test automation frameworks.",
        },
        {
          type: "flow",
          title: "The framework spectrum",
          nodes: [
            { label: "Linear", sub: "Record & playback", tone: "ember" },
            { label: "Modular", sub: "Test modules separately", tone: "sky" },
            { label: "Data-Driven", sub: "External test data", tone: "mint" },
            { label: "Keyword-Driven", sub: "Action keywords", tone: "gold" },
            { label: "Hybrid", sub: "Combines frameworks", tone: "ember" },
          ],
        },
        {
          type: "list",
          ordered: true,
          items: [
            "**Linear Automation Framework:** Record and playback framework, ==no coding is required==.",
            "**Modular Based Testing Framework:** Application is divided into individual modules and then tested separately. These modules are then combined to build larger tests.",
            "**Data-Driven Testing Framework:** Here, test data is stored externally in the form of Excel spreadsheets, Text files, CSV files, etc. Test scripts are connected to these files and the application is tested using these files multiple times with different test data sets.",
            "**Keyword-Drive Testing Framework:** This framework utilizes data tables and self-descriptive keywords that are also stored in the external files. Keywords represent various actions like click, login, etc. Keywords are stored in a sequential manner with the required object and testing is done accordingly.",
            "**Hybrid Test Automation Framework:** This framework is a combination of one or more frameworks mentioned above.",
          ],
        },
      ],
    },
    {
      id: "selenium-navigation-commands",
      category: "Basics",
      question: "What are the different types of navigation commands?",
      tags: ["Selenium", "Navigation"],
      difficulty: "Easy",
      answer: [
        {
          type: "image",
          src: "/images/selenium-navigation-commands.png",
          alt: "Selenium navigation commands with back, forward, refresh, and navigate-to examples",
        },
      ],
    },
    {
      id: "selenium-common-exceptions",
      category: "Basics",
      question: "What are some commonly encountered exceptions in Selenium?",
      tags: ["Selenium", "Exceptions"],
      difficulty: "Medium",
      answer: [
        { type: "heading", content: "Common WebDriver exceptions" },
        {
          type: "list",
          items: [
            "**NoSuchElementException** – When no element could be located by the locator provided.",
            "**ElementNotVisibleException** – When an element is present in the DOM but is not visible.",
            "**NoAlertPresentException** – When we try to switch to an alert box but the targetted alert is not present.",
            "**NoSuchFrameException** – When we try to switch to a frame but the targetted frame is not present.",
            "**NoSuchWindowException** – When we try to switch to a window but the targetted window is not present.",
            "**UnexpectedAlertPresentException** – When an unexpected alert blocks the normal interaction of the driver.",
            "**TimeoutException** – When a command execution gets a timeout.",
            "**InvalidElementStateException** – When the state of an element is not appropriate for the desired action.",
            "**NoSuchAttributeException** – When we are trying to fetch an attribute’s value but the attribute is not correct.",
            "**WebDriverException** – When there is some issue with the driver instance preventing it from getting launched.",
          ],
        },
      ],
    },
    {
      id: "what-is-xpath",
      category: "Basics",
      question: "What is an XPath?",
      tags: ["Selenium", "XPath"],
      difficulty: "Easy",
      answer: [
        {
          type: "callout",
          variant: "info",
          content: "**XPath** is used to locate a web element based on its ==XML path==.",
        },
        {
          type: "text",
          content:
            "XML stands for Extensible Markup Language and is used to store, organize and transport arbitrary data. It stores data in a key-value pair which is very much similar to HTML tags.",
        },
        {
          type: "text",
          content:
            "Both being markup languages and since they fall under the same umbrella, XPath can be used to locate **HTML elements**.",
        },
        {
          type: "flow",
          title: "How XPath finds an element",
          nodes: [
            { label: "Reference element", sub: "Start from a known point", tone: "ember" },
            { label: "Traverse the page", sub: "Move across the XML/HTML tree", tone: "sky" },
            { label: "Target element", sub: "Locate the required element", tone: "mint" },
          ],
        },
        {
          type: "text",
          content:
            "The fundamental behind locating elements using XPath is the traversing between various elements across the entire page and thus enabling a user to find an element with the reference of another element.",
        },
      ],
    },
    {
      id: "webdriver-waits",
      category: "Basics",
      question: "What are the different types of waits available in WebDriver?",
      tags: ["Selenium", "Waits"],
      difficulty: "Medium",
      answer: [
        {
          type: "text",
          content:
            "There are two **types of waits** available in WebDriver: ==Implicit Wait== and ==Explicit Wait==.",
        },
        {
          type: "table",
          headers: ["Implicit Wait", "Explicit Wait"],
          rows: [
            [
              "Implicit waits are used to provide a default waiting time (say 30 seconds) between each consecutive test step/command across the entire test script.",
              "Explicit waits are used to halt the execution till the time a particular condition is met or the maximum time has elapsed.",
            ],
            [
              "Thus, the subsequent test step would only execute when the 30 seconds have elapsed after executing the previous test step/command.",
              "Unlike Implicit waits, explicit waits are applied for a particular instance only.",
            ],
          ],
        },
      ],
    },
    {
      id: "software-testing-life-cycle",
      category: "Basics",
      question: "What are the phases involved in Software Testing Life Cycle?",
      tags: ["Testing Basics", "STLC"],
      difficulty: "Medium",
      answer: [
        {
          type: "image",
          src: "/images/software-testing-life-cycle.png",
          alt: "Software Testing Life Cycle phases from requirement analysis through test cycle closure",
        },
      ],
    },
    {
      id: "five-popular-automation-frameworks",
      category: "Basics",
      question: "What are the five popular frameworks in test automation?",
      tags: ["Automation", "Frameworks"],
      difficulty: "Easy",
      answer: [
        {
          type: "flow",
          title: "Five popular frameworks in test automation",
          nodes: [
            { label: "Linear", tone: "ember" },
            { label: "Modularity", tone: "sky" },
            { label: "Data Driven", tone: "mint" },
            { label: "Keyword Driven", tone: "gold" },
            { label: "Hybrid", tone: "ember" },
          ],
        },
      ],
    },
    {
      id: "defect-life-cycle",
      category: "Basics",
      question: "Explain the defect life cycle.",
      tags: ["Testing Basics", "Defects"],
      difficulty: "Medium",
      answer: [
        {
          type: "text",
          content:
            "A **defect life cycle** is a process in which a defect goes through various phases during its whole lifetime.",
        },
        {
          type: "text",
          content:
            "The cycle starts when a defect is ==found== and ends when a defect is ==closed==, after ensuring it’s not reproduced.",
        },
        {
          type: "text",
          content: "Bug or defect life cycle includes the steps as shown in the below figure.",
        },
        {
          type: "image",
          src: "/images/defect-life-cycle.png",
          alt: "Defect life cycle showing new, assign, active, test, verified, closed, reopened, rejected, and deferred states",
        },
      ],
    },
    {
      id: "software-automation-testing-issues",
      category: "Basics",
      question: "What are the common issues encountered in Software Automation Testing?",
      tags: ["Automation", "Challenges"],
      difficulty: "Medium",
      answer: [
        {
          type: "callout",
          variant: "warn",
          content: "The most common **challenges in automation testing** are:",
        },
        {
          type: "table",
          headers: ["Common issue", "Why it becomes a challenge"],
          rows: [
            [
              "**1. Flaky Tests**",
              "Tests pass sometimes and fail randomly due to timing issues, unstable environments, or dynamic elements.",
            ],
            [
              "**2. Test Data Management**",
              "Creating and maintaining reliable, reusable, and realistic test data is often difficult.",
            ],
            [
              "**3. Dynamic UI Elements**",
              "Modern web applications use ==AJAX, React, Angular==, etc., making element handling and synchronization challenging.",
            ],
            [
              "**4. Cross-Browser & Cross-Platform Testing**",
              "Ensuring tests run consistently across different browsers, devices, and operating systems.",
            ],
            [
              "**5. Reporting & Debugging**",
              "Without good reports and logs, identifying the root cause of failures becomes difficult.",
            ],
            [
              "**6. Parallel Execution Challenges**",
              "Running tests simultaneously requires proper setup to avoid conflicts.",
            ],
          ],
        },
      ],
    },
    {
      id: "complex-automation-testing-project",
      category: "Basics",
      question:
        "Describe a complex automation testing project you've worked on. What were the specific challenges you faced, and how did you overcome them?",
      tags: ["Automation", "Project Experience"],
      difficulty: "Hard",
      answer: [
        {
          type: "callout",
          variant: "info",
          content:
            "One of the most complex projects I worked on was automating the testing of a **large e-commerce application** with thousands of products, multiple user roles, payment gateways, and order workflows.",
        },
        { type: "heading", content: "Challenges & Solutions" },
        {
          type: "table",
          headers: ["Challenge", "How I overcame it"],
          rows: [
            [
              "**1. Dynamic Web Elements**\n\nMany elements had dynamic IDs and changing attributes.",
              "**Solution:** Used reliable XPath/CSS locators, explicit waits, and reusable locator methods.",
            ],
            [
              "**2. Large Test Data**\n\nNeeded to validate many products, users, and payment scenarios.",
              "**Solution:** Implemented data-driven testing using Excel/JSON to reuse the same scripts with different datasets.",
            ],
            [
              "**3. Cross-Browser Testing**\n\nApplication had to work on Chrome, Firefox, Edge, and Safari.",
              "**Solution:** Used Selenium Grid to execute tests in parallel across multiple browsers.",
            ],
            [
              "**4. Script Maintenance**\n\nUI changes frequently broke automation scripts.",
              "**Solution:** Followed the Page Object Model (POM), reusable utilities, and centralized locators, making maintenance much easier.",
            ],
          ],
        },
        { type: "heading", content: "Result" },
        {
          type: "flow",
          title: "Project outcomes",
          nodes: [
            { label: "More coverage", sub: "Increased regression coverage", tone: "mint" },
            { label: "Less manual effort", sub: "Reduced manual testing effort", tone: "sky" },
            {
              label: "Stronger automation",
              sub: "Improved test stability and maintainability",
              tone: "ember",
            },
          ],
        },
      ],
    },
    {
      id: "automation-framework-tools-libraries",
      category: "Basics",
      question: "What tools and libraries have you used in your automation framework?",
      tags: ["Automation", "Toolchain"],
      difficulty: "Medium",
      answer: [
        {
          type: "text",
          content:
            "In my **Testing automation framework**, I have used the following tools and libraries:",
        },
        {
          type: "table",
          headers: ["Tool or library", "How it is used"],
          rows: [
            [
              "**1. Selenium WebDriver**",
              "To automate browser actions and validate web application functionality.",
            ],
            [
              "**2. TestNG / JUnit**",
              "To organize test cases, manage test execution, dependencies, assertions, grouping, and parallel testing.",
            ],
            [
              "**3. Maven / Gradle**",
              "For dependency management, project build, and test execution.",
            ],
            [
              "**4. Page Object Model**",
              "To separate page elements and business actions from test cases, improving readability and maintenance.",
            ],
            [
              "**5. Log4j / Logback**",
              "To capture execution logs and help with debugging test failures.",
            ],
            [
              "**6. Extent Reports / Allure Reports**",
              "To generate detailed reports with test status, screenshots, logs, and failure reasons.",
            ],
            [
              "**7. Jenkins / GitHub Actions**",
              "To integrate automated tests into the CI/CD pipeline and trigger execution after code changes.",
            ],
            [
              "**8. REST Assured / Postman**",
              "For API automation and validating backend services.",
            ],
            [
              "**9. SonarQube / Checkstyle**",
              "To maintain code quality, coding standards, and identify technical issues.",
            ],
          ],
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "I have also created **reusable utilities** for screenshots, browser setup, waits, test data, reporting, logging, and configuration management.",
        },
      ],
    },
    {
      id: "qa-test-automation-pyramid",
      category: "Basics",
      question: "What is the test automation pyramid and why does it matter?",
      tags: ["Test Strategy", "Fundamentals"],
      difficulty: "Medium",
      answer: [
        {
          type: "text",
          content:
            "Write ==many fast unit tests, fewer API tests, and few UI tests==. The higher you go, the slower, costlier and flakier the test. An \"ice-cream cone\" (mostly UI tests) means a slow pipeline and constant maintenance.",
        },
        {
          type: "flow",
          title: "Test automation pyramid",
          direction: "vertical",
          nodes: [
            { label: "UI / End-to-end", sub: "Few — critical user journeys only", tone: "ember" },
            { label: "API / Service", sub: "Some — business rules and contracts", tone: "sky" },
            { label: "Unit", sub: "Many — fast, run on every commit", tone: "mint" },
          ],
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** A store checks most items with a quick glance, some with a closer count, and walks the full customer journey only a few times.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** The trade-offs (speed, cost, flakiness) and where you would put each kind of check.",
        },
      ],
    },
    {
      id: "qa-what-to-automate",
      category: "Basics",
      question: "How do you decide what to automate and what to keep manual?",
      tags: ["Test Strategy", "Automation"],
      difficulty: "Medium",
      answer: [
        {
          type: "text",
          content:
            "Automate where the ==return on investment== is highest: frequency × stability × business risk. Keep manual where human judgment matters.",
        },
        {
          type: "table",
          headers: ["Automate", "Keep manual"],
          rows: [
            ["Repeated every release (regression, smoke)", "Exploratory testing"],
            ["Stable features with clear expected results", "Look-and-feel and usability judgment"],
            ["High business risk (login, checkout, payments)", "One-off or short-lived features"],
            ["Many input combinations (data-driven)", "Features that change every sprint"],
            ["Cross-browser and cross-device checks", "Setups that need physical hardware"],
          ],
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** Automate the barcode scan every shopper repeats; keep a human to judge whether the produce looks fresh.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** ROI reasoning — not \"automate everything\".",
        },
      ],
    },
    {
      id: "qa-shift-left-ci-pipeline",
      category: "Basics",
      question: "What is shift-left testing? Which tests run at which stage of a CI/CD pipeline?",
      tags: ["Test Strategy", "CI/CD"],
      difficulty: "Medium",
      answer: [
        {
          type: "text",
          content:
            "Shift-left means testing ==earlier== — requirement reviews, unit tests, static checks — because a bug costs far less to fix before it is merged than after release. Run the fastest tests most often and the slowest least often.",
        },
        {
          type: "flow",
          title: "Typical pipeline",
          direction: "horizontal",
          nodes: [
            { label: "Commit", sub: "Lint + unit tests", tone: "mint" },
            { label: "Pull request", sub: "API + smoke tests", tone: "sky" },
            { label: "Staging", sub: "Full regression, in parallel", tone: "gold" },
            { label: "Nightly", sub: "Cross-browser, performance", tone: "ember" },
            { label: "Production", sub: "Smoke + monitoring", tone: "mint" },
          ],
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** Catching a wrong price tag while shelves are being stocked is cheap; catching it at the register is not.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** A stage-by-stage answer and a quality gate — the build fails when tests fail.",
        },
      ],
    },
    {
      id: "qa-risk-based-testing",
      category: "Basics",
      question: "You have two days and 500 test cases. How do you decide what to test first?",
      tags: ["Test Strategy", "Prioritisation"],
      difficulty: "Medium",
      answer: [
        {
          type: "text",
          content:
            "Use ==risk-based testing==: priority = likelihood of failure × business impact. Test the riskiest areas first, skip the rest knowingly, and tell stakeholders what was left out.",
        },
        {
          type: "table",
          headers: ["Area", "Why it is risky", "Order"],
          rows: [
            ["**Checkout and payment**", "Money and customer trust are on the line", "First"],
            ["**Areas changed in this release**", "New code breaks most often", "First"],
            ["**Login and accounts**", "If broken, nothing else can be reached", "Second"],
            ["**Rarely used admin settings**", "Low usage and low impact", "Last"],
          ],
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** Before a holiday rush, check the registers and card readers first — not the Wi-Fi in the break room.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** A clear prioritisation rule, change-impact analysis, and honest reporting of what was not covered.",
        },
      ],
    },
    {
      id: "qa-test-data-management",
      category: "Basics",
      question: "How do you manage test data so automated tests stay reliable?",
      tags: ["Test Data", "Framework Design"],
      difficulty: "Medium",
      answer: [
        {
          type: "text",
          content:
            "Bad data is a top cause of flaky tests. Never depend on \"whatever is in the database\" — each test should ==create, use and clean up its own data==.",
        },
        {
          type: "list",
          items: [
            "**Create** through the API or a database seed before the test — not through the UI.",
            "**Isolate** with unique values per test (a UUID or timestamp in the email) so parallel runs never collide.",
            "**Clean up** in teardown, even if the test fails.",
            "**Protect** personal data: use synthetic data or masked copies — never real customer data.",
          ],
        },
        {
          type: "code",
          language: "java",
          content: `Customer customer = Customer.builder()
    .email("qa+" + UUID.randomUUID() + "@test.com")   // unique per test
    .loyaltyTier("GOLD")
    .build();

customerApi.create(customer);                          // set up through the API, not the UI`,
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** A cooking class where every student gets their own ingredients — nobody's dish depends on someone else's leftovers.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** Independence, uniqueness, cleanup and data privacy.",
        },
      ],
    },
    {
      id: "qa-tdd-vs-bdd",
      category: "Basics",
      question: "TDD vs BDD — what's the difference, and when does BDD actually help?",
      tags: ["Test Strategy", "BDD"],
      difficulty: "Medium",
      answer: [
        {
          type: "table",
          headers: ["Approach", "Written by", "Focus"],
          rows: [
            ["**TDD**", "Developers", "Write a failing unit test, make it pass, refactor"],
            ["**BDD**", "Business + QA + Dev together", "Shared plain-English scenarios (Given / When / Then)"],
          ],
        },
        {
          type: "code",
          language: "gherkin",
          content: `Feature: Self-checkout approval

  Scenario: Associate approves a flagged basket
    Given a shopper has scanned 12 items
    And the scale detects a weight mismatch
    When the associate reviews the camera and approves it
    Then the shopper can continue to payment`,
        },
        {
          type: "text",
          content:
            "BDD pays off when ==business people actually read and review== the scenarios. If only testers read them, Gherkin is just an extra layer on top of normal automation.",
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** TDD is the baker checking each recipe step; BDD is the customer and baker agreeing what the finished cake should look like before baking.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** An honest view — BDD is about shared understanding, and Cucumber is only the runner.",
        },
      ],
    },
    {
      id: "qa-automation-metrics",
      category: "Basics",
      question: "How do you measure whether test automation is actually successful?",
      tags: ["Test Strategy", "Metrics"],
      difficulty: "Medium",
      answer: [
        {
          type: "text",
          content: "Not by the ==number of tests==. Track outcomes:",
        },
        {
          type: "table",
          headers: ["Metric", "What it tells you"],
          rows: [
            ["**Pass rate and flaky rate**", "Whether the results can be trusted"],
            ["**Defect escape rate**", "Bugs found in production that tests should have caught"],
            ["**Execution time**", "How fast the team gets feedback"],
            ["**Critical-path coverage**", "Whether login, checkout and payments are protected"],
            ["**Maintenance effort**", "Hours spent fixing tests instead of finding bugs"],
          ],
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** A store isn't judged by how many cameras it has, but by how few incidents slip through.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** Outcome metrics tied to business value, and awareness that test count alone is a vanity metric.",
        },
      ],
    },
    {
      id: "qa-api-testing-beyond-status-code",
      category: "Basics",
      question: "What do you validate in an API test beyond the status code?",
      tags: ["API Testing", "REST"],
      difficulty: "Medium",
      answer: [
        {
          type: "text",
          content:
            "A `200` only proves the server answered. Also check the ==response body== (values and types), the **schema**, headers, authentication and permissions, error responses, and response time.",
        },
        {
          type: "code",
          language: "java",
          content: `given()
    .header("Authorization", "Bearer " + token)
.when()
    .get("/orders/42")
.then()
    .statusCode(200)
    .body("status", equalTo("PACKED"))
    .body(matchesJsonSchemaInClasspath("order-schema.json"))
    .time(lessThan(800L));`,
        },
        {
          type: "text",
          content:
            "Test the negative paths too: missing token (`401`), someone else's order (`403`), unknown id (`404`), bad input (`400`).",
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** A delivery that arrives (200) isn't a success until you check the box holds the right items.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** Schema and negative testing, not just \"status is 200\".",
        },
      ],
    },
    {
      id: "qa-severity-vs-priority",
      category: "Basics",
      question: "Severity vs priority — what's the difference? Give a real example of each combination.",
      tags: ["Defects", "Fundamentals"],
      difficulty: "Easy",
      answer: [
        {
          type: "text",
          content:
            "**Severity** = how badly the defect hurts the system (set by QA). **Priority** = how soon it must be fixed (set by the business).",
        },
        {
          type: "table",
          headers: ["Example", "Severity", "Priority"],
          rows: [
            ["Checkout crashes for every shopper", "High", "High"],
            ["Company name misspelled on the home page", "Low", "High"],
            ["App crashes on a rarely used old browser", "High", "Low"],
            ["Small alignment glitch on an admin page", "Low", "Low"],
          ],
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** A broken freezer door is high severity; a misspelled sign at the entrance is low severity but fixed today, because every customer sees it.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** Every combination with a real example, and who owns each field.",
        },
      ],
    },
    {
      id: "qa-critical-production-bug",
      category: "Basics",
      question: "A critical bug is reported in production. Walk me through what you do.",
      tags: ["Defects", "Incident Handling"],
      difficulty: "Hard",
      answer: [
        {
          type: "text",
          content: "Stay calm and follow an order: ==contain first, then find the root cause==.",
        },
        {
          type: "flow",
          title: "Production bug response",
          direction: "vertical",
          nodes: [
            { label: "1. Confirm and reproduce", sub: "Is it real? Which users, which version?", tone: "sky" },
            { label: "2. Assess impact", sub: "How many users, how much money, severity", tone: "gold" },
            { label: "3. Contain", sub: "Roll back or switch off with a feature flag", tone: "ember" },
            { label: "4. Fix and verify", sub: "Hotfix, targeted test, quick regression", tone: "mint" },
            { label: "5. Communicate", sub: "Keep stakeholders updated at each step", tone: "sky" },
            { label: "6. Root cause and prevent", sub: "Post-mortem, then add an automated test", tone: "gold" },
          ],
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** A spill in the aisle — put up the wet-floor sign first (rollback), then clean it up (hotfix), then find the leak (root cause).",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** Impact before blame, a rollback-vs-hotfix decision, clear communication, and a regression test so it never returns.",
        },
      ],
    },
  ],
};
