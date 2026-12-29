import type { Section } from "./types";

export const qansFifaSection: Section = {
  slug: "qans",
  title: "MatchDeck Q & Answers",
  tagline: "Three-a-side prep — React, Java, Angular.",
  emoji: "⚽",
  gradient: "from-[oklch(0.86_0.19_95)] via-[oklch(0.8_0.19_130)] to-[oklch(0.78_0.2_150)]",
  items: [
    // ── React ─────────────────────────────────────────────────────────────
    {
      id: "state-vs-props",
      category: "React",
      question: "What's the difference between state and props in React?",
      tags: ["React", "Fundamentals"],
      difficulty: "Easy",
      answer: [
        {
          type: "text",
          content:
            "**Props** are read-only inputs passed from a parent component to a child. **State** is data managed inside a component that can change over time.",
        },
        {
          type: "list",
          items: [
            "If a child needs to change something, the parent passes down a function and the child calls it.",
            "My rule: if only one component cares about it, it's state; if it comes from above, it's a prop.",
          ],
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** Props are like a recipe card given to a chef — the chef reads it but doesn't modify it. State is like the pot on the stove — the chef can stir it and change what's inside.",
        },
        { type: "link", href: "https://react.dev/learn/thinking-in-react#props-vs-state", label: "📖 React docs — Props vs State" },
      ],
    },
    {
      id: "what-problem-do-hooks-solve",
      category: "React",
      question: "What problem do Hooks solve?",
      tags: ["React", "Hooks"],
      difficulty: "Easy",
      answer: [
        {
          type: "text",
          content:
            "Hooks let functional components use ==state, side effects, refs, and reusable stateful logic== without writing class components.",
        },
        {
          type: "list",
          items: [
            "Before Hooks, one feature's logic was split across several lifecycle methods in a class. Now it sits together.",
            "When two screens need the same logic, I move it into a custom Hook and reuse it.",
          ],
        },
        {
          type: "text",
          content: "Common examples: `useState`, `useEffect`, `useRef`, `useContext`.",
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** Hooks are like attachments you plug into a tool — add state when you need state, effects when you need effects, without changing the whole component structure.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** Understand dependency arrays and reusable logic through custom Hooks.",
        },
        { type: "link", href: "https://legacy.reactjs.org/docs/hooks-intro.html#motivation", label: "📖 React docs — Why Hooks exist" },
      ],
    },
    {
      id: "usestate-in-react",
      category: "React",
      question: "What is `useState` in React?",
      tags: ["React", "Hooks"],
      difficulty: "Easy",
      answer: [
        {
          type: "text",
          content:
            "`useState` is a Hook used to store and update state inside a functional component. Updating state causes React to re-render the component.",
        },
        {
          type: "list",
          items: [
            "The new value shows up on the next render, not on the very next line of code.",
            "If the new value depends on the old one, I pass a function, like `setCount(c => c + 1)`.",
          ],
        },
        { type: "code", language: "tsx", content: "const [count, setCount] = useState(0);" },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** Think of it like a scoreboard. When the score changes, the display updates automatically.",
        },
        { type: "link", href: "https://react.dev/reference/react/useState#adding-state-to-a-component", label: "📖 React docs — Adding state to a component" },
      ],
    },
    {
      id: "useeffect-in-react",
      category: "React",
      question: "What is `useEffect`?",
      tags: ["React", "Hooks"],
      difficulty: "Easy",
      answer: [
        {
          type: "text",
          content:
            "`useEffect` is used to synchronize a component with external systems, such as APIs, timers, subscriptions, or browser APIs.",
        },
        {
          type: "list",
          items: [
            "The dependency array decides when it runs again: when any of those values changes.",
            "Whatever I start in an Effect, like a timer, I stop in its cleanup.",
          ],
        },
        {
          type: "code",
          language: "tsx",
          content: `useEffect(() => {
  fetchData();
}, []);`,
        },
        {
          type: "callout",
          variant: "tip",
          content:
            '**Analogy:** It\'s like saying: "Once this screen is ready, perform this additional job."',
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** Understand effects, dependency arrays, cleanup, and avoiding unnecessary or infinite executions.",
        },
        { type: "link", href: "https://react.dev/reference/react/useEffect#connecting-to-an-external-system", label: "📖 React docs — Connecting to external systems" },
      ],
    },
    {
      id: "what-is-virtual-dom",
      category: "React",
      question: "What is the Virtual DOM?",
      tags: ["React", "Rendering"],
      difficulty: "Medium",
      answer: [
        {
          type: "text",
          content:
            "The Virtual DOM is a lightweight JavaScript representation of the UI. React compares changes and efficiently updates the necessary parts of the real DOM.",
        },
        {
          type: "list",
          items: [
            "On every change React builds a new tree and compares it with the previous one.",
            "I don't touch the DOM by hand. I change state, and React works out what to update.",
          ],
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** Instead of rebuilding the entire house when one window changes, React identifies the window and updates what's necessary.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** Understand why React can update UIs efficiently and the basic idea behind reconciliation.",
        },
        { type: "link", href: "https://legacy.reactjs.org/docs/faq-internals.html#what-is-the-virtual-dom", label: "📖 React docs — What is the Virtual DOM?" },
      ],
    },
    {
      id: "why-keys-in-react-lists",
      category: "React",
      question: "Why do we use `key` in React lists?",
      tags: ["React", "Lists"],
      difficulty: "Easy",
      answer: [
        {
          type: "text",
          content:
            "A `key` gives each list item a stable identity, helping React determine which items were added, removed, moved, or updated.",
        },
        {
          type: "list",
          items: [
            "I use an id from the data, like the product id.",
            "Using the array index is risky when items can be sorted or removed, because typed input can jump to another row.",
          ],
        },
        {
          type: "code",
          language: "tsx",
          content: `users.map(user =>
  <User key={user.id} user={user} />
)`,
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** Think of students having unique student IDs. Even if they change seats, you still know exactly who is who.",
        },
        { type: "link", href: "https://react.dev/learn/rendering-lists#keeping-list-items-in-order-with-key", label: "📖 React docs — Why keys matter" },
      ],
    },

    {
      id: "react-prevent-rerenders",
      category: "React",
      question: "How do you stop unnecessary re-renders? When are `React.memo`, `useMemo` and `useCallback` worth it?",
      tags: ["React", "Performance"],
      difficulty: "Hard",
      answer: [
        {
          type: "text",
          content:
            "==Measure first== with the React Profiler — most re-renders are cheap. Fix only the slow ones. Often the real fix is moving state down into the component that uses it, not memoising.",
        },
        {
          type: "list",
          items: [
            "A component re-renders when its state changes, its parent re-renders, or a context it reads changes.",
            "If the project uses React Compiler, much of this memoizing is done for you.",
          ],
        },
        {
          type: "table",
          headers: ["Tool", "What it caches", "Worth it when"],
          rows: [
            ["`React.memo`", "A component's output", "Parent re-renders often, child props rarely change"],
            ["`useMemo`", "A computed value", "Calculation is expensive, or the value is a prop of a memoised child"],
            ["`useCallback`", "A function's identity", "Function goes to a memoised child or an effect dependency"],
          ],
        },
        {
          type: "code",
          language: "tsx",
          content: `const Row = React.memo(RowImpl);

function Table({ rows, query }) {
  const visible = useMemo(() => filterRows(rows, query), [rows, query]);
  const onSelect = useCallback((id) => select(id), []);

  return visible.map(r => <Row key={r.id} row={r} onSelect={onSelect} />);
}`,
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** At self-checkout only the scanned item's line should update — not the whole receipt. `memo` is the rule: redraw only if your own line changed.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** You measure first, know memoisation has a cost, and know `useCallback` does nothing unless the child is memoised.",
        },
        { type: "link", href: "https://react.dev/reference/react/memo#should-you-add-memo-everywhere", label: "📖 React docs — Should you add memo everywhere?" },
      ],
    },
    {
      id: "react-stale-closure",
      category: "React",
      question: "What is a stale closure in a Hook, and how do you fix it?",
      tags: ["React", "Hooks"],
      difficulty: "Hard",
      answer: [
        {
          type: "text",
          content:
            "A function remembers the state and props from the render it was created in. An effect or timer created once with `[]` keeps seeing the ==old values== forever.",
        },
        {
          type: "list",
          items: [
            "You usually see it as a counter stuck at one number, or a click handler sending old form data.",
            "I don't switch off the lint warning. It's normally pointing at this exact bug.",
          ],
        },
        {
          type: "code",
          language: "tsx",
          content: `// Bug: count is always 0 inside the interval
useEffect(() => {
  const id = setInterval(() => setCount(count + 1), 1000);
  return () => clearInterval(id);
}, []);

// Fix: functional update, no dependency on count
useEffect(() => {
  const id = setInterval(() => setCount(c => c + 1), 1000);
  return () => clearInterval(id);
}, []);`,
        },
        {
          type: "text",
          content:
            "Other fixes: add the value to the dependency array, or keep the latest value in a `useRef`.",
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** A photo of your shopping list taken on Monday. Shopping on Friday with that photo means you miss everything added since.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** Explain closures and why the `exhaustive-deps` lint rule exists — silencing it is how this bug ships.",
        },
        { type: "link", href: "https://react.dev/reference/react/useEffect#updating-state-based-on-previous-state-from-an-effect", label: "📖 React docs — Updating state from an Effect" },
      ],
    },
    {
      id: "react-fetch-race-condition",
      category: "React",
      question: "How do you avoid race conditions when fetching data in `useEffect`?",
      tags: ["React", "Async"],
      difficulty: "Medium",
      answer: [
        {
          type: "text",
          content:
            "If `id` changes quickly, a slow old response can arrive ==after== the newer one and overwrite it. Cancel the old request in the cleanup function.",
        },
        {
          type: "list",
          items: [
            "Think of typing fast in search: the answer for “mi” can come back after the answer for “milk”.",
            "In real projects I let TanStack Query handle this, instead of writing it in every component.",
          ],
        },
        {
          type: "code",
          language: "tsx",
          content: `useEffect(() => {
  const controller = new AbortController();

  fetch("/api/users/" + id, { signal: controller.signal })
    .then(res => res.json())
    .then(setUser)
    .catch(err => {
      if (err.name !== "AbortError") setError(err);
    });

  return () => controller.abort();
}, [id]);`,
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** You change your deli order — you cancel the first ticket so the old order never reaches you.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** Mention `AbortController` (or an `ignore` flag) and that TanStack Query handles this for you.",
        },
        { type: "link", href: "https://react.dev/learn/you-might-not-need-an-effect#fetching-data", label: "📖 React docs — Fetching data in Effects" },
      ],
    },
    {
      id: "react-server-vs-client-state",
      category: "React",
      question: "Server state vs client state — why use TanStack Query instead of Redux for API data?",
      tags: ["React", "State"],
      difficulty: "Medium",
      answer: [
        {
          type: "text",
          content:
            "**Server state** lives on the backend and can go stale (orders, users). **Client state** lives only in the UI (open modal, selected tab). TanStack Query manages server state for you: ==caching, de-duplication, retries, background refetch== and invalidation.",
        },
        {
          type: "list",
          items: [
            "With API data, the hard part isn't storing it, it's knowing when it's out of date.",
            "Once the server data moves to a query library, very little is usually left for a global store.",
          ],
        },
        {
          type: "code",
          language: "tsx",
          content: `const { data, isPending, error } = useQuery({
  queryKey: ["orders", storeId],
  queryFn: () => api.getOrders(storeId),
  staleTime: 60_000,
});

const queryClient = useQueryClient();
const save = useMutation({
  mutationFn: api.updateOrder,
  onSuccess: () => queryClient.invalidateQueries({ queryKey: ["orders"] }),
});`,
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** The warehouse system is the truth; the shelf label is a copy that must be refreshed. Redux makes you write that refresh logic by hand.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** Separate the two kinds of state; keep Redux or Zustand only for genuine client state.",
        },
        { type: "link", href: "https://tanstack.com/query/latest/docs/framework/react/guides/does-this-replace-client-state", label: "📖 TanStack Query — Replaces global state?" },
      ],
    },
    {
      id: "react-context-vs-store",
      category: "React",
      question: "When is React Context the wrong tool, compared to Redux or Zustand?",
      tags: ["React", "State"],
      difficulty: "Medium",
      answer: [
        {
          type: "text",
          content:
            "Every component that reads a context re-renders when ==its value changes== — there is no built-in selector. Fine for slow-changing data (theme, logged-in user, locale). Wrong for fast-changing state (cart, form values, live prices).",
        },
        {
          type: "list",
          items: [
            "Context is a way to pass a value down the tree. It isn't a full state manager.",
            "With Redux or Zustand, a component picks just the slice it needs and re-renders only for that.",
          ],
        },
        {
          type: "code",
          language: "tsx",
          content: `// Every consumer re-renders on ANY cart change
<CartContext.Provider value={{ items, total, addItem }}>

// Zustand: each component subscribes to only the slice it uses
const total = useCartStore(s => s.total);`,
        },
        {
          type: "text",
          content: "Fixes: split into smaller contexts, memoise the value, or use a store with selectors.",
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** Context is a store-wide announcement — everyone stops to listen. A selector is a pager that buzzes only the person it concerns.",
        },
        {
          type: "callout",
          variant: "info",
          content: "**Interviewer expectation:** Choose by how often the state changes, not by habit.",
        },
        { type: "link", href: "https://blog.isquaredsoftware.com/2021/01/context-redux-differences/#why-context-is-not-state-management", label: "📖 Mark Erikson — Why Context isn't state mgmt" },
      ],
    },
    {
      id: "react-error-boundaries",
      category: "React",
      question: "How do you handle runtime errors in React? What can an Error Boundary not catch?",
      tags: ["React", "Errors"],
      difficulty: "Medium",
      answer: [
        {
          type: "text",
          content:
            "An **Error Boundary** catches errors thrown ==while rendering== its children and shows a fallback instead of a white screen. It does not catch errors in event handlers, async code (`setTimeout`, promises) or server rendering — use `try/catch` there.",
        },
        {
          type: "list",
          items: [
            "In practice I use a library like `react-error-boundary`, so I don't write the class myself.",
            "The fallback should help the user, with a retry button and a simple message.",
          ],
        },
        {
          type: "code",
          language: "tsx",
          content: `import { ErrorBoundary } from "react-error-boundary";

<ErrorBoundary
  fallback={<p>Something went wrong.</p>}
  onError={(error) => logToSentry(error)}
>
  <Dashboard />
</ErrorBoundary>`,
        },
        {
          type: "text",
          content: "Use several small boundaries (per widget or route), not one at the root.",
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** A circuit breaker per room — one blown fuse shouldn't black out the whole store.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** Where you place boundaries, that errors are logged (Sentry), and what boundaries do not cover.",
        },
        { type: "link", href: "https://react.dev/reference/react/Component#catching-rendering-errors-with-an-error-boundary", label: "📖 React docs — Catching rendering errors" },
      ],
    },
    {
      id: "react-code-splitting",
      category: "React",
      question: "How do you reduce the initial bundle size of a React app?",
      tags: ["React", "Performance"],
      difficulty: "Medium",
      answer: [
        {
          type: "text",
          content:
            "Download only what the current screen needs: ==lazy-load routes== with `React.lazy` + `Suspense`, then trim heavy libraries (find them with a bundle visualizer).",
        },
        {
          type: "list",
          items: [
            "The pages most users never open, like admin or reports, are the first ones I split out.",
            "I check the bundle size before and after, so I know it really helped.",
          ],
        },
        {
          type: "code",
          language: "tsx",
          content: `const Reports = lazy(() => import("./pages/Reports"));

<Suspense fallback={<Spinner />}>
  <Routes>
    <Route path="/reports" element={<Reports />} />
  </Routes>
</Suspense>`,
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** You pick up the aisle flyer for the aisle you walk into — not the whole warehouse catalogue at the door.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** Route-level splitting first, a lazy component needs a `Suspense` boundary, and you verify the result in the bundle report.",
        },
        { type: "link", href: "https://react.dev/reference/react/lazy#suspense-for-code-splitting", label: "📖 React docs — Lazy-loading with Suspense" },
      ],
    },
    {
      id: "react-usetransition",
      category: "React",
      question: "What do `useTransition` and `useDeferredValue` solve in React 18?",
      tags: ["React", "Concurrent"],
      difficulty: "Hard",
      answer: [
        {
          type: "text",
          content:
            "They mark an update as ==non-urgent==. React keeps urgent work (typing, clicking) instant and renders the heavy result in the background — and can interrupt it if the user keeps typing.",
        },
        {
          type: "list",
          items: [
            "The difference from debounce: there's no fixed delay. React starts right away and stays interruptible.",
            "`useTransition` also gives me an `isPending` flag, so I can show a small spinner.",
          ],
        },
        {
          type: "code",
          language: "tsx",
          content: `const [text, setText] = useState("");
const [query, setQuery] = useState("");
const [isPending, startTransition] = useTransition();

function onChange(e) {
  setText(e.target.value);                          // urgent: input stays instant
  startTransition(() => setQuery(e.target.value));  // slow: filter 10k rows
}`,
        },
        {
          type: "text",
          content: "Use `useDeferredValue(query)` instead when you don't own the setter (a value from props).",
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** The cashier greets you at once (urgent) while the bagging finishes a moment later (transition).",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** It doesn't make rendering faster — it keeps the UI responsive by prioritising work.",
        },
        { type: "link", href: "https://react.dev/reference/react/useTransition#perform-non-blocking-updates-with-actions", label: "📖 React docs — Non-blocking updates" },
      ],
    },
    {
      id: "react-usedebounce-hook",
      category: "React",
      question: "Live coding: write a `useDebounce` hook for a search box.",
      tags: ["React", "Custom Hooks"],
      difficulty: "Medium",
      answer: [
        {
          type: "text",
          content:
            "Return a value that updates only after the user has stopped changing it for `delay` ms. The key is the ==cleanup==: every new keystroke cancels the previous timer.",
        },
        {
          type: "list",
          items: [
            "For a search box, 300 milliseconds or so usually feels right.",
            "While coding, I'd say it out loud: without the debounce, every letter typed is one API call.",
          ],
        },
        {
          type: "code",
          language: "tsx",
          content: `function useDebounce<T>(value: T, delay = 300): T {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
}

// usage
const debouncedQuery = useDebounce(query, 400);
useEffect(() => { search(debouncedQuery); }, [debouncedQuery]);`,
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** An elevator door waits a few seconds after the last person steps in before it closes.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** Cleanup, dependency array, generics — and be ready to explain debounce vs throttle.",
        },
        { type: "link", href: "https://blog.logrocket.com/create-custom-debounce-hook-react/#writing-custom-debounce-react-hook", label: "📖 LogRocket — Writing a debounce Hook" },
      ],
    },
    {
      id: "react-testing-library",
      category: "React",
      question: "How do you test a React component? What does React Testing Library encourage?",
      tags: ["React", "Testing"],
      difficulty: "Medium",
      answer: [
        {
          type: "text",
          content:
            "Test ==what the user sees and does==, not implementation details like state names or internal methods. Render, interact like a user, assert on visible output. Mock only the network boundary (MSW).",
        },
        {
          type: "list",
          items: [
            "I find elements by role or label, the way a real user would.",
            "If I refactor and the screen behaves the same, the tests should still pass.",
          ],
        },
        {
          type: "code",
          language: "tsx",
          content: `test("adds item to cart", async () => {
  const user = userEvent.setup();
  render(<ProductCard name="Milk" />);

  await user.click(screen.getByRole("button", { name: /add to cart/i }));

  expect(screen.getByText(/added/i)).toBeInTheDocument();
});`,
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** A secret shopper tests the store by buying things — not by opening the back office.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** Prefer `getByRole`, use `findBy` / `waitFor` for async UI, and pair unit tests with a few Playwright end-to-end flows.",
        },
        { type: "link", href: "https://testing-library.com/docs/guiding-principles/", label: "📖 Testing Library — Guiding principles" },
      ],
    },

    {
      id: "react-controlled-vs-uncontrolled-forms",
      category: "React",
      question: "Controlled vs uncontrolled components — and how do you build a large form without re-rendering on every keystroke?",
      tags: ["React", "Forms"],
      difficulty: "Medium",
      answer: [
        {
          type: "text",
          content:
            "A **controlled** input keeps its value in React state (`value` + `onChange`), so every keystroke re-renders. An **uncontrolled** input keeps its value in the DOM and you read it when needed. For big forms, a library like ==React Hook Form== registers inputs with refs and avoids re-rendering the whole form per keystroke.",
        },
        {
          type: "list",
          items: [
            "For a small form like login, controlled inputs are perfectly fine.",
            "File inputs are always uncontrolled, because code can't set their value.",
          ],
        },
        {
          type: "code",
          language: "tsx",
          content: `// Controlled: every keystroke re-renders this component
const [email, setEmail] = useState("");
<input value={email} onChange={e => setEmail(e.target.value)} />

// React Hook Form: inputs register with refs, validated on submit
const { register, handleSubmit, formState: { errors } } = useForm<Checkout>();

<form onSubmit={handleSubmit(placeOrder)}>
  <input {...register("email", { required: "Email is required" })} />
  {errors.email && <p role="alert">{errors.email.message}</p>}
</form>`,
        },
        {
          type: "text",
          content:
            "Use controlled inputs when the UI must react to each change — live validation, formatting, dependent fields.",
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** Controlled is a cashier typing every word into the register as you speak. Uncontrolled is handing over a filled-in form that the cashier reads once.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** When each style fits, the re-render cost, and schema validation (Zod) with a form library.",
        },
        { type: "link", href: "https://react.dev/learn/sharing-state-between-components#controlled-and-uncontrolled-components", label: "📖 React docs — Controlled vs uncontrolled" },
      ],
    },
    {
      id: "react-useref-beyond-dom",
      category: "React",
      question: "What is `useRef` used for besides accessing DOM elements?",
      tags: ["React", "Hooks"],
      difficulty: "Medium",
      answer: [
        {
          type: "text",
          content:
            "A ref is a ==mutable box that survives re-renders and does not cause one when changed==. Use it for DOM nodes, timer ids, the previous value, or the latest callback — anything that must persist but should not trigger a render.",
        },
        {
          type: "list",
          items: [
            "A common one is keeping the timer id, so I can clear it later.",
            "I avoid reading or writing a ref during render. I do it in handlers or Effects.",
          ],
        },
        {
          type: "code",
          language: "tsx",
          content: `// previous value
function usePrevious<T>(value: T) {
  const ref = useRef<T | undefined>(undefined);
  useEffect(() => { ref.current = value; });   // updated after render
  return ref.current;                           // still the OLD value during render
}

// timer id that must not trigger a re-render
const timer = useRef<number | undefined>(undefined);
const start = () => { timer.current = window.setInterval(tick, 1000); };
const stop = () => window.clearInterval(timer.current);

// DOM node
const inputRef = useRef<HTMLInputElement>(null);
<button onClick={() => inputRef.current?.focus()}>Edit</button>`,
        },
        {
          type: "text",
          content:
            "Don't use a ref for anything shown on screen — changing `ref.current` does not update the UI.",
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** A sticky note on the register — you can rewrite it any time, and nobody re-prints the receipt.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** State vs ref (re-render or not), refs as the fix for stale closures, and not reading refs for display values.",
        },
        { type: "link", href: "https://react.dev/learn/referencing-values-with-refs#when-to-use-refs", label: "📖 React docs — When to use refs" },
      ],
    },
    {
      id: "react-usereducer-vs-usestate",
      category: "React",
      question: "When do you switch from `useState` to `useReducer`?",
      tags: ["React", "State"],
      difficulty: "Medium",
      answer: [
        {
          type: "text",
          content:
            "When state has ==several related fields or many ways to change==. A reducer puts every transition in one pure function that is easy to test; the component only says what happened (`dispatch`).",
        },
        {
          type: "list",
          items: [
            "A checkout with loading, error and data is a good example: they change together.",
            "It helps avoid impossible states, like showing a spinner and an error at once.",
          ],
        },
        {
          type: "code",
          language: "tsx",
          content: `type State = { items: Item[]; status: "idle" | "paying" | "paid" | "error" };
type Action =
  | { type: "add"; item: Item }
  | { type: "remove"; id: string }
  | { type: "pay/start" }
  | { type: "pay/success" }
  | { type: "pay/fail" };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "add":         return { ...state, items: [...state.items, action.item] };
    case "remove":      return { ...state, items: state.items.filter(i => i.id !== action.id) };
    case "pay/start":   return { ...state, status: "paying" };
    case "pay/success": return { items: [], status: "paid" };
    case "pay/fail":    return { ...state, status: "error" };
  }
}

const [state, dispatch] = useReducer(reducer, { items: [], status: "idle" });
dispatch({ type: "add", item });`,
        },
        {
          type: "text",
          content:
            "`dispatch` has a stable identity, so passing it through context does not cause extra re-renders.",
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** `useState` is changing a shelf price yourself. `useReducer` is filling in a request slip — \"add item\", \"remove item\" — and the back office applies the rules.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** Pure reducers, typed actions, and a state-machine style (`idle → paying → paid`) instead of several booleans.",
        },
        { type: "link", href: "https://react.dev/learn/extracting-state-logic-into-a-reducer#comparing-usestate-and-usereducer", label: "📖 React docs — useState vs useReducer" },
      ],
    },
    {
      id: "react-uselayouteffect",
      category: "React",
      question: "`useLayoutEffect` vs `useEffect` — what's the difference and when do you need the first?",
      tags: ["React", "Hooks"],
      difficulty: "Hard",
      answer: [
        {
          type: "text",
          content:
            "`useEffect` runs ==after the browser paints==. `useLayoutEffect` runs after React updates the DOM but ==before the paint==, and blocks it. Use it only to measure or adjust layout before the user sees it (tooltip position, scroll restore); otherwise the screen flickers.",
        },
        {
          type: "list",
          items: [
            "Ninety-nine times out of a hundred, `useEffect` is the one I want.",
            "The classic sign is something appearing in one place and then jumping to another.",
          ],
        },
        {
          type: "code",
          language: "tsx",
          content: `function Tooltip({ anchor, children }) {
  const ref = useRef<HTMLDivElement>(null);
  const [top, setTop] = useState(0);

  useLayoutEffect(() => {
    const height = ref.current!.getBoundingClientRect().height;
    setTop(anchor.top - height);          // right position on the very first paint
  }, [anchor]);

  return <div ref={ref} style={{ position: "absolute", top }}>{children}</div>;
}`,
        },
        {
          type: "text",
          content:
            "It does not run during server rendering, and slow work inside it delays the paint — prefer `useEffect` unless you can actually see a flicker.",
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** Fixing a price tag before the doors open (layout effect) versus after customers walk in (effect) — they would see the wrong tag flash by.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** The exact timing (before vs after paint) and a real use case: measuring DOM size or position.",
        },
        { type: "link", href: "https://react.dev/reference/react/useLayoutEffect#measuring-layout-before-the-browser-repaints-the-screen", label: "📖 React docs — Measuring layout before paint" },
      ],
    },
    {
      id: "react-you-might-not-need-an-effect",
      category: "React",
      question: "When should you NOT use `useEffect`? (derived state and resetting state)",
      tags: ["React", "Hooks"],
      difficulty: "Hard",
      answer: [
        {
          type: "text",
          content:
            "An effect is for syncing with something ==outside React== (network, timers, browser APIs). Don't use one to calculate a value from props or state, or to respond to a click. Extra effects mean extra renders and bugs.",
        },
        {
          type: "list",
          items: [
            "For a full name, I just join first and last name while rendering.",
            "If something happens because the user clicked, the code belongs in the click handler.",
          ],
        },
        {
          type: "code",
          language: "tsx",
          content: `// Bad: effect + extra state just to derive a value
const [fullName, setFullName] = useState("");
useEffect(() => { setFullName(first + " " + last); }, [first, last]);

// Good: calculate during render
const fullName = first + " " + last;

// Bad: effect to reset state when the user changes
useEffect(() => { setDraft(""); }, [userId]);

// Good: a new key makes React start a fresh component
<Profile key={userId} userId={userId} />

// Good: handle a click in the handler, not in an effect
function onBuy() { api.buy(item); showToast("Added"); }`,
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** You don't hire a second person to add up the receipt after the cashier — the total is already worked out at the register.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** Effects for external sync only; derive during render, use `key` to reset, and `useMemo` if the calculation is expensive.",
        },
        { type: "link", href: "https://react.dev/learn/you-might-not-need-an-effect#updating-state-based-on-props-or-state", label: "📖 React docs — Derived state without Effects" },
      ],
    },
    {
      id: "react-server-components",
      category: "React",
      question: "What are React Server Components, and what problem do they solve?",
      tags: ["React", "Next.js"],
      difficulty: "Hard",
      answer: [
        {
          type: "text",
          content:
            "A **Server Component** renders ==only on the server== and sends its output to the browser — its code never ships in the JavaScript bundle, and it can read the database directly. A **Client Component** (`\"use client\"`) is what you use for state, effects and event handlers.",
        },
        {
          type: "list",
          items: [
            "You mostly meet them through a framework like Next.js.",
            "I keep client components small and low in the tree, only where the user interacts.",
          ],
        },
        {
          type: "code",
          language: "tsx",
          content: `// ProductPage.tsx — Server Component (the default in the Next.js App Router)
export default async function ProductPage({ params }) {
  const product = await db.product.findUnique({ where: { id: params.id } });
  return (
    <>
      <h1>{product.name}</h1>
      <AddToCart productId={product.id} />   {/* interactive island */}
    </>
  );
}

// AddToCart.tsx
"use client";
export function AddToCart({ productId }) {
  const [added, setAdded] = useState(false);
  return <button onClick={() => setAdded(true)}>{added ? "Added" : "Add"}</button>;
}`,
        },
        {
          type: "text",
          content:
            "Benefits: smaller bundles, no client-side data waterfall, secrets stay on the server. Limit: no `useState`, `useEffect` or browser APIs inside a Server Component.",
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** The kitchen prepares the plate and sends it out ready; only the parts the customer touches — like the salt shaker — come to the table.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** What runs where, the server/client boundary, and what you can pass across it (serialisable props).",
        },
        { type: "link", href: "https://react.dev/reference/rsc/server-components#server-components-with-a-server", label: "📖 React docs — Server Components" },
      ],
    },
    {
      id: "react-list-virtualization",
      category: "React",
      question: "How do you render a list of 10,000 rows without freezing the page?",
      tags: ["React", "Performance"],
      difficulty: "Medium",
      answer: [
        {
          type: "text",
          content:
            "Render only what is on screen — ==windowing (virtualisation)==. A library such as `react-window` or TanStack Virtual keeps about 20 rows in the DOM and swaps them as you scroll. If the data comes from an API, pagination or infinite scroll is the alternative.",
        },
        {
          type: "list",
          items: [
            "The real cost is thousands of DOM nodes, not the array in memory.",
            "First I ask whether the user really needs 10,000 rows. Search or filters may be better.",
          ],
        },
        {
          type: "code",
          language: "tsx",
          content: `import { FixedSizeList } from "react-window";

<FixedSizeList height={600} width="100%" itemCount={rows.length} itemSize={48}>
  {({ index, style }) => (
    <div style={style}>{rows[index].name}</div>   // style positions the row
  )}
</FixedSizeList>`,
        },
        {
          type: "text",
          content:
            "Trade-offs: row height must be known (or measured), browser find-in-page can't see rows that aren't rendered, and keyboard and screen-reader support needs care.",
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** The shelf in front of you shows a few items; the rest wait in the stockroom until you walk down the aisle.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** Why thousands of DOM nodes are slow, windowing vs pagination, and the accessibility trade-off.",
        },
        { type: "link", href: "https://web.dev/articles/virtualize-long-lists-react-window#why_is_this_useful", label: "📖 web.dev — Why virtualize long lists" },
      ],
    },
    {
      id: "react-xss-security",
      category: "React",
      question: "How does React protect against XSS, and where can you still introduce it?",
      tags: ["React", "Security"],
      difficulty: "Medium",
      answer: [
        {
          type: "text",
          content:
            "React ==escapes values== rendered in JSX (`{comment}`), so an injected `<script>` shows up as plain text. You can still create XSS with `dangerouslySetInnerHTML`, user-controlled `href` / `src` values such as `javascript:` URLs, and unsafe third-party HTML.",
        },
        {
          type: "list",
          items: [
            "My simple rule: never trust text that came from a user, even from our own database.",
            "If I really must show HTML, I clean it with a library like DOMPurify first.",
          ],
        },
        {
          type: "code",
          language: "tsx",
          content: `// Safe: React escapes it
<p>{comment}</p>

// Dangerous: raw HTML goes straight into the page
<div dangerouslySetInnerHTML={{ __html: comment }} />

// Fix: sanitise first
import DOMPurify from "dompurify";
<div dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(comment) }} />

// Dangerous: user-controlled URL (allow only http / https)
<a href={profile.website}>Website</a>`,
        },
        {
          type: "text",
          content:
            "Also: keep auth tokens in `HttpOnly` cookies instead of `localStorage`, and add a Content-Security-Policy header.",
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** The store speaker reads customer notes out as plain words — unless someone hands the announcer a script to run.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** Why JSX is safe by default, the specific escape hatches, sanitising, and where tokens should live.",
        },
        { type: "link", href: "https://legacy.reactjs.org/docs/introducing-jsx.html#jsx-prevents-injection-attacks", label: "📖 React docs — JSX prevents injection" },
      ],
    },
    {
      id: "react-19-actions-optimistic",
      category: "React",
      question: "What's new in React 19 that changes how you write forms and data updates?",
      tags: ["React", "React 19"],
      difficulty: "Hard",
      answer: [
        {
          type: "text",
          content:
            "**Actions** let a form submit to a function (sync or async) while React tracks the pending state and errors for you. `useActionState` holds the result, `useFormStatus` reads pending state in child components, and `useOptimistic` ==shows the expected result instantly== and rolls back if the request fails.",
        },
        {
          type: "list",
          items: [
            "It removes a lot of the loading and error `useState` code we used to write by hand.",
            "Think of adding to cart: the badge goes up at once, and comes back down if the server says no.",
          ],
        },
        {
          type: "code",
          language: "tsx",
          content: `function Cart({ items, addItem }) {
  const [optimisticItems, addOptimistic] = useOptimistic(
    items,
    (current, newItem) => [...current, { ...newItem, pending: true }]
  );

  async function action(formData: FormData) {
    const item = { id: crypto.randomUUID(), name: String(formData.get("name")) };
    addOptimistic(item);          // shows up immediately
    await addItem(item);          // real request; rolls back on error
  }

  return (
    <form action={action}>
      <input name="name" />
      <button>Add</button>
      <ul>{optimisticItems.map(i => <li key={i.id}>{i.name}</li>)}</ul>
    </form>
  );
}`,
        },
        {
          type: "text",
          content:
            "Also new: `use()` reads a promise or context during render, and `ref` is now a normal prop (no `forwardRef`).",
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** A self-checkout that adds the item to your screen the moment you scan it, and removes it with a warning if the scan fails.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** The pending and error handling React now does for you, and optimistic updates with rollback.",
        },
        { type: "link", href: "https://react.dev/blog/2024/12/05/react-19#actions", label: "📖 React 19 blog — Actions" },
      ],
    },
    {
      id: "react-accessibility",
      category: "React",
      question: "How do you make a React app accessible?",
      tags: ["React", "Accessibility"],
      difficulty: "Medium",
      answer: [
        {
          type: "text",
          content:
            "Start with ==semantic HTML== (`button`, `label`, `nav`, real headings) — it gives keyboard and screen-reader support for free. Add ARIA only where HTML can't say it, manage focus for dialogs and route changes, and test with a keyboard and a screen reader.",
        },
        {
          type: "list",
          items: [
            "My quick check is to put the mouse away and finish the task with Tab and Enter.",
            "It's far cheaper to build it in from the start than to fix it after an audit.",
          ],
        },
        {
          type: "code",
          language: "tsx",
          content: `// Wrong: a div pretending to be a button
<div onClick={save}>Save</div>

// Right: keyboard and screen reader work by default
<button type="button" onClick={save}>Save</button>

// Labels and error messages tied to the input
<label htmlFor="email">Email</label>
<input id="email" type="email" aria-describedby="email-error" />
<p id="email-error" role="alert">Enter a valid email</p>

// Announce changes to screen readers
<div aria-live="polite">{count} items in cart</div>`,
        },
        {
          type: "text",
          content:
            "Automate what you can with `eslint-plugin-jsx-a11y` and axe, then still test by keyboard.",
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** A store with a ramp, clear signs and a staff member at the door — built so everyone can shop, not retrofitted after complaints.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** Semantic HTML first, labels, focus management, and automated plus manual testing.",
        },
        { type: "link", href: "https://legacy.reactjs.org/docs/accessibility.html#semantic-html", label: "📖 React docs — Semantic HTML" },
      ],
    },
    {
      id: "react-profile-slow-page",
      category: "React",
      question: "Scenario: customers say typing in product search feels laggy. How do you find the cause and fix it?",
      tags: ["React", "Performance", "Scenario"],
      difficulty: "Hard",
      answer: [
        {
          type: "text",
          content:
            "==Measure before changing anything==. Record the typing in the React DevTools Profiler, find which components re-render and which take longest, then fix that one thing.",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "**Reproduce** on a slower device or with CPU throttling.",
            "**Profile** a few keystrokes — look for long bars and re-renders where nothing changed.",
            "**Fix the cause:** move state down, memoize the heavy list, virtualize long results, or mark the list update as non-urgent.",
            "**Measure again** to prove it.",
          ],
        },
        {
          type: "code",
          language: "tsx",
          content: `// Before: every keystroke re-renders the heavy grid immediately
<SearchBox value={query} onChange={setQuery} />
<ProductGrid query={query} />

// After: input stays instant, the grid catches up
const deferredQuery = useDeferredValue(query);

<SearchBox value={query} onChange={setQuery} />
<ProductGrid query={deferredQuery} />  // ProductGrid is wrapped in memo()`,
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** Find which checkout lane is actually slow before hiring more cashiers for every lane.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** A method with numbers — profile, one fix, measure again. **Likely follow-up:** “Why not wrap everything in `useMemo`?” It costs memory and readability and often changes nothing.",
        },
        { type: "link", href: "https://legacy.reactjs.org/docs/optimizing-performance.html#profiling-components-with-the-devtools-profiler", label: "📖 React docs — DevTools Profiler" },
      ],
    },
    {
      id: "react-double-submit-order",
      category: "React",
      question: "Scenario: a shopper double-clicks “Place Order” and gets two orders. How do you prevent it?",
      tags: ["React", "Forms", "Scenario"],
      difficulty: "Medium",
      answer: [
        {
          type: "text",
          content:
            "Block the second submit in the UI **and** make the server ==ignore duplicates==. A disabled button alone is not enough: a retry or a refresh can still send the request again.",
        },
        {
          type: "list",
          items: [
            "I also show “Placing order…”, so the shopper doesn't click again out of doubt.",
            "The server side matters most, because money is involved.",
          ],
        },
        {
          type: "code",
          language: "tsx",
          content: `function CheckoutForm({ cartId }: { cartId: string }) {
  const [, submit, isPending] = useActionState(
    // same key twice -> the server returns the first order
    async () => placeOrder(cartId, { idempotencyKey: cartId }),
    null,
  );

  return (
    <form action={submit}>
      <button type="submit" disabled={isPending}>
        {isPending ? 'Placing order…' : 'Place order'}
      </button>
    </form>
  );
}`,
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** The card terminal locks while processing, and the bank still refuses the same transaction number twice.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** A pending state plus a server-side idempotency key. **Likely follow-up:** “Before React 19?” Keep an `isSubmitting` state, set it before the request and clear it after.",
        },
        { type: "link", href: "https://react.dev/reference/react-dom/hooks/useFormStatus#display-a-pending-state-during-form-submission", label: "📖 React docs — Pending state on submit" },
      ],
    },
    {
      id: "react-stale-ui-after-save",
      category: "React",
      question: "Scenario: after adding an item, the cart badge shows the old count until you refresh. Why, and how do you fix it?",
      tags: ["React", "Data Fetching", "Scenario"],
      difficulty: "Medium",
      answer: [
        {
          type: "text",
          content:
            "The badge and the button are working from ==separate copies of the same server data==. After a successful change, mark the cached copy as stale so every screen that uses it refetches.",
        },
        {
          type: "list",
          items: [
            "My first check is the Network tab: did the save work, and did anything refetch afterwards?",
            "If the save returns the new cart, I can write it into the cache and skip an extra call.",
          ],
        },
        {
          type: "code",
          language: "tsx",
          content: `const queryClient = useQueryClient();

const addItem = useMutation({
  mutationFn: (sku: string) => api.addToCart(sku),
  onSuccess: () => queryClient.invalidateQueries({ queryKey: ['cart'] }),
});

// Badge and cart page share one key, so both update
const { data: cart } = useQuery({ queryKey: ['cart'], queryFn: api.getCart });`,
        },
        {
          type: "text",
          content:
            "Without a query library, keep the cart in **one place** (lifted state, context or a store) instead of copying it into each component. For an instant feel, add an ==optimistic update== and roll it back on error.",
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** The shelf label and the register price are two copies — change the price once, at the source, and refresh both.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** Single source of truth, cache invalidation, optimistic UI with rollback. **Likely follow-up:** “What if someone does `cart.items.push(item)`?” React sees the same array and may not re-render.",
        },
        { type: "link", href: "https://tanstack.com/query/latest/docs/framework/react/guides/invalidations-from-mutations", label: "📖 TanStack Query — Invalidate after a change" },
      ],
    },
    {
      id: "react-infinite-render-loop",
      category: "React",
      question: "Scenario: the page freezes and the Network tab shows the same API called hundreds of times. What went wrong?",
      tags: ["React", "Hooks", "Scenario"],
      difficulty: "Medium",
      answer: [
        {
          type: "text",
          content:
            "An Effect is probably ==changing something it depends on==. Each run sets state, the component re-renders, a dependency is a brand-new object, and the Effect runs again.",
        },
        {
          type: "list",
          items: [
            "First I'd stop the damage and look at which state keeps changing.",
            "The `exhaustive-deps` lint rule and a quick review usually catch this early.",
          ],
        },
        {
          type: "code",
          language: "tsx",
          content: `// Bug: filters is a new object on every render
const filters = { store: storeId, inStock: true };
useEffect(() => {
  fetchProducts(filters).then(setProducts);
}, [filters]);

// Fix: build it inside, depend on the plain value
useEffect(() => {
  fetchProducts({ store: storeId, inStock: true }).then(setProducts);
}, [storeId]);`,
        },
        {
          type: "text",
          content:
            "Other usual causes: no dependency array at all, or calling `setState` straight in the component body (that one throws ==Too many re-renders==).",
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** A restock alert that places a restock, which raises the same alert again.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** Explain reference equality and how you confirm the loop (Network tab, Profiler). **Likely follow-up:** “Why not just remove it from the array?” The Effect would then use stale values.",
        },
        { type: "link", href: "https://react.dev/reference/react/useEffect#my-effect-keeps-re-running-in-an-infinite-cycle", label: "📖 React docs — Effect infinite loop" },
      ],
    },
    {
      id: "react-live-price-cleanup",
      category: "React",
      question: "Scenario: after browsing many products the app gets slower and shows another product's live price. Why?",
      tags: ["React", "Memory Leaks", "Scenario"],
      difficulty: "Hard",
      answer: [
        {
          type: "text",
          content:
            "Each visit opens a new subscription and ==never closes the old one==. Old listeners keep running and keep writing into state. Return a cleanup function from the Effect.",
        },
        {
          type: "list",
          items: [
            "The clue is that it gets worse the longer the tab stays open.",
            "I'd open and close the page a few times and check that only one connection is alive.",
          ],
        },
        {
          type: "code",
          language: "tsx",
          content: `useEffect(() => {
  const socket = new WebSocket('wss://prices.example.com/' + productId);
  socket.onmessage = e => setPrice(JSON.parse(e.data).price);

  return () => socket.close();   // on product change and on unmount
}, [productId]);`,
        },
        {
          type: "text",
          content:
            "The same applies to `setInterval`, event listeners and observers. ==Strict Mode== runs Effects twice in development exactly to expose a missing cleanup.",
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** Leaving every aisle's radio on as you walk through the store — soon you can't hear the right one.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** Cleanup for every subscription and a way to prove the leak (count open sockets, DevTools Memory). **Likely follow-up:** “Where should this live?” A custom `useLivePrice(productId)` Hook.",
        },
        { type: "link", href: "https://react.dev/learn/synchronizing-with-effects#step-3-add-cleanup-if-needed", label: "📖 React docs — Effect cleanup" },
      ],
    },
    {
      id: "react-previous-customer-form",
      category: "React",
      question: "Scenario: an agent switches to another customer, but the notes box still shows the previous customer's text. Fix it.",
      tags: ["React", "State", "Scenario"],
      difficulty: "Medium",
      answer: [
        {
          type: "text",
          content:
            "React keeps state while the ==same component stays in the same place==, even if its props change. Give it a `key` that identifies the customer, and React creates a fresh one.",
        },
        {
          type: "list",
          items: [
            "This is risky in real life: an agent could save a note on the wrong account.",
            "The same `key` trick works for chat windows, edit drawers and step forms.",
          ],
        },
        {
          type: "code",
          language: "tsx",
          content: `// Bug: the draft note survives when the customer changes
<NoteForm customer={selected} />

// Fix: new key = new, empty state
<NoteForm key={selected.id} customer={selected} />`,
        },
        {
          type: "text",
          content:
            "Avoid “resetting” with a `useEffect` that clears the fields — it paints the old text first, and you must remember every new field.",
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** A new customer gets a blank form, not the last one with a new name written on top.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** State is tied to the position in the tree; `key` resets it. **Likely follow-up:** “Keep a draft per customer?” Store drafts by customer id in the parent.",
        },
        { type: "link", href: "https://react.dev/learn/preserving-and-resetting-state#resetting-a-form-with-a-key", label: "📖 React docs — Reset a form with a key" },
      ],
    },
    {
      id: "react-modal-clipped-portal",
      category: "React",
      question: "Scenario: your modal is cut off inside a product card and sits behind the header, even with `z-index: 9999`. Why?",
      tags: ["React", "Portals", "Scenario"],
      difficulty: "Medium",
      answer: [
        {
          type: "text",
          content:
            "A parent with `overflow: hidden`, `transform` or its own stacking context traps the child — no `z-index` gets it out. Render the modal ==outside that box with a portal==.",
        },
        {
          type: "list",
          items: [
            "Raising the z-index again and again is the sign you're fixing the wrong thing.",
            "I'd inspect the parents in DevTools to find the one that's clipping it.",
          ],
        },
        {
          type: "code",
          language: "tsx",
          content: `import { createPortal } from 'react-dom';

function Modal({ onClose, children }: ModalProps) {
  return createPortal(
    <div className="overlay" onClick={onClose}>
      <div role="dialog" aria-modal="true" onClick={e => e.stopPropagation()}>
        {children}
      </div>
    </div>,
    document.body,
  );
}`,
        },
        {
          type: "text",
          content:
            "It moves in the DOM only: context and event bubbling still follow the ==React tree==. In a real product also trap focus, close on Escape and return focus — or use `<dialog>` or a tested library.",
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** A store announcement goes over the main speaker, not from inside a fitting room.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** Stacking contexts, portals and accessibility. **Likely follow-up:** “Why does a click in the modal trigger the card's `onClick`?” Events bubble through the React tree, not the DOM.",
        },
        { type: "link", href: "https://react.dev/reference/react-dom/createPortal#rendering-a-modal-dialog-with-a-portal", label: "📖 React docs — Modal with a portal" },
      ],
    },
    {
      id: "react-filters-in-url",
      category: "React",
      question: "Scenario: shoppers set filters, then refresh or share the link and everything resets. How would you design it?",
      tags: ["React", "Routing", "Scenario"],
      difficulty: "Medium",
      answer: [
        {
          type: "text",
          content:
            "Filters that must survive a refresh belong ==in the URL, not in `useState`==. The URL becomes the single source of truth: shareable, bookmarkable, and the Back button works.",
        },
        {
          type: "list",
          items: [
            "It also helps support: a customer sends the link and we see exactly what they saw.",
            "I read the URL safely, and fall back to a default if someone types a wrong value.",
          ],
        },
        {
          type: "code",
          language: "tsx",
          content: `const [params, setParams] = useSearchParams();   // react-router
const category = params.get('category') ?? 'all';

function selectCategory(value: string) {
  setParams(prev => {
    prev.set('category', value);
    prev.delete('page');          // a new filter starts at page 1
    return prev;
  });
}

useQuery({ queryKey: ['products', category], queryFn: () => getProducts(category) });`,
        },
        {
          type: "text",
          content:
            "Keep it to small, safe values — ==never tokens or personal data==, because URLs end up in history and logs. For a search box, debounce and use `replace` so each letter is not a history entry.",
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** An aisle number you can text to a friend, instead of “walk the way I walked”.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** Choosing where state lives — URL, local, server cache or global store. **Likely follow-up:** “A half-typed form?” Local state or a saved draft, not the URL.",
        },
        { type: "link", href: "https://reactrouter.com/api/hooks/useSearchParams", label: "📖 React Router — useSearchParams" },
      ],
    },
    {
      id: "react-hydration-mismatch",
      category: "React",
      question: "Scenario: your server-rendered page logs “Hydration failed” and the store name flickers. Why, and how do you fix it?",
      tags: ["React", "SSR", "Scenario"],
      difficulty: "Hard",
      answer: [
        {
          type: "text",
          content:
            "Hydration expects the browser's first render to ==match the server's HTML exactly==. Anything that differs breaks it: `Date.now()`, `Math.random()`, time zones, `window` or `localStorage`.",
        },
        {
          type: "list",
          items: [
            "The server sends ready HTML, then React attaches the click handlers to it in the browser.",
            "It often shows up only in production or for some users, because their time zone differs.",
          ],
        },
        {
          type: "code",
          language: "tsx",
          content: `// Bug: the server has no localStorage, the browser does
const saved = typeof window !== 'undefined' ? localStorage.getItem('store') : null;

// Fix: same first render on both sides, then update
const [store, setStore] = useState<string | null>(null);
useEffect(() => {
  setStore(localStorage.getItem('store'));
}, []);

return <p>{store ?? 'Choose your store'}</p>;`,
        },
        {
          type: "text",
          content:
            "Other fixes: let the server know the value (a cookie), format dates with a fixed time zone, or use `suppressHydrationWarning` only on one harmless text such as a timestamp.",
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** The shelf tag printed last night must match the till this morning, or someone has to stop and re-check.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** Know what hydration is, name real causes, don't just silence the warning. **Likely follow-up:** “Any other cause?” Invalid HTML, such as a `<div>` inside a `<p>`.",
        },
        { type: "link", href: "https://react.dev/reference/react-dom/client/hydrateRoot#handling-different-client-and-server-content", label: "📖 React docs — Client vs server content" },
      ],
    },
    {
      id: "react-white-screen-after-deploy",
      category: "React",
      question: "Scenario: right after a deployment, people who had the app open click a menu and get a white screen. What happened?",
      tags: ["React", "Deployment", "Scenario"],
      difficulty: "Hard",
      answer: [
        {
          type: "text",
          content:
            "Their old page asks for a ==lazy-loaded file that no longer exists== — the new build renamed it. The import fails, and with no Error Boundary the whole app unmounts.",
        },
        {
          type: "list",
          items: [
            "The clue is timing: errors spike just after a release, and a refresh fixes it.",
            "I'd never leave users on a blank page; a short “please refresh” message is enough.",
          ],
        },
        {
          type: "code",
          language: "tsx",
          content: `// Vite fires this when a lazy chunk fails to load
window.addEventListener('vite:preloadError', () => {
  if (!sessionStorage.getItem('reloaded')) {   // avoid a reload loop
    sessionStorage.setItem('reloaded', '1');
    window.location.reload();                  // gets the new index.html
  }
});

<ErrorBoundary fallback={<p>A new version is available. Please refresh.</p>}>
  <Suspense fallback={<Spinner />}>
    <Reports />
  </Suspense>
</ErrorBoundary>`,
        },
        {
          type: "text",
          content:
            "On the server side, serve `index.html` with ==no-cache== and keep the previous build's files for a while.",
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** A shopper holding last week's store map walks to an aisle that has been moved.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** Connect code splitting, caching and deployment, and show a recovery path. **Likely follow-up:** “How would you know it happens?” Error monitoring tagged with the release version.",
        },
        { type: "link", href: "https://vite.dev/guide/build#load-error-handling", label: "📖 Vite docs — Load error handling" },
      ],
    },

    // ── Java ──────────────────────────────────────────────────────────────
    {
      id: "equals-vs-double-equals",
      category: "Java",
      question: "What's the difference between `==` and `.equals()` in Java?",
      tags: ["Java", "Fundamentals"],
      difficulty: "Easy",
      answer: [
        {
          type: "text",
          content:
            "`==` compares references for objects — whether two variables point to the same object. `.equals()` compares logical content, when the class implements it appropriately.",
        },
        {
          type: "code",
          language: "java",
          content: `String a = new String("Java");
String b = new String("Java");

a == b;       // false
a.equals(b);  // true`,
        },
        {
          type: "callout",
          variant: "tip",
          content:
            '**Analogy:** `==` asks: "Are these the exact same book?" `.equals()` asks: "Do these books contain the same content?"',
        },
      ],
    },
    {
      id: "interface-vs-abstract-class",
      category: "Java",
      question: "What's the difference between an Interface and an Abstract Class?",
      tags: ["Java", "OOP"],
      difficulty: "Medium",
      answer: [
        {
          type: "text",
          content:
            "An interface mainly defines a contract — what a class should provide. An abstract class can provide both abstract behavior and shared implementation/state.",
        },
        {
          type: "code",
          language: "java",
          content: `interface Flyable {
    void fly();
}

abstract class Bird {
    void eat() {
        System.out.println("Eating");
    }
}`,
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** An interface is like a job description defining required skills. An abstract class is like a base employee handbook containing both rules and existing procedures.",
        },
      ],
    },
    {
      id: "overloading-vs-overriding",
      category: "Java",
      question: "What is method overloading vs method overriding?",
      tags: ["Java", "OOP"],
      difficulty: "Medium",
      answer: [
        {
          type: "text",
          content:
            "**Overloading:** Same method name, different parameters, usually in the same class. **Overriding:** A child class provides its own implementation of an inherited method.",
        },
        {
          type: "code",
          language: "java",
          content: `void print(String s) {}
void print(int n) {}       // Overloading`,
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** Overloading = same employee handles different types of requests. Overriding = new manager changes how an inherited process is performed.",
        },
        {
          type: "callout",
          variant: "info",
          content: "**Interviewer expectation:** Understand compile-time polymorphism vs runtime polymorphism.",
        },
      ],
    },
    {
      id: "encapsulation",
      category: "Java",
      question: "What is Encapsulation?",
      tags: ["Java", "OOP"],
      difficulty: "Easy",
      answer: [
        {
          type: "text",
          content:
            "Encapsulation means hiding internal data and controlling how it is accessed or modified, typically using `private` fields and methods.",
        },
        {
          type: "code",
          language: "java",
          content: `class Account {
    private double balance;

    public double getBalance() {
        return balance;
    }
}`,
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** An ATM lets you withdraw money through controlled operations instead of giving you direct access to the bank's database.",
        },
        {
          type: "callout",
          variant: "info",
          content: "**Interviewer expectation:** Understand data hiding, access modifiers, maintainability, and controlled access.",
        },
      ],
    },
    {
      id: "inheritance",
      category: "Java",
      question: "What is Inheritance?",
      tags: ["Java", "OOP"],
      difficulty: "Easy",
      answer: [
        {
          type: "text",
          content: "Inheritance allows one class to reuse and extend the behavior of another class using `extends`.",
        },
        {
          type: "code",
          language: "java",
          content: `class Vehicle {
    void start() {}
}

class Car extends Vehicle {
}`,
        },
        { type: "text", content: "`Car` inherits `start()` from `Vehicle`." },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** A child can inherit characteristics from a parent while also having its own characteristics.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** Understand IS-A relationships, code reuse, overriding, and the limitations of inheritance.",
        },
      ],
    },
    {
      id: "polymorphism",
      category: "Java",
      question: "What is Polymorphism?",
      tags: ["Java", "OOP"],
      difficulty: "Medium",
      answer: [
        {
          type: "text",
          content:
            "Polymorphism means the same interface or parent reference can represent different implementations, with the actual method determined at runtime.",
        },
        {
          type: "code",
          language: "java",
          content: `Animal animal = new Dog();
animal.sound();`,
        },
        { type: "text", content: "If `Dog` overrides `sound()`, the `Dog` implementation runs." },
        {
          type: "callout",
          variant: "tip",
          content:
            '**Analogy:** The same "Pay" button can perform different operations depending on whether you selected a credit card, PayPal, or another payment method.',
        },
        {
          type: "callout",
          variant: "info",
          content: "**Interviewer expectation:** Understand runtime polymorphism, method overriding, and dynamic method dispatch.",
        },
      ],
    },
    {
      id: "arraylist-vs-linkedlist",
      category: "Java",
      question: "What's the difference between `ArrayList` and `LinkedList`?",
      tags: ["Java", "Collections"],
      difficulty: "Medium",
      answer: [
        {
          type: "text",
          content:
            "`ArrayList` uses a dynamic array, making indexed access fast. `LinkedList` uses linked nodes, making certain insert/delete operations efficient once the position is known.",
        },
        { type: "code", language: "java", content: "List<String> names = new ArrayList<>();" },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** `ArrayList` is like numbered seats in a theater — easy to directly find seat 25. `LinkedList` is like a chain where each person knows the next person.",
        },
      ],
    },
    {
      id: "exception-handling-java",
      category: "Java",
      question: "What is Exception Handling in Java?",
      tags: ["Java", "Exceptions"],
      difficulty: "Easy",
      answer: [
        {
          type: "text",
          content:
            "Exception handling allows an application to handle runtime problems gracefully using `try`, `catch`, `finally`, `throw`, and `throws`.",
        },
        {
          type: "code",
          language: "java",
          content: `try {
    int result = 10 / 0;
} catch (ArithmeticException e) {
    System.out.println("Invalid operation");
}`,
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** It's like having an emergency exit plan. Something unexpected happens, but you have a controlled way to respond.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** Understand `try-catch-finally`, propagation, and especially checked vs unchecked exceptions.",
        },
      ],
    },
    {
      id: "final-finally-finalize",
      category: "Java",
      question: "What's the difference between `final`, `finally`, and `finalize`?",
      tags: ["Java", "Keywords"],
      difficulty: "Medium",
      answer: [
        {
          type: "list",
          items: [
            "`final` → prevents reassignment, overriding, or inheritance depending on where it is used.",
            "`finally` → block associated with `try` that normally executes whether an exception occurs or not.",
            "`finalize()` → old GC-related mechanism that is deprecated and should not be used.",
          ],
        },
        {
          type: "code",
          language: "java",
          content: `final int MAX = 100;

try {
    // operation
} finally {
    // cleanup
}`,
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** `final` = locked. `finally` = cleanup before leaving. `finalize()` = an old cleanup mechanism Java has moved away from.",
        },
      ],
    },
    {
      id: "hashmap-vs-concurrenthashmap",
      category: "Java",
      question: "What is the difference between `HashMap` and `ConcurrentHashMap`?",
      tags: ["Java", "Concurrency"],
      difficulty: "Medium",
      answer: [
        {
          type: "text",
          content:
            "`HashMap` is not thread-safe. `ConcurrentHashMap` is designed for concurrent access by multiple threads without locking the entire map for ordinary operations.",
        },
        {
          type: "code",
          language: "java",
          content: `Map<String, Integer> map =
        new ConcurrentHashMap<>();`,
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** `HashMap` is like one shared notebook where multiple people writing simultaneously can cause problems. `ConcurrentHashMap` is like a well-organized shared system that allows multiple people to work safely at the same time.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** Show that you understand thread safety, concurrency, and choosing the correct collection for multi-threaded applications.",
        },
      ],
    },

    {
      id: "java-hashmap-internals",
      category: "Java",
      question: "How does `HashMap` work internally? Why must you override `hashCode()` together with `equals()`?",
      tags: ["Java", "Collections"],
      difficulty: "Medium",
      answer: [
        {
          type: "text",
          content:
            "`hashCode()` picks the **bucket**; inside the bucket, `equals()` finds the exact key. Collisions form a linked list that turns into a balanced tree at 8 entries (Java 8+). The table doubles when it is ==75% full==.",
        },
        {
          type: "code",
          language: "java",
          content: `class Sku {
    private final String code;
    Sku(String code) { this.code = code; }

    @Override public boolean equals(Object o) {
        return o instanceof Sku s && code.equals(s.code);
    }
    @Override public int hashCode() { return code.hashCode(); }
}`,
        },
        {
          type: "text",
          content:
            "The contract: equal objects must return the same hash. Break it — or mutate a key after inserting it — and `map.get(key)` returns `null` for a key you just put in.",
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** `hashCode()` is the aisle number; `equals()` is checking the exact barcode on the shelf.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** Buckets, collisions, resizing, the equals/hashCode contract, and why keys should be immutable.",
        },
      ],
    },
    {
      id: "java-volatile-synchronized-atomic",
      category: "Java",
      question: "`synchronized` vs `volatile` vs `AtomicInteger` — when do you use which?",
      tags: ["Java", "Concurrency"],
      difficulty: "Hard",
      answer: [
        {
          type: "table",
          headers: ["Tool", "Gives you", "Use it for"],
          rows: [
            ["`volatile`", "Visibility only — every thread sees the latest value", "A flag such as `running = false`"],
            ["`synchronized`", "Visibility + one thread at a time", "Several fields that change together"],
            ["`AtomicInteger`", "Lock-free atomic read-modify-write", "Counters, sequence numbers"],
          ],
        },
        {
          type: "code",
          language: "java",
          content: `private volatile boolean running = true;        // visibility only
private final AtomicInteger hits = new AtomicInteger();

hits.incrementAndGet();   // safe
count++;                  // NOT safe, even if count is volatile`,
        },
        {
          type: "text",
          content:
            "`count++` is three steps (read, add, write), so two threads can interleave and ==lose an update==. `volatile` doesn't fix that.",
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** `volatile` is a scoreboard everyone can see. Two people updating it at the same instant can still lose a point — that needs an atomic or a lock.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** Visibility vs atomicity — the difference most candidates blur.",
        },
      ],
    },
    {
      id: "java-completablefuture-parallel",
      category: "Java",
      question: "How do you call two slow services in parallel and combine the results?",
      tags: ["Java", "Concurrency"],
      difficulty: "Hard",
      answer: [
        {
          type: "text",
          content:
            "Run each call on a thread pool with `CompletableFuture`, then combine when both finish. Total time is the ==slower call==, not the sum.",
        },
        {
          type: "code",
          language: "java",
          content: `ExecutorService pool = Executors.newFixedThreadPool(8);

CompletableFuture<Price> price =
    CompletableFuture.supplyAsync(() -> pricingClient.get(sku), pool);
CompletableFuture<Stock> stock =
    CompletableFuture.supplyAsync(() -> inventoryClient.get(sku), pool);

ProductView view = price
    .thenCombine(stock, ProductView::new)
    .orTimeout(2, TimeUnit.SECONDS)
    .exceptionally(ex -> ProductView.fallback(sku))
    .join();`,
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** Two cashiers each scan half the cart; the bill prints when both are done.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** A dedicated pool for blocking I/O (not the common pool), a timeout, and a fallback when one call fails.",
        },
      ],
    },
    {
      id: "java-streams-flatmap-parallel",
      category: "Java",
      question: "`map` vs `flatMap` in Streams — and when should you avoid `parallelStream()`?",
      tags: ["Java", "Streams"],
      difficulty: "Medium",
      answer: [
        {
          type: "text",
          content:
            "`map` turns one element into one element. `flatMap` turns one element into many and ==flattens== them into a single stream. Avoid `parallelStream()` for blocking I/O or small lists — it shares the common pool and the overhead often costs more than it saves.",
        },
        {
          type: "code",
          language: "java",
          content: `List<String> skus = orders.stream()
    .flatMap(o -> o.getLines().stream())   // one Order -> many Lines
    .map(Line::getSku)
    .distinct()
    .toList();

Map<String, Long> ordersPerStore = orders.stream()
    .collect(Collectors.groupingBy(Order::getStore, Collectors.counting()));`,
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** Unpacking boxes — `map` takes one item out of each box; `flatMap` pours every box's contents onto one tray.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** Lazy evaluation, `groupingBy`, and a clear reason why parallel streams can backfire.",
        },
      ],
    },
    {
      id: "java-optional-usage",
      category: "Java",
      question: "How should you use `Optional` — and what are the common misuses?",
      tags: ["Java", "Best Practices"],
      difficulty: "Medium",
      answer: [
        {
          type: "text",
          content:
            "`Optional` is a ==return type== that says \"there may be no result\". Don't use it for fields, method parameters or collections (return an empty list). Avoid `get()` — use `map`, `orElseThrow` or `orElseGet`.",
        },
        {
          type: "code",
          language: "java",
          content: `String city = findCustomer(id)            // Optional<Customer>
    .map(Customer::getAddress)
    .map(Address::getCity)
    .orElse("Unknown");

// orElse() always builds the default; orElseGet() only when empty
.orElseGet(() -> loadDefaultFromDb());`,
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** An \"out of stock\" shelf tag — the caller is forced to read it before reaching for the item.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** Chaining with `map`, `orElse` vs `orElseGet`, and knowing it is not for fields or parameters.",
        },
      ],
    },
    {
      id: "java-debug-memory-leak",
      category: "Java",
      question: "Your service throws `OutOfMemoryError` in production. How do you find the leak?",
      tags: ["Java", "JVM"],
      difficulty: "Hard",
      answer: [
        {
          type: "list",
          ordered: true,
          items: [
            "Confirm the heap keeps growing **after** full GCs (monitoring or GC logs).",
            "Capture a ==heap dump==.",
            "Open it in Eclipse MAT or VisualVM — read the dominator tree and \"path to GC roots\" for the biggest retained objects.",
          ],
        },
        {
          type: "code",
          language: "bash",
          content: `# dump automatically when the JVM runs out of memory
java -XX:+HeapDumpOnOutOfMemoryError -XX:HeapDumpPath=/dumps -jar app.jar

# or take one from a running process
jcmd <pid> GC.heap_dump /dumps/heap.hprof`,
        },
        {
          type: "text",
          content:
            "Usual suspects: static collections that only grow, unbounded caches, unclosed streams or connections, `ThreadLocal` in thread pools, listeners never removed.",
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** A stockroom that keeps filling up — you don't count boxes, you find which supplier never stopped delivering.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** A calm, ordered process — dump, analyse, find the GC root — instead of just \"increase -Xmx\".",
        },
      ],
    },
    {
      id: "java-immutable-class-records",
      category: "Java",
      question: "How do you create an immutable class? Where do `record`s fit?",
      tags: ["Java", "Design"],
      difficulty: "Medium",
      answer: [
        {
          type: "text",
          content:
            "`final` class, `final` fields, no setters, and defensive copies of mutable inputs. Since Java 16 a ==`record`== gives you all of that, plus `equals`, `hashCode` and `toString`, for free.",
        },
        {
          type: "code",
          language: "java",
          content: `public record Money(BigDecimal amount, String currency) {
    public Money {                      // compact constructor = validation
        if (amount.signum() < 0) throw new IllegalArgumentException("negative");
    }
}

// Pre-records: copy mutable inputs yourself
this.tags = List.copyOf(tags);`,
        },
        {
          type: "text",
          content:
            "Records are only **shallowly** immutable — a `List` field can still change unless you copy it.",
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** A printed price tag — you can read it, not edit it. To change the price you print a new tag.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** Why immutable objects are thread-safe, safe as map keys, and easy to reason about.",
        },
      ],
    },
    {
      id: "java-deadlock",
      category: "Java",
      question: "What is a deadlock? How do you prevent it and find it in production?",
      tags: ["Java", "Concurrency"],
      difficulty: "Hard",
      answer: [
        {
          type: "text",
          content:
            "Two threads each hold a lock the other needs, so both wait forever. Prevent it by ==always taking locks in the same order==, holding them briefly, or using `tryLock` with a timeout. Detect it with a thread dump (`jstack <pid>`), which reports \"Found one Java-level deadlock\".",
        },
        {
          type: "code",
          language: "java",
          content: `void transfer(Account from, Account to, long amount) {
    // one global order: lower id is always locked first
    Account first  = from.id() < to.id() ? from : to;
    Account second = first == from ? to : from;

    synchronized (first) {
        synchronized (second) {
            from.debit(amount);
            to.credit(amount);
        }
    }
}`,
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** Two carts meet nose-to-nose in a narrow aisle and neither backs up. Fix: make the aisle one-way — everyone enters from the same end.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** A concrete prevention rule (lock ordering) and a real detection tool (`jstack`), not just the definition.",
        },
      ],
    },
    {
      id: "spring-transactional-pitfalls",
      category: "Java",
      question: "How does Spring's `@Transactional` work, and when does it silently not roll back?",
      tags: ["Java", "Spring"],
      difficulty: "Hard",
      answer: [
        {
          type: "text",
          content:
            "Spring wraps your bean in a ==proxy==. The proxy starts the transaction before the method and commits or rolls back after it. Common traps:",
        },
        {
          type: "list",
          items: [
            "**Self-invocation** — calling a `@Transactional` method from the same class skips the proxy, so there is no transaction.",
            "**`private` / `final` methods** — the proxy cannot intercept them.",
            "**Checked exceptions** do not roll back by default; only `RuntimeException` and `Error` do.",
          ],
        },
        {
          type: "code",
          language: "java",
          content: `@Service
class OrderService {

    @Transactional(rollbackFor = Exception.class)
    public void placeOrder(Order order) throws StockException {
        orderRepo.save(order);
        inventoryRepo.reserve(order);   // may throw checked StockException -> rolls back
    }
}`,
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** A sale only counts if it goes through the register. Adding it up on a calculator beside the register never reaches the books.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** Propagation (`REQUIRED` vs `REQUIRES_NEW`), keeping transactions short, and no remote calls inside one.",
        },
      ],
    },
    {
      id: "java-virtual-threads",
      category: "Java",
      question: "What are virtual threads (Java 21) and what problem do they solve?",
      tags: ["Java", "Java 21"],
      difficulty: "Hard",
      answer: [
        {
          type: "text",
          content:
            "A **virtual thread** is a lightweight thread managed by the JVM, not the OS. When it blocks on I/O (database, HTTP), the JVM parks it and reuses the OS thread — so you can run ==millions of blocking tasks== with plain, readable code instead of reactive callbacks.",
        },
        {
          type: "code",
          language: "java",
          content: `try (var executor = Executors.newVirtualThreadPerTaskExecutor()) {
    for (String sku : skus) {
        executor.submit(() -> inventoryClient.fetch(sku));  // blocking is fine
    }
}`,
        },
        {
          type: "text",
          content:
            "Good for I/O-bound work, not CPU-bound. Don't pool them. On Java 21, a long `synchronized` block around a blocking call can pin the OS thread — prefer `ReentrantLock`.",
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** One waiter per table would need thousands of waiters. Virtual threads let a few waiters serve every table the moment it is ready to order.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** Know they help throughput on blocking I/O, not raw speed, and when they don't help.",
        },
      ],
    },

    // ── Angular ───────────────────────────────────────────────────────────
    {
      id: "what-is-angular",
      category: "Angular",
      question: "What is Angular?",
      tags: ["Angular", "Fundamentals"],
      difficulty: "Easy",
      answer: [
        {
          type: "text",
          content:
            "Angular is a TypeScript-based frontend framework used to build dynamic, scalable web applications, especially Single Page Applications (SPAs).",
        },
        {
          type: "text",
          content:
            "It provides built-in features like components, routing, forms, dependency injection, and HTTP communication.",
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** Angular is like a complete construction toolkit — instead of buying every tool separately, most things you need are already included.",
        },
        {
          type: "callout",
          variant: "info",
          content: "**Interviewer expectation:** Understand that Angular is a full framework, not just a UI library.",
        },
      ],
    },
    {
      id: "angular-component",
      category: "Angular",
      question: "What is a Component in Angular?",
      tags: ["Angular", "Components"],
      difficulty: "Easy",
      answer: [
        {
          type: "text",
          content:
            "A component is the basic building block of an Angular application. It controls a portion of the UI using a TypeScript class, template, and styles.",
        },
        {
          type: "code",
          language: "typescript",
          content: `@Component({
  selector: 'app-user',
  templateUrl: './user.component.html'
})
export class UserComponent {}`,
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** Think of a webpage as a LEGO structure. Header, sidebar, login form, and dashboard can each be separate LEGO blocks.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** Understand component-based architecture, templates, selectors, and component responsibilities.",
        },
      ],
    },
    {
      id: "angular-data-binding",
      category: "Angular",
      question: "What is Data Binding in Angular?",
      tags: ["Angular", "Data Binding"],
      difficulty: "Medium",
      answer: [
        {
          type: "text",
          content:
            "Data binding connects the component's TypeScript data with the HTML template. Common types are:",
        },
        {
          type: "list",
          items: [
            '**Interpolation** → `{{ name }}`',
            '**Property binding** → `[disabled]="isDisabled"`',
            '**Event binding** → `(click)="save()"`',
            '**Two-way binding** → `[(ngModel)]="name"`',
          ],
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** Data binding is like a bridge between your TypeScript logic and what the user sees or does on the screen.",
        },
      ],
    },
    {
      id: "angular-dependency-injection",
      category: "Angular",
      question: "What is Dependency Injection in Angular?",
      tags: ["Angular", "DI"],
      difficulty: "Medium",
      answer: [
        {
          type: "text",
          content:
            "Dependency Injection allows Angular to provide required services to components instead of components creating those dependencies themselves.",
        },
        {
          type: "code",
          language: "typescript",
          content: "constructor(private userService: UserService) {}",
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** A chef doesn't manufacture the refrigerator. The restaurant provides the refrigerator, and the chef simply uses it.",
        },
        {
          type: "callout",
          variant: "info",
          content: "**Interviewer expectation:** Understand services, providers, injectors, loose coupling, and testability.",
        },
      ],
    },
    {
      id: "angular-services",
      category: "Angular",
      question: "What are Services in Angular?",
      tags: ["Angular", "Services"],
      difficulty: "Easy",
      answer: [
        {
          type: "text",
          content:
            "Services contain shared business logic or reusable functionality such as API calls, authentication, logging, or shared data.",
        },
        {
          type: "code",
          language: "typescript",
          content: `@Injectable({
  providedIn: 'root'
})
export class UserService {
  getUsers() {}
}`,
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** A service is like a central help desk. Multiple departments can use the same service instead of each department building its own.",
        },
        {
          type: "callout",
          variant: "info",
          content: "**Interviewer expectation:** Understand separation of concerns and sharing logic between components.",
        },
      ],
    },
    {
      id: "observable-vs-promise",
      category: "Angular",
      question: "What is the difference between Observable and Promise?",
      tags: ["Angular", "RxJS"],
      difficulty: "Medium",
      answer: [
        {
          type: "text",
          content:
            "A Promise generally resolves once with one result. An Observable can emit multiple values over time and provides operators for transforming, combining, and controlling asynchronous streams.",
        },
        {
          type: "code",
          language: "typescript",
          content: `this.http.get('/api/users')
  .subscribe(users => {
    console.log(users);
  });`,
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** Promise = ordering one package and waiting for its delivery. Observable = subscribing to a YouTube channel — you can receive multiple updates until you unsubscribe.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** Understand Angular's use of RxJS, subscriptions, operators, and asynchronous data streams.",
        },
      ],
    },
    {
      id: "angular-routing",
      category: "Angular",
      question: "What is Angular Routing?",
      tags: ["Angular", "Routing"],
      difficulty: "Medium",
      answer: [
        {
          type: "text",
          content:
            "Angular Router allows navigation between different components without performing a full browser page reload.",
        },
        {
          type: "code",
          language: "typescript",
          content: `const routes: Routes = [
  { path: 'users', component: UsersComponent },
  { path: 'login', component: LoginComponent }
];`,
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** It's like moving between rooms inside the same house instead of leaving the house and entering a new one every time.",
        },
        {
          type: "callout",
          variant: "info",
          content: "**Interviewer expectation:** Understand routes, `routerLink`, route parameters, guards, and lazy loading.",
        },
      ],
    },
    {
      id: "angular-lifecycle-hooks",
      category: "Angular",
      question: "What are Angular Lifecycle Hooks?",
      tags: ["Angular", "Lifecycle"],
      difficulty: "Medium",
      answer: [
        {
          type: "text",
          content:
            "Lifecycle hooks allow us to execute logic at different stages of a component's lifecycle. Common hooks include:",
        },
        {
          type: "list",
          items: ["`ngOnInit()` → initialization", "`ngOnChanges()` → input changes", "`ngOnDestroy()` → cleanup"],
        },
        {
          type: "code",
          language: "typescript",
          content: `ngOnInit() {
  this.loadUsers();
}`,
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** Think of a hotel stay: check-in → stay → check-out. Different activities happen at each stage.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** Know when lifecycle hooks execute and what work belongs in each hook, especially initialization and cleanup.",
        },
      ],
    },
    {
      id: "angular-lazy-loading",
      category: "Angular",
      question: "What is Lazy Loading in Angular?",
      tags: ["Angular", "Performance"],
      difficulty: "Medium",
      answer: [
        {
          type: "text",
          content:
            "Lazy loading means loading application code only when the user needs it, rather than downloading the entire application upfront.",
        },
        {
          type: "code",
          language: "typescript",
          content: `{
  path: 'admin',
  loadComponent: () =>
    import('./admin/admin.component')
      .then(m => m.AdminComponent)
}`,
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** Netflix doesn't download every movie when you open the app. It loads what you need when you need it.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** Understand that lazy loading helps improve initial load time, bundle size, and application performance.",
        },
      ],
    },
    {
      id: "angular-onpush-change-detection",
      category: "Angular",
      question: "How does Angular change detection work, and why use `OnPush`?",
      tags: ["Angular", "Performance"],
      difficulty: "Hard",
      answer: [
        {
          type: "text",
          content:
            "By default Angular checks ==every component== after each event, timer or HTTP response (zone.js triggers it). With `OnPush`, a component is checked only when an `@Input` reference changes, an event fires inside it, an `async` pipe emits, or a signal it reads changes.",
        },
        {
          type: "code",
          language: "typescript",
          content: `@Component({
  selector: 'app-order-list',
  templateUrl: './order-list.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OrderListComponent {
  @Input() orders: Order[] = [];   // replace the array, never orders.push(x)
}`,
        },
        {
          type: "text",
          content:
            "Gotcha: with `OnPush`, mutating an input is not noticed — always pass a **new reference**.",
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** A manager who walks to an aisle only when someone presses the help button, instead of checking every aisle every minute.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** `OnPush` + immutable data + `async` pipe or signals — and why mutation breaks it.",
        },
      ],
    },
    {
      id: "angular-signals-vs-rxjs",
      category: "Angular",
      question: "Signals vs RxJS — when do you use which?",
      tags: ["Angular", "Signals"],
      difficulty: "Hard",
      answer: [
        {
          type: "text",
          content:
            "**Signals** hold ==current state== and update the view with fine-grained change detection. **RxJS** models ==events over time== — HTTP, websockets, typing, retries. Use signals for UI state and derived values, RxJS for async streams, and bridge them with `toSignal` / `toObservable`.",
        },
        {
          type: "code",
          language: "typescript",
          content: `count = signal(0);
double = computed(() => this.count() * 2);

increment() { this.count.update(c => c + 1); }

// Observable -> Signal for the template
users = toSignal(this.http.get<User[]>('/api/users'), { initialValue: [] });`,
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** A signal is the price on the shelf label — it always has a value right now. An Observable is the scanner beeping as items arrive over time.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** Not \"signals replace RxJS\" — each has a job, and you know how to convert between them.",
        },
      ],
    },
    {
      id: "rxjs-switchmap-mergemap-exhaustmap",
      category: "Angular",
      question: "`switchMap` vs `mergeMap` vs `concatMap` vs `exhaustMap` — when do you use each?",
      tags: ["Angular", "RxJS"],
      difficulty: "Hard",
      answer: [
        {
          type: "table",
          headers: ["Operator", "Behaviour", "Real use"],
          rows: [
            ["`switchMap`", "Cancels the previous inner request, keeps the latest", "Type-ahead search, route param change"],
            ["`mergeMap`", "Runs all in parallel", "Independent calls, e.g. uploading many files"],
            ["`concatMap`", "One after another, in order", "Saves where order matters"],
            ["`exhaustMap`", "Ignores new triggers while one is running", "Submit / Pay button (stops double-submit)"],
          ],
        },
        {
          type: "code",
          language: "typescript",
          content: `this.search.valueChanges.pipe(
  debounceTime(300),
  distinctUntilChanged(),
  switchMap(q => this.api.search(q))   // old request cancelled on each new query
).subscribe(results => this.results = results);`,
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** At self-checkout, tapping \"Pay\" twice — `exhaustMap` ignores the second tap. Changing your search mid-typing — `switchMap` throws the old one away.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** Pick the operator from a real scenario, not by memorising definitions.",
        },
      ],
    },
    {
      id: "angular-unsubscribe-memory-leaks",
      category: "Angular",
      question: "How do you prevent memory leaks from RxJS subscriptions in Angular?",
      tags: ["Angular", "RxJS"],
      difficulty: "Medium",
      answer: [
        {
          type: "text",
          content:
            "A subscription to a long-lived stream (`interval`, websocket, store, `fromEvent`) keeps working after the component is destroyed. In order of preference: the ==`async` pipe== (auto-unsubscribes), then `takeUntilDestroyed()`, then manual `unsubscribe()` in `ngOnDestroy`. HTTP calls complete on their own and need no cleanup.",
        },
        {
          type: "code",
          language: "typescript",
          content: `// Best: no subscribe() at all
orders$ = this.store.select(selectOrders);
// template:  @for (o of orders$ | async; track o.id) { ... }

// Otherwise: tie it to the component's lifetime
constructor() {
  interval(5000)
    .pipe(takeUntilDestroyed())
    .subscribe(() => this.refresh());
}`,
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** Cancelling a newspaper subscription when you move house — otherwise deliveries and the bill keep arriving at an empty home.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** `async` pipe first, which streams need cleanup, and that HTTP does not.",
        },
      ],
    },
    {
      id: "angular-http-interceptors",
      category: "Angular",
      question: "How do you add an auth token and global error handling to every HTTP call?",
      tags: ["Angular", "HTTP"],
      difficulty: "Medium",
      answer: [
        {
          type: "text",
          content:
            "Use an ==HTTP interceptor== — a function between your code and the server, so the logic is written once instead of in every service.",
        },
        {
          type: "code",
          language: "typescript",
          content: `export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = inject(AuthService).token();
  const router = inject(Router);

  const authReq = token
    ? req.clone({ setHeaders: { Authorization: 'Bearer ' + token } })
    : req;

  return next(authReq).pipe(
    catchError(err => {
      if (err.status === 401) router.navigate(['/login']);
      return throwError(() => err);
    })
  );
};

// app.config.ts
provideHttpClient(withInterceptors([authInterceptor]))`,
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** A security checkpoint at the store entrance — every shopper is checked once at the door, not at every aisle.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** Requests are immutable so you `clone()`; know the interceptor order, skipping public URLs, and a refresh-token flow.",
        },
      ],
    },
    {
      id: "angular-route-guards",
      category: "Angular",
      question: "How do you protect routes in Angular? What are guards and resolvers?",
      tags: ["Angular", "Routing"],
      difficulty: "Medium",
      answer: [
        {
          type: "text",
          content:
            "A ==guard== decides whether navigation is allowed (`canActivate`, `canMatch`, `canDeactivate`). A **resolver** fetches data before the route opens. Guards are for UX only — the real authorisation check must stay on the server.",
        },
        {
          type: "code",
          language: "typescript",
          content: `export const authGuard: CanActivateFn = (route, state) => {
  const auth = inject(AuthService);
  const router = inject(Router);

  return auth.isLoggedIn()
    ? true
    : router.createUrlTree(['/login'], { queryParams: { returnUrl: state.url } });
};

{ path: 'admin', canMatch: [authGuard], loadComponent: () => import('./admin') }`,
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** A \"Staff only\" sign on the back-room door stops customers, but the real lock is on the server.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** Functional guards, returning a `UrlTree`, `canMatch` so the lazy bundle never downloads — and that the server still checks permissions.",
        },
      ],
    },
    {
      id: "angular-standalone-vs-ngmodule",
      category: "Angular",
      question: "What are standalone components, and why is Angular moving away from `NgModule`?",
      tags: ["Angular", "Architecture"],
      difficulty: "Medium",
      answer: [
        {
          type: "text",
          content:
            "A standalone component lists its own dependencies in `imports` — no `NgModule` needed. Less boilerplate, simpler lazy loading, better tree-shaking. ==Standalone is the default== since Angular 19.",
        },
        {
          type: "code",
          language: "typescript",
          content: `@Component({
  selector: 'app-cart',
  imports: [CurrencyPipe, RouterLink, CartItemComponent],
  templateUrl: './cart.component.html',
})
export class CartComponent {}

// main.ts — no AppModule
bootstrapApplication(AppComponent, appConfig);`,
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** A meal kit with everything inside the box — you don't need the whole pantry (module) around it.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** How you migrate an NgModule app step by step, and the `provideRouter` / `provideHttpClient` style of setup.",
        },
      ],
    },
    {
      id: "angular-reactive-forms-validator",
      category: "Angular",
      question: "Reactive vs template-driven forms — and how do you write a custom validator?",
      tags: ["Angular", "Forms"],
      difficulty: "Medium",
      answer: [
        {
          type: "text",
          content:
            "**Reactive forms** are defined in TypeScript — explicit, testable, best for complex or dynamic forms. **Template-driven** forms rely on directives in HTML — fine for small ones. For anything serious, choose ==reactive==.",
        },
        {
          type: "code",
          language: "typescript",
          content: `form = this.fb.nonNullable.group({
  email: ['', [Validators.required, Validators.email]],
  quantity: [1, [Validators.required, Validators.min(1), maxStock(50)]],
});

export function maxStock(max: number): ValidatorFn {
  return (c: AbstractControl): ValidationErrors | null =>
    c.value > max ? { maxStock: { max, actual: c.value } } : null;
}`,
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** Reactive is a store checklist you control step by step; template-driven is notes scribbled on the shelf.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** Typed forms, `FormArray`, cross-field and async validators.",
        },
      ],
    },
    {
      id: "angular-ngrx-vs-service-signals",
      category: "Angular",
      question: "When would you use NgRx instead of a simple service with signals?",
      tags: ["Angular", "State"],
      difficulty: "Hard",
      answer: [
        {
          type: "text",
          content:
            "Start simple: a service holding a `signal` is enough for state shared by a few components. Reach for ==NgRx== when many features share the same state, you need predictable updates (actions → reducers), time-travel debugging, or side effects in one place (Effects).",
        },
        {
          type: "code",
          language: "typescript",
          content: `// Simple: a signal-based service
@Injectable({ providedIn: 'root' })
export class CartStore {
  private _items = signal<Item[]>([]);
  readonly items = this._items.asReadonly();
  readonly total = computed(() => this._items().reduce((s, i) => s + i.price, 0));

  add(item: Item) { this._items.update(list => [...list, item]); }
}

// NgRx: everything goes through actions
this.store.dispatch(CartActions.add({ item }));
total$ = this.store.select(selectCartTotal);`,
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** A sticky note on the fridge vs a full inventory system — don't buy the system just to remember the milk.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** Decide by team size and complexity; mention NgRx SignalStore as the middle ground.",
        },
      ],
    },
    {
      id: "angular-unit-testing-component",
      category: "Angular",
      question: "How do you unit test a component that calls an HTTP service?",
      tags: ["Angular", "Testing"],
      difficulty: "Medium",
      answer: [
        {
          type: "text",
          content:
            "Create the component with `TestBed` and ==replace the real service== with a fake — no real network calls. Test behaviour: given this response, what does the user see? To test the service itself, use `provideHttpClientTesting()` and `HttpTestingController`.",
        },
        {
          type: "code",
          language: "typescript",
          content: `it('shows orders from the API', () => {
  const api = jasmine.createSpyObj('OrderApi', ['getOrders']);
  api.getOrders.and.returnValue(of([{ id: 1, status: 'Packed' }]));

  TestBed.configureTestingModule({
    imports: [OrderListComponent],
    providers: [{ provide: OrderApi, useValue: api }],
  });

  const fixture = TestBed.createComponent(OrderListComponent);
  fixture.detectChanges();

  expect(fixture.nativeElement.textContent).toContain('Packed');
});`,
        },
        {
          type: "callout",
          variant: "tip",
          content:
            "**Analogy:** Staff training uses pretend goods at a practice register — not real stock.",
        },
        {
          type: "callout",
          variant: "info",
          content:
            "**Interviewer expectation:** `TestBed`, spies or fakes for dependencies, `fakeAsync` for timers, and testing behaviour over implementation.",
        },
      ],
    },
  ],
};
